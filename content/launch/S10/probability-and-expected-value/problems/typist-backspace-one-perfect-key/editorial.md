## Problem

**For each letter, find the expected finishing time if only that letter is always typed right.**

```text
Input      Output
3          9 6 7
50 50 50
```

With chance 50 everywhere the letters take 2, 4 and 6 minutes. Practising the middle one gives 2, 1, 3.

## Understand The Problem

- A mistake at letter `i` leaves `i − 2` letters on the sheet.
- At the first letter a mistake only costs the minute.
- Practice sets one chance to `100`, one position at a time.

> **Note:** Changing letter j changes the time of j and of every later letter.

## Coming Up With The Solution

### Example 1: two letters at 50 percent

The first letter takes 2 minutes on average. For the second, half of the attempts fail and empty the sheet. So t = 1 + 0.5·(2 + t), which gives t = 4. The line takes 6 minutes.

**Why this example?** It shows how a mistake brings the earlier time back into the later one.

### Brute force

Solve the equations for each j again. Even a direct recount per j costs n² = 6.4 billion steps.

### Optimal

From i−1 letters we pay 1 minute. On failure we pay t[i−1] to get back and then t[i] again. So t[i] = (1 + (1−p)·t[i−1]) / p, a function of the form u + v·x. From the back, keep A and B with "time of all letters from i on = A + B·x". The next step is A' = A + (1+B)·u and B' = (1+B)·v. For position j the answer is the sum before j, plus 1, plus A + B·1 of the letters after it.

## Writing The Solution

Read the input, call `timesWithPractice`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:typist-backspace-one-perfect-k-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: subtracting t[j] from the total and adding 1. The later letters depend on t[j] too.

**When each step is linear in the previous one, the whole tail is one linear function.**
