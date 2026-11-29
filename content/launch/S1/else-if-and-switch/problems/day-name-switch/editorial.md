## Problem

**A number `d` from −10 to 20. Print `Monday` to `Sunday` for 1 to 7, using `switch`. For any other number, print `INVALID`.**

```text
Input:  3
Output: Wednesday
```

Here we compare **one** value against **exact** options: is it 1? is it 2? ... is it 7? An else-if ladder could do it, but `switch` says it more clearly. The real lesson is the 2 small words that make a switch safe: `break` at the end of every case, and `default` for everything else.

## Understand The Problem

**Input.** One whole number `d`. The starter has already read it into an `int` called `d`.

- Can `d` be 0 or negative? **Yes.** The sheet may hold a typo like 0 or −3. These are not days, so they print `INVALID`.
- Can `d` be bigger than 7? **Yes**, up to 20. Again `INVALID`.
- Which number is Sunday? **7.** The week starts at 1 for Monday, so it ends at 7 for Sunday. There is no day 0.

**Output.** Exactly 1 word on 1 line. Day names have a capital first letter and small letters after it, like `Wednesday`. `INVALID` is all capitals.

**Process.** Jump to the case that matches `d`, print its name, and stop.

> **Note:** A `switch` does not test the cases one by one like a ladder does. It **jumps** to the matching `case` label and starts running from there. That is why the word `break` matters so much.

## Coming Up With The Solution

Let us read a few entries from the booking sheet by hand.

**Example 1:** `3` → `Wednesday`

Why this example? It is the first sample. The switch jumps to `case 3:`, prints `Wednesday`, and `break` ends the switch. If every `break` is missing, the program keeps going and prints `Thursday`, `Friday`, `Saturday`, `Sunday` and `INVALID` as well.

**Example 2:** `9` → `INVALID`

Why this example? It is the second sample. No case is 9, so the switch jumps to `default:`. If you forget `default`, nothing runs at all and the output is empty.

**Example 3:** `6` → `Saturday`

Why this example? It tests one single missing `break`. If `case 6:` has no `break`, the program falls into `case 7:` and prints `Sunday` too. The answer then has 2 lines.

**Example 4:** `7` → `Sunday`

Why this example? It is the last case, and right below it sits `default`. A missing `break` after `case 7:` makes the program print `Sunday` and then `INVALID`.

**Observations.**

- Every value from 1 to 7 has its own case. Everything else goes to `default`.
- Each case does 2 things: it prints its own name, and it stops with `break`.
- Order of the cases does not change the answer here, because the switch jumps by value. But writing them 1 to 7 makes the code easy to check.
- The last block, `default`, does not need a `break`, since nothing comes after it. Many people add one anyway, out of habit, and that is fine.

### Brute force

Keep the 7 names in a list, in order. Day 1 is at place 0, so day `d` is at place `d - 1`:

```text
names ← [Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday]
READ d
IF 1 <= d AND d <= 7: PRINT names[d - 1]
ELSE: PRINT "INVALID"
```

This is short, but it uses a list, which comes later in the course, and the `d - 1` is easy to get wrong. It is a good checker, because it works in a completely different way from the switch.

### Optimal

```text
READ d
SWITCH d:
    CASE 1: PRINT "Monday";    BREAK
    CASE 2: PRINT "Tuesday";   BREAK
    CASE 3: PRINT "Wednesday"; BREAK
    CASE 4: PRINT "Thursday";  BREAK
    CASE 5: PRINT "Friday";    BREAK
    CASE 6: PRINT "Saturday";  BREAK
    CASE 7: PRINT "Sunday";    BREAK
    DEFAULT: PRINT "INVALID"
```

In Python there is no classic `switch`, so the Python code uses an `if` / `elif` ladder with `d == 1`, `d == 2` and so on. It gives the same answer, and it has no fall-through to worry about.

**A wrong turn: forgetting `break`.** Look at this piece:

```text
CASE 6: PRINT "Saturday"
CASE 7: PRINT "Sunday";    BREAK
```

For 6, the switch jumps to `CASE 6`, prints `Saturday`, and then simply walks on into the next line. It does not check whether 6 equals 7. A `case` label is only a place to jump to, not a question. So `Sunday` is printed too. This is called **fall-through**.

**Another wrong turn: no `default`.** Without `default`, the number 9 matches no label, so the switch skips its whole body. The program ends without printing anything, and an empty answer is wrong.

> **Note:** Fall-through is not always a bug. `case 6: case 7:` with one print after them on purpose makes both days share one action, like `Weekend`. The bug is fall-through that you did not mean.

## Writing The Solution

Check these before you submit:

- Are there 7 cases, from `case 1:` to `case 7:`?
- Does each case print its own name with its own print?
- Does each of the 7 cases end with `break`?
- Is there a `default:` that prints `INVALID`?
- Are the names spelled exactly, with only the first letter capital?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the first sample, `3`.

[[visual:day-dry-run]]

| Step | d | what happens |
|---|---|---|
| read | 3 | the day number is read |
| jump | 3 | the switch looks for `case 3:` |
| print | 3 | `Wednesday` is printed, then `break` ends the switch |

Now try it in your head without the breaks. After `Wednesday`, the program falls through 4 more cases and `default`, so 6 lines come out. One missing word changes the whole output.

**What is the time complexity?** O(1): one jump and one print, whatever `d` is. The compiler often turns a switch like this into a jump table, so it does not even test the 7 values one after another.

**What is the space complexity?** O(1): just the number `d`. The brute force keeps a list of 7 names, still O(1).

**Interesting observations.**

- `switch` works for exact values only. "Day 1 to 5 is a weekday" could still be written with 5 case labels in a row sharing one print, but a range like 75 to 89 marks needs a ladder.
- In C, C++ and JavaScript, fall-through happens the same way. Java behaves the same too with the classic `case 1:` form.
- Good compilers can warn you. g++ has `-Wimplicit-fallthrough`, and Java has `-Xlint`.

**Common mistakes.**

- Forgetting `break` after one case, so 2 names are printed.
- Forgetting `break` everywhere, so every case below the match runs.
- Leaving out `default`, so wrong numbers print nothing.
- Starting the week at `case 0:` instead of `case 1:`.
- Typing a name with the wrong case, like `wednesday` or `WEDNESDAY`.

> **Note:** When you test a switch, test the first case, the last case, and one value just outside on each side: here 1, 7, 0 and 8. The last case is where a missing `break` most often hides, because `default` sits right below it.

**Related problems.** `grade-from-marks` also picks one of many answers, but from ranges, so it needs an else-if ladder. `traffic-light-char` is a switch again, this time on a `char`, with the same `break` and `default` rules.

**Interview follow-up.** How would you print the day name for any day number, like day 10 being Wednesday again? First bring the number into 1 to 7 with `%`: `(d - 1) % 7 + 1` for a positive `d`, and then run the same switch. Negative numbers need extra care with `%`.

**In a switch, give every case its own `break`, add a `default` for everything else, and test the first case, the last case and the values just outside.**
