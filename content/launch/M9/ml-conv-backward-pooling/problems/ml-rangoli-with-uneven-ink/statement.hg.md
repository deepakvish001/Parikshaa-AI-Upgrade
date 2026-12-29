Batao ki transposed convolution (stride ke saath kernel ko chhaapna) output ko kitna uneven dhakta hai.

Stamp `w` `(kh, kw)` hai; `w[e, f]` us jagah chhoda powder hai, 0 se upar whole number. Use neeche `H` baar aur side mein `W` baar rakha jaata hai. Kul `H · W` stampings hain. Stamp `(i, j)`, 0 se, ka top left corner row `i · sh`, column `j · sw` par hai. Overlap **jud-te** hain; na pahunchi jagah 0 hai.

**Inside** rows `kh - 1` se `(H - 1) · sh` aur columns `kw - 1` se `(W - 1) · sw` hai, dono ends samet. Wo khaali bhi ho sakta hai.

Report karo:

- `low`, `high`: inside pixel par sabse kam aur sabse zyada amount, inside na ho to dono 0;
- `spots`: kitne inside pixels par `high` hai, inside na ho to 0;
- `even`: kitne step pairs `(a, b)`, `1 ≤ a ≤ kh` aur `1 ≤ b ≤ kw`, ke liye ye stamp har pixel par **same** amount deta hai, agar floor aur stamping har direction mein anant ho. Ye `H`, `W`, `sh`, `sw` par depend nahi karta.

**`ink_report(w, H, W, sh, sw)` likho.** `low`, `high`, `spots`, `even` return karo. Floor mein $10^{14}$ se zyada pixels ho sakte hain. Input ko mat badalna.
