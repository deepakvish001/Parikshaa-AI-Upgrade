School exams ke baad answer sheets ke `n` bundles hain. Har teacher ko ek bundle milta hai, aur saare teachers **ek saath** kaam karte hain.

**`check_all(bundles, check)` likho.** Har `i` ke liye `check(i, bundles[i])` ko uske apne `threading.Thread` mein call karo. Kisi bhi thread ka wait karne se pehle saare `n` threads start hone chahiye. Har thread ka `join` se wait karo. Ek list return karo jiska item `i` bundle `i` ke liye mili value ho.

`check` pehle se likha hua hai. Wo tabhi return karta hai jab saare `n` teachers start ho chuke hon, aur teachers kisi bhi order mein khatam kar sakte hain. Agar program kabhi aage nahi badh sakta, to wo `STUCK` print karta hai.
