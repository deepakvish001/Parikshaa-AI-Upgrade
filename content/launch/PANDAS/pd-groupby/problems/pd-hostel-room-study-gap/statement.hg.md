**Function `study_gap(df)` likho.** `df` me columns `student` (text), `room` (int) aur `hours` (int) hain. Ek DataFrame return karo jisme **wahi rows usi order me** hon aur do columns zyada:

- `gap`: student ke room ka sabse bada `hours` minus student ka apna `hours`;
- `above`: `True` agar student ke `hours` room ke average se **strictly zyada** hain, warna `False`.

Function ke aas paas ka program likha hua hai. Wo tumhare result ki har row ke liye `student gap above` print karta hai, `above` ko `YES` ya `NO` likh kar.
