Harbour master ko `n` fishing boats me se har ek ko departure hour dena hai. Boat `i` kisi bhi whole hour `t[i]` par ja sakti hai jahan `lo[i] ≤ t[i] ≤ hi[i]`. Saare hours `1` aur `K` ke beech hain.

`m` rules bhi hain, har ek do alag boats `u` aur `v` aur ek number `s` ke baare me:

- type `1`: `t[u] + t[v] ≤ s` (dono hours ka jod zyada se zyada `s`);
- type `2`: `t[u] + t[v] ≥ s` (dono hours ka jod kam se kam `s`);
- type `3`: `t[u] - t[v] ≥ s` (boat `u`, boat `v` se kam se kam `s` hours baad jaati hai; `s` negative ya zero bhi ho sakta hai).

**Aise hours batao jo har window aur har rule maanein, ya batao ki aise hours hain hi nahi.** Koi bhi sahi choice chalegi.

Function `departures(n, K, windows, rules)` likho jo hours ki list lautaye, ya khali list.
