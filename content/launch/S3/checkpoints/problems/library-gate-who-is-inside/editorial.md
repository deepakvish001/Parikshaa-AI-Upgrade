## Problem

**Find the students who swiped an odd number of times, in dictionary order.**

```text
Input                        Output
5                            3
ravi meena ravi kabir isha   isha kabir meena
```

Ravi appears twice and has left. Isha, Kabir and Meena appear once each, so they are inside, printed in dictionary order.

## Understand The Problem

- A swipe only gives a name.
- The first swipe means in, the second means out, and so on.
- The answer must be sorted.

> **Note:** Only the parity of each name's swipes matters.

## Coming Up With The Solution

### Example 1: one student who comes back

Take the swipes bina, arun, bina, bina. The set becomes {bina}, then {arun, bina}, then {arun}, then {arun, bina}. The answer is arun and bina.

**Why this example?** A third swipe shows that a student who left can come back.

### Brute force

Count every name by scanning the whole list again. With 100000 different names that is ten billion comparisons.

### Optimal

Keep a set of the names inside. For each swipe, remove the name if it is there, else add it. At the end sort the set and print it.

## Writing The Solution

Read the input, call `stillInside`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:library-gate-who-is-inside-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: printing names in the order of the set in a language where a set has no order.

**A set is the natural tool for a switch that flips on each event.**
