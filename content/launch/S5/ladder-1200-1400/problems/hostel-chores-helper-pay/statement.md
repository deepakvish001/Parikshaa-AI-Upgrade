There are `n` chores and `m` students. Chore `i` needs **strength at least `r[i]`** and **pays `p[i]` rupees**. Student `j` has strength `s[j]`.

Each student does **at most one** chore, and each chore is done by **at most one** student. A student may do any chore whose need is at most their strength. Some students and some chores may be left over.

**Print the largest total pay the students can earn** (`0` if no student is strong enough for any chore).

Write the function `bestPay(r, p, s)` (in Python and C: `best_pay`). There can be `4 · 10^4` chores and `4 · 10^4` students, so letting every student look through all the chores is too slow. The total can pass `2^31`: use 64-bit integers.
