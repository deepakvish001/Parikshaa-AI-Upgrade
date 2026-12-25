School ka ground ek bahut bade chess board jaisa bana hai. Har square ki position `(x, y)` hai, aur `x`, `y` negative bhi ho sakte hain. Raat ka watchman minute `0` par `(0, 0)` se shuru karta hai.

**Har** minute wo theek ek **diagonal** step leta hai: `x` `+1` ya `-1` se badalta hai, aur `y` bhi `+1` ya `-1` se. Wo kabhi ek jagah khada nahi reh sakta.

Register me time ke kram me `n` entries hain. Entry `i` kehti hai ki minute `t` par wo square `(x, y)` par tha. Principal ko register par shak hai.

**Pehli aisi entry ka number batao jahan watchman pahunch hi nahi sakta tha, jabki usse pehle ki saari entries sach hain.** Entries 1 se gini jaati hain. Agar koi ek walk poore register se match kar sakti hai, to jawab `0` hai.

Function `firstWrong(n, t, x, y)` likho (Python aur C me: `first_wrong`). Arrays me entries index 0 se hain.
