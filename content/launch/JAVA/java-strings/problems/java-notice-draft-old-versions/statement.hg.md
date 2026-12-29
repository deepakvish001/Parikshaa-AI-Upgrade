Ek edit lagakar purane notice draft se naya draft banao. Har purana draft rakha jaata hai.

**`static String edit(String draft, String op, String x, String y)` likho.** Ye `draft` se bana naya draft return karta hai:
- `up`: saare letters bade
- `low`: saare letters chhote
- `add`: word `x` ant mein jodo
- `swap`: character `x` ke barabar **har** character ko character `y` se badlo

`up` aur `low` mein `x` aur `y` dono `-` hain; `add` mein sirf `y` `-` hai.

Program draft number `0` (pehla notice) aur har edit ke baad ek naya draft rakhta hai. Command `show v` draft number `v` print karti hai; uske liye tumhara function call nahi hota.
