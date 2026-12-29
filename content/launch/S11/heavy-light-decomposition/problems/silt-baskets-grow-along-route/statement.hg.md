`n` sluice gates ek tree banate hain, gate `1` headworks par aur har doosra gate `i` `parent[i]` se juda. Shuru me har aangan khaali hai.

Ek dredger gate `u` se gate `v` tak ikloute raaste se jaata hai. Wo gate `u` par `s` tokri gaad chhodta hai, agle gate par `s + 1`, uske agle par `s + 2`, aur aise hi har step par ek zyada, `v` tak (usko bhi gin kar). Queries:

- `1 u v s`: ek dredger ye safar karta hai.
- `2 u v`: `u` aur `v` ke **raaste ke gates par padi kul tokriyan print karo**.
- `3 u`: **`u` ke subtree me padi kul tokriyan print karo**: gate `u` aur headworks se door uske neeche ke saare gates.

Function `siltBaskets(n, parent, queries)` likho (Python aur C me: `silt_baskets`) jo type 2 aur 3 queries ke jawab kram se lautaye.
