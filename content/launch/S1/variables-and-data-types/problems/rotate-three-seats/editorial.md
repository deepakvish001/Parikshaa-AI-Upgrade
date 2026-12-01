## Problem

**3 judges sit in seats 1, 2 and 3. Everyone moves one seat to the left, and the judge in seat 1 walks around to seat 3. The badges are already in `seat1`, `seat2`, `seat3`. Move the values with one `temp` and print `seat1 seat2 seat3`.**

```text
Input:  11 22 33
Output: 22 33 11
```

22 moves from seat 2 to seat 1, 33 moves from seat 3 to seat 2, and 11 goes to the end.

## Understand The Problem

This is the swap from `swap-bench-partners`, grown by one box. The same danger is there: an assignment wipes out the old value. With 3 boxes you must think about which value is in danger, and when.

**Input.** One line with 3 whole numbers. The starter has already read them into `seat1`, `seat2` and `seat3`.

- Can two badges be the same? **No.** All 3 are different.
- How big are they? From 1 to 1000, so `int` is plenty.

**Output.** One line: the new `seat1`, the new `seat2`, the new `seat3`, with single spaces.

**Process.** Each variable must end up with the badge of the judge who sits there **after** the move:

- new `seat1` = old `seat2`
- new `seat2` = old `seat3`
- new `seat3` = old `seat1`

> **Note:** "Left" here means toward seat 1. The judge in seat 2 moves to seat 1. Say the direction out loud with the sample before you code, because the opposite direction gives an answer that also looks reasonable.

Here is the shape of the solution:

```text
READ seat1, seat2, seat3     (already done by the starter)
ROTATE left by one
PRINT seat1, " ", seat2, " ", seat3
```

## Coming Up With The Solution

Let us try a few inputs by hand.

**Example 1:** `11 22 33` → `22 33 11`

Why this example? It is the sample. The badges are in order, so you can see each one shift left.

**Example 2:** `7 450 96` → `450 96 7`

Why this example? The badges are not in order. The move depends on the seats, not on which number is bigger. A program that sorts or compares would be wrong.

**Example 3:** `4 5 6` → `5 6 4`

Why this example? It is our anti test. Rotating to the right gives `6 4 5`, and the version without `temp` gives `5 6 5`. Both are different from the right answer.

**Example 4:** `1 1000 2` → `1000 2 1`

Why this example? The smallest and the largest badges sit side by side. The output has numbers of different lengths, and the spaces still separate them cleanly.

We will follow Example 1 in the dry run, because it is the sample you can see.

**Observations.**

- Every judge moves, but only one judge "jumps": the one from seat 1, who goes to the far end.
- If we write the boxes in the order `seat1`, `seat2`, `seat3`, each new value is read from a box that has **not** been written yet, except for the last one. So only the old `seat1` needs saving.
- Rotating 3 times brings everyone back to the start.

### Brute force

The most literal way does not change any variable. Put the 3 badges in a list, then build the new seating from it: the list's second item, then its third, then its first.

```text
seats ← [seat1, seat2, seat3]
after ← [seats[1], seats[2], seats[0]]
PRINT after[0], after[1], after[2]
```

It prints the right line. But the variables `seat1`, `seat2`, `seat3` still hold the old seating. If the next round needs to rotate again, the program has to rebuild everything. We want the boxes themselves to hold the new seating.

### Optimal

Write the boxes from left to right, and save the one value that would be lost.

```text
temp  ← seat1      (save 11)
seat1 ← seat2      (seat1 is 22)
seat2 ← seat3      (seat2 is 33)
seat3 ← temp       (seat3 is 11)
PRINT seat1, seat2, seat3
```

That is 4 assignments with one extra box. Each line reads a box that still holds its old value: `seat2` before it is changed, `seat3` before it is changed, and `temp`, which never changes after the first line.

**A wrong turn.** Without `temp`, a learner writes `seat1 = seat2; seat2 = seat3; seat3 = seat1;`. Follow it with `4 5 6`. After the first line, `seat1` is 5 and the 4 is gone. The last line copies `seat1`, which is now 5. The output is `5 6 5`: one judge is lost and another sits in 2 seats. **Lesson: when you overwrite a box, its old value is gone, so save it first if you still need it.**

**Another wrong turn.** A learner saves `seat3` and shifts the other way: `temp = seat3; seat3 = seat2; seat2 = seat1; seat1 = temp;`. The code is correct for a **right** rotation and prints `6 4 5`. The judge says Wrong Answer. The steps were fine; the direction was not. Check the direction on the sample before you submit.

> **Note:** A good rule for any rotation: start writing at the box whose old value you save in `temp`, then fill each box from its neighbour, and finish with `temp`. If you start at `seat1`, you save `seat1`.

## Writing The Solution

If the trace is clear, the code is 4 assignments and a print. Check these before you submit:

- Is `temp = seat1` the very first assignment?
- Does each line read a box that has not been changed yet (or `temp`)?
- Does `seat3` get its value from `temp`, not from `seat1`?
- Is the direction left: does the sample `11 22 33` give `22 33 11`?
- Is there exactly one space between the numbers?

[[code-tabs]]

> **Note:** This is still only one extra box, even with 3 values. You never need two temps for a rotation, because at any moment only one old value is in danger.

## Testing / Reflection

Let us dry-run the code on the sample `11 22 33`.

[[visual:seat-rotate-dry-run]]

| Step | seat1 | seat2 | seat3 | temp | printed |
|---|---|---|---|---|---|
| read | 11 | 22 | 33 | – | – |
| `temp = seat1` | 11 | 22 | 33 | 11 | – |
| `seat1 = seat2` | 22 | 22 | 33 | 11 | – |
| `seat2 = seat3` | 22 | 33 | 33 | 11 | – |
| `seat3 = temp` | 22 | 33 | 11 | 11 | – |
| print | 22 | 33 | 11 | 11 | `22 33 11` |

Look at rows 3 and 4. Each time, two seats briefly show the same badge. That is normal in the middle of a shift. What matters is that the badge 11 is never only in a box that gets overwritten: it is safe in `temp`.

**What is the time complexity?** O(1). There are 4 assignments and 1 print, whatever the badges are.

**What is the space complexity?** O(1). One extra box, `temp`.

**Interesting observations.**

- A swap is a rotation of 2 boxes. A rotation of 3 boxes needs just one more assignment.
- Running the rotation 3 times gives back `11 22 33`. You can use that to test your code by hand.
- The same pattern rotates any number of boxes: save the first, shift the rest, put the saved value last.

**Common mistakes.**

- Shifting without `temp`, which loses the first judge.
- Rotating right instead of left.
- Saving `seat1` in `temp` after it has already changed.
- Writing `int seat1 = seat2;` again in C++ or Java, which tries to make a new box.

**Related problems.** Go back to `swap-bench-partners` for the 2-box version. Then try `exchange-house-captains`, another problem about moving values between boxes.

**Interview follow-up.** How would you rotate 3 seats to the right instead? Save `seat3` in `temp`, then fill from the right: `seat3 = seat2`, `seat2 = seat1`, `seat1 = temp`. The idea is the same; only the starting box changes.

> **Note:** For every rotation problem, write the "new = old" list first (new seat1 = old seat2, and so on). The code follows that list line by line.

**Save the value you overwrite first, shift the others, and put the saved value last: one temp is enough.**
