## Problem

**Choose `m` ambulances so that `p` patients are moved in the fewest minutes.**

```text
Input    Output
3 2 20   14
4 10
3 6
1 1
```

With `14` minutes the values are `4`, `6` and `14`, and the two largest add to `20`. With `13` minutes they add to only `19`.

## Understand The Problem

- A trip counts only when it is complete, so ambulance `i` moves `c_i × floor(T / t_i)` patients in `T` minutes.
- The team is chosen once, but the best team depends on how long the work lasts.
- The answer can reach `10^15`.

> **Note:** You do not need to know the team in advance. Fix the time first, and the best team is clear.

## Coming Up With The Solution

### Example 1: the best ambulance changes with time

One driver can take an ambulance with `c = 5, t = 9` or one with `c = 1, t = 2`. To move 4 patients, the small one needs 8 minutes, and the big one needs 9. To move 100 patients, the big one needs 180 minutes and the small one 200.

**Why this example?** No single ranking of the ambulances is right for every `p`.

### Brute force

Try each minute and each set of `m` ambulances. This is possible only for tiny inputs.

### Optimal

If `T` minutes are enough, then more minutes are enough too. So binary search on `T`. For a fixed `T`, compute the value of each ambulance, sort, and add the `m` largest. The answer is at most `p` times the shortest trip, since that one ambulance alone would finish by then. Use 64 bits, and cap each value at `p` to stay safe.

## Writing The Solution

Read the input, call `fewestMinutes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:moving-patients-with-few-drive-run]]

The time complexity is O(n log n · log(p · min t)) and the extra space is O(n).

Common mistake: picking the `m` ambulances with the most patients per minute before the search.

**When a choice depends on the answer, guess the answer first and then choose.**
