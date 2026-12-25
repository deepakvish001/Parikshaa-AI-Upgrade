Bus depot par porters bags groups mein bus tak laate hain. Loading clerk ko sabki ek hi sheet chahiye.

**Do functions likho jo kitne bhi arguments le sakein.**
- `joinGroups(...)` ko kitne bhi arrays (groups, shayad ek bhi nahi) milte hain aur wo unke saare numbers ka ek array order mein return karta hai.
- `loadSheet(limit, ...)` ko limit aur phir kitne bhi bag weights **alag alag arguments** ki tarah milte hain (shayad ek bhi nahi). Ye teen numbers ka array return karta hai: kitne bags hain, `limit` tak wale bags ka total weight, aur `limit` se bhaari bags kitne hain.

Program `joinGroups(g1, g2, ...)` call karta hai aur phir jude hue weights ko spread karke `loadSheet(limit, w1, w2, ...)`.
