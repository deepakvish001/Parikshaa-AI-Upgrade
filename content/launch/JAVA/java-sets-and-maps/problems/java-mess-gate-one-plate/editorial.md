## Problem

**How can each gate tell a first visit from a second one, and count the different students?**

```text
Input     Output
4         yes 1
L Ravi    yes 2
L Meena   no 2
L Ravi    yes 1
D Ravi    2 1
```

Ravi and Meena are new at lunch, so the count goes to 1 and then 2. Ravi again is not new. At dinner the memory is empty, so Ravi is new there.

## Understand The Problem

- Every gate object needs its own memory.
- The count is of different names, not of attempts.
- `Ravi` and `ravi` are not equal strings.

> **Note:** the answer of `enter` and the new count are printed together, so the set must be updated before `count` is read.

## Coming Up With The Solution

### Example 1: a second try at dinner

The dinner gate starts empty. Kiran arrives: `add` puts the name in and returns `true`, and the size is 1. Kiran arrives again: the name is already there, so `add` returns `false` and the size stays 1. Then kiran with a small k arrives: a different string, so `add` returns `true` and the size is 2.

**Why this example?** it shows the refusal, the unchanged count and the effect of case.

### Brute force

Keep an `ArrayList` of names and call `contains` before adding. It is correct, but `contains` on a list reads the names one by one. With 20000 different names that is about 200000000 comparisons.

### Optimal

A `HashSet` holds no value twice. It uses the hash code of a string to jump close to the right place, and `equals` to confirm the match, so `add`, `contains` and `size` take about constant time. `add` returns `true` only when the set really grew, which is exactly the answer of `enter`. Make the set a normal field, so every `MessGate` object gets its own set.

## Writing The Solution

Make one `MessGate`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(q).

Common mistake: writing `static` before the set; then both gates share one set, and a student who had lunch is refused at dinner.

**A set answers "have I seen this?", and `add` tells you while it remembers.**
