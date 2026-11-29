## Problem

**3 different whole numbers `a`, `b` and `c`, each from −10^9 to 10^9. Print the one that is neither the largest nor the smallest.**

```text
Input:  450000 -120000 -780000
Output: -120000
```

Finding the largest of 3 numbers is a classic first problem. The middle one is harder, because "largest" is 1 comparison per number, but "middle" needs 2: something below it **and** something above it. This problem trains careful case analysis with `&&` and `||`. It also hides a trap from the module on integer limits, for anyone who tries a clever formula.

## Understand The Problem

**Input.** One line with 3 whole numbers. The starter has already read them into `int` variables. Each one fits in an `int`, since 10^9 is less than 2^31 − 1 = 2147483647.

Let us ask the questions before writing code:

- Can 2 numbers be equal? No, all 3 are different. So there is always exactly 1 middle number.
- Can they be negative? Yes. A loss of 780000 is smaller than a loss of 120000, so -780000 < -120000.
- Is the middle number always `b`, the one in the middle position? No. "Middle" means middle by value. It can be `a`, `b` or `c`.

**Output.** One line with the middle number, with its minus sign if it has one.

**Process.** Find which of the 3 numbers has 1 number below it and 1 number above it.

> **Note:** For 3 different numbers there are 6 possible orders, like `1 2 3`, `1 3 2` and so on. A correct answer must work for all 6. Writing the 6 orders down is the fastest way to find a case your code forgets.

## Coming Up With The Solution

When is `a` the middle? When 1 of the others is smaller and the other is larger. That can happen in 2 ways: `b < a < c`, or `c < a < b`. In code, `b < a < c` must be written as `b < a && a < c`, because `b < a < c` in C++ compares a `bool` with `c`.

**Example 1:** `450000 -120000 -780000` → `-120000`

Why this example? It is the first sample. `a` is the largest, so it is not the middle. `b` is the middle, but in the order `c < b < a`, from large to small. Code that only checks `a < b && b < c` for `b` misses this order and prints `c`.

**Example 2:** `300000 900000 600000` → `600000`

Why this example? It is the second sample, and the middle one is `c`. Code that checks `a` and then just assumes `b` prints 900000 here. Every one of the 3 positions must be able to win.

**Example 3:** `3 2 1` → `2`

Why this example? It is the small version of example 1: a falling order with `b` in the middle. Small numbers make the order easy to see by eye.

**Example 4:** `1000000000 999999999 999999998` → `999999999`

Why this example? All 3 numbers are near the top bound. Comparisons work fine here. But their sum is 2999999997, which is larger than 2147483647, so any idea that adds them in an `int` breaks.

**Observations.**

- Each number has its own test: 2 orders, joined with `||`, and each order is 2 comparisons joined with `&&`.
- We need to test only `a` and `b`. If neither is the middle, `c` must be, since there is always exactly 1 middle.
- Only comparisons are used. A comparison never overflows, however big the numbers are.

### Brute force

Put the 3 numbers in order and take the one in position 2:

```text
READ a, b, c
put a, b, c in order from small to large: x, y, z
PRINT y
```

In Python this is `sorted([a, b, c])[1]`, a 1-line checker. Without a sort, you would need a few swaps to put 3 numbers in order, which is the topic of another problem. It is correct, but it is a different skill from the one this problem trains.

### Optimal

```text
READ a, b, c
IF (b < a AND a < c) OR (c < a AND a < b):
    ans ← a
ELSE IF (a < b AND b < c) OR (c < b AND b < a):
    ans ← b
ELSE:
    ans ← c
PRINT ans
```

The brackets matter. Each bracket is 1 order, and the `||` joins the 2 orders. Since `&&` is done before `||`, the code would work without them, but with them the reader sees the 2 orders at once.

**A wrong turn: checking only 1 order.** Writing `a < b && b < c` for `b` looks natural, because it reads from left to right. But it misses `c < b < a`. Sample 1 is exactly that order, so the code falls into `else` and prints `c`.

**Another wrong turn: assuming `b`.** If `a` is not the middle, it is tempting to print `b`. But `c` can be the middle too, as in sample 2.

**A third wrong turn: the sum formula.** There is a clever idea: the middle is the sum minus the largest minus the smallest. In Java someone writes:

```java
long sum = a + b + c;
int big = Math.max(a, Math.max(b, c));
int small = Math.min(a, Math.min(b, c));
System.out.println(sum - big - small);
```

The `long` looks safe, but it is not. `a`, `b` and `c` are `int`, so `a + b + c` is added in `int` first, and only the result is put into the `long`. For example 4, 2999999997 is too big for an `int`, so it wraps to a negative number, and the answer is wrong by 2^32.

> **Note:** A wider variable on the left does not make the sum on the right wider. The type of `a + b + c` depends only on `a`, `b` and `c`. To add in 64 bits you must widen a part of the sum, as in `(long) a + b + c`. Here it is simpler to avoid the sum and compare.

## Writing The Solution

Check these before you submit:

- Does the test for `a` have 2 orders, `b < a && a < c` and `c < a && a < b`?
- Does the test for `b` also have 2 orders?
- Is `c` the answer in the `else`, with no test?
- Did you write `x < y && y < z`, never `x < y < z`?
- Is there no sum of the 3 numbers in an `int`?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the first sample, `450000 -120000 -780000`.

[[visual:middle-dry-run]]

| Step | a | b | c | test | ans |
|---|---|---|---|---|---|
| read | 450000 | -120000 | -780000 | – | – |
| check-a | 450000 | -120000 | -780000 | false | – |
| check-b | 450000 | -120000 | -780000 | true | -120000 |
| print | 450000 | -120000 | -780000 | – | -120000 |

`a` fails both orders, because nothing is above it. `b` passes the order `c < b < a`, so -120000 is printed and `c` is never checked.

Then run all 6 orders of `1 2 3`, and 2 tests near the bounds, like example 4 and its negative mirror `-999999999 -1000000000 -999999998`.

**What is the time complexity?** O(1): at most 8 comparisons, whatever the numbers. Sorting 3 numbers is also O(1).

**What is the space complexity?** O(1): 3 numbers and the answer.

**Interesting observations.**

- There is a short form with `max` and `min`: the middle is `max(min(a, b), min(max(a, b), c))`. It is correct and safe from overflow, but much harder to check by eye.
- The test for `a` can also be written as "exactly 1 of `b` and `c` is smaller than `a`". That is the same idea as before, said in a different way.
- In Python the sum idea would work, since Python numbers never overflow. The bug only exists in C, C++ and Java, which is why the `int` sizes matter.

**Common mistakes.**

- Checking 1 order per number instead of 2.
- Printing `b` without checking `c`.
- Writing `b < a < c`, which compiles in C++ and gives nonsense.
- Using the sum formula in `int`, or with a `long` on the left only.

> **Note:** When a problem says "print the middle", "print the second largest" or "print the one that is not the biggest", list every order before coding. 3 numbers have only 6 orders, so your tests can cover all of them.

**Related problems.** `shipping-charge-zone` also asks you to cover every case, with a `default` for the rest. `sort-three-numbers` puts all 3 numbers in order, which gives the middle as a bonus.

**Interview follow-up.** What if the numbers may be equal, like `5 5 9`? Then the middle is 5, but our tests use `<`, so no test is true and the code prints `c` = 9. Change every `<` to `<=` and the tests still work, since 5 is then `<=` both 5 and 9.

**A number is the middle when 1 number is below it and 1 is above it, in either order; check `a`, then `b`, let `c` be the rest, and never add the 3 in `int`.**
