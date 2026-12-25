Ek hostel mein `n` rooms hain, har room ka apna bijli meter hai. Warden beech beech mein nayi reading daalta hai aur jaanna chahta hai ki kitne units use hue.

**Function `makeMeter(start)` likho.** Ye ek room ke liye function `read(value)` return karta hai. `start` us room ki pehli reading hai.

- Agar `value` pichhli accepted reading se chhoti nahi hai, to `read` difference return karta hai aur `value` ko pichhli accepted reading ki tarah yaad rakhta hai.
- Agar `value` chhoti hai, to warden ne galat type kiya: `read` `-1` return karta hai aur kuch naya yaad nahi rakhta.

Har room apni reading alag yaad rakhta hai.
