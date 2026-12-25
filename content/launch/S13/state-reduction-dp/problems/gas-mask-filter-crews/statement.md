A mine tunnel is `n` metres long. There are `k` kinds of gas, numbered `0` to `k - 1`, and each metre can hold any of them. The number `gas[i]` tells what metre `i` holds: it is the sum of `2^g` over all kinds `g` present there. So `gas[i] = 5` means kinds `0` and `2`, and `gas[i] = 0` means clean air.

The tunnel is cut into one or more **stretches** of neighbouring metres, and every metre lies in exactly one stretch. One crew clears one stretch. All its members wear the same mask for the whole stretch, and the mask needs one filter for every kind of gas that is present anywhere in the stretch.

- Clearing one metre with a mask of `f` filters costs `price[f]`. More filters never cost less: `price[0] ≤ price[1] ≤ ... ≤ price[k]`.
- Each crew also costs `setup` once.

**Find the smallest total cost of clearing the whole tunnel.**

Write the function `cheapestClearing(n, k, setup, price, gas)` (in Python and C: `cheapest_clearing`) that returns this cost.
