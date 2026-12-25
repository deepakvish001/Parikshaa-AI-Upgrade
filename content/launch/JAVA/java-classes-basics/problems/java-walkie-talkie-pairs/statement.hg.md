Ek film set par `1` se `n` tak numbered `n` crew members walkie-talkie pairs mein kaam karte hain. Rule: **agar A ka partner B hai, to B ka partner A hai**, aur koi khud ka partner nahi. Shuru mein kisi ka partner nahi hai.

**Class `Actor` likho.**

- `new Actor(int id)`, `int id()`.
- `Actor partner()`: partner, ya `null`.
- `void pair(Actor other)`: dono partners ban jaate hain. Dono mein se kisi ka bhi purana partner akela reh jaata hai. Agar `other` yahi actor hai to kuch mat karo.
- `void leave()`: ye actor aur uska partner, agar hai, dono akele ho jaate hain.
- `boolean speak()`: partner ek message sunta hai. Partner na ho to `false` return karo.
- `int heard()`: is actor ne kul kitne messages sune.

Class ke aas paas ka program likha hua hai.
