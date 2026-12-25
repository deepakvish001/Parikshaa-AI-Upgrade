Ek electricity grid me `n` substations aur `m` one-way lines hain. Power substation `1`, yani plant, se shuru hoti hai aur hospital substation `n` par juda hai. Line `u v` power sirf `u` se `v` le jaati hai. Grid aisi bani hai ki power jis substation se nikli, wahan kabhi wapas nahi aa sakti.

`1` aur `n` ke alawa koi substation **critical** hai agar `1` se `n` ka har route usme se guzarta hai, yani akele uske fail hone se hospital kat jata hai.

**Saare critical substations batao, us kram me jisme power unse guzarti hai.** Agar `1` se `n` tak koi route hi nahi to -1 lautao.

Function `mustPass(n, lines)` likho (Python aur C me: `must_pass`).
