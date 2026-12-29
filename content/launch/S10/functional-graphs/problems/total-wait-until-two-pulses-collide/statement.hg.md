Kitne pulse pairs kabhi takraate hain, aur unke collision minutes ka sum nikaalo.

- `n` transformers; transformer `i` ki ek outgoing line `to[i]` tak hai (khud tak bhi).
- Do alag transformers `x` aur `y` par minute `0` par ek-ek pulse shuru hoti hai. Har minute dono ek line aage badhti hain.
- Pair **takraata** hai agar kisi minute dono ek hi transformer par hon. Uska **collision minute** aisa pehla minute hai.

**Alag transformers ke har unordered pair par dekho: kitne takraate hain, aur unke collision minutes ka sum.**

Function `collisionSums(n, to)` likho (Python aur C me: `collision_sums`) jo ye do numbers lautaye.
