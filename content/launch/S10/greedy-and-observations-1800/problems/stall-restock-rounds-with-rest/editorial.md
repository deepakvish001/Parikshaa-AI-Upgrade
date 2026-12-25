## Problem

**Find the fewest rounds to deliver all crates when a stall cannot be served twice in a row.**

```text
Input     Output
4 3       6
3 3 3 3
```

Four stalls need 3 crates each. In 5 rounds all of them would need rounds 1, 3 and 5, and a round holds only 3, so the answer is 6.

## Understand The Problem

- One round serves at most `k` different stalls.
- A stall gets at most one crate in two neighbouring rounds.
- Rounds may be left partly empty.

> **Note:** The two simple bounds are not always enough.

## Coming Up With The Solution

### Example 1: the total decides

Take `k = 2` and needs 2, 2, 2, 2, 2. The total is 10, so at least 5 rounds. The largest need is 2, so only 3 rounds from that side. Five rounds work.

**Why this example?** It shows that either bound can be the larger one.

### Brute force

Search round by round over what each stall still needs. It grows exponentially, so it is only for tiny inputs.

### Optimal

Let `M` be the largest need. That stall alone takes `2M - 1` rounds, and the total takes `ceil(sum / k)`. Call the larger one `T`. When `T = 2M - 1`, every stall of size `M` must sit in rounds 1, 3, 5 and so on, and round 1 holds only `k`. So more than `k` such stalls force `T + 1`. Otherwise `T` is enough: make `k` rows, list the odd rounds and then the even rounds of each row, and lay the stalls, largest first, into this list without breaks. No stall gets two neighbouring rounds or two places in one round.

## Writing The Solution

Read the input, call `fewestRounds`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:stall-restock-rounds-with-rest-run]]

The time complexity is O(n) and the extra space is O(1).

Common mistake: returning only the two bounds, or adding 1 even when the total already gives more rounds.

**After writing the bounds, test with a brute where they are tight.**
