## Problem

**Count the lamps that are on after the three boards.**

```text
Input      Output
2          3
12 2 3 4   10
10 1 5 5
```

With `n` = 12 and boards 2, 3, 4, the lamps 2, 4, 8 and 10 are on after two boards. The third board turns 4 and 8 off and 12 on.

## Understand The Problem

- The order of the boards matters, because the second one only turns lamps off.
- `n` is up to `10^12`, so lamps cannot be visited.
- Answers need 64 bits.

> **Note:** A lamp's final state depends only on which of the three numbers divide it.

## Coming Up With The Solution

### Example 1: overlapping boards

Take `n` = 12, `a` = 1, `b` = 4, `c` = 6. After two boards, 9 lamps are on: all except 4, 8 and 12. The third board flips 6 and 12. Lamp 6 goes off and lamp 12 goes on, so 9 lamps stay on.

**Why this example?** It shows one lamp of the third board that goes off and one that goes on.

### Brute force

Visit every lamp and apply the three rules. That is up to `10^12` steps for one question.

### Optimal

After two boards the lamps on are `n//a - n//L(a,b)`, where `L` is the least common multiple. The third board flips `n//c` lamps. Those that were already on are multiples of `a` and `c` but not of `b`: `n//L(a,c) - n//L(a,b,c)`. They leave the first count and also must not be counted in the second, so subtract them twice.

## Writing The Solution

Read the input, call `lampsOn`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:hostel-lamps-three-switch-boar-run]]

The time complexity is O(log(max(a, b, c))) for one question and the extra space is O(1).

Common mistake: using `a * b` instead of the least common multiple.

**Split the numbers by which conditions they meet, then count each part with division.**
