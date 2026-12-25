`n` ports aur `m` one-way samudri lanes hain. Lane `j` port `u[j]` se port `v[j]` tak jaati hai aur `gold[j]` coins kamati hai, jo toll trade se zyada ho to negative ho sakta hai. Dhaaraayein aisi hain ki jahaaz **kabhi chhode hue port par wapas nahi aa sakta**: lanes me koi cycle nahi.

Ek voyage port `1` se shuru hota hai, lanes par chalta hai aur port `n` par khatam hota hai. Captain ko **sabse zyada total coins** chahiye. Sabse zyada coins wale voyages me use **sabse kam lanes** chahiye.

**Wo total, lanes ki wo ginti, aur dono wale voyages ki ginti modulo `1000000007` batao.** Do voyages alag hain agar lanes ki list alag ho; same ports ke beech do lanes alag lanes hain. Agar port `n` tak pahunch hi nahi sakte, to `NO` print karo.

Function `bestVoyages(n, lanes)` likho (Python aur C me: `best_voyages`) jo teeno numbers lautaye.
