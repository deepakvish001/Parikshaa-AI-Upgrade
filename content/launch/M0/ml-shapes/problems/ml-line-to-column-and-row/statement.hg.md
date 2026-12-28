Ek teacher ke paas `n` bachchon ke marks ek line mein hain: `[64, 71, 58]`. NumPy mein is array ka shape `(3,)` hai.

`(3,)` ko dheere se padho. Isme sirf **ek** number hai, isliye array ki sirf **ek axis** hai (ginne ki ek disha). Ye table ki na row hai, na column, kyunki table ko do axis chahiye. Comma bas Python ka tareeka hai ek cheez wala tuple likhne ka.

Notice board ko do axis wali asli table chahiye. Wahi marks do tarah se rakhe ja sakte hain:

- **column**: `n` rows, har ek mein 1 mark, shape `(n, 1)`
- **row**: 1 row jisme `n` marks, shape `(1, n)`

Marks aur unka kram nahi badalta. Sirf unhe ginne ka tareeka badalta hai.

**`column_and_row(marks)` likho.** `marks` poore numbers ka 1-D array hai, shape `(n,)`. Do arrays return karo: pehle `(n, 1)` shape wala column, phir `(1, n)` shape wali row. Dono mein wahi marks usi kram mein hon. `marks` khud waisa hi rehna chahiye.

Function ke aas paas ka program cases padhta hai aur dono arrays ka shape aur marks print karta hai.
