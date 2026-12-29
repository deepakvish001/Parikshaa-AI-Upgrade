**Find the smallest number of melts that gives exactly `x` kesar, `y` pista and `z` chocolate pedas, and one such order of melts, or say it is impossible.** Any shortest order is accepted.

- At the start there are `a` kesar, `b` pista and `c` chocolate pedas, with `a + b + c = x + y + z`.
- In one **melt** you take 1 peda each of **two different** flavours and make **2 pedas of the third** flavour from them.
- Name each melt by the flavour it **makes**: `K`, `P` or `C`.

Write the function `meltPlan(a, b, c, x, y, z)` (in Python and C: `melt_plan`) that returns the string of letters.
