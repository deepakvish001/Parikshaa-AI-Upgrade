## Problem

**In a street-cricket match, the 2 batters swap ends every time they run a single. The scoring app holds their IDs in `striker` and `nonStriker`. Print the pair before any run, after the first single, and after the second single.**

```text
Input:  12 45
Output: 12 45
        45 12
        12 45
```

The output is 3 lines. The second single swaps the batters back, so line 3 is the same as line 1.

## Understand The Problem

This problem looks easy, and that is why it is useful. It checks one thing: can you write a correct swap, and can you write it twice?

**Input.** One line with 2 whole numbers, the IDs. The starter has already read them into `striker` and `nonStriker` (`non_striker` in Python).

- How big can an ID be? At most 10^6, which is far below the `int` limit of about 2·10^9. We never add or multiply, so `int` is safe.
- Can the 2 IDs be equal? **Yes.** In that case all 3 lines are the same.
- Is there always exactly one pair? **Yes.**

**Output.** 3 lines, each with 2 numbers and a single space:

1. The pair at the start: `x y`.
2. The pair after the first swap: `y x`.
3. The pair after the second swap: `x y` again.

**Process.** Print, swap, print, swap, print. The order matters. If you swap before the first print, line 1 is already wrong.

> **Note:** The statement asks you to really swap the variables, not just print them in a different order. Later problems will use the swapped values for more work, so practise the real swap now.

## Coming Up With The Solution

Let us try a few inputs by hand.

**Example 1:** `12 45` → `12 45`, `45 12`, `12 45`

Why this example? It is the sample. The 2 IDs are different, so a broken swap shows up in line 2.

**Example 2:** `7 7` → `7 7`, `7 7`, `7 7`

Why this example? With equal IDs every swap looks like no swap. Even a wrong swap passes this test. So a test with equal values can never prove your swap is right.

**Example 3:** `1000000 1` → `1000000 1`, `1 1000000`, `1000000 1`

Why this example? It uses the largest and the smallest ID. A swap does not care about size, but it is good to see the extremes work.

**Example 4:** `31 86` with a 2-step swap → `31 86`, `86 86`, `86 86`

Why this example? It shows what the most common mistake prints. Once you have seen `86 86`, you will spot a lost value at once.

We will follow Example 1 in the dry run.

**Observations.**

- A swap undoes itself. Swapping twice gives back the start. This is a handy self-check: if your swap is right, line 3 must equal line 1.
- Line 2 is the only line that shows the swap. Lines 1 and 3 are the same.
- The 2 swaps are the same 3 lines of code. You do not need a new idea for the second one.

### Brute force

The most literal way never changes a box. It just prints the input values in the needed order:

```text
PRINT x, y
PRINT y, x
PRINT x, y
```

This is correct, and it is a good way to check what the output should be. But it does not swap anything. In later chapters the swapped values are used again (for example, to sort 2 numbers), so you need the real swap.

### Optimal

A swap needs a third box. You learnt this in the lesson with 2 glasses and an empty one.

**A wrong turn.** The 2-step swap:

```text
striker ← nonStriker
nonStriker ← striker
```

Try it on `31 86`. After the first line `striker` is 86, and the 31 is gone for ever. The second line copies that 86 back. Both boxes now hold 86. The judge sees `86 86` on line 2 and says Wrong Answer.

**The fix.** Save the value that is about to be lost:

```text
PRINT striker, nonStriker
temp ← striker
striker ← nonStriker
nonStriker ← temp
PRINT striker, nonStriker
temp ← striker
striker ← nonStriker
nonStriker ← temp
PRINT striker, nonStriker
```

The second swap is the same 3 lines. You can use the same `temp` box again. Its old value is not needed any more, so it is safe to overwrite.

> **Note:** In C++ and Java, write `int temp` only the first time. The second time, write just `temp = striker;`. Writing the type again in the same block is a compile error.

**Another wrong turn.** Some learners write the first swap, print line 2, and then print line 2 again as line 3, thinking "the second single is the same as the first". It is the same **action**, but it starts from a different state, so the result is different. Line 3 must be `12 45`, not `45 12`.

## Writing The Solution

The code is 3 prints and 2 swaps of 3 lines each. Check before you submit:

- Is line 1 printed **before** the first swap?
- Does each swap have 3 steps, starting with `temp = striker`?
- Did I declare `temp` only once?
- Did I print exactly 3 lines, with a single space in each?
- Is line 3 the same as line 1 for my sample?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the sample `12 45`.

[[visual:crease-dry-run]]

| Step | striker | nonStriker | temp | printed |
|---|---|---|---|---|
| read | 12 | 45 | – | – |
| print | 12 | 45 | – | `12 45` |
| first swap | 45 | 12 | 12 | – |
| print | 45 | 12 | 12 | `45 12` |
| second swap | 12 | 45 | 45 | – |
| print | 12 | 45 | 45 | `12 45` |

Look at `temp`. It holds 12 after the first swap and 45 after the second. It always holds the value that `striker` had just before that swap.

**What is the time complexity?** O(1). The program does 6 assignments and 3 prints, whatever the IDs are.

**What is the space complexity?** O(1): just one extra box, `temp`, used twice.

**Interesting observations.**

- "Do it twice and you are back at the start" is a test you can use for many operations: swap, reverse, turning a coin over. If doing it twice does not give the start, the operation has a bug.
- Equal inputs hide swap bugs. The judge always adds tests with 2 different values.
- Python can also swap with `a, b = b, a`. It is fine to know, but the 3-step swap works in every language, and interviews often ask for it.

**Common mistakes.**

- The 2-step swap, which makes both boxes equal.
- Forgetting the second swap and printing line 2 twice.
- Swapping before printing line 1.
- Writing `int temp` twice in C++ or Java.

> **Note:** When you are not sure a swap is right, run it twice on paper. If you do not get the start back, look for the line where a value is lost.

**Related problems.** `cycle-four-boxes` uses the same temp idea for 4 boxes in a ring. `sum-in-64-bit` moves on to adding values that can pass the `int` limit.

**Interview follow-up.** Can you swap 2 whole numbers without a `temp`? Yes, with `a = a + b`, `b = a - b`, `a = a - b`. But `a + b` can overflow for big values, so the `temp` swap is the safe answer.

**A correct swap undoes itself: swap twice, and you must be back where you started.**
