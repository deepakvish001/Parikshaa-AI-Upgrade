Ek bus depot mein khadi gaadiyon ki paanch lines hain. Har line ka ek type hai:

| number | line | kya rakhti hai |
|---|---|---|
| `0` | AC gate | `AcBus` |
| `1` | ordinary gate | `Bus` |
| `2` | AC shed | `AcBus` |
| `3` | bus bay | `Bus` |
| `4` | open ground | `Vehicle` |

`AcBus extends Bus`, aur `Bus extends Vehicle`. Gaadi us line mein ja sakti hai jo uski line ka type rakh sake.

**Generic method `shift` likho:**

`static <T> int shift(Deque<? extends T> from, Deque<? super T> to, int k)`

Ye `from` ke **aage** se ek ek gaadi uthata hai aur use `to` ke **peeche** lagata hai. Ye `k` gaadiyon ke baad rukta hai, ya pehle hi agar `from` khaali ho jaaye. Return karta hai ki kitni gaadiyan shift hui.

Program paanchon lines banata hai, aane wali buses jodta hai, aur sirf allowed pairs ke liye `shift` call karta hai, jaise AC shed se open ground.
