Model kai requests ko ek saath ek **batch** mein padhta hai: ek table, jisme har request ki ek row hai. Table ki saari rows barabar lambi honi chahiye, isliye chhoti rows ko khaali slots (**padding**) se bhara jaata hai, jab tak wo **usi batch** ki sabse lambi request jitni na ho jaayein. Model khaali slots par bhi kaam karta hai, aur wo kaam bekaar jaata hai.

Requests ko diye hue kram mein `b` ke batches mein kaata jaata hai: pehle `b`, phir agle `b`, aur aise hi aage. Aakhri batch mein kam requests ho sakti hain; tab uski table mein bas **kam rows** hoti hain.

$$\text{share} = \frac{\text{empty slots in all batches}}{\text{all slots in all batches}}$$

**`empty_share(lengths, b)` likho.** `lengths` whole numbers ka 1-D array hai, har request ke tokens. Do numbers return karo:

1. share, jab batches diye hue kram mein bante hain;
2. share, jab requests pehle **sabse chhoti se sabse lambi** tak sort hoti hain aur phir usi tarah kaati jaati hain.

`lengths` ko mat badalna. Function ke aas paas ka program cases padhta hai aur result print karta hai.
