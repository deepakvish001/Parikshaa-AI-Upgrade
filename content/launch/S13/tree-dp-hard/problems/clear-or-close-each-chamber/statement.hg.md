`n` chambers wali ek purani coal mine phir se saaf ki jaa rahi hai. Lift sirf chamber `1` tak jaati hai. `i = 2, ..., n` ke liye chamber `i`, chamber `p_i` ke peeche hai.

Chamber `i` saaf karne me `c_i` din lagte hain aur `a_i` tonne coal milta hai. Koi chamber tabhi saaf ho sakta hai jab wo chamber `1` ho ya uske aage wala chamber `p_i` bhi saaf ho. Team ek baar me ek hi chamber me kaam karti hai aur uske paas kul `D` din hain. Saare din lagana zaroori nahi.

Owner har chamber `i` ke baare me alag se poochta hai:

- **`i` ke saath:** agar chamber `i` saaf karna hi hai, to sabse zyada kitna coal milega? Agar ye `D` din me mumkin nahi, to jawab `-1` hai.
- **`i` ke bina:** agar chamber `i` saaf karna mana hai, to sabse zyada kitna coal milega?

**Har chamber ke liye dono numbers nikalo.**

Function `withAndWithout(n, D, up, days, coal)` likho (Python aur C me: `with_and_without`) jo `n` pairs de.
