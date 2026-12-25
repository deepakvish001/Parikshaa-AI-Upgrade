School lab mein `n` seats hain. Ek seat par zyada se zyada ek microscope kit hoti hai, aur ek kit theek ek jagah par hoti hai.

**Class `LabBench` likho.** Program tumhe `struct Kit { int id; }` deta hai, jo `Kit(id)` se banti hai; `Kit::alive` maujood kits ginta hai. Tumhari class ye deti hai:

- `LabBench(int n)`: seats `1` se `n`, sab khaali.
- `void give(int seat, int id)`: seat par nayi kit. Wahan jo kit thi wo destroy ho jaati hai.
- `void shift(int from, int to)`: `from` ki kit `to` par jaati hai; `to` ki purani kit destroy hoti hai. **Agar `from` khaali hai ya `from == to`, to kuch nahi hota.**
- `std::unique_ptr<Kit> takeOut(int seat)`: kit caller ko de deta hai aur seat khaali chhodta hai. Khaali seat khaali pointer deti hai.
- `int at(int seat) const`: wahan ki kit ki id, ya `-1`.
