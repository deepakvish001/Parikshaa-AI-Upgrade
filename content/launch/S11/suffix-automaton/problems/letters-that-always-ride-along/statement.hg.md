Ek music library me ek lamba gaana string `s` ki tarah likha hai, har note ka ek letter. Music teacher uska ek segment chunti hai, position `l` se position `r` tak ke notes. Is phrase ko `x` kaho. Wo gaane me **har** wo jagah dekhti hai jahan `x` aata hai (jagah overlap kar sakti hain).

Use dikhta hai ki kuch notes hamesha `x` ke saath aate hain. `L` wo sabse badi ginti hai ki har jagah `x` se pehle kam se kam `L` notes hon, aur ye `L` notes har jagah same hon. `R` yahi cheez `x` ke baad wale notes ke liye hai.

**Uske `q` segments me se har ek ke liye `L` aur `R` nikalo.**

Function `forcedAround(s, queries)` likho (Python aur C me: `forced_around`) jo har query ke liye pair `L R` de.
