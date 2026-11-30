School ke computer lab me Ms. Thomas apni class ko ek chhota sa raaz batati hain: keyboard computer ko letters nahi bhejta. Wo **numbers** bhejta hai. Har key ka ek code hota hai, aur computer wahi code rakhta hai.

Unke students ek-ek karke `t` keys dabate hain. Har key ke liye lab ki screen par do cheezein dikhni chahiye: character ka **code**, aur agar character letter hai to alphabet me uski **position**.

**Har key ke liye uska code aur alphabet position print karo, ya `-` agar wo letter nahi hai.**

Position 1 se ginti hoti hai: `a` aur `A` 1 hain, `b` aur `B` 2, aur aise hi `z` aur `Z` tak, jo 26 hain. Capital letter aur uske small letter ki position wahi hai par code alag hai.

Do chhote functions likho:

- `codeOf(c)` character `c` ka code lautata hai;
- `alphabetPosition(c)` `c` ki position (1 se 26) lautata hai agar wo letter hai, aur 0 agar nahi.

Inke aas-paas ka program keys padhta hai aur har key ki ek line print karta hai. Jab `alphabetPosition` 0 lautata hai, to wo `-` print karta hai.
