Lottery tickets `0, 1, 2, …, N` hain. Unke wo pairs gino jahan chhote number ka digit sum bada ho.

- Number ka **weight** uske digits ka sum hai.
- Pair `(x, y)` **upset** hai agar `x < y` ho par `x` ka weight `y` ke weight se **strictly bada** ho.

**`0 ≤ x < y ≤ N` wale upset pairs gino**, modulo `1000000007`.

`N` bahut bada ho sakta hai, isliye string me diya jaata hai. Function `countUpsets(n)` likho (Python aur C me: `count_upsets`) jo ginti lautaye.
