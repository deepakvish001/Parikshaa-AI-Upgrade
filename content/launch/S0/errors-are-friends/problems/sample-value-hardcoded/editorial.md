## Problem

**The board at the Shivajinagar bus depot must show `Bus <b> is leaving now.` for any bus number `b`. The program in the starter is right for bus 47, the number in sample 1, and wrong for every other bus. We must find the mistake and fix it.**

```text
Input:  312
Output: Bus 312 is leaving now.
```

This bug is sneaky. The starter passes the first sample. If you test only once, you will think it is done.

## Understand The Problem

A Wrong Answer gives no error message. Here it is even harder, because on the first sample there is nothing wrong to see at all. So we will run the starter on **both** samples.

> **Note:** A program that passes the sample is not a correct program. It is a program that is correct on one input. The judge has many hidden inputs, and it checks every one of them.

**Input.** One line with one whole number: the bus number. The starter has already read it into the variable `b`.

- How small can `b` be? **1.** How big? **999.**
- Can it have leading zeros, like `047`? **No.**
- Is it ever missing? **No.** There is always exactly one number.

**Output.** One line, in 3 pieces:

1. `Bus ` with a capital `B` and one space.
2. The number `b`.
3. ` is leaving now.` with a space at the start and a full stop at the end.

**Run the starter on both samples.** Put each output next to the expected one:

| Test | Expected | Starter prints |
|---|---|---|
| sample 1 (47) | `Bus 47 is leaving now.` | `Bus 47 is leaving now.` |
| sample 2 (312) | `Bus 312 is leaving now.` | `Bus 47 is leaving now.` |

Sample 1 matches. Sample 2 does not: the expected line has 312, the starter has 47. Look at the last column again. **It is the same line for both inputs.** The input changed, and the output did not. That means the output does not depend on the input at all.

```text
RUN the program on every sample, not only the first
COMPARE each output with its expected output
NOTICE if the output stays the same when the input changes
FIND the typed value in the code
FIX one thing, and RUN all samples again
```

## Coming Up With The Solution

**Find the line.** The starter has one print statement. In C++ it is `cout << "Bus " << 47 << " is leaving now."`. There is the 47, typed straight into the code. Sameer tested with bus 47, saw the right line, and stopped. The program never uses `b`, even though `b` holds the real number.

This mistake has a name among programmers: a **hard-coded** value. The value is fixed in the code, so it cannot change with the input. Now let us work out the right output for a few inputs.

**Example 1:** `47` → `Bus 47 is leaving now.`

Why this example? It is sample 1. The buggy starter passes it, which is exactly why one test was not enough.

**Example 2:** `312` → `Bus 312 is leaving now.`

Why this example? It is sample 2, the test that shows the bug. The output must show 312.

**Example 3:** `1` → `Bus 1 is leaving now.`

Why this example? It is the smallest bus number. A one-digit number must still have one space on each side.

**Example 4:** `999` → `Bus 999 is leaving now.`

Why this example? It is the largest bus number. It is far from 47, so a hard-coded value would be clearly wrong here.

**Observations.**

- The fixed text is the same in every example. Only the number changes.
- The number in the output is always the number in the input. So it must come from `b`.
- Any number written inside the code, between the fixed words, is suspicious.

### Brute force

The slow way is to delete the starter and write the program again from scratch: write `Bus`, a space, the number, a space, then `is leaving now.` and a newline.

```text
DELETE the print statement
WRITE "Bus"
WRITE " "
WRITE the number from the input
WRITE " "
WRITE "is leaving now."
WRITE a newline
```

It works if you type every piece right. But it is easy to lose a space while retyping, and get `Bus312 is leaving now.` That is a brand-new Wrong Answer. Rewriting also hides the real lesson: the bug was one typed number.

### Optimal

The targeted fix is one change: replace the typed `47` with the variable `b`. The fixed text around it was already right, so we leave it alone.

```text
BEFORE: PRINT "Bus " + 47 + " is leaving now."
AFTER:  PRINT "Bus " + b + " is leaving now."
```

In C the starter has `printf("Bus %d is leaving now.\n", 47)`. The `%d` is filled with whatever comes after the comma. The fix is to put `b` there instead of 47.

**A wrong turn.** A common half-fix is to look at the failing sample 2 and change 47 to 312. Now sample 2 passes and sample 1 fails, and every hidden test with any other bus fails too. **Lesson: never fix a hard-coded value with another hard-coded value. Use the variable.**

**Another wrong turn.** Some learners replace 47 with `"b"` in quotes. Now the board shows `Bus b is leaving now.` for every bus. You met this bug in the last problem: quotes turn a variable into plain text. Write `b` with no quotes.

## Writing The Solution

Before you submit, check:

- Is there any number typed inside the print line? There should be none.
- Is the variable `b` used in the print?
- Is there exactly one space after `Bus` and one space before `is`?
- Does the line end with a full stop?
- Did I run both samples, and do both match now?

[[code-tabs]]

> **Note:** Before you submit any problem, scan your code for numbers or words that you copied from the sample. If you find one, ask: "should this come from the input instead?"

## Testing / Reflection

Run the fixed program on sample 1, `47`.

[[visual:bus-fix-dry-run]]

| Step | b | line | printed |
|---|---|---|---|
| read | 47 | – | – |
| build | 47 | `Bus 47 is leaving now.` | – |
| print | 47 | `Bus 47 is leaving now.` | `Bus 47 is leaving now.` |

Sample 1 still passes. That was true before the fix too, so it proves nothing on its own. Now run sample 2. You get `Bus 312 is leaving now.`, which matches. The output changes with the input, and both samples pass.

**What is the time complexity?** O(1). We print one short line, and the number has at most 3 digits.

**What is the space complexity?** O(1). We store one number and one short line.

**Interesting observations.**

- The bug was invisible on sample 1. Only a second, different input showed it.
- "Same output for different inputs" is the main sign of a hard-coded value.
- The fix removed a number from the code. Good code usually has fewer sample values in it, not more.

**Common mistakes.**

- Testing only the first sample and submitting.
- Replacing 47 with 312.
- Losing a space while retyping the line.
- Forgetting the full stop at the end.

**Related problems.** Try `quoted-variable-name` (the word name was printed instead of the value) and then `wrong-variable-printed` (a line prints the wrong variable).

**Interview follow-up.** "How do you make sure there are no hard-coded values?" Make 2 or 3 inputs of your own that are very different from the sample, like the smallest and the largest. If the output does not follow them, something is fixed in the code.

> **Note:** Mistake diary: what happened (passed sample 1, WA on sample 2), why (47 was typed into the code), and what you will check next time (run every sample, and look for sample values in the code).

**Passing one sample proves very little: run every sample, and let every changing value come from the input.**
