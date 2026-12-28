## Problem

**Take a list from a seeded machine, take it again from a new machine with the same seed, and then let the first machine go on.**

```text
Input      Output
1          29 19 21 27
7 4 1 31   29 19 21 27
           18 24 26 7
```

Machine A with seed 7 gives 29 19 21 27. Machine B with seed 7 must give the same four. A still stands after its fourth number, so it gives 18 24 26 7 next.

## Understand The Problem

- `seed` is where the machine starts. It is not one of the random numbers.
- `hi` never comes out: for roll numbers 1 to 30 we write `1` and `31`.
- `more` holds the numbers 5 to 8 of machine A when `k` is 4.

> **Note:** This is why people write down the seed of an experiment. Anyone can run it again and get the same numbers.

## Coming Up With The Solution

### Example 1: a song on two phones

Say a machine with some seed gives 4, 9, 2, 7, 1, 5 and so on, and `k` is 2. First is 4 9. A new machine with that seed starts from the beginning: 4 9 again. The old machine has given two numbers already, so it goes on with 2 7.

**Why this example?** Two phones can play the same song. Starting it on the second phone does not move the song on the first one.

### Brute force

Take `2k` numbers from one machine in one go and cut the list in the middle. The first half answers two questions and the second half is `more`. It is just as fast, but it does not show the machines.

### Optimal

Make machine A and keep it in a variable. Take `first` from it. Make machine B with the same seed and take `again`. Then ask A once more: it remembers its place, so `more` is new. The order of the last two steps does not matter, because A and B are separate.

## Writing The Solution

Read the input, call `duty_lists`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(k) and the extra space is O(k).

Common mistake: Making a new machine for the third list too. A new machine always starts at the beginning, so `more` would only repeat `first`.

**Same seed and same calls give the same numbers; the same machine asked again goes on.**
