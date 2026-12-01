## Problem

**An account has `b` paise (0 ≤ b ≤ 10^12) and a person asks for `w` paise (1 ≤ w ≤ 10^12). If `w` is at most `b`, print the new balance `b - w`. Otherwise print `INSUFFICIENT`.**

```text
Input:  250000 120000
Output: 130000
```

This problem mixes 2 lessons. The `if` must use the right operator for "at most". And every number must live in a type big enough for 10^12. A program can have a perfect `if` and still print garbage, if one box is an `int`.

## Understand The Problem

**Input.** One line with 2 whole numbers, `b` and `w`. The starter has already read them into `long long` (C, C++) or `long` (Java) variables.

- Can `w` equal `b`? **Yes.** "At most" includes equal. The person takes out everything, and 0 is left.
- Can `b` be 0? **Yes.** An empty account. Since `w` is at least 1, the answer is then always `INSUFFICIENT`.
- How big can the new balance be? Up to 10^12 - 1, when `b` is 10^12 and `w` is 1. That is far above the `int` limit of about 2.1 × 10^9.
- Can the new balance be negative? Not in our output. We only subtract when `w` is at most `b`.

**Output.** One line: a whole number, or the word `INSUFFICIENT`.

**Process.** Compare the request with the balance. If the balance is enough, take the money out and show what is left. If not, refuse.

> **Note:** "At most `b`" is `<= b`. "Less than `b`" would be `< b`. "More than `b`" is `> b`. Translate the words into an operator before you type, and the boundary case takes care of itself.

## Coming Up With The Solution

Let us work through some requests by hand.

**Example 1:** `250000 120000` → `130000`

Why this example? It is the first sample. 120000 is at most 250000, so the money comes out. 250000 - 120000 = 130000 paise are left.

**Example 2:** `50000 80000` → `INSUFFICIENT`

Why this example? It is the second sample. 80000 is more than 50000. The condition `w <= b` is false, so the `else` block refuses.

**Example 3:** `70000 70000` → `0`

Why this example? It is the tie. The person asks for exactly the whole balance. The rule says "at most", so this is allowed and 0 is left. A program with `w < b` says `INSUFFICIENT` here, and an honest customer goes home without money.

**Example 4:** `1000000000000 1` → `999999999999`

Why this example? It is the biggest new balance. If the result is put in an `int`, it does not fit, and a wrong number comes out. The `if` is right, but the type is not.

**Observations.**

- There is one condition: `w <= b`.
- The `if` block does the subtraction. The `else` block prints the word.
- All 3 values, `b`, `w` and `b - w`, need a 64-bit type.

### Brute force

Take the money out first, and then look at what is left:

```text
READ b, w
after ← b − w
IF after < 0:
    PRINT "INSUFFICIENT"
ELSE:
    PRINT after
```

For `50000 80000`, after is -30000, which is negative, so `INSUFFICIENT`. For `70000 70000`, after is 0, which is not negative, so 0 is printed. It is correct, and in 64 bits the subtraction is always safe here, because the numbers are at most 10^12. It is a good checker, but it computes a balance even when the answer is a refusal.

### Optimal

```text
READ b, w
IF w <= b:
    left ← b − w
    PRINT left
ELSE:
    PRINT "INSUFFICIENT"
```

On the first sample, `120000 <= 250000` is true, so left is 130000 and it is printed. On the second sample, `80000 <= 50000` is false, so `INSUFFICIENT` is printed. The subtraction only happens when it makes sense.

**A wrong turn: `<` instead of `<=`.** `if (w < b)` passes both samples. It fails only when `w` equals `b`. Ties are rare in random tests, so this bug can live for a long time. That is why a tie must always be in your own tests.

**A wrong turn: an `int` for the result.**

```text
long long b, w;
...
int left = b - w;
```

The inputs are read correctly, so the mistake is easy to miss. But `left` is an `int`. For `1000000000000 1`, the value 999999999999 is squeezed into 32 bits, and a broken number comes out. The rule from the overflow chapter still holds inside an `if`: every box must be big enough for its biggest value.

> **Note:** When the bounds pass 2^31 - 1, check every variable, not only the ones that are read. Results and temporary values need `long long` / `long` too.

**A wrong turn: swapped sides.** `if (b <= w)`. It reads almost the same, but it asks the opposite question. For the first sample it refuses, and for the second it prints -30000.

## Writing The Solution

Check these before you submit:

- Is the condition `w <= b`, not `w < b` and not `b <= w`?
- Are `b`, `w` and the new balance all `long long` / `long`?
- In C, do I print with `%lld`?
- Is the word spelt `INSUFFICIENT`, in capitals?
- Did I test a tie, like `70000 70000`?

[[code-tabs]]

In JavaScript, a plain `Number` is fine here. 10^12 is far below 2^53 - 1, so every value is exact. `BigInt` is only needed above that.

## Testing / Reflection

Let us dry-run the code on the sample `250000 120000`.

[[visual:atm-dry-run]]

| Step | b | w | left |
|---|---|---|---|
| read | 250000 | 120000 | – |
| check | 250000 | 120000 | – |
| left | 250000 | 120000 | 130000 |

Then `130000` is printed. For `50000 80000` the step "left" never happens, and the `else` block prints the word.

**What is the time complexity?** O(1). One comparison, at most one subtraction, one print. The brute force is O(1) as well.

**What is the space complexity?** O(1): 3 numbers.

**Interesting observations.**

- The answer is never a negative number, because the subtraction sits inside the `if`.
- `b` = 0 always gives `INSUFFICIENT`, because `w` is at least 1.
- The answer 0 appears only for a tie. So if your program never prints 0, it probably has the `<` bug.

**Common mistakes.**

- `w < b`, which refuses the whole balance.
- An `int` somewhere: the read, the result, or the print format in C (`%d` instead of `%lld`).
- `b <= w`, the sides swapped.
- Printing the word in small letters, `insufficient`.

> **Note:** A good test set for any "allowed or not" rule has 4 inputs: clearly allowed, clearly refused, the exact tie, and the biggest values. Here they are `250000 120000`, `50000 80000`, `70000 70000` and `1000000000000 1`.

**Related problems.** `last-digit-same` also compares 2 numbers with one `if`, after a small fix with `abs`. `clock-12-hour` uses separate `if` blocks to build a 12-hour time.

**Interview follow-up.** Real machines also have a daily limit, say 1000000 paise. How would you add it? With one condition per `if`, you can check the limit first and then put the balance check inside that `if` as a nested `if`. Later in S1, `&&` joins both checks into one condition.

**Turn the words into the right operator, and give every big value a big enough box.**
