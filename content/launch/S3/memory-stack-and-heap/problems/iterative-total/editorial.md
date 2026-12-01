## Problem

**A passbook has `n` days, and on day `i` a member saves `d_i` coins, a digit from 0 to 9. The balance after day `k` is d_1 + … + d_k. Print the final balance, and the sum of the balances of all `n` days modulo 1000000007.**

```
Input:
5
30412

Output:
10
31
```

The deposits are 3, 0, 4, 1 and 2. The balances after each day are 3, 3, 7, 8 and 10. The final balance is 10, and 3 + 3 + 7 + 8 + 10 = 31.

## Understand The Problem

Let's not jump to code. Let's read the problem slowly and ask questions first.

> **Note:** This problem is easy to compute and easy to crash. The interesting question is not "what is the formula?" but "how deep does my program go?"

Break the statement into parts:

- **Deposits.** One digit per day, given as a single string with no spaces.
- **Balance after day k.** The running total of the first `k` digits.
- **Two answers.** The last balance, and the sum of all `n` balances, taken modulo 10^9 + 7.

The shape of the solution, before we know it:

```
passbook(digits) -> (final balance, sum of balances mod 1000000007)
```

### Questions about the input

- How many days? **From 1 to 10^6.**
- Why a string and not numbers with spaces? **To keep the input small.** 10^6 digits make about 1 MB; with spaces it would be 2 MB.
- Can a deposit be 0? **Yes.** Even the first one.

### Questions about the output

- How big is the final balance? **At most 9 · 10^6.** It fits in an `int`, and we print it as it is.
- How big is the true sum of balances? If every digit is 9, the balances are 9, 18, …, 9n. Their sum is 9 · n(n + 1) / 2, about 4.5 · 10^12 for n = 10^6. That is why the statement asks for it modulo 10^9 + 7.

## Coming Up With The Solution

Let's try a few passbooks by hand.

**Example 1:** `30412` → balances 3, 3, 7, 8, 10 → answers 10 and 31.

**Why this example?** It has a 0 deposit, so one balance repeats. A program that skips zeros miscounts.

**Example 2:** `99999999` → balances 9, 18, …, 72 → answers 72 and 9 · 36 = 324.

**Why this example?** Every balance is 9 times its day number, so we can check the sum with the formula 9 · 8 · 9 / 2 = 324.

**Example 3:** one digit `0` → answers 0 and 0.

**Why this example?** It is the smallest input. Both answers are 0, and the output still has 2 lines.

Observations:

- Each balance is the previous balance plus today's digit. So we never need to add the first `k` digits again.
- The sum of balances grows the same way: add today's balance to the running sum.
- Both values only need the previous day. That is a loop with two variables.

### Brute force

Count how often each digit is used. Digit `d_i` is part of the balances of days i, i + 1, …, n, so it is counted n − i + 1 times. The sum of balances is d_1 · n + d_2 · (n − 1) + … + d_n · 1. Python adds this with exact big integers and takes the mod once at the end. It is a different route to the same number, so it makes a good checker.

### Optimal

Walk through the days once:

```
balance = 0, total = 0
for each digit d:
    balance = balance + d
    total = (total + balance) mod 1000000007
print balance, total
```

That is O(n) time and O(1) extra memory.

Now the tempting wrong turn. The definition is "balance after day k = balance after day k − 1 plus d_k", which reads like recursion. So you write a function `walk(i, balance)` that handles day `i` and then calls `walk(i + 1, ...)` for the rest. It is short and it works on Example 1. **But this gives the wrong answer!** Not a wrong number, but a crash. Every call waits for the next call to return, so on day 10^6 there are 10^6 calls alive at once. Each one keeps a **stack frame**: its parameters, its local variables and the place to return to.

- Python allows about 1000 nested calls by default. On a passbook of 1001 days it stops with `RecursionError`: a Runtime Error.
- In C++ each frame takes some tens of bytes. 10^6 frames need tens of MB, and the stack is usually 8 MB. The program usually crashes with a segmentation fault, or the judge just sees no output.
- Java's stack is also limited. A judge may give a large stack, but you can't count on it.

> **Note:** Recursion uses memory you never declared. The depth of the recursion, not the number of calls, decides how much stack it needs. A loop uses the same 2 variables for all 10^6 days.

The second trap is the sum. In C++ and Java, if you add all balances into an `int` and take the mod only at the end, the true sum (up to about 4.5 · 10^12) wraps around long before the end. Take the mod at every step. Then `total` stays below 10^9 + 7 and `total + balance` stays below 1.01 · 10^9, which fits even in an `int`. The reference uses `long long` / `long` anyway, as a habit.

## Writing The Solution

Sanity checks first:

- Is there a loop and no recursion?
- Is the digit turned into a number (`ch - '0'` in C++ and Java, `byte - 48` in Python)?
- Is the mod taken inside the loop?
- Is the input read fast? 10^6 characters: read the string at once in C++ (`cin >> s` after turning off sync) and read bytes in Java, not `Scanner`.

[[code-tabs]]

> **Note:** The C++ and Java code is the same line by line. Java reads the string byte by byte because it only needs one digit at a time.

## Testing / Reflection

Let's run the code on the first sample and watch the balance and the running sum.

[[visual:passbook-dry-run]]

**Time complexity:** O(n): one step per day.

**Space complexity:** O(1) besides the input string, and O(1) stack. The recursive version needs O(n) stack.

Interesting observations:

- **Two programs can do the same work and need very different memory.** The loop and the recursion both make n steps, but one keeps 1 frame and the other keeps n.
- **Python's limit is a safety net.** `sys.setrecursionlimit` can raise it, but then the real C stack may run out and the program dies without a clear message.
- **"Depends only on the previous step" means "use a loop".** That is the signal to watch for.

How we tested it:

- Passbooks of 1001 days and of 10^6 days, to catch recursion.
- Long passbooks of 9s, where the true sum is far above an `int`.
- Passbooks of zeros and passbooks that start with zeros.

Common mistakes:

- Writing the running total as recursion.
- Taking the mod only at the end, in an `int`.
- Reading the digit as its character code (`'3'` is 51, not 3).

Related problems in this chapter: `deep-chain-walk` (depths in a tree where recursion is just as dangerous) and `iterative-factorial-mod` (another value built step by step from the previous one).

Interview follow-ups:

- What if the passbook were given as a linked list? The same loop works: follow `next` until it is empty.
- Can you get the sum of balances without the running balance? Yes, the brute formula: digit `i` counts n − i + 1 times.

**Revision card:** balance += d; total = (total + balance) mod 10^9 + 7; a loop keeps O(1) stack, recursion keeps O(n).

**If each step needs only the step before it, a loop is enough, and a loop never runs out of stack.**
