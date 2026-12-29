`n` students ki heights micrometre me hain (1 millimetre me 1000 micrometres, yaani 1.65 metre 1650000 dikhta hai). Badhte order me sort karke 1 se number do; **lower median** position `(n + 1) / 2` wala hai, neeche round karke (even `n` me chhota wala beech). Height `h` wala student middle row me jaata hai agar `|h - m| ≤ d`, jahan `m` lower median hai. Theek `d` door **ginta hai**, aur median student bhi.

**Har wing ke liye lower median aur middle row ke students ki ginti print karo.**

Do functions likho:

- `lowerMedian(a)` (Python aur C me: `lower_median`; C me `n` bhi) **random pivot** wale **quickselect** se lower median lautaaye. Ye `a` ka order badal sakta hai.
- `countWithin(a, m, d)` (Python aur C me: `count_within`; C me `n` bhi) lautaaye kitni heights `m` se zyada se zyada `d` door hain.

Kuch wings sorted, ulti, sabse lamba pehle phir sorted, ya sab barabar hain. Quickselect sab par tez rehna chahiye.
