Walkie-talkie pairs ke liye class `Actor` likho, rule: **agar A ka partner B hai, to B ka partner A hai**, aur koi khud ka partner nahi. `n` actors hain, `1` se `n`; shuru mein kisi ka partner nahi.

- `new Actor(int id)`, `int id()`.
- `Actor partner()`: partner, ya `null`.
- `void pair(Actor other)`: dono partners banein. Dono ke purane partners akele reh jaate hain. `other` yahi actor ho to kuch nahi.
- `void leave()`: yeh actor aur partner (ho to), dono akele.
- `boolean speak()`: partner ek message sunta hai. Partner na ho to `false`.
- `int heard()`: is actor ne ab tak kitne messages sune.

Class ke aas paas ka program likha hua hai.
