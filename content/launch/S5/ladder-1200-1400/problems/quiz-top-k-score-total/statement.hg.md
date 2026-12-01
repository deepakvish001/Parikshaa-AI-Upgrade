Lucknow ki inter-school quiz league hall me ek bada scoreboard rakhti hai. Har round me ek team ka score board par likha jaata hai. Kabhi-kabhi jury ek answer sheet dobara check karti hai aur ek score phir se mita diya jaata hai.

Sponsor, Srivastava ji, board par **`k` sabse bade scores ke sum** jitna prize fund dete hain. Har break se pehle anchor scorer se abhi ka fund poochhta hai.

Tumhe `k` aur phir `q` commands milte hain, har line par ek:

- `1 x`: score `x` board par likha jaata hai.
- `2 x`: `x` ke barabar ek score mitaya jaata hai. Wo hamesha board par hota hai. Agar kai scores `x` ke barabar hain, to unme se koi ek jaata hai.
- `3`: **board par `k` sabse bade scores ka sum print karo.** Agar board par `k` se kam scores hain, to sabka sum print karo; khaali board `0` deta hai.

Barabar scores alag entries hain: board par `7` ke do scores do baar gine jaate hain.

Class `TopBoard` likho jisme methods `add(x)`, `remove(x)` aur `bestSum()` hon (Python me: `best_sum`; C me: functions `board_add`, `board_remove`, `board_best_sum`). `8 · 10^4` commands tak ho sakte hain, isliye har sawaal par board sort karna bahut slow hai, aur fund `2^31` paar kar sakta hai: 64-bit integers lo.
