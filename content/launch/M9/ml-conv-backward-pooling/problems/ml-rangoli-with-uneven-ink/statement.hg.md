Tyohaar ki ek team ek rubber stamp se badi rangoli chhaapti hai. Stamp `w` ka shape `(kh, kw)` hai: rows, columns. `w[e, f]` batata hai ki wo us jagah kitna rang chhodta hai, 0 ya usse bada whole number. Team stamp ko row ki taraf `H` baar aur column ki taraf `W` baar rakhti hai, kul `H · W` baar. Stamp `(i, j)`, 0 se ginkar, ka upar baayan kona zameen ki row `i · sh` aur column `j · sw` par hota hai. Jahan stamps ek doosre par chadhte hain, wahan rang **judta** hai. Jahan koi nahi pahunchta, wahan 0 hai.

Border hamesha halka dikhta hai, isliye use koi nahi dekhta. **Andar** ka hissa rows `kh - 1` se `(H - 1) · sh` tak aur columns `kw - 1` se `(W - 1) · sw` tak hai, dono sire shaamil. Ye khaali bhi ho sakta hai.

Pictures ko bada karne wala network bhi aise hi kaam karta hai, aur uski pictures mein bhi yahi halke aur gehre dhabbe aate hain. Isliye team ko ek report chahiye:

- `low` aur `high`: andar ke pixel par rang ki sabse kam aur sabse zyada maatra, andar ka hissa na ho to dono 0;
- `spots`: andar ke kitne pixels par maatra `high` hai, andar ka hissa na ho to 0;
- `even`: kitne step pairs `(a, b)`, jahan `1 ≤ a ≤ kh` aur `1 ≤ b ≤ kw`, ke liye ye stamp har pixel par **ek hi** maatra deta hai, agar zameen aur chhapai ka kisi bhi taraf koi ant na ho. Ye number `H`, `W`, `sh` aur `sw` par nirbhar nahi hai.

**`ink_report(w, H, W, sh, sw)` likho.** `low`, `high`, `spots` aur `even` return karo. Zameen mein $10^{14}$ se zyada pixels ho sakte hain. Input ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
