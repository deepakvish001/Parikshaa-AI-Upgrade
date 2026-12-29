`n` developers (number `0` se `n-1`) ki training ka aisa order chuno ki pull requests ke merge days ka sum sabse kam ho.

- Developers **ek baar me ek** train hote hain, bina break, day 0 se. Developer `i` ki training `d_i` din leti hai.
- Developer `i` apne saare mentors ki training ke baad hi shuru ho sakta hai. Mentors bitmask `g_i` hain (bit `j` set matlab developer `j` mentor hai). Mentor ka number hamesha chhota hota hai.
- `m` pull requests hain. Request `t` ke paas reviewers ka bitmask `r_t` aur `need_t` (1 ya 2) hai.
- Wo **us din merge hoti hai jab `r_t` ka `need_t`-va developer training poori karta hai**.

**Mentor niyam maante hue merge days ka sabse chhota sum print karo.**

Function `minTotalDays(d, g, need, r)` likho (Python aur C me: `min_total_days`).
