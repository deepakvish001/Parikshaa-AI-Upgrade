## Problem

**Sunrise Public School has a Red house and a Blue house. For sports week the 2 captains exchange houses. The names are already read into `red` and `blue`. Swap the 2 variables with a third variable `temp`, then print the new board on 2 lines.**

```text
Input:   Ishaan
         Meher
Output:  Red: Meher
         Blue: Ishaan
```

Meher was the Blue captain, so now she is shown after `Red: `. Ishaan moves the other way.

## Understand The Problem

This problem is about one small but very important skill: exchanging the values of 2 boxes without losing either of them. You will use this skill again and again, in sorting, in reversing, and in many interview questions.

> **Note:** A variable is a named box that holds one value at a time. When you put a new value in, the old value is gone for good. Every idea in this problem comes from that one fact.

**Input.** 2 lines. Line 1 is the Red captain, line 2 is the Blue captain. The starter has already read them into `red` and `blue`.

- Can a name be 1 letter, like `A`? **Yes.** A name has 1 to 15 letters.
- Can it have spaces or digits? **No.** Only English letters.
- Can the 2 names be the same? **Yes.** Then the board looks the same after the swap, and that is fine.
- Must we keep the case, like `RAVI` or `ravi`? **Yes.** Print each name exactly as typed.

**Output.** 2 lines, always in this order:

1. `Red: ` (the word, a colon, one space), then the value of `red` after the swap.
2. `Blue: ` (the word, a colon, one space), then the value of `blue` after the swap.

The labels do not move. Only the names change places.

**Process.** Swap the values of `red` and `blue`. Then print.

```text
READ red, blue            (already done by the starter)
SWAP red and blue
PRINT "Red: " + red
PRINT "Blue: " + blue
```

The only real question is how to do the swap line.

## Coming Up With The Solution

Let us work out the answer by hand for a few inputs.

**Example 1:** `Ishaan`, `Meher` → `Red: Meher`, `Blue: Ishaan`

Why this example? It is the sample. It shows the normal case: 2 different names, and each one moves to the other line.

**Example 2:** `Riya`, `Riya` → `Red: Riya`, `Blue: Riya`

Why this example? Both names are the same. The output does not change after the swap. A wrong swap can still look right on this input, so one test like this proves nothing.

**Example 3:** `Zoya`, `Abhimanyu` → `Red: Abhimanyu`, `Blue: Zoya`

Why this example? The names have different lengths (4 and 9 letters). In C, every char array must be big enough for the longest name, which is 15 letters, plus the end marker.

**Example 4:** `RAVI`, `ravi` → `Red: ravi`, `Blue: RAVI`

Why this example? It checks the case rule. `RAVI` and `ravi` are different strings, and each one must keep its own case.

**Observations.**

- After the swap, the new `red` is the old `blue`, and the new `blue` is the old `red`.
- We need both old values at the same time. But the moment we change one box, its old value is gone.
- So before we overwrite a box, we must keep a copy of its old value somewhere else.

### Brute force

The most literal way is to stop thinking of 2 separate boxes. Put the names in a list in board order: position 0 is Red, position 1 is Blue. Then build a second list where the names are crossed, and print from the second list.

```text
board ← [red, blue]
new_board ← [board[1], board[0]]
PRINT "Red: " + new_board[0]
PRINT "Blue: " + new_board[1]
```

This is correct, and it never loses a name, because the old list is never changed. But it makes a whole new list just to move 2 names. It also hides the real skill. In most programs you have 2 variables, not a list, and you need those 2 variables themselves to hold the new values.

### Optimal

Use a third box, `temp`, as a safe place. Think of 2 glasses, one with chai and one with lassi. To exchange them, you need an empty third glass.

```text
temp ← red        (temp keeps the Red name)
red ← blue        (red now has the Blue name)
blue ← temp       (blue gets the Red name back from temp)
```

Each step is safe. When we overwrite `red` in step 2, its old value is already in `temp`. When we overwrite `blue` in step 3, its old value is already in `red`.

**A wrong turn.** The first idea most beginners try is only 2 lines:

```text
red ← blue
blue ← red
```

Follow it on the sample. After line 1, `red` is `Meher`, and `Ishaan` is gone. Line 2 copies `red` into `blue`, so `blue` is also `Meher`. The board shows `Meher` twice. **Lesson: the second line reads a box that the first line has already changed.**

**Another wrong turn.** Some learners notice that printing `"Red: " + blue` and `"Blue: " + red` gives the right output with no swap at all. The judge will accept it. But it skips the skill this problem trains. In the next problems the swapped values are used again later, so the variables themselves must change.

> **Note:** The order of the 3 swap lines matters. If you write `red = blue` first, before `temp = red`, the copy is made too late and holds the wrong name.

## Writing The Solution

Check these before you submit:

- Did I copy `red` into `temp` **before** changing `red`?
- Is `temp` the same type as the names? (A string in C++ and Java, a char array of 32 in C.)
- Does line 1 start with `Red: ` and line 2 with `Blue: `, each with one space after the colon?
- Did I print `red` and `blue` after the swap, and nothing else?

In C a string is a char array, so you cannot copy it with `=`. Use `strcpy(temp, red)` from `string.h` for each of the 3 steps.

[[code-tabs]]

> **Note:** In Python you will often see `red, blue = blue, red`. It works because Python makes the right side first, before it changes anything. In C++ and Java there is no such line, so learn the temp way first; it works in every language.

## Testing / Reflection

Let us dry-run the code on the sample `Ishaan`, `Meher`.

[[visual:captain-swap-dry-run]]

| Step | red | blue | temp |
|---|---|---|---|
| read | `Ishaan` | `Meher` | – |
| temp = red | `Ishaan` | `Meher` | `Ishaan` |
| red = blue | `Meher` | `Meher` | `Ishaan` |
| blue = temp | `Meher` | `Ishaan` | `Ishaan` |

Look at the third row. For one moment both `red` and `blue` hold `Meher`. That is fine, because `Ishaan` is safe in `temp`. Without `temp`, this row is where the name is lost.

**What is the time complexity?** O(L), where L is the length of the longest name (at most 15). Copying and printing a name of L letters takes about L steps. The swap itself is 3 assignments, a fixed amount of work.

**What is the space complexity?** O(L) for the one extra box `temp`.

**Interesting observations.**

- A swap always needs 3 assignments and 1 extra box. That pattern does not depend on the type: it is the same for `int`, `char` and `string`.
- After a swap, `temp` still holds the old value. Nobody reads it again, so it does no harm.
- Swapping 2 times brings the board back to where it started.

**Common mistakes.**

- Swapping with 2 lines and no `temp`, so one name appears twice.
- Writing the 3 lines in the wrong order.
- Forgetting the swap and printing the old board.
- Missing the space after the colon, like `Red:Meher`.

**Related problems.** Compare with `rotate-three-seats`, where 3 boxes move one place each with one temp. Then try `big-two-readings`, where the 2 values are numbers too big for `int`.

**Interview follow-up.** Can you swap 2 whole numbers without a third variable? Yes, with `a = a + b`, `b = a - b`, `a = a - b`. But it can overflow when the numbers are big, and it does not work for strings. In real code the temp swap is clearer and always safe.

**A swap is 3 steps with a safe copy: keep the old value first, then overwrite.**
