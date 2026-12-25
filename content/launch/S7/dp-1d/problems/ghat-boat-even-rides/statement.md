Vikram wants to go down the river from ghat `0` to ghat `n` by boat. One ride takes him forward by at least `1` and at most `k` ghats. Each time he gets down at ghat `i`, he pays the landing fee `fee[i]`.

The boatman sells ride tickets only in pairs. So **the number of rides Vikram takes must be even**. He must finish exactly at ghat `n`, and he can never go backwards.

**Find the smallest total landing fee.** If he cannot reach ghat `n` in an even number of rides, the answer is `-1`.

Write the function `cheapestBoat(fee, k)` (in Python and C: `cheapest_boat`), where `fee` holds the fees of ghats `1` to `n`, that returns this total.
