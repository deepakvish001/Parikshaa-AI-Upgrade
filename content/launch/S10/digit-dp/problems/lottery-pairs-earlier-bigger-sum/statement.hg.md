Ek lottery `0, 1, 2, …, N` number wale tickets isi kram me bechti hai. Ticket ka **weight** uske digits ka sum hai.

Tickets ka pair `(x, y)` **upset** kehlata hai agar `x < y` ho par `x` ka weight `y` ke weight se **strictly bada** ho. Matlab pehle bika ticket zyada bhaari hai.

**`0 ≤ x < y ≤ N` wale upset pairs gino**, modulo `1000000007`.

`N` bahut bada ho sakta hai, isliye wo string ke roop me diya jaata hai. Function `countUpsets(n)` likho (Python aur C me: `count_upsets`) jo ginti lautaye.
