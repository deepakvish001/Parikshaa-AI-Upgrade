## Problem

**Two whole numbers `a` and `b` each fit in a 32-bit `int` (−2147483648 to 2147483647). Print the bigger one using `if`. If they are equal, print that value.**

```text
Input:  -2500 4000
Output: 4000
```

You already know `max(a, b)` from the casting chapter. Here we build it ourselves with one `if`, because the same idea later finds the biggest of 100 numbers or a million. There are 2 traps on the way: the case where both numbers are equal, and the tempting test `a - b > 0`, which breaks near the `int` limits.

## Understand The Problem

**Input.** One line with 2 whole numbers, `a` and `b`. The starter has already read them into `int` variables.

- Can a value be negative? **Yes.** A loss is written as a negative number.
- Can `a` and `b` be equal? **Yes.** Then we print that value once.
- Does each value fit in `int`? **Yes**, by the statement.
- Does `a - b` fit in `int`? **Not always.** For `2147483647 -1` it is 2147483648, one more than the `int` limit.

**Output.** One whole number: the bigger value, with its minus sign if it is negative.

**Process.** Look at both numbers and keep the one that is not smaller than the other.

> **Note:** The answer is always one of the 2 input values, so it always fits in `int`. Only a value we compute along the way, like `a - b`, can go out of range. Avoid computing what you do not need.

## Coming Up With The Solution

Let us compare a few pairs of day results.

**Example 1:** `-2500 4000` → `4000`

Why this example? It is the first sample. A loss against a profit: the second number is bigger. It shows the case where our first guess has to change.

**Example 2:** `12000 -300` → `12000`

Why this example? It is the second sample. Now the first number is bigger, so the first guess is already right and nothing changes.

**Example 3:** `-700 -700` → `-700`

Why this example? Equal values. A program that only handles "a is bigger" and "b is bigger" may print nothing at all here.

**Example 4:** `2147483647 -1` → `2147483647`

Why this example? The values sit at the edge of `int`. The answer is easy for a human, but `a - b` is 2147483648, which does not fit in `int`. It tests whether the code compares directly.

**Observations.**

- For any 2 numbers, exactly one of these is true: `a > b`, `a < b`, or `a == b`. In the last case either value is the answer.
- So we can start with a guess, `bigger = a`, and change it only when `b` is really bigger. The equal case then needs no extra code.
- A direct comparison like `b > a` never overflows. The computer compares the 2 stored values as they are.

### Brute force

Put both numbers in a list, sort it, and take the last item.

```text
READ a, b
values ← sort [a, b] from small to big
PRINT the last item of values
```

This is correct for every pair, including equal ones and the `int` edges. But it uses a sort to compare just 2 numbers, and it hides the decision we came here to learn.

### Optimal

This is the "default, changed only sometimes" shape from the lesson.

```text
READ a, b
bigger ← a
IF b > bigger:
    bigger ← b
PRINT bigger
```

For `-2500 4000`: the guess is −2500, the test `4000 > -2500` is true, so `bigger` becomes 4000. For `12000 -300`: the guess is 12000, the test `-300 > 12000` is false, so `bigger` stays 12000. For `-700 -700`: the test `-700 > -700` is false, and the guess −700 is already right.

An `if-else` with 2 prints is also correct: `if (a >= b)` print `a`, `else` print `b`. The guess form is worth learning, because it grows to many numbers without new branches.

**A wrong turn.** The comparison the wrong way round: `if (a < b)` print `a`, `else` print `b`. It reads almost the same, but it prints the smaller value every time. Read the condition aloud with the sample: "if −2500 is less than 4000, print −2500". That sounds wrong at once.

**Another wrong turn.** Test the difference: `if (a - b > 0)` print `a`. In maths this is the same as `a > b`. In an `int` it is not. For `2147483647 -1`, `a - b` should be 2147483648, but `int` stops at 2147483647. In Java the value wraps around to −2147483648, the test is false, and the program prints `-1`. In C and C++ signed overflow is undefined behaviour, which is worse: anything may happen.

**A third wrong turn.** 2 separate strict tests: `if (a > b)` print `a`, and then `if (b > a)` print `b`. When `a == b`, both tests are false and the program prints nothing.

> **Note:** To compare 2 numbers, compare them: `b > a`. Never subtract first. Subtraction can overflow; comparison cannot.

## Writing The Solution

Check these before you submit:

- Do I start with `bigger = a` and change it only when `b > bigger`?
- Do I compare directly, with no `a - b` anywhere?
- Does my code print something when `a == b`?
- Is the comparison pointing the right way (`b > bigger`, not `b < bigger`)?
- Did I test 2 equal negative numbers and a pair at the `int` edges?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the sample `-2500 4000`.

[[visual:bigger-dry-run]]

| Step | a | b | `b > bigger` | bigger |
|---|---|---|---|---|
| read | -2500 | 4000 | – | – |
| guess | -2500 | 4000 | – | -2500 |
| check | -2500 | 4000 | true | -2500 |
| take | -2500 | 4000 | – | 4000 |

Then `4000` is printed. On the second sample the `check` row says `false`, the `take` row never happens, and 12000 is printed.

**What is the time complexity?** O(1). One assignment, one comparison, maybe one more assignment, and one print. The brute force sorts 2 items, also O(1), but with more work.

**What is the space complexity?** O(1): 3 `int` boxes.

**Interesting observations.**

- The guess pattern works for any number of values. With 3 values you would write 2 such `if` lines, one after the other. With loops, one `if` inside the loop handles all of them.
- For the smaller value, keep the same shape and flip one character: `if (b < smaller)`.
- Many sorting and ranking bugs in real code come from "compare by subtracting". It is a habit worth dropping now, while programs are small.

**Common mistakes.**

- The comparison pointing the wrong way, which prints the smaller value.
- `if (a - b > 0)`, which overflows at the `int` edges.
- 2 strict `if`s with no case for equal values.
- `if (b > bigger);` with a `;`, so `bigger = b;` runs every time and the program always prints `b`.

> **Note:** For any "pick one of 2 values" problem, test 3 pairs: first bigger, second bigger, and equal. Then add one pair at the edges of the range.

**Related problems.** `voter-eligibility` compares 1 value with a fixed number. `free-delivery-check` compares with a fixed number too, and then computes a different total in each block.

**Interview follow-up.** How would you find the bigger of `a` and `b` and also say who had it, Hetal or Jignesh? Keep a second variable, `who`, with the guess `"Hetal"`, and change it inside the same `if` block that changes `bigger`. One decision, 2 updates, inside one pair of braces.

**Start with a guess, change it only when the other value is bigger, and compare directly instead of subtracting.**
