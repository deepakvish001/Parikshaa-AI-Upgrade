## Problem

**Given 2 whole numbers `a` and `b` (1 ≤ a ≤ b ≤ 10^5), print every odd number from `a` to `b`, both included, in increasing order, on one line with single spaces. If there is none, print an empty line.**

```text
Input:  4 11
Output: 5 7 9 11
```

This problem trains the third part of the `for` line: the step. A step of 2 visits every second number. That is twice as fast as checking every number, but only if the loop starts on the right number.

## Understand The Problem

**Input.** One line with `a` and `b`. The starter has already read both.

- Can `a` be even? **Yes.** Then `a` itself is not printed, and the first odd number is `a + 1`.
- Can `b` be odd? **Yes.** Then `b` is printed, because the range includes `b`.
- Can `a` and `b` be equal? **Yes.** If that number is odd, print just it. If it is even, there is no odd number, and the line is empty.
- How long can the line be? From 1 to 100000 there are 50000 odd numbers. That is fine, but print them in one go, not with a slow print for each one in Java.

**Output.** One line. The numbers go from small to big, with exactly one space between 2 numbers.

**Process.** Find the first odd number that is at least `a`. Then keep adding 2 while the number is at most `b`.

> **Note:** An odd number leaves 1 when divided by 2. So `a % 2 == 1` tells you whether `a` is odd. If it is, the start is `a`; if not, the start is `a + 1`.

## Coming Up With The Solution

Let us try a few ranges by hand.

**Example 1:** `4 11` → `5 7 9 11`

Why this example? It is the first sample, and both ends are tricky. `a = 4` is even, so we must not start at 4. We start at 5. `b = 11` is odd, so 11 must be on the line. A loop that starts at `a` prints `4 6 8 10`, all even. A loop with `i < b` prints `5 7 9` and loses 11.

**Example 2:** `13 20` → `13 15 17 19`

Why this example? It is the second sample, and the ends are the other way round. `a = 13` is already odd, so it is the first number on the line. `b = 20` is even, so the last odd number is 19. Code that always starts at `a + 1` would print `15 17 19` and miss 13.

**Example 3:** `10 10` → an empty line

Why this example? The range has only the number 10, which is even. So there is nothing to print. The start is 11, which is already past `b`, and the loop runs 0 rounds. We still print the line ending, so the output is one empty line.

**Example 4:** `7 7` → `7`

Why this example? A range of one odd number. The start is 7, the check `7 <= 7` is true, so 7 is printed. Then `i` becomes 9, the check fails, and the loop ends. This is the smallest range that prints something.

**Observations.**

- Once we stand on an odd number, adding 2 always gives the next odd number. So after the start, no `if` is needed.
- The number of rounds is about (b − a) / 2. A loop over every number with an `if` inside does twice as many rounds.
- The only real decision is the start: `a` or `a + 1`. A ternary fits: `start = (a % 2 == 1) ? a : a + 1`.

### Brute force

Walk every number from `a` to `b` and keep the ones that are odd.

```text
line ← empty
FOR i FROM a TO b:
    IF i % 2 == 1 THEN add i to line
PRINT line
```

This is correct and simple. It has no tricky start at all, which makes it a good check. Its cost is `b − a + 1` rounds, at most 10^5, so it is fast enough here too. But it visits every even number for nothing.

### Optimal

Fix the start once, then jump by 2.

```text
READ a, b
start ← a IF a is odd ELSE a + 1
FOR i FROM start, while i ≤ b, i ← i + 2:
    print a space if i is not the first number
    print i
PRINT end of line
```

The space goes **before** every number except the first, so there is never a space at the start of the line. We know a number is the first one when `i` is still equal to `start`.

**A wrong turn: starting at `a`.** `for (i = a; i <= b; i += 2)` looks natural. For `13 20` it even works. But for `4 11` it prints `4 6 8 10`: a step of 2 keeps the parity of the start, so an even start gives only even numbers.

**Another wrong turn: `i < b`.** It loses `b` whenever `b` is odd. For `4 11` the line stops at 9.

**A third wrong turn: always `a + 1`.** "The next odd number after `a`" is right only for an even `a`. For `13 20` it drops 13.

> **Note:** With a step of 2, every number the loop visits has the same parity as the start. So the start alone decides whether you print odd or even numbers.

## Writing The Solution

Check these before you submit:

- Is the start `a` when `a` is odd, and `a + 1` when `a` is even?
- Does the loop use `i <= b` and `i += 2`?
- Is there exactly one space between 2 numbers, and none at the start?
- Do you always print the line ending, even when no number is printed?
- In Java, do you build the line in a `StringBuilder` and print once?
- Does `4 11` print `5 7 9 11`, and `10 10` print an empty line?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the first sample, `4 11`.

[[visual:odd-numbers-dry-run]]

| Step | i | i <= 11? | line so far |
|---|---|---|---|
| add | 5 | yes | 5 |
| add | 7 | yes | 5 7 |
| add | 9 | yes | 5 7 9 |
| add | 11 | yes | 5 7 9 11 |
| end | 13 | no | 5 7 9 11 |

When `i` becomes 13, the check fails, and the line `5 7 9 11` is complete.

**What is the time complexity?** O(b − a): about (b − a) / 2 rounds with the step, and b − a + 1 rounds for the brute force.

**What is the space complexity?** O(1) if you print as you go. If you build the whole line first, as in Java or Python, it is O(b − a) for the text.

**Interesting observations.**

- The count of odd numbers in the range can be found without a loop, but the step of 2 is the cleanest way to list them.
- The same loop with `start ← a IF a is even ELSE a + 1` lists the even numbers. Only the start changes.

**Common mistakes.**

- Starting at `a` when `a` is even.
- `i < b`, which drops an odd `b`.
- Always starting at `a + 1`, which drops an odd `a`.
- A space before the first number or a comma between numbers.
- Forgetting the line ending when the range has no odd number.

> **Note:** Test both parities at both ends: `a` even and odd, `b` even and odd. That is only 4 cases, and together they catch every start and stop bug in this problem.

**Related problems.** `sum-of-squares-for` loops from 1 to `n` and keeps a 64-bit total. `average-of-marks` loops `n` times to read values and add them.

**Interview follow-up.** How many odd numbers are there from `a` to `b`, without a loop? It is (b + 1) / 2 − a / 2 with whole-number division. For `4 11` that is 6 − 2 = 4, which matches `5 7 9 11`. Counting first is also a good way to check your loop.

**Pick the right start (`a` if odd, else `a + 1`), step by 2 while `i <= b`, and print single spaces between the numbers.**
