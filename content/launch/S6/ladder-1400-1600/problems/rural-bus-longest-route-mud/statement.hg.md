**Bus route ki sabse badi total length batao.** Route sirf ek gaon bhi ho sakta hai, length 0.

- `n` gaon `n - 1` roads se jude hain, aur kisi bhi do ke beech theek ek raasta hai.
- Har road ki length km me aur ek type: `0` matlab **tar** aur `1` matlab **mud** (kachchi).
- Route kisi bhi gaon se shuru aur kisi par bhi khatam hota hai, aur koi gaon do baar nahi aata.
- **Do mud roads lagataar nahi**: mud road ke baad tar road leni hoti hai.

`longestRoute(n, parent, km, mud)` likho (Python aur C me: `longest_route`) jo ye lautaye.
