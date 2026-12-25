Ek railway station par ticket windows hain. Ek window ki line mein zyada se zyada `cap` log aate hain, aur har ek ka token number hai.

**Class `WindowQueue` likho**, jo `WindowQueue q(cap)` se banti hai:
- `int joinBack(int t)`: `t` peeche khada hota hai. `1` return karo, ya line full ho to `0` (tab `t` chala jaata hai).
- `int joinFront(int t)`: urgent passenger aage khada hota hai, line full ho tab bhi. Agar full thi to sabse peeche wala bahar ho jaata hai, aur uska token return hota hai. Warna `-1`.
- `int serve()`: aage wale ko hatao aur uska token return karo, ya line khali ho to `-1`.
- `int giveUp()`: peeche wale ko hatao aur uska token return karo, ya line khali ho to `-1`.
- `int size() const`: line mein kitne log hain.

Do windows hain, har ek ki apni line. Class ke aas paas ka program use call karta hai aur har result aur uske baad ka size print karta hai.
