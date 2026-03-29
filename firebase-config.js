// TODO: Replace this with your own Firebase project configuration
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.9.0/firebase-app.js";
import { getAuth, onAuthStateChanged, signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut, GoogleAuthProvider, signInWithPopup } from "https://www.gstatic.com/firebasejs/10.9.0/firebase-auth.js";
import { getFirestore, doc, setDoc, getDoc, updateDoc, collection, getDocs } from "https://www.gstatic.com/firebasejs/10.9.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyB0N-F7chJjcaZxEEkSTKWYW6f78Czm-_E",
  authDomain: "chatbot-ac0f5.firebaseapp.com",
  projectId: "chatbot-ac0f5",
  storageBucket: "chatbot-ac0f5.firebasestorage.app",
  messagingSenderId: "807712096391",
  appId: "1:807712096391:web:2224fa0b060ba9d398f822",
  measurementId: "G-VH494L9N4M"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

// Firestore v10.x enables offline persistence by default — no manual setup needed.

// IMPORTANT: Define your Admin UID here after you create your admin account
const ADMIN_UID = "kSHEDPCSejfkRXYgS10MAQKcqUl2";

export { app, auth, db, ADMIN_UID, onAuthStateChanged, signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut, GoogleAuthProvider, signInWithPopup, doc, setDoc, getDoc, updateDoc, collection, getDocs };
