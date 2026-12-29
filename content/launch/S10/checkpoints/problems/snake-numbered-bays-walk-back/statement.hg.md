Har walk ke liye bay `x` se bay `y` tak kam se kam steps batao.

- Har row me columns `1` se `w` tak `w` bays; rows jitni chahiye.
- Numbering saanp jaisi: row 1 me `1` se `w` left se right, row 2 me agle `w` right se left, row 3 phir left se right.
- Ek step: row me agla column, ya agli row.
- Row **sirf side paths par** badalti hai: left me column `0`, right me column `w + 1`.
- `q` walks hain.

**Har walk ke kam se kam steps batao.**

Function `walkSteps(w, queries)` likho (Python aur C me: `walk_steps`) jo har walk ka ek number lautaye.
