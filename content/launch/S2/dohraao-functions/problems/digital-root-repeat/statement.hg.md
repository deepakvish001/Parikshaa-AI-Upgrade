**`t` ticket numbers me har ek ke liye aakhri digit aur rounds ki ginti print karo.**

`n` ke digits jodo; sum me do ya zyada digits hon to phir jodo, jab tak **ek digit** na bache. Har jodna ek **round** hai. `9875` → 29 → 11 → 2 se digit 2, 3 rounds me. Ticket 7 se 0 rounds me 7.

Do functions likho:

- `digitSum(n)` `n` ke digits ka sum return karta hai;
- `solve(n)` ek digit bachne tak `digitSum` call karta hai, aur digit aur rounds ki ginti print karta hai.

Numbers 10^18 tak ho sakte hain, to C++ me `long long`, Java me `long`.
