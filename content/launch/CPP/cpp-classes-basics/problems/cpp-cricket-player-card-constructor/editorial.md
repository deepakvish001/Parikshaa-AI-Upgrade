## Problem

**Which class builds a valid player card from either a fresh start or an old record?**

```text
Input             Output
2 1               asha 7 1 30
1 asha 7          ravi 0 0 0
2 ravi 120 0 45
1 30
```

Asha starts at zero and gains one match and 30 runs. Ravi's jersey 120 becomes 0, and since he has 0 matches his runs become 0 too.

## Understand The Problem

- Line kind `1` calls the two-argument constructor, kind `2` the four-argument one.
- Both rules apply at the moment the card is made, not only when it is printed.

> **Note:** with zero matches the runs are dropped before any later match is added.

## Coming Up With The Solution

### Example 1: an old record that cannot be true

A card gets `("kiran", -3, 0, 20)`. The jersey is outside 1 to 99, so 0 is stored. Matches are 0, so runs are stored as 0, not 20. A match of 4 then gives 1 match and 4 runs.

**Why this example?** a card that kept 20 would now show 24, which shows the rule must act in the constructor.

### Brute force

Store the inputs and all later scores, then fix and add everything while printing. It needs memory for every score and spreads the rules over the program.

### Optimal

Write one constructor that sets all four members in its initialiser list, with the two conditions there. The two-argument constructor delegates to it with `0, 0`, so the rules are written once. `play` only adds, and `line` is `const` because it changes nothing.

## Writing The Solution

Make one `PlayerCard`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n + q) and the extra space is O(n).

Common mistake: checking only the upper limit of the jersey, so negative numbers get through.

**A constructor should leave the object already correct.**
