**`d` minute ki drill sabse pehle kis minute shuru ho sakti hai, batao, ya `-1` agar aisa koi minute nahi.** Training day minute `0` se minute `T` tak hai, aur drill minute `T` tak khatam honi chahiye.

- `n` players hain. Players aate-jaate badal sakte hain: drill tab chalti hai jab **har minute par kam se kam `k` players free hon**.
- `b` busy times diye hain. Har ek batata hai ki player `p` minute `a` se minute `e` tak (wo minute shaamil nahi) busy hai.
- Ek player ke busy times kabhi overlap nahi karte.

Function `earliestSlot(n, k, d, T, busy)` likho (Python aur C me: `earliest_slot`).
