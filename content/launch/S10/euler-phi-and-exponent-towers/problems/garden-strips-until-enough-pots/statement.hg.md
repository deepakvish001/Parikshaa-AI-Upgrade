Nikaalo ki kam se kam `s` flower pots lagane ke liye kitne plots chahiye.

- Square grid par rectangle plots banate hain. Har plot `n` steps chauda hai. Lambaiyan `1, 2, 3, ...` hain, isi kram me.
- Plot ke ek corner se saamne wale corner tak seedhi dori khinchi jaati hai.
- Dori jis **har grid point se guzarti hai** wahan ek pot, shuru wale corner ko chhod kar. Door wale corner par bhi pot.

`q` alag orders hain. Order `j` ko kam se kam `s_j` pots chahiye, lambai `1` se dobara shuru karke.

**Har order ke liye sabse chhota `K` batao jisse lambai `1` se `K` ke plots me milkar kam se kam `s_j` pots hon.**

Function `plotsNeeded(n, pots)` likho (Python aur C me: `plots_needed`) jo `pots` ki har value ke liye ek `K` usi order me lautaye.
