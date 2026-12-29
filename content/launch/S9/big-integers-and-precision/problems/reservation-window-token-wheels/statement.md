**Find what the wheels of a counter show after the button is pressed `k` times.** `k` can have thousands of digits.

- There are `n` wheels in a row. Wheel `i`, counted from the left, shows a number from `0` to `size[i] - 1`. The wheels may have **different sizes**.
- One press adds 1 to the rightmost wheel.
- When a wheel is at `size[i] - 1` and gets 1 more, it goes back to `0` and adds 1 to the wheel on its left.
- A carry that leaves the leftmost wheel is **lost**: the machine just starts over.
- The wheels now show `now`.

Write the function `afterPresses(size, now, k)` (in Python and C: `after_presses`). `k` is given as a whole number in Python and as its decimal digits elsewhere. It returns the `n` wheel values from left to right.
