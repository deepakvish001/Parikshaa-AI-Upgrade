Gaana string `s` hai. Ek query position `l` se position `r` tak ka phrase `x` chunti hai, aur **har** wo jagah dekhti hai jahan `x` aata hai (jagah overlap kar sakti hain). **`q` queries me se har ek ke liye `L` aur `R` nikalo.**

- `L` wo sabse badi ginti hai ki har jagah `x` se pehle kam se kam `L` letters hon, aur ye `L` letters har jagah same hon.
- `R` yahi cheez `x` ke baad wale letters ke liye hai.

Function `forcedAround(s, queries)` likho (Python aur C me: `forced_around`) jo har query ke liye pair `L R` de.
