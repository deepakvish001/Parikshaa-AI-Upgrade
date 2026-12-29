Class `Coach` likho, jo har object ko naya serial number de, **copy ko bhi**, aur uski zindagi print kare.

- `Coach c(seats)` agla serial (1, 2, 3, …) leta hai aur `+#serial seats` print karta hai.
- Copy bhi naya serial leti hai, source ki seats rakhti hai aur `*#new<#old` print karti hai.
- Coach marne par `-#serial` print hota hai. Serial dobara use nahi hota.
- `c.add(k)` `k` seats jodta hai aur chaining deta hai: `c.add(2).add(3)` khud `c` ko badalta hai.
- `c.show()` `#serial=seats` print karta hai.
- Static functions `Coach::made()` aur `Coach::alive()` ab tak use hue serials aur abhi zinda coaches dete hain.

Har print apni line par, jaise `+#1 72`, `*#2<#1`, `#2=80`, `-#2`.

Class ke aas paas ka program coaches ko yard mein rakhta hai, temporaries banata hai, unhe copy karta hai aur by value bhejta hai.
