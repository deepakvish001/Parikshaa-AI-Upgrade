Class `LabBench` likho, jahan ek seat par zyada se zyada ek microscope kit ho aur kit theek ek jagah ho.

Diya hua: `struct Kit { int id; }`, `Kit(id)` se banta hai; `Kit::alive` maujood kits ginta hai.

- `LabBench(int n)`: seats `1` se `n`, sab khaali.
- `void give(int seat, int id)`: seat par nayi kit. Wahan wali destroy.
- `void shift(int from, int to)`: `from` ki kit `to` par; `to` ki purani kit destroy. **`from` khaali ho ya `from == to` ho to kuch nahi hota.**
- `std::unique_ptr<Kit> takeOut(int seat)`: kit caller ko do aur seat khaali karo. Khaali seat par khaali pointer.
- `int at(int seat) const`: wahan wali kit ki id, ya `-1`.
