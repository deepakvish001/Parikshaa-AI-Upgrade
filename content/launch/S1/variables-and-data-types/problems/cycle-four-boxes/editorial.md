## Problem

**Bhavna's courier counter has 4 shelves in a row. Every evening each parcel moves one shelf to the right, and the parcel on the last shelf comes round to the first shelf. Move the 4 values with just one extra box, `temp`, and print the new row.**

```text
Input:  4 7 2 9
Output: 9 4 7 2
```

The 9 was on shelf 4. It has nowhere to go on the right, so it comes to shelf 1. The 4, 7 and 2 each move one place right.

## Understand The Problem

You already know the swap: 2 boxes and a `temp`. This problem asks the same question for 4 boxes. Read it slowly and find the input, the process and the output.

**Input.** One line with 4 whole numbers. The starter has already read them into `shelf1`, `shelf2`, `shelf3` and `shelf4`.

- How big can a number be? At most 1000, so `int` is more than enough. No total or product is made, so nothing can grow past 1000.
- Can two shelves hold the same number? **Yes.** `8 8 3 8` is a valid input.
- Is there always the same count? **Yes.** Exactly 4 numbers, every time.

**Output.** One line with the 4 new values, separated by single spaces. For input `a b c d` the answer is `d a b c`.

**Process.** This is the real work. After the move:

1. `shelf1` must hold the old `shelf4`.
2. `shelf2` must hold the old `shelf1`.
3. `shelf3` must hold the old `shelf2`.
4. `shelf4` must hold the old `shelf3`.

The word **old** is the whole problem. A box remembers only its latest value. The moment you write into a box, its old value is gone, and any line that still needs it will read the new value instead.

> **Note:** An assignment like `shelf2 = shelf1` copies. It does not move. After it runs, both boxes hold the same number, and the old value of `shelf2` is lost for ever unless you saved it first.

## Coming Up With The Solution

Let us work through a few inputs by hand before we think about order.

**Example 1:** `4 7 2 9` → `9 4 7 2`

Why this example? It is the sample. All 4 values are different, so a mistake in any single assignment shows up in the output.

**Example 2:** `1 1 1 1000` → `1000 1 1 1`

Why this example? Only the last shelf is different. A program that forgets to bring the last value to the front prints `1 1 1 1` and you can see the mistake at once.

**Example 3:** `5 9 5 9` → `9 5 9 5`

Why this example? It is a trap for testing. Here a move to the left gives the same line, `9 5 9 5`. A program that moves the wrong way passes this test, so one test like this proves nothing. You need tests with 4 different values too.

**Example 4:** `8 8 8 8` → `8 8 8 8`

Why this example? When all values are equal, every order of assignments looks right. Even a broken program passes. This shows why the judge also uses inputs with different values.

We will follow Example 1 in the dry run, because every value in it is different.

**Observations.**

- Each new value comes from the box on its left. Only the first shelf takes its value from the far end.
- 4 values move, but only one of them, the old `shelf4`, has no free place to wait. That is the value `temp` must hold.
- The output is always a reordering of the input. No number is added, lost or changed.

### Brute force

The safest way is to never overwrite an old box. Make 4 new boxes, each copying from the old shelf it needs:

```text
new1 ← shelf4
new2 ← shelf1
new3 ← shelf2
new4 ← shelf3
PRINT new1, new2, new3, new4
```

The order of these 4 lines does not matter, because the old boxes are only read, never written. This is correct, and it is a good way to check your thinking. But it uses 4 extra boxes, and the problem asks us to change the shelves themselves using only one.

### Optimal

Now we write into the shelves themselves, so the **order** of the lines matters.

**A wrong turn.** The natural first try follows the parcels from left to right:

```text
temp ← shelf4
shelf2 ← shelf1
shelf3 ← shelf2
shelf4 ← shelf3
shelf1 ← temp
```

Try it on `4 7 2 9`. After `shelf2 ← shelf1`, `shelf2` is 4 and the 7 is gone. Then `shelf3 ← shelf2` copies that 4, and so does `shelf4 ← shelf3`. The output is `9 4 4 4`. The first value was copied into every box, like a stamp.

**The fix.** Write into a box only after its old value has been used. The old `shelf4` is the only value with no free place to wait, so we save it first. Then we fill the boxes from **right to left**:

```text
temp ← shelf4
shelf4 ← shelf3
shelf3 ← shelf2
shelf2 ← shelf1
shelf1 ← temp
PRINT shelf1, shelf2, shelf3, shelf4
```

Each line reads a box that has not been written yet. By the time `shelf2` is overwritten, its old value is already safe in `shelf3`. This is the same idea as the 3-step swap: save the value that is about to be lost, then copy in a chain.

> **Note:** A good rule for any chain of copies: the box you write into must already be "used". Start writing from the end of the chain that has just been saved, and walk away from it.

**Another wrong turn.** Drop `temp` and start with `shelf4 ← shelf3`. The old 9 is lost on the very first line, and at the end `shelf1 ← shelf4` copies the 2 instead. You get `2 4 7 2`.

## Writing The Solution

The plan is 5 assignments and 1 print. Before you submit, check:

- Did I save `shelf4` in `temp` **before** any other assignment?
- Do the copies go from right to left: 4 from 3, then 3 from 2, then 2 from 1?
- Is `shelf1 = temp` the last assignment?
- Did I move the parcels right (`9 4 7 2`), not left (`7 2 9 4`)?
- Is the output one line with single spaces and nothing else?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the sample `4 7 2 9`.

[[visual:shelves-dry-run]]

| Step | shelf1 | shelf2 | shelf3 | shelf4 | temp |
|---|---|---|---|---|---|
| read | 4 | 7 | 2 | 9 | – |
| save | 4 | 7 | 2 | 9 | 9 |
| shelf4 ← shelf3 | 4 | 7 | 2 | 2 | 9 |
| shelf3 ← shelf2 | 4 | 7 | 7 | 2 | 9 |
| shelf2 ← shelf1 | 4 | 4 | 7 | 2 | 9 |
| shelf1 ← temp | 9 | 4 | 7 | 2 | 9 |

Look at the middle rows. At every moment exactly one value appears twice, and the missing value is always safe in `temp` or in the box on its right. That is how you know no value is lost.

**What is the time complexity?** O(1). The program does 5 assignments and one print, whatever the numbers are.

**What is the space complexity?** O(1): one extra box, `temp`. The brute force uses 4 extra boxes, still O(1), but the optimal way changes the shelves in place.

**Interesting observations.**

- Moving left needs the mirror plan: save `shelf1`, copy from left to right, and put `temp` in `shelf4`.
- With n boxes in a ring, one `temp` is still enough. You will write that with a loop in a later chapter.
- A test with equal values can hide a wrong order. Always test with all values different.

**Common mistakes.**

- Copying from left to right after saving `shelf4`, which spreads one value everywhere.
- Moving the values to the left.
- Forgetting `temp`, which loses the last value.
- Printing commas or extra spaces between the numbers.

> **Note:** When a dry run gives the wrong answer, do not change lines at random. Write the table like the one above and find the first row where a value disappears. That row is the bug.

**Related problems.** `swap-twice-check` repeats the 3-step swap and checks that it undoes itself. `train-coach-reverse` uses temp boxes to put values in the opposite order.

**Interview follow-up.** How would you move the 4 values **2** places to the right, so `a b c d` becomes `c d a b`? Hint: that is 2 separate swaps, `shelf1` with `shelf3` and `shelf2` with `shelf4`.

**Save the value that is about to be lost, then copy away from it: that one rule makes every chain of assignments safe.**
