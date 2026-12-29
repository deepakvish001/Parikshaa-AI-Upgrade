Watchman minute `0` par `(0, 0)` se shuru karta hai; board par `x`, `y` negative bhi ho sakte hain. **Har** minute wo theek ek **diagonal** step leta hai: `x` `+1` ya `-1` se badalta hai, aur `y` bhi `+1` ya `-1` se. Wo kabhi khada nahi reh sakta.

Register me time ke order me `n` entries hain; entry `i` kehti hai ki minute `t` par wo square `(x, y)` par tha.

**Pehli aisi entry ka number batao jahan wo pahunch hi nahi sakta tha, jabki usse pehle ki saari entries sach hain.** Entries 1 se gini jaati hain. Koi ek walk poore register se match kar sake to jawab `0` hai.

Function `firstWrong(n, t, x, y)` likho (Python aur C me: `first_wrong`). Arrays me entries index 0 se hain.
