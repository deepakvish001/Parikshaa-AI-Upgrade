**Find the smallest total cost of clearing the whole tunnel.** The tunnel has `n` metres and `k` kinds of gas, `0` to `k - 1`. `gas[i]` is the sum of `2^g` over kinds `g` at metre `i`: `gas[i] = 5` means kinds `0` and `2`, `gas[i] = 0` clean air.

It is cut into **stretches** of neighbouring metres, each metre in exactly one. One crew clears one stretch, with a mask needing one filter for every gas kind present anywhere in the stretch.

- Clearing one metre with `f` filters costs `price[f]`, where `price[0] ≤ price[1] ≤ ... ≤ price[k]`.
- Each crew also costs `setup` once.

Write `cheapestClearing(n, k, setup, price, gas)` (in Python and C: `cheapest_clearing`) that returns this cost.
