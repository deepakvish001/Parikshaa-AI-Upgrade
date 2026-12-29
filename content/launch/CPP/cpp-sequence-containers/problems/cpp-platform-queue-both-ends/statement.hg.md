Class `WindowQueue` likho: ticket window ki line, zyada se zyada `cap` log, har ek ka token number. `WindowQueue q(cap)` se banti hai.

- `int joinBack(int t)`: `t` peechhe khada ho. `1` lautaao, ya line bhari ho to `0` (`t` chala jaata hai).
- `int joinFront(int t)`: urgent passenger aage khada ho, line bhari ho tab bhi. Bhari thi to peechhe wala bahar aur uska token lautaao; warna `-1`.
- `int serve()`: aage wale ko hata kar token lautaao, khaali ho to `-1`.
- `int giveUp()`: peechhe wale ko hata kar token lautaao, khaali ho to `-1`.
- `int size() const`: line mein kitne log.

Do windows hain, apni-apni line. Program har result aur uske baad size print karta hai.
