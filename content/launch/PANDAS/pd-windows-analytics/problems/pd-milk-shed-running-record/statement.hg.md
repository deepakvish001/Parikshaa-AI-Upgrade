Roz ke doodh ke numbers par moving average aur running maximum lagao.

**`milk_report(df, k)` likho.** `df` me ek column `litres` hai, har din ki ek row, din ke order me.

Utni hi rows wala **DataFrame return karo**, usi order me, do columns ke saath:

- `avg`: pichhle `k` dino ke `litres` ka average, aaj ko milakar. Shuru ke dino me, jab `k` se kam din hain, jitne din hain unka average lo.
- `best`: pehle din se aaj tak ke **saare** dino me sabse bada `litres`.

Program `avg` ko 4 decimals ke saath aur `best` ko poore number ki tarah print karta hai.
