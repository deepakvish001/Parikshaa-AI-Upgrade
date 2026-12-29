Text me wo jagah gino jahan letter sets wala pattern zyada se zyada `k` mismatch ke saath match karta hai.

- **Rule** me `m` positions hain. Har ek par **expected** letters likhe hain: `ae` matlab `a` ya `e`.
- Text `s` ke `m` padosi letters ki har window dekho.
- **Slip** window ki wo position hai jiska letter rule ki usi position ke letters me nahi.
- Window **suspicious** hai agar usme zyada se zyada `k` slips hain.

**Suspicious windows gino, aur batao pehli kahan se shuru hoti hai.** `s` ki positions 1 se numbered hain. Koi na ho to dono numbers 0 hain.

Function `findScams(k, rule, s)` likho (Python aur C me: `find_scams`) jo ginti aur start lautaye.
