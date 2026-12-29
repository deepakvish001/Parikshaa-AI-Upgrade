Word ke **alag alag** letters ke saare arrangements **dictionary order** me ek ek baar likhe hain, 1 se numbered. `a b c` ke liye: `1: abc`, `2: acb`, `3: bac`, `4: bca`, `5: cab`, `6: cba`.

**Har word ke liye us list me uski position print karo.** Sorted word position 1 par hai, aur ghat-te order wale letters position `n!` par. 20 letters par `20! = 2432902008176640000` lines hain, print karne ke liye bahut zyada. Ye `k`-th arrangement dhoondne ka ulta hai.

Recursive function `rankOf(word, from, fact)` likho (Python me: `rank_of(word, fact)`, bache slice par; C me: `rank_of(w, m)`), jahan `fact[m] = m!`:

- word ka baaki hissa khaali ho to 1 lautaao;
- warna pehle ke baad wale wo letters gino jo usse **chhote** hain. Har ek pehla ho sakta tha, aur har ek is word se pehle aane wale `(m − 1)!` words ka block shuru karta hai. Usme baaki word ka rank jodo.

Jawab `20!` tak ja sakta hai, isliye 64-bit integer chahiye.
