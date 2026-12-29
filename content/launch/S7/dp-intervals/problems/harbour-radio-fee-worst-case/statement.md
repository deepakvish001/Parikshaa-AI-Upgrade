Find the least money that is surely enough to locate a hidden number when every guess has its own price.

`n` boats are numbered `1` to `n`, and one of them carries a lost buoy. You call boats one at a time. A call to boat `k` costs `f[k]` rupees, and the answer is one of three:

- "It is with us." The search ends.
- "It is with a boat whose number is smaller than mine."
- "It is with a boat whose number is larger than mine."

The answers are always true. The search ends **only when the boat with the buoy is called**, and that last call is paid too. You pick each next boat after hearing the earlier answers.

**Return the smallest amount of money that is surely enough, whichever boat has the buoy.**

Write the function `worstFee(f)` (in Python and C: `worst_fee`) that returns it.
