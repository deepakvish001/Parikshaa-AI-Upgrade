## Problem

**The Konkan Valley Passenger has 4 coaches, numbered a, b, c and d from the engine. At the last station the engine moves to the other end and the train goes back. Reverse the order with 2 swaps, a with d and b with c, using one `temp`, and print the new order on one line.**

```text
Input:   12 7 30 5
Output:  5 30 7 12
```

The coach that was last, 5, is now first behind the engine. The whole row reads backwards.

## Understand The Problem

In the swap problems so far, 2 boxes changed places. Here we have 4 boxes, and we want the whole row reversed. The question is: can we do it with the same small tool, the swap with a temp?

> **Note:** Reversing means: the first becomes the last, the second becomes the second from the end, and so on. For 4 items, that is exactly 2 pairs that change places.

**Input.** One line with 4 whole numbers, the coach numbers in order from the engine. The starter has read them into `a`, `b`, `c` and `d`.

- What range? **1 to 99.** Small whole numbers, so `int` is fine.
- Can 2 coaches have the same number? **Yes.** The numbers do not have to be different. That matters for testing, as we will see.

**Output.** One line with the 4 numbers in the new order from the engine, with single spaces between them.

**Process.** Reverse the 4 values in the boxes, then print `a b c d`.

```text
READ a, b, c, d           (already done by the starter)
REVERSE the 4 boxes
PRINT a, b, c, d
```

Before we write the reverse step, let us see which box must get which value.

## Coming Up With The Solution

Write the positions and follow each coach.

| Position from engine | Before | After |
|---|---|---|
| 1 (`a`) | 12 | 5 |
| 2 (`b`) | 7 | 30 |
| 3 (`c`) | 30 | 7 |
| 4 (`d`) | 5 | 12 |

The values in positions 1 and 4 changed places. The values in positions 2 and 3 changed places. So the reverse is 2 swaps, and the 2 swaps do not touch the same boxes.

**Example 1:** `12 7 30 5` → `5 30 7 12`

Why this example? It is the sample. All 4 numbers are different, so every mistake in the swaps shows up.

**Example 2:** `5 7 7 5` → `5 7 7 5`

Why this example? It is already the same backwards. Any program, even a wrong one, prints the right answer here. A test like this alone proves nothing.

**Example 3:** `8 3 3 9` → `9 3 3 8`

Why this example? The middle coaches are equal. A program that forgets the middle swap still passes it. Only a test with different middle coaches can catch that bug.

**Example 4:** `11 22 33 44` → `44 33 22 11`

Why this example? 4 different numbers in a clear order, so it is easy to see if the output is really reversed. The hidden anti test uses exactly this.

**Observations.**

- Reversing 4 values is 2 swaps: the outer pair and the inner pair.
- The 2 swaps are independent. The second one would give the same result if we did it first.
- One `temp` is enough. After the first swap, `temp` is free again, so the second swap can reuse it.

### Brute force

The most literal way is to write down the new train place by place. Make 4 new empty places. Place 1 gets the old place 4, place 2 gets the old place 3, place 3 gets the old place 2, place 4 gets the old place 1. Then print the new places.

```text
new[1] ← old[4]
new[2] ← old[3]
new[3] ← old[2]
new[4] ← old[1]
PRINT new[1], new[2], new[3], new[4]
```

This is correct. Nothing is lost, because the old values are never overwritten. But it needs 4 new boxes for 4 values, and it does not change `a`, `b`, `c` and `d` at all. When a later step needs the reversed values in the same variables, this approach does not help.

### Optimal

Do the reverse in place, with 2 swaps and one `temp`:

```text
temp ← a
a ← d
d ← temp          (swap 1: the ends)
temp ← b
b ← c
c ← temp          (swap 2: the middle)
PRINT a, b, c, d
```

Each swap is the same 3-line pattern you already know. The only new idea is choosing which pairs to swap.

**A wrong turn.** Many beginners see that the first and last coach changed places and stop there. They swap `a` with `d` only. For the sample this prints `5 7 30 12`. The ends are right, but the middle is still in the old order. **Lesson: check every position of the output, not just the first and the last.**

**Another wrong turn.** Some learners skip the swaps and print in a mixed order, like `d b c a`. It is the same mistake in a different form: only the ends move. And a third mistake is swapping without `temp`: `a = d` followed by `d = a`. After the first line, the old `a` is gone, so `d` just gets its own value back. The sample would print `5 30 30 5`.

> **Note:** You could also get the right output by printing `d c b a` directly, with no swaps. The judge would accept it. But the swap version changes the variables themselves, and that is the skill you will need when the reversed values are used again.

## Writing The Solution

Check these before you submit:

- Did I do both swaps, the ends **and** the middle?
- In each swap, is `temp` set **before** the first box is overwritten?
- Is there exactly one space between the numbers, and no extra text?
- Did I print `a b c d` after the swaps, not the old values?

[[code-tabs]]

> **Note:** In a swap, the first and the last line use `temp`, and the middle line copies from one box to the other. If your swap has `temp` in the middle line, it is in the wrong order.

## Testing / Reflection

Let us dry-run the code on the sample `12 7 30 5`.

[[visual:coach-reverse-dry-run]]

| Step | a | b | c | d | temp |
|---|---|---|---|---|---|
| read | 12 | 7 | 30 | 5 | – |
| after swap 1 | 5 | 7 | 30 | 12 | 12 |
| after swap 2 | 5 | 30 | 7 | 12 | 7 |

After swap 1, only `a` and `d` have changed. After swap 2, `b` and `c` have changed too, and `temp` now holds 7, the old `b`. Printing gives `5 30 7 12`.

**What is the time complexity?** O(1). There are always 4 coaches, so the work is always 6 assignments and one print. It does not grow with anything.

**What is the space complexity?** O(1): 4 boxes for the coaches and 1 `temp`.

**Interesting observations.**

- Reversing a row takes half as many swaps as there are values. With 4 values that is 2; with 6 values it would be 3. Later, with loops, you will reverse long rows the same way.
- Reversing 2 times gives back the original order.
- Tests with repeated numbers can hide bugs. Good tests have all values different.

**Common mistakes.**

- Swapping only the 2 end coaches, giving `d b c a`.
- Swapping without `temp`, so a value is lost.
- Setting `temp` after the first box is already overwritten.
- Printing commas between the numbers instead of spaces.

**Related problems.** Try `stall-menu-card` for exact fixed-text output with 3 types, then `cycle-four-boxes`, where 4 values move one place each instead of reversing.

**Interview follow-up.** How would you reverse 5 coaches? Swap 1 with 5 and 2 with 4. The middle coach, number 3, stays where it is, because it is its own mirror. So an odd count has one value that never moves.

**Reverse = swap the mirror pairs: outer pair first, inner pair next, one temp is enough.**
