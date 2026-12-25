Ek dairy farm roz likhta hai ki shed ne kitne litre doodh diya, din ke order mein ek number. Farmer ko har din ke saath do numbers chahiye.

**`milk_report(df, k)` likho.** `df` mein ek column `litres` hai, har din ki ek row. Utni hi rows wala DataFrame usi order mein return karo, do columns ke saath:

- `avg`: pichhle `k` dino ke `litres` ka average, aaj ko milakar. Shuru ke dino mein, jab `k` se kam din hain, jitne din hain unka average lo.
- `best`: pehle din se aaj tak ke **saare** dino mein sabse bada `litres`.

Program `avg` ko 4 decimals ke saath aur `best` ko poore number ki tarah print karta hai.
