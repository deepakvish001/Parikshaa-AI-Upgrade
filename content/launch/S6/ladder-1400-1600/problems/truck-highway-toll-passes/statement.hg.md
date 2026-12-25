`n` towns `n - 1` highways se judey hain, aur kisi bhi do towns ke beech theek ek hi raasta hai. Ek truck company ke `q` trips planned hain. Trip `j` town `u` se town `v` tak usi raaste se jaata hai.

Company kul **zyada se zyada `k` passes** kharid sakti hai. Har highway ke liye do me se ek plan hota hai:

- jab bhi koi trip highway use kare to **toll bharo** `t`, ya
- us highway ka **pass kharido**, ek baar price `s` me. Phir har trip use free me use karta hai. Isse `k` passes me se ek kharch hota hai.

**Saare `q` trips par company ko kam se kam kitna paisa kharch karna hoga, ye batao.**

Function `cheapestTolls(n, k, parent, toll, price, trips)` likho (Python aur C me: `cheapest_tolls`) jo ye lautaye.
