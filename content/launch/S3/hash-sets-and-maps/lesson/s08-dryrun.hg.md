Hum chaining wala apna chhota hash set chalate hain: 4 buckets, `bucket = key % buckets`, nayi key apni chain ke ant me. Demo ke liye table tab double hota hai jab size buckets ka 1.5 guna ho jaaye, to 6th key rehash karwati hai. (Asli libraries 1.0 ya 0.75 use karti hain; 1.5 tasveer chhoti rakhta hai.)

| Key | 12 | 7 | 5 | 16 | 9 | 15 |
|---|---|---|---|---|---|---|
| key % 4 | 0 | 3 | 1 | 0 | 1 | 3 |
| key % 8 | 4 | 7 | 5 | 0 | 1 | 7 |

Rehash se pehle buckets 0, 1 aur 3 me se har ek me 2 keys hain aur bucket 2 khaali hai. Uske baad sirf bucket 7 me 2 keys hain, aur 9 dhoondhna 2 checks se 1 par aa jaata hai. Ek miss, jaise 4, sirf apna bucket check karta hai.
