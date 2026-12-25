Ek tile maker ka printing drum tiles ko ek ke baad ek rangta hai. `N` glaze ke matke hain, `0` se `N - 1` tak numbered. Drum ek number `a` par set hai.

Pehli tile, tile `0`, ko matka `1 mod N` milta hai. Uske baad har tile ko matka **(pichhli tile ka matka × a) mod N** milta hai. Yani tile `i` ko matka `a^i mod N` milta hai.

Der-saver matke ek fixed cycle me repeat hone lagte hain. **Do numbers nikalo:**

- `mu`: cycle ki pehli tile (usse pehle wali tiles ke colours kabhi wapas nahi aate),
- `lam`: cycle ki length, yani wo sabse chhoti positive length jiske baad colours repeat hote hain.

Doosre shabdon me, `mu` wo sabse chhota `i` hai jiske liye kisi baad wali tile ko tile `i` wala matka milta hai, aur `lam` aisi pehli tile tak ki doori hai.

Function `colourLoop(a, N)` likho (Python aur C me: `colour_loop`). Tumhe `t` drums milte hain.
