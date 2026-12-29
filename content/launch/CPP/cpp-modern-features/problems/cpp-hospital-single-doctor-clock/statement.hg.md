Class `Doctor` likho, jo ek baar mein ek patient dekhta hai, sabse urgent pehle. Time minutes ka number hai jise sirf commands aage badhati hain.

`using Done = tuple<long long, int, long long>;` mein (finish time, patient id, minutes waited). `enum class State { Idle, Busy };` tumhare use ke liye hai.

- `void arrive(long long t, int id, int urgency, int minutes)`: patient time `t` par aata hai aur use doctor ke saath `minutes` chahiye. Khaali doctor turant shuru karta hai.
- `optional<Done> advance(long long upto)`: current visit `upto` tak ya pehle khatam ho to use finish karke lautaao, warna `nullopt`. Agla patient **usi pal se** shuru hota hai jab visit khatam hui.
- `int waiting() const`: jo aa chuke par shuru nahi hue.

Agla patient sabse zyada urgency wala (`3`, `1` se aage); barabar hon to jo pehle aaya. Visit beech mein nahi rukti.

Program time `t` par `arrive` se **pehle** `advance(t)` tab tak call karta hai jab tak `nullopt` na aaye. To `t` par khatam hone wali visit agla patient `t` par aane wale ke bina chunti hai.
