`n` fishing boats went out, numbered `1` to `n`. One of them has the harbour's lost buoy on board. The harbour master wants to find which one.

He calls boats by radio, one at a time. A call to boat `k` costs `f[k]` rupees, and the answer is one of three:

- "It is with us." The search ends.
- "It is with a boat whose number is smaller than mine."
- "It is with a boat whose number is larger than mine."

The answers are always true. The search ends **only when the boat with the buoy is called**, and that last call is paid too.

**Find the smallest amount of money that is surely enough, whichever boat has the buoy.** The master picks each next boat after hearing the earlier answers.

Write the function `worstFee(f)` (in Python and C: `worst_fee`) that returns it.
