**`check_all(bundles, check)` likho.** Saare `n` bundles mein har `i` ke liye `check(i, bundles[i])` ko apne `threading.Thread` mein call karo. Kisi ka wait karne se pehle saare threads start hone chahiye. Har thread ka `join` se wait karo. Ek list return karo jiska item `i` bundle `i` ki mili value ho.

`check` pehle se likha hua hai. Wo tabhi return karta hai jab saare `n` teachers start ho chuke hon, aur teachers kisi bhi order mein khatam kar sakte hain. Agar program kabhi aage nahi badh sakta, to wo `STUCK` print karta hai.
