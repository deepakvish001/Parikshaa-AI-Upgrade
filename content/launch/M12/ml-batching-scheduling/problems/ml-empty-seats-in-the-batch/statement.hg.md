Batches me bekaar **padding** slots ka hissa naapo, requests ko length se sort karne se pehle aur baad.

Model kai requests ko ek **batch** ki tarah saath padhta hai: har request ki ek row wali table. Saari rows barabar lambi honi chahiye, isliye chhoti rows us **batch** ki sabse lambi request jitni hone tak khaali slots se bharti hain. Khaali slots par kaam bekaar jaata hai.

Requests diye order me `b` ke batches me kat ti hain: pehli `b`, agli `b`, aur aage. Aakhri batch me kam requests ho sakti hain; tab uski table me bas **kam rows** hoti hain.

$$\text{share} = \frac{\text{empty slots in all batches}}{\text{all slots in all batches}}$$

**`empty_share(lengths, b)` likho.** `lengths` whole numbers ka 1-D array hai, har request ke tokens. Do numbers return karo:

1. jab batches diye order me lete hain tab ka share;
2. jab requests ko pehle **chhoti se lambi** sort karke usi tarah kaat te hain tab ka share.

`lengths` ko mat badalna. Function ke aas paas ka program cases padhta hai aur result print karta hai.
