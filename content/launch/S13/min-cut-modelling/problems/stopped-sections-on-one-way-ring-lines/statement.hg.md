**`q` budgets `x` me se har ek ke liye wo ordered pairs `(a, b)`, `a ≠ b`, gino jinka price zyada se zyada `x` hai.**

Metro me `n` stops aur `m` ring lines hain. Line `i` ki stop list `s_1, s_2, ..., s_k` hai; trains `s_1` se `s_2`, `s_3`, aise aur `s_k` se wapas `s_1` jaati hain, **sirf isi direction me**. Har step ek **section** hai, to line me `k` sections. Stop list me dobara aa sakta hai, par lagaataar stops alag hain. Kisi bhi stop par line badal sakte hain. Same stops ke beech do lines alag sections hain.

Line `i` ka ek section band karne ka kharch `w_i`; baaki chalte rehte hain. `(a, b)` ka **price** wo sabse chhota kul kharch hai jiske baad `a` se `b` koi na ja sake (pehle se namumkin ho to `0`). `(a, b)` aur `(b, a)` alag gine jaate hain.

`countCheapPairs(n, lines, budgets)` likho (Python aur C me: `count_cheap_pairs`) jo `q` counts lautaye.
