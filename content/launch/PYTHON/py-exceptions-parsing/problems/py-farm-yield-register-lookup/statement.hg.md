Ek farm do dictionaries rakhta hai. `acres` khet ke naam se uska size deta hai. `sacks` khet ke naam se kati hui boriyan deta hai, ya `None` jab khet abhi gina nahi gaya.

Kuch kheton ka nickname bhi hai. Dono dictionaries nickname samajhti hain: `sacks[name]` nickname ke liye chalta hai, par `name in sacks` aur `sacks.get(name)` nickname **nahi** dekhte.

**Function `field_yield(name, sacks, acres)` likho.** Ye har acre ki boriyan `sacks[name] // acres[name]` nikaal kar string mein return karta hai. Jab na ho paaye, to in words mein se ek, isi order mein check karke:

1. `missing`: naam (ya nickname) `sacks` ya `acres` mein nahi hai.
2. `pending`: boriyan `None` hain.
3. `fallow`: khet ke 0 acres hain.

Bahar ka program likha hua hai. Wo register padhta hai aur har query ki ek line print karta hai.
