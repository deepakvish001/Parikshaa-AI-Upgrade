**Generator function `innings(node)` likho**, ball ya group ke liye. **Group** `{ name, parts }` hai, jahan `parts` balls aur groups ka array hai, kisi bhi depth tak. **Ball** ek object hai jiski property `runs` ek number hai.

- Ball ke liye ye uske runs yield karta hai.
- Group ke liye ye `parts` ko order mein chalta hai, aur sabke baad string `name total` yield karta hai, jahan `total` us group ke andar har depth ke saare runs ka sum hai. Khaali group ka total `0` hai.
- Generator total **return** karta hai (ball ke liye uske runs).

Ye **lazy** hona chahiye: ball ka `runs` tabhi padha jaaye jab us ball ki value yield hone wali ho. Driver ginta hai ki kitni alag balls padhi gayi hain.
