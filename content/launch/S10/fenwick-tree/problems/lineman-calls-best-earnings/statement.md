A lineman gets `n` repair calls in a day, one after another. Call `i` is at pole number `x` and pays `w` rupees. The whole list is known to him in the morning. He may accept or refuse each call, and he must do the accepted calls in the order of the list.

Before his first accepted call he can reach its pole for free. After that he travels from the pole of the **previous accepted call** to the next one. Going towards higher pole numbers costs `u` rupees per pole, going towards lower numbers costs `d` rupees per pole.

**Find the largest total earning: pay of accepted calls minus travel cost.** He may refuse every call, which gives `0`.

Write the function `bestEarnings(n, u, d, calls)` (in Python and C: `best_earnings`).
