Chennai ki ek ring road par ek line me `n` underpass hain. Monsoon me unme paani bharta hai. Har underpass ki deewar par ek painted **flood mark** hai, yaani wo sabse uncha level jahan tak paani wahan kabhi pahuncha hai.

Shuru me har underpass ka paani level `0` par hai. Underpass `i` ka flood mark paani se `d_i` cm upar hai, jahan `d_i` `0` se `9` tak ka ek digit hai.

`q` events hain, ek ke baad ek:

- `1 l r v`: `l` se `r` tak har underpass ka paani `v` cm badalta hai. `v` positive ho to chadhta hai, `v` negative ho to utarta hai. Level `0` se neeche bhi ja sakta hai.
- `2 l r`: underpass `l` se `r` ke baare me ek sawaal.

Type 1 ke har event ke baad ek painter saare underpass dekhta hai. Jahan paani ab flood mark se **strictly upar** hai, wahan wo paani ke level par naya mark paint karta hai. Ek event se ek underpass me zyada se zyada ek naya mark banta hai, chahe paani bahut chadh jaye. Agar paani sirf purane mark tak pahunchta hai, to kuch paint nahi hota.

**Har sawaal ke liye batao ki underpass `l` se `r` me milakar ab tak kitne naye marks paint hue.** Jo marks shuru se the wo nahi gine jaate.

Function `floodMarks(gaps, events)` likho (Python aur C me: `flood_marks`) jo jawab sawaalon ke order me lautaye.
