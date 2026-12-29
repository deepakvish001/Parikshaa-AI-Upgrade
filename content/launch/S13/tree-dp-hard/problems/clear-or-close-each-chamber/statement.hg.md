Mine tree ke har chamber `i` ke liye sabse zyada coal nikalo: jab `i` ko saaf karna zaroori ho, aur jab `i` ko saaf karna mana ho.

- `n` chambers hain. Lift sirf chamber `1` tak jaati hai. `i = 2, ..., n` ke liye chamber `i`, chamber `p_i` ke peeche hai.
- Chamber `i` saaf karne me `c_i` din lagte hain aur `a_i` tonne coal milta hai.
- Koi chamber tabhi saaf ho sakta hai jab wo chamber `1` ho, ya uske aage wala chamber `p_i` bhi saaf ho.
- Team ek baar me ek hi chamber me kaam karti hai aur uske paas kul `D` din hain. Saare din lagana zaroori nahi.

Har chamber `i` ke liye alag se:

- **`i` ke saath:** chamber `i` saaf karna hi hai to sabse zyada coal. Agar ye `D` din me mumkin nahi, to jawab `-1` hai.
- **`i` ke bina:** chamber `i` saaf karna mana hai to sabse zyada coal.

**Har chamber ke dono numbers lautao.**

`withAndWithout(n, D, up, days, coal)` likho (Python aur C me: `with_and_without`) jo `n` pairs de.
