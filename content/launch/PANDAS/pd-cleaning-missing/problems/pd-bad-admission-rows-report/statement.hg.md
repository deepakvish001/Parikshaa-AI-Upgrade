**Function `bad_rows(df, wards)` likho.** `df` me text columns `age`, `ward` aur `fee` hain; `wards` ek list hai. Rule todne wali har row ke liye ek string, row order me, list me return karo.

String hai row number (pehli row `1`), phir `:`, phir **saare** toote columns ke naam `age`, `ward`, `fee` ke order me, `+` se jude, jaise `3:age+fee`.

Rules:

- `age` `0` se `120` tak ka whole number ho;
- `ward` di hui list me se ek ho;
- `fee` whole number ho, `0` ya zyada.

Whole number sirf digits se likha jaata hai, isliye `-3`, `4.5`, `ten` aur `-` allowed nahi.
