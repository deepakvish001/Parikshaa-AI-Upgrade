**Saare `q` trips par company ko kam se kam kitna paisa kharch karna hoga, ye batao.**

- `n` towns `n - 1` highways se jude hain, aur kisi bhi do ke beech theek ek raasta hai.
- Trip `j` town `u` se town `v` tak usi raaste se jaata hai.
- Har highway ke liye do me se ek plan:
  - har trip par **toll bharo** `t`, ya
  - ek baar price `s` me **pass kharido**. Phir har trip use free me use karta hai.
- Kul **zyada se zyada `k` passes** kharid sakte hain.

`cheapestTolls(n, k, parent, toll, price, trips)` likho (Python aur C me: `cheapest_tolls`) jo ye lautaye.
