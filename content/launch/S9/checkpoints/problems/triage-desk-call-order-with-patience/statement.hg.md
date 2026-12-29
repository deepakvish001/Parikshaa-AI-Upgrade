**`n` patients ko bulane ka sabse accha order batao jisme koi bhi patient `k` se zyada baar overtake na ho.**

- Patients aane ke kram me `1` se `n` tak numbered hain. Patient `i` ki urgency `u[i]` hai; bada number zyada urgent.
- Sab pehle se wait kar rahe hain aur **ek ek karke** bulaye jaate hain.
- Jab bhi baad me aaya koi patient kisi se pehle bulaya jaaye, wo patient ek baar **overtake** hota hai.
- Do orders milaane ke liye pehli alag call dekho: behtar order wahan zyada urgency wale ko bulata hai. Urgency barabar ho to behtar wo jo pehle aaye patient ko bulaye.

Function `callOrder(k, u)` likho (Python aur C me: `call_order`) jo patient numbers bulaane ke order me lautaye.
