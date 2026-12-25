Ek dukaan shelf par zyada se zyada `k` alag items rakhti hai. Shelf **front** (pehle hatega) se **back** (sabse safe) tak ek line hai.

**Class `Shelf` likho.** `Shelf(k)` ek khaali shelf banata hai.
- `sold(item)`: item shelf par ho to back par chala jaata hai. Na ho to back par jud jaata hai; agar ab shelf par `k` se zyada items hain, to front wala hata diya jaata hai.
- `complaint(item)`: item shelf par ho to front par aa jaata hai. Na ho to kuch nahi hota.
- `items()`: front se back tak items ki list return karta hai.

Input padhne aur tumhari class ko call karne wala code likha hua hai.
