Khet ki har acre ki boriyan nikaalo.

`acres` khet ke naam se uska size deta hai. `sacks` khet ke naam se kati hui boriyan deta hai, ya `None` jab khet abhi gina nahi gaya. Kuch kheton ka nickname bhi hai: `sacks[name]` nickname ke liye chalta hai, par `name in sacks` aur `sacks.get(name)` nickname **nahi** dekhte.

**Function `field_yield(name, sacks, acres)` likho.** **Ye `sacks[name] // acres[name]` ko string banakar return karta hai.** Na ho paaye to in me se ek, isi order me:

1. `missing`: naam (ya nickname) `sacks` ya `acres` me nahi hai.
2. `pending`: boriyan `None` hain.
3. `fallow`: khet ke 0 acres hain.

Bahar ka program har query ki ek line print karta hai.
