Railway yard har coach object par ek naya serial number paint karta hai, copy par bhi. **Class `Coach` likho.**

- `Coach c(seats)` agla serial (1, 2, 3, …) leta hai aur `+#serial seats` print karta hai.
- Copy bhi naya serial leti hai, source ki seats rakhti hai aur `*#new<#old` print karti hai.
- Coach marte waqt `-#serial` print karta hai. Serial dobara kabhi use nahi hota.
- `c.add(k)` `k` seats jodta hai aur calls ko chain karne deta hai: `c.add(2).add(3)` khud `c` ko badalta hai.
- `c.show()` `#serial=seats` print karta hai.
- Static functions `Coach::made()` aur `Coach::alive()` ab tak use hue serials aur abhi zinda coaches batate hain.

Har print apni alag line mein hai, jaise `+#1 72`, `*#2<#1`, `#2=80`, `-#2`.

Class ke aas paas ka program likha hua hai. Wo coaches ko yard mein rakhta hai, temporaries banata hai, copy karta hai aur by value pass karta hai.
