## Problem

**At a school reunion, every 2 people shake hands exactly once. For each reunion with `n` people, print the number of handshakes. There are up to 10^4 reunions, and `n` can be as large as 2 · 10^9.**

```
Input:
3
1
4
7

Output:
0
6
21
```

1 person has nobody to greet, so the answer is 0. With 4 people, call them A, B, C and D. The pairs are AB, AC, AD, BC, BD and CD: 6 handshakes. With 7 people there are 21.

This chapter is about a way of working, not a trick. We will follow its 4 steps in order: understand, plan, code, check. The problem is easy, so we can watch each step clearly.

## Understand The Problem

**Step 1: understand.** Say the problem again in your own words before you think about code.

> **Note:** A good restatement is short. Here it is: "count the pairs that can be made from `n` people". A handshake is just a pair.

Break the statement into parts:

- **Every 2 people shake hands exactly once.** So A with B and B with A are the same handshake. Order does not matter.
- **Nobody shakes their own hand.** So A with A is not counted.
- **Many reunions.** There are `t` questions and one answer per line.

### Questions about the input

- How small can `n` be? **1.** Then the answer is 0.
- How large can `n` be? **2 · 10^9.** This is the number that decides the method.
- How many reunions? **Up to 10^4.**

### Questions about the output

- How large is the biggest answer? For `n` = 2 · 10^9 it is about 2 · 10^18.
- Does it fit in a 32-bit `int`? **No.** An `int` holds at most 2147483647, about 2.1 · 10^9.
- Does it fit in `long long` (C++) or `long` (Java)? **Yes.** They hold up to about 9.2 · 10^18.

Reading the limits told us 2 things before any code. The method must not loop up to `n`, and the answer needs 64 bits.

## Coming Up With The Solution

**Step 2: plan.** Work small examples by hand, look for edge cases, write a brute force, and then look for an observation.

**Example 1:** `n = 1` → 0.

**Why this example?** It is the smallest input. A formula that gives 1 or a negative number here is wrong.

**Example 2:** `n = 4` → 6.

**Why this example?** It is small enough to list every pair by hand, so we can fully trust the answer.

**Example 3:** `n = 50000` → 1249975000.

**Why this example?** The answer fits in an `int`, but the product 50000 · 49999 = 2499950000 does not. It catches the most common bug in this problem.

Edge cases found in this step:

- `n = 1`: no handshakes at all.
- `n = 2`: exactly 1 handshake.
- `n` = 46342: the first `n` where n · (n − 1) does not fit in an `int`.
- `n` = 65537: the first `n` where the answer itself does not fit in an `int`.
- `n` = 2 · 10^9: the largest answer, about 2 · 10^18.

### Brute force

Count the pairs one by one. Number the people from 0 to n − 1. Person `a` shakes hands with every person `b` after them:

```
count = 0
for a in 0 .. n-1:
    for b in a+1 .. n-1:
        count = count + 1
```

This is clearly correct, and that is why we write it first. But it takes about n²/2 steps. For `n` = 2 · 10^9 that is 2 · 10^18 steps. A computer does about 10^8 simple steps in a second, so this would run for hundreds of years.

### Optimal

**Observation:** let people arrive one by one and count the new handshakes. The 1st person shakes 0 hands, the 2nd shakes 1, the 3rd shakes 2, and the last one shakes n − 1. So the answer is 0 + 1 + 2 + … + (n − 1).

Now pair the terms from both ends: 0 with n − 1, then 1 with n − 2, and so on. Every pair adds up to n − 1, and there are n/2 pairs. So the sum is n · (n − 1) / 2.

Here is a second way to see it. Each of the `n` people shakes n − 1 hands, which gives n · (n − 1). But this counts every handshake twice, once from each side. So we divide by 2.

Check with `n = 4`: 4 · 3 / 2 = 6. Correct. Check with `n = 7`: 7 · 6 / 2 = 21. Correct.

A tempting wrong turn is "everyone meets everyone, so the answer is n · n / 2". **But this gives the wrong answer!** For `n = 4` it gives 8, not 6. The term n · n counts each person shaking their own hand. The fix is n − 1, not n.

> **Note:** Is n · (n − 1) always even? Yes. Of 2 numbers in a row, one is always even. So the division by 2 is exact, and integer division loses nothing.

## Writing The Solution

**Step 3: code.** Turn the plan into small, clean pieces. First the pseudocode:

```
read t
repeat t times:
    read n
    print handshakes(n)

handshakes(n):
    return n * (n - 1) / 2
```

A helper function with a clear name keeps the main loop short. Sanity checks before you type:

- Is `n` read into a **64-bit** variable? In C++, `int n; long long ans = n * (n - 1) / 2;` is still wrong. The product is computed in `int` first and only then copied into the `long long`. Make `n` a `long long`, or write `1LL * n * (n - 1) / 2`.
- In Java the same rule holds. Make `n` a `long`, or write `(long) n * (n - 1) / 2`.
- In JavaScript, 4 · 10^18 is above 2^53, so use `BigInt`.
- Is the division done **after** the multiplication? `n / 2 * (n - 1)` loses the half when `n` is odd.
- Is the output built in one string and printed once? With 10^4 lines this keeps the program fast.

[[code-tabs]]

> **Note:** Python integers never overflow, so the Python code looks just like the pseudocode. In C++ and Java the type is part of the answer.

## Testing / Reflection

**Step 4: check.** First run the samples. Then run the edge cases from step 2. Then do a stress test: a small generator makes many random `n` up to 1000, and you compare the brute force with your fast code on each one. Any difference shows a bug, together with a small input to debug it.

Let's watch the code on 3 reunions with 1, 4 and 5 people.

[[visual:handshake-dry-run]]

**Time complexity:** O(1) per reunion, so O(t) in all. The brute force was O(n²) per reunion.

**Space complexity:** O(1) besides the output.

What each step gave us:

- **Understand** turned "handshakes" into "pairs".
- **Plan** found the overflow at 46342, and the formula through one observation.
- **Code** used a helper and a 64-bit type.
- **Check** compared the formula with the brute force.

Common mistakes:

- Computing `n * (n - 1)` in a 32-bit `int`.
- Using n · n / 2, which counts each person greeting themselves.
- Looping over all pairs when `n` is huge.

Related problems in this chapter: `chocolate-break-count` (another count found through one observation) and `alternate-sign-total` (a long sum with a short formula).

Interview follow-ups:

- What if there are 2 teams, and only people from different teams shake hands? Then the answer is a · b for team sizes a and b.
- What if `n` could be 10^10? Then n · (n − 1) is about 10^20, above 64 bits. Even the answer, about 5 · 10^19, is too big. You need `__int128` in C++ or `BigInteger` in Java.

**Read the limits first: they told us the method and the type before we wrote a single line.**
