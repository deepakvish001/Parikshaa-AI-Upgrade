Hamara apna badhne wala array, `MiniVec` (C++) ya `MiniList` (Java), capacity 1 se shuru hota hai aur bharne par har baar double hota hai. Hum 10, 20, 30, 40, 50, 60 push karte hain aur har push ke baad size aur capacity print karte hain, aur jab bhi block khiskta hai to ek line.

| Push | Pehle se bhara? | Nayi capacity | Copy hue items |
|---|---|---|---|
| 10 | nahi | 1 | 0 |
| 20 | haan, 1 par | 2 | 1 |
| 30 | haan, 2 par | 4 | 2 |
| 40 | nahi | 4 | 0 |
| 50 | haan, 4 par | 8 | 4 |
| 60 | nahi | 8 | 0 |

6 pushes 6 writes aur 1 + 2 + 4 = 7 copies karte hain: 13 kadam, har push ke lagbhag 2. Isi tarah 100 items push karo to copies 1 + 2 + … + 64 = 127 hain, phir bhi har push ke 2 se kam. Asli `vector` ya `ArrayList` isi idea par chalta hai, apne growth factor ke saath.
