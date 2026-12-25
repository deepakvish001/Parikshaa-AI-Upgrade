## Problem

**Count the pairs of start and jump that explain all sightings, and give the smallest start.**

```text
Input   Output
12 4    2 5
1 8
3 2
7 2
5 8
```

Subtracting the first sighting gives conditions on `a` alone. Together they say `a` leaves remainder 3 by 6, so `a` is 3 or 9. The starts are 5 and 11.

## Understand The Problem

- `k_i` is the number of ticks before the sighting, `v_i` is the mark seen.
- A pair is fixed by both `s` and `a`.
- The smallest `s` may belong to any of the valid jumps.

> **Note:** Once `a` is known, the first sighting gives exactly one `s`.

## Coming Up With The Solution

### Example 1: a jump that is only half known

On a dial of 8, sightings (0, 3) and (2, 7) give `2a ≡ 4 (mod 8)`, so `a` is 2 or 6. The start is seen at tick 0, so `s = 3` for both: the answer is `2 3`.

**Why this example?** Dividing by the gcd 2 changes the modulus to 4, and two jumps remain.

### Brute force

Try every `a` from 0 to `m − 1`. With `m` near 10^18 that is hopeless.

### Optimal

With `d = k_i − k_1` and `e = v_i − v_1`, solve `a·d ≡ e (mod m)`: it needs `gcd(d, m)` to divide `e`, and then fixes `a` modulo `m/gcd`. Merge these into `a ≡ x (mod L)`; `L` always divides `m`, so there are `m/L` jumps. The start is `v_1 − a·k_1`. Moving `a` by `L` moves it by `L·k_1`, so all starts form one class modulo `gcd(L·k_1, m)`.

## Writing The Solution

Read the input, call `settings`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:clock-hand-unknown-start-and-j-run]]

The time complexity is O(n · log m) and the extra space is O(1).

Common mistake: taking the start of the smallest jump as the smallest start.

**Subtract to remove one unknown, then see what the other unknown still allows.**
