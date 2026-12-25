Ek hospital mein ek hi doctor hai. Koi asli ghadi use nahi hoti: time minutes ka ek number hai jise sirf commands aage badhati hain.

**Class `Doctor` likho.** `using Done = tuple<long long, int, long long>;` mein (khatam hone ka time, patient id, wait ke minutes) hote hain. `enum class State { Idle, Busy };` tumhare use ke liye hai.

- `void arrive(long long t, int id, int urgency, int minutes)`: patient time `t` par aata hai aur use doctor ke saath `minutes` chahiye. Khaali baitha doctor turant shuru karta hai.
- `optional<Done> advance(long long upto)`: agar chalti visit `upto` par ya usse pehle khatam hoti hai, to use khatam karke lautaao. Warna `nullopt`. Agla patient **usi pal** shuru hota hai jab visit khatam hui.
- `int waiting() const`: jo patients aa chuke hain par shuru nahi hue.

Agla patient wo hai jiski urgency sabse zyada ho (`3`, `1` se aage); barabar mein jo pehle aaya. Visit beech mein kabhi nahi rukti. Program time `t` par `arrive` call karne **se pehle** `advance(t)` tab tak call karta hai jab tak `nullopt` na mile. Isliye `t` par khatam hone wali visit `t` par aane wale patient ke bina agla patient chunti hai.
