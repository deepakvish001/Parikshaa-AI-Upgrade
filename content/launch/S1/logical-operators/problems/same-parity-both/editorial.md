## Problem

**2 card numbers `a` and `b` (each from −10^9 to 10^9). Print `SAME` if both are even or both are odd, otherwise print `DIFFERENT`.**

```text
Input:  14 -6
Output: SAME
```

The rule is "both this, or both that". That is 2 groups joined by `||`, and each group is an `&&` of 2 checks. The logic is short. The trap is in the remainder: for a negative odd number, `% 2` does not give 1 in C, C++, Java or JavaScript.

## Understand The Problem

**Input.** One line with 2 whole numbers. The starter has already read them into `int` variables `a` and `b`.

- Is 0 even? **Yes.** 0 % 2 is 0. So `0 0` is `SAME`, and `0 7` is `DIFFERENT`.
- Can the numbers be negative? **Yes.** -6 is even and -7 is odd, just like 6 and 7.
- What is `-7 % 2`? In C, C++, Java and JavaScript it is `-1`. The remainder keeps the sign of the number on the left. In Python it is 1. So `% 2 == 1` is not a safe test for odd.
- Is `int` enough? **Yes.** We only take `% 2`. Nothing grows.

**Output.** One word on one line: `SAME` or `DIFFERENT`.

**Process.** Decide if both are even. Decide if both are odd. If either is true, print `SAME`.

> **Note:** The safe tests are `x % 2 == 0` for even and `x % 2 != 0` for odd. Both only ask "is the remainder 0?", and 0 has no sign. Then negative numbers cannot fool you.

## Coming Up With The Solution

Let us check some pairs by hand.

**Example 1:** `14 -6` → `SAME`

Why this example? It is the first sample. 14 % 2 is 0 and -6 % 2 is 0, so both are even. The first group is true, so `||` is true and we do not need the second group.

**Example 2:** `-7 12` → `DIFFERENT`

Why this example? It is the second sample. -7 % 2 is `-1`, not 0, so -7 is odd. 12 is even. Not both even, not both odd: both groups are false.

**Example 3:** `-3 -5` → `SAME`

Why this example? Both are odd, and both are negative. In C++, -3 % 2 is `-1` and -5 % 2 is `-1`. A program that tests odd with `% 2 == 1` finds neither number odd and neither number even. It falls through and prints `DIFFERENT`.

**Example 4:** `3 5` → `SAME`

Why this example? Both are odd. A program that only checks "both even" prints `DIFFERENT` here. Both samples pass that program, because the one `SAME` sample is even. This is why the tests must have a both-odd pair.

**Observations.**

- There are exactly 4 kinds of pairs: even-even, odd-odd, even-odd, odd-even. The first 2 are `SAME`.
- A number is odd exactly when it is not even. So `x % 2 != 0` is the same as `!(x % 2 == 0)`.
- `SAME` means "a and b have the same answer to the question: is it even?".

### Brute force

Look at the last digit. A whole number is even exactly when its last digit is 0, 2, 4, 6 or 8. Use the size of the number, so the minus sign does not get in the way:

```text
READ a, b
aEven ← last digit of abs(a) is one of 0 2 4 6 8
bEven ← last digit of abs(b) is one of 0 2 4 6 8
IF aEven == bEven:
    PRINT "SAME"
ELSE:
    PRINT "DIFFERENT"
```

This is correct and avoids the negative remainder. But it turns a number into text to read one digit, which is slow and roundabout for such a small question.

### Optimal

```text
READ a, b
bothEven ← (a % 2 == 0) AND (b % 2 == 0)
bothOdd  ← (a % 2 != 0) AND (b % 2 != 0)
IF bothEven OR bothOdd:
    PRINT "SAME"
ELSE:
    PRINT "DIFFERENT"
```

In one line of C++ or Java it is `if ((a % 2 == 0 && b % 2 == 0) || (a % 2 != 0 && b % 2 != 0))`. On the first sample, `bothEven` is true. On the second, both groups are false.

**A wrong turn: `% 2 == 1`.** This line looks right:

```text
a % 2 == 1 && b % 2 == 1 || a % 2 == 0 && b % 2 == 0
```

The grouping is fine, because `&&` goes before `||`. The bug is the 1. In C++ and Java, -3 % 2 is `-1`. So for `-3 -5` the odd group is false, the even group is false, and the program prints `DIFFERENT`. It passes both samples and every test with only positive odd numbers. Only a negative odd number shows the bug.

> **Note:** Python gives `-7 % 2 == 1`, because its `%` follows the sign of the right side. So the `== 1` bug hides when you test in Python and shows up when you submit in C++. Write `!= 0` in every language and the difference stops mattering.

**Another wrong turn: comparing remainders.** `a % 2 == b % 2` looks clever. For `-7 5` the remainders are `-1` and 1, so it prints `DIFFERENT`, but both are odd.

**A small wrong turn.** Only "both even", with no odd group. `3 5` prints `DIFFERENT`. Read the rule again: it has 2 groups, so the code needs 2 groups.

## Writing The Solution

Check these before you submit:

- Is odd tested with `% 2 != 0`, never `% 2 == 1`?
- Are there 2 groups, both-even and both-odd?
- Is each group an `&&`, and are the groups joined with `||`?
- Did you try a pair of negative odd numbers like `-3 -5`?
- Do you print `SAME` and `DIFFERENT` in capital letters?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the sample `14 -6`.

[[visual:parity-dry-run]]

| Step | a | b | both_even | both_odd |
|---|---|---|---|---|
| read | 14 | -6 | – | – |
| even | 14 | -6 | true | – |
| odd | 14 | -6 | true | false |

Then `both_even || both_odd` is true, and `SAME` is printed.

**What is the time complexity?** O(1). 4 remainders and a few comparisons. The brute force is O(1) too, since a number up to 10^9 has at most 10 digits.

**What is the space complexity?** O(1): 2 numbers and 2 flags.

**Interesting observations.**

- 2 numbers have the same parity exactly when their difference is even. That gives another one-line test, `(a - b) % 2 == 0`, and it works with negative numbers too, because it only compares with 0.
- The rule "both A or both not A" is a common shape. You will see it again for signs: "both positive or both negative".
- `!= 0` and `== 0` are the only remainder tests that never care about the sign.

**Common mistakes.**

- `% 2 == 1` for odd, which fails on negative odd numbers in C, C++, Java and JavaScript.
- Leaving out the both-odd group.
- `a % 2 == b % 2`, which treats `-1` and 1 as different.
- `&&` between the groups, which can never be true, since a number cannot be even and odd.

> **Note:** When negative numbers are allowed and you use `%`, always try at least one negative odd input before you submit. It is the input that breaks the most code.

**Related problems.** `outside-range-not` uses `!` and De Morgan's law on a range. `safe-divide-check` uses `%` too, with a guard so it never divides by 0.

**Interview follow-up.** How would you check that 3 numbers `a`, `b`, `c` all have the same parity? Extend each group: `(a % 2 == 0 && b % 2 == 0 && c % 2 == 0) || (a % 2 != 0 && b % 2 != 0 && c % 2 != 0)`. A follow-up: can you do it with fewer checks, using the difference idea?

**For odd, write `% 2 != 0`, and give each group its own `&&`.**
