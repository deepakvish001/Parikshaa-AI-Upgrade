Tumhare paas typed text ka ek lamba `page` hai. Har query `(a, b, m)` ke liye:

- original tukde me `m + 1` letters hain aur wo page ki position `a` se shuru hota hai;
- copy me `m` letters hain aur wo position `b` se shuru hoti hai.

Positions 1 se shuru hoti hain.

**Har query ke liye original tukde ki wo positions gino jahan ka letter delete karne par theek copy ban jaati hai.** Do alag positions do baar ginti hain, chahe dono se ek hi text bane. Agar koi deletion kaam na kare, to jawab `0` hai.

Function `missedLetter(page, queries)` likho (Python aur C me: `missed_letter`) jo har query ka ek jawab lautaye.
