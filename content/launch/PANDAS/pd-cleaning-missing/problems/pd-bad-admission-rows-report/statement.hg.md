Hospital ko haath se type ki hui admission rows milti hain. Har row mein `age`, `ward` aur `fee` hai, sab text ki tarah padhe jaate hain. Office ko galat rows ki report chahiye.

Rules:
- `age` `0` se `120` tak ka whole number ho;
- `ward` di hui list ke wards mein se ek ho;
- `fee` whole number ho, `0` ya zyada.

Whole number sirf digits se likha jaata hai, isliye `-3`, `4.5`, `ten` aur `-` allowed nahi hain.

**Function `bad_rows(df, wards)` likho.** `df` mein text columns `age`, `ward` aur `fee` hain; `wards` ek list hai. Strings ki list return karo, rule todne wali har row ke liye ek, row order mein. String hai row number (pehli row `1`), phir `:`, phir **saare** toote columns ke naam `age`, `ward`, `fee` ke order mein, `+` se jude. Jaise `3:age+fee`.
