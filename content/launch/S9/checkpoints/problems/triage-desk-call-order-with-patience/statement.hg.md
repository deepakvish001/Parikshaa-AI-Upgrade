Hospital ke triage desk par `n` patients wait kar rahe hain. Wo ek ke baad ek aaye the aur usi kram me `1` se `n` tak numbered hain. Patient `i` ki urgency `u[i]` hai; bada number yaani zyada urgent. Sab pehle se wait kar rahe hain, aur desk unhe **ek ek karke** bulata hai.

Jab bhi baad me aaya koi patient kisi se pehle bulaya jaata hai, to wo patient ek baar **overtake** hota hai. Hospital ka vaada hai ki **koi bhi patient `k` se zyada baar overtake nahi hoga**.

Desk ko vaada nibhaane wala sabse accha order chahiye. Do orders ko milaane ke liye wo pehli call dekho jahan dono alag hain: behtar order wahan zyada urgency wale patient ko bulata hai. Agar dono ki urgency barabar hai, to behtar wo hai jo pehle aaye patient ko bulata hai.

**Sabse accha order batao.**

Function `callOrder(k, u)` likho (Python aur C me: `call_order`) jo patient numbers usi order me lautaye jisme wo bulaye jaate hain.
