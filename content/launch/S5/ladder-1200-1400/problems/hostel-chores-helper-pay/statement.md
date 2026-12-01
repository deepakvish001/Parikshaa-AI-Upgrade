Before the hostel day at a college in Roorkee, the warden, Negi sir, has `n` chores: carrying mattresses, shifting cupboards, painting the gate, fixing tube lights. Chore `i` needs a helper of **strength at least `r[i]`**, and it **pays `p[i]` rupees**.

`m` students have offered to help. Student `j` has strength `s[j]`. Each student does **at most one** chore, and each chore is done by **at most one** student. A student may do any chore whose need is at most his strength; some students may get no chore, and some chores may stay undone.

Negi sir wants the students to earn as much as possible. **Print the largest total pay.**

If no student is strong enough for any chore, print `0`. Write the function `bestPay(r, p, s)` (in Python and C: `best_pay`). There can be `4 · 10^4` chores and `4 · 10^4` students, so letting every student look through all the chores is too slow, and the total can pass `2^31`: use 64-bit integers.
