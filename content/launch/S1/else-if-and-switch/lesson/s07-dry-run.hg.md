**Udaharan 5: slab wala bijli bill.** Pehle 100 units 3 rupaye har ek, agle 200 units (101 se 300) 5 rupaye, aur 300 ke baad har unit 8 rupaye. 350 units ke liye slider follow karo: pehli do seedhiyaan jhooth, isliye `else` teeno hisse jodta hai.

| Units | Kaunsa paaya chala | Bill |
|---|---|---|
| 80 | `<= 100` | 80 × 3 = 240 |
| 100 | `<= 100` | 300 |
| 101 | `<= 300` | 300 + 1 × 5 = 305 |
| 300 | `<= 300` | 300 + 200 × 5 = 1300 |
| 350 | else | 1300 + 50 × 8 = 1700 |

100, 101 aur 300 wali rows siron ki hain. Agar doosra paaya `units < 300` likha hota, to 300 else me girta aur phir bhi 1300 + 0 × 8 = 1300 deta, par 300 galat band me hota. Yahan jawab kismat se match ho gaya; doosre sawaalon me nahi hoga.
