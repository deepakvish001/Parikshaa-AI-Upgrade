Ek chhote railway station par do ticket windows hain, `1` aur `2`. Har window ki apni passengers ki line hai. Naya passenger **peeche** judta hai, aur window **aage wale** ko serve karti hai.

**Ek line ke liye class `TicketLine` likho**, in methods ke saath:

- `void join(String name)` passenger ko peeche jodta hai.
- `String serve()` aage wale passenger ko hata kar naam return karta hai, ya line khaali ho to `"-"`.
- `String front()` aage wale ka naam bina hataye return karta hai, ya `"-"`.
- `String skip()` aage wale passenger ko (jiske paas paise taiyaar nahi) peeche bhejta hai aur naam return karta hai, ya `"-"`.
- `int closeInto(TicketLine other)` ye window band karta hai: iske saare passengers **apna order rakhte hue** `other` ke peeche chale jaate hain. Kitne gaye, wo return karta hai.
- `String listing()` aage se peeche tak naam ek ek space ke saath return karta hai, ya `"-"`.

Class ke aas paas ka program likha hua hai. Band window par baad mein naye passengers aa sakte hain.
