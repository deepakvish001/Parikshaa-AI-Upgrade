**Lagataar tokens ke beech ki `n - 1` walks ke total steps batao.**

- Alag numbers wale tokens `a[1], a[2], ..., a[n]` order me aate hain aur tree jaise board par lagte hain.
- Pehla token upar lagta hai. Har agla upar se shuru karta hai: wahan ke token se chhota ho to left, warna right, jab tak khaali jagah na mile.
- Token lagakar helper uske paas rehta hai. Agle ke liye wo pichhle token se naye token tak **tree ke links ke saath** chalta hai, har link ek step.
- Walk naya token lagne ke baad wale tree me naapi jaati hai.

`totalWalk(n, a)` likho (Python aur C me: `total_walk`) jo total lautaye.
