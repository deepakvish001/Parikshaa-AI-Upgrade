Aisi class likho jo bus stand par har city ki alag passenger queue sambhale.

**Class `Depot` likho.** `Depot(h)` bina kisi passenger ke shuru hota hai.
- `join(city, name)`: passenger us city ki queue ke peeche khada hota hai.
- `urgent(city, name)`: passenger front par khada hota hai.
- `board(city, k)`: front se zyada se zyada `k` passengers chadhte hain. Unke naam usi order me return karo (koi na ho to khaali list).
- `merge(a, b)`: `a` ki bus cancel ho gayi. Uski poori queue usi order me `b` ki queue ke peeche jaati hai. `a` aur `b` same hon to kuch nahi badalta.
- `waiting(city)`: us city ke liye kitne intezaar kar rahe hain.
- `recent()`: aakhri `h` chadhne wale passengers ke naam, purane pehle.
- `top()`: ab tak sabse zyada passengers jis city ke chadhe, `(city, count)` ki tarah; barabar hon to dictionary order me pehle aane wali city. Koi na chadha ho to `None`.
- `cities()`: kitni cities me kam se kam ek passenger intezaar kar raha hai.

Input padhne aur tumhari class ko call karne wala code likha hua hai.
