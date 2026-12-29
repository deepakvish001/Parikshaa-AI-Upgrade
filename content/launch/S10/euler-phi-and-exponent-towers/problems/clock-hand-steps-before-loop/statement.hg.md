Saari `m` clocks par loop me ghusne se pehle ek baar aane wale marks ka jod nikaalo.

- Clocks `a = 0, 1, ..., m - 1` numbered hain. Har ek par marks `0` se `m - 1`.
- Sui mark `1 mod m` se shuru hoti hai. Har tick par clock `a` ki mark `x` wali sui `(x · a) mod m` par jaati hai.
- Wo hamesha chalti hai, to kabhi loop me ghoomne lagti hai. Uske **once-only marks** wo hain jin par wo loop se pehle khadi hoti hai aur phir kabhi nahi aati.

**Saari `m` clocks ke once-only marks ki total ginti batao.**

Function `leadTotal(m)` likho (Python aur C me: `lead_total`) jo ye total lautaye. Input ki har `m` value ke liye ye ek baar call hota hai.
