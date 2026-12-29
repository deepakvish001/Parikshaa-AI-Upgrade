`static <T> int shift(Deque<? extends T> from, Deque<? super T> to, int k)` likho: vehicles ek-ek karke `from` ke **front** se `to` ke **back** par le jao. `k` ke baad ruko, ya `from` khaali ho to pehle. Kitne le gaye wo lautaao.

`AcBus extends Bus`, aur `Bus extends Vehicle`. Vehicle us line mein ja sakta hai jo uski line ka type rakh sake.

| number | line | rakhti hai |
|---|---|---|
| `0` | AC gate | `AcBus` |
| `1` | ordinary gate | `Bus` |
| `2` | AC shed | `AcBus` |
| `3` | bus bay | `Bus` |
| `4` | open ground | `Vehicle` |

Program lines banata hai, aane wali buses jodta hai, aur `shift` sirf allowed pairs par call karta hai, jaise AC shed se open ground.
