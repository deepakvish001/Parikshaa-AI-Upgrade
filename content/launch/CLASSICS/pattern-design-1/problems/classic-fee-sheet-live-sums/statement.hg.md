Ek chhoti spreadsheet banao jiske sum formulas apne aap update hon. Usme columns `A` se `Z` aur rows `1` se `26` hain, to cell ka naam `C7` jaisa hota hai. Shuru me har cell me `0` hai.

Teen commands hain:

- `set X v`: cell `X` me ab number `v` hai. Uska purana formula hat jaata hai.
- `sum X k r1 ... rk`: cell `X` me ab ek **formula** hai: `k` references ka jod. Ye `X` ki purani cheez ko replace karta hai.
- `get X`: `X` ki value batao.

Reference ek cell hota hai jaise `B2`, ya ek rectangle jaise `A1:C3` (upar-baayan corner, phir neeche-daayan corner). Jo cell do baar cover ho wo do baar judta hai.

Formula zinda rehta hai: jab uska use kiya hua koi cell badalta hai, seedha ya doosre formulas ke through, to uski value bhi badalti hai. Koi formula kabhi khud par depend nahi karta.

**Har `get` command ka jawab do.**

Ek class `Sheet` likho jisme `set_value(cell, v)`, `set_sum(cell, refs)` aur `get(cell)` hon (C++, Java aur JavaScript me: `setValue`, `setSum`, `get`; C me: functions `set_value`, `set_sum`, `get`).
