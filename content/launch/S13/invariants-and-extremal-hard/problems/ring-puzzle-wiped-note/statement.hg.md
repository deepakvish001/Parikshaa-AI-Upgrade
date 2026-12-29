**`state` se `note` me fit hone wali har state tak ke kam se kam moves ka total batao, modulo `10^9 + 7`.** Puzzle me `n` rings hain, `1` se `n` tak, har ek on (`1`) ya off (`0`). Ek move ek ring badalta hai:

- ring `1` kabhi bhi badal sakte ho;
- ring `i`, jahan `i ≥ 2`, tabhi jab ring `i - 1` on ho aur rings `1, 2, ..., i - 2` sab off hon.

Note `note` me har ring ke liye `0`, `1` ya `?` hai, aur `?` yaani on ya off. State **fit** hoti hai agar wo har non-`?` letter se milti hai.

Har fit state ke liye `state` se us tak moves ki sabse chhoti list gino (`state` khud fit ho to 0 moves). Har state se har doosri state tak ja sakte hain.

`totalMoves(state, note)` likho (Python aur C me: `total_moves`) jo ek puzzle ka total lautaye.
