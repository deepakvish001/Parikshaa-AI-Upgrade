`N` glaze ke matke hain, `0` se `N - 1` tak numbered, aur tile `i` (tile `0` se) ko matka `a^i mod N` milta hai. Yani tile `0` ko matka `1 mod N`, aur har agli tile ko **(pichhli tile ka matka × a) mod N**. Der-saver matke ek fixed cycle me repeat hone lagte hain. **`t` drums me se har ek ke liye do numbers nikalo:**

- `mu`: cycle ki pehli tile. Ye wo sabse chhota `i` hai jiske liye kisi baad wali tile ko tile `i` wala matka milta hai.
- `lam`: cycle ki length, yani tile `mu` se usi matke wali pehli agli tile tak ki doori.

Function `colourLoop(a, N)` likho (Python aur C me: `colour_loop`).
