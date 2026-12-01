## Problem

**A machine shows a token `x` in `0 … m − 1`, and each press replaces it by `f(x) = (x · x + c) mod m`. Starting from `x0` (press 0), find the first press that shows a token seen before, and the number of tokens in the loop that follows. Use only a few variables.**

```text
Input          Output
2              6 2
11 1 3         1 1
1 0 0
```

Machine 1 shows `3, 10, 2, 5, 4, 6, 4, …`. Press 6 shows 4, which press 4 already showed, and the loop is `4, 6`. Machine 2 has `m = 1`, so the only token is 0: press 1 already repeats, and the loop has one token.

## Understand The Problem

Let's not jump to code. There is no array and no list in this problem, only a rule. The first job is to see the linked list hiding inside the rule.

> **Note:** "Each value decides the next value" is the definition of a linked list without the memory. Whenever you see a rule `x → f(x)` on a finite set, think of `f(x)` as `x.next`.

Let's break the statement into its **key parts**:

- The tokens form a **sequence** `x0, x1 = f(x0), x2 = f(x1), …`. Press `i` shows `x_i`.
- The set of possible tokens is **finite** (`m` values), so some token must come back.
- Once a token comes back, the machine repeats what it did after that token the first time: a **loop**, for ever.
- We need two numbers: the **first press that repeats** and the **loop length**.
- `x · x` can be close to `10^18`: a **64-bit** number is needed.
- We should use **`O(1)` memory**, not a record of every token.

Let's name the shape, as in the rest of this chapter. Let **`mu`** be the number of tokens before the loop (the tail) and **`lam`** the number of tokens on the loop. Then tokens `x0 … x_{mu+lam−1}` are all different, and `x_{mu+lam} = x_mu`. So:

- **the first press that repeats is `mu + lam`;**
- **the loop length is `lam`.**

In machine 1, `x0 … x5 = 3, 10, 2, 5, 4, 6` are all different, and `x6 = 4 = x4`. So `mu = 4`, `lam = 2`, and the answers are `6` and `2`.

Before any logic, let's write the shape of the functions:

```cpp
long long nextToken(long long x, long long c, long long m) {
    // the machine's rule, with 64-bit arithmetic
}

pair<long long, long long> repeatInfo(long long x0, long long c, long long m) {
    // phase 1: find a token on the loop
    // phase 2: count mu
    // count lam
    // return {mu + lam, lam}
}
```

### Questions about the input

- Can `m` be 1? **Yes.** Then every token is 0 and the answer is `1 1`.
- Can `x0` be on the loop? **Yes.** Then `mu = 0` and the first repeat is press `lam`.
- Can the loop have one token? **Yes**, when `f(x) = x`. For example `m = 2`, `c = 0`, `x0 = 1`.
- How big are the numbers? **`m` up to `10^9`**, so `x · x` up to about `10^18`.
- How long are the sequences? **All first answers add up to at most `2 · 10^5`.** One machine can use all of it.

### Questions about the rule

- Does the next token depend on anything except the current token? **No.** Not on the press number, not on earlier tokens. That is what makes it a "next" pointer.
- Can two different tokens have the same next token? **Yes**, for example `x` and `m − x` always do, because `(m − x)^2` leaves the same remainder as `x^2`. So many tokens can point to one token, just as many stops pointed to one stop in the ring-road problem.
- Is every token reachable from `x0`? **No**, usually only a tiny part of them. We never care about the others.

### Questions about the output

- Two numbers per machine: **`mu + lam`** and **`lam`**. Both are at least 1, because even a machine stuck on one token repeats it at press 1.
- Is press 0 counted? Press 0 is the start, `x0`. It is never "a repeat", but a later press can repeat it.
- Is the answer ever more than `m`? **No.** At most `m` different tokens can appear before one repeats, so `mu + lam ≤ m`.

### Why must a token come back?

There are only `m` different tokens. Presses `0, 1, …, m` show `m + 1` tokens, so by the pigeonhole principle two of them are equal: some token has come back by press `m` at the latest. And once `x_i = x_j` with `i < j`, the machine is a pure function of the token on the screen, so `x_{i+1} = x_{j+1}`, `x_{i+2} = x_{j+2}`, and so on: the stretch from `i` to `j − 1` repeats for ever. That stretch is the loop. Nothing random can ever break it, because the machine has no memory other than the token itself.

Now the time budget. A sequence can have up to `2 · 10^5` tokens. Any `O(L)` method is fine. A method that compares each new token with **all** earlier ones is `O(L^2) = 2 · 10^{10}`: far too slow.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
m = 1,  c = 0, x0 = 0:   0, 0, …                      answer: 1 1   (mu = 0, lam = 1)
```

**Why this example?** The smallest machine. Press 1 shows 0 again. It checks that a loop of one token gives `lam = 1`, not `0`.

```text
m = 10, c = 3, x0 = 2:   2, 7, 2, …                   answer: 2 2   (mu = 0, lam = 2)
```

**Why this example?** The start is on the loop. The first repeat is press `lam`, and any method that assumes a tail breaks here.

```text
m = 100, c = 0, x0 = 2:  2, 4, 16, 56, 36, 96, 16, …  answer: 6 4   (mu = 2, lam = 4)
```

**Why this example?** A tail and a loop of several tokens. We will use it to see why the round where two pointers meet is not the answer.

Some observations:

- **Observation 1.** Since `f` gives exactly one next token, the sequence is a walk in a linked list whose nodes are the numbers `0 … m − 1` and whose `next` is `f`. Every walk in such a list ends in a loop: the rho shape `ρ`.
- **Observation 2.** We never need the whole list. We only follow one walk, from `x0`, and we can compute any `next` on demand with one multiplication and one remainder.
- **Observation 3.** Everything we learned for linked lists in this chapter (meeting, restarting, walking one lap) works with `f(x)` in place of `nxt[x]`. No array of size `m` is ever built, which matters because `m` can be `10^9`.

### Brute force

Remember the press at which each token first appeared, in a dictionary (hash map). Press the button until the current token is already in it:

```python
first = {}
press, x = 0, x0
while x not in first:
    first[x] = press
    press += 1
    x = (x * x + c) % m
answer = (press, press - first[x])
```

When the loop stops, `press` is the first press that repeats (`mu + lam`), and `first[x]` is the press where that token first appeared (`mu`), so the difference is `lam`. This is `O(L)` time with `L = mu + lam`, and `O(L)` memory for the dictionary. With `L ≤ 2 · 10^5` that fits easily, and it passes. It is the method to check your fast code against.

Note what we did **not** do: an array `seen[0 … m − 1]` would need `10^9` cells. The dictionary only stores the tokens we actually saw. That is already a lesson: when the value range is huge but the walk is short, store what you see, not what could exist.

Why not a plain `seen` array, as in the earlier linked-list problems? Because a `seen` array is indexed by the token, and tokens go up to `10^9 − 1`. A boolean array of a billion cells is about a gigabyte, four times the memory limit, and most of it would never be touched. The node set of this "list" is huge; only the walk is small. That is the situation where the `O(1)`-memory method stops being a nice extra and becomes the natural choice.

Without a hash map, a beginner keeps the tokens in a plain list and, for each new token, scans the list:

```python
history = []
while x not in history:     # a linear scan each time
    history.append(x)
    x = f(x)
```

That scan is `O(L)` per token, so `O(L^2)` in all: about `2 · 10^{10}` comparisons when `L = 2 · 10^5`. This is the **TLE** idea, and our `anti` tests have sequences that long.

### Optimal

We use Floyd's method on the sequence, in three steps. Write `f` for `next_token`.

**Phase 1: get onto the loop.** `slow = f(x0)`, `fast = f(f(x0))`. While they differ: `slow = f(slow)`, `fast = f(f(fast))`. After round `r`, `slow` is `x_r` and `fast` is `x_{2r}`. There is no end to check, because `f` always gives a next token. They meet at the first `r ≥ 1` where `x_r = x_{2r}`. That happens exactly when `r ≥ mu` (both are on the loop) and `2r − r = r` is a multiple of `lam`. So they meet after `r` rounds, where `r` is the smallest multiple of `lam` that is at least `mu` (and at least 1).

Why do we write the first move before the loop, instead of starting both pointers on `x0` and testing at the top? Because at the start `slow == fast == x0`, and a `while slow != fast` test at the top would stop before anything happened. Doing one move first, then testing, is the same "move, then compare" order as in every Floyd loop of this chapter; only the way it is written changes. In C you can also use a `do … while` loop, which runs its body once before the first test.

**Phase 2: count the tail.** Put `slow` back on `x0` and keep `fast` where they met (`x_r`). Move both one press at a time and count the moves until they are equal. After `j` moves, `slow` is `x_j` and `fast` is `x_{r+j}`. These are equal exactly when `j ≥ mu` (since `r` is a multiple of `lam`, the two are a whole number of laps apart once both are on the loop), and never before, because for `j < mu` the token `x_j` is on the tail and appears only once. So the count is exactly **`mu`**, and they stop on `x_mu`, the first token of the loop.

**Phase 3: count the loop.** From `x_mu`, press until you are back:

```python
lam = 1
cur = f(slow)
while cur != slow:
    cur = f(cur)
    lam += 1
```

The counter starts at 1 because the first press `cur = f(slow)` is already one of the `lam` steps round the loop. A loop of one token gives `lam = 1` at once.

Then print `mu + lam` and `lam`.

**Why can phase 2 not stop too early?** Suppose `slow` and `fast` were equal after `j < mu` moves. Then `x_j = x_{r+j}` with `r ≥ 1`, so the token `x_j` appears twice in the sequence. But a token that appears twice is on the loop, and `x_j` with `j < mu` is on the tail by definition. That is a contradiction, so the first equality is at `j = mu` exactly. This short argument is the whole reason the method gives `mu` and not something close to it.

Let's run all three phases on machine 1: `m = 11`, `c = 1`, `x0 = 3`. The sequence is `x0 … x7 = 3, 10, 2, 5, 4, 6, 4, 6`.

```text
Phase 1   round   slow (x_r)   fast (x_2r)
            1        10           2
            2         2           4
            3         5           4
            4         4           4      -> meet after r = 4 rounds (4 is the smallest multiple of 2 that is >= mu = 4)

Phase 2   moves   slow   fast
            0       3      4
            1      10      6
            2       2      4
            3       5      6
            4       4      4             -> equal after 4 moves: mu = 4

Phase 3   cur = f(4) = 6, lam = 1;  cur = f(6) = 4 = slow, lam = 2

answer: mu + lam = 6, lam = 2
```

Every number in the table can be checked against the sequence: for example in phase 2 after 3 moves, `slow = x3 = 5` and `fast = x7 = 6`.

The third example, `m = 100`, `c = 0`, `x0 = 2`, shows the gap between the meeting round and the answer. Its sequence is `x0 … x9 = 2, 4, 16, 56, 36, 96, 16, 56, 36, 96`, with `mu = 2` and `lam = 4`.

```text
Phase 1   round   slow (x_r)   fast (x_2r)
            1         4          16
            2        16          36
            3        56          16
            4        36          36      -> meet after r = 4 rounds

Phase 2   moves   slow   fast
            0       2     36
            1       4     96
            2      16     16             -> mu = 2

Phase 3   from 16: 56, 36, 96, back to 16   -> lam = 4

answer: 6 4
```

The meeting happened after 4 rounds, but the first repeat is press 6. They only agree when the tail is empty.

Machine 2 (`m = 1`): `slow = f(0) = 0`, `fast = 0`: they meet at once. Phase 2: `slow = x0 = 0 = fast`, zero moves, `mu = 0`. Phase 3: `f(0) = 0`, so `lam = 1`. Answer `1 1`.

Now the wrong turns. Each is a real bug that our tests catch.

**Wrong turn 1: the token in an `int`.** With `m` near `10^9`, a token can be near `10^9`, and `x · x` near `10^18`. An `int` holds at most `2147483647`, so for any `x` above 46340 the square wraps around. In Java the result is wrong but quiet; in C and C++ signed overflow is undefined behaviour. The second sample's third machine starts at `x0 = 50000`, whose square, `2.5 · 10^9`, is already too big. **Lesson: before you multiply, ask how big the product can be. Here `long long` / `long` (or `BigInt` in JavaScript, because `10^18` is above `2^53`).**

**Wrong turn 2: the meeting round as the answer.** "Slow and fast met after `r` rounds, so the first repeat is press `r`." On machine 1, `r = 4` but the answer is 6. On the third example (`m = 100`, `x0 = 2`), `r = 4` (the smallest multiple of `lam = 4` that is at least `mu = 2`) but the answer is 6. The round `r` equals `mu + lam` only when `mu = 0`. **Lesson: phase 1 proves there is a loop and lands on it; it does not measure anything by itself. Phase 2 and phase 3 do the measuring.**

**Wrong turn 3: the remainder in the wrong place.** Writing `x * x % m + c` instead of `(x * x + c) % m`. Operator precedence makes `%` bind before `+`, so the code computes the remainder first and then adds `c`. The tokens can then be `m` or more, and the machine being simulated is a different one. In the second sample, machine 2 (`m = 7`, `c = 0`) hides the bug, but machine 1 (`m = 10`, `c = 3`) exposes it at once. **Lesson: write the formula with brackets exactly as it is defined, and test a case where `c` is not 0.**

> **Note:** Notice that two of the three bugs are not about pointers at all; they are about arithmetic. In a problem where the "list" is made by a formula, the formula is part of the data structure. Test the formula on its own first, by printing the first ten tokens and comparing them with a hand calculation.

**Three problems, one method.** This chapter has now used the same three phases on three different "lists":

```text
problem                    node        next            start
ring-road-loop-entry       stop i      nxt[i]          s
roll-call-repeat-number    slip i      a[i]            n + 1
token-machine-repeat       token x     (x*x + c) % m   x0
```

Only the meaning of "next" changes. If you can fill in this table for a new problem, you have already solved it.

> **Note:** Make your own copy of this table from memory tomorrow, without looking. Pulling facts back out of your head (retrieval practice) makes them stick much better than reading them again, and the table is small enough to rebuild in a minute.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is every token a 64-bit integer, and is the formula `(x * x + c) % m` with brackets? Yes.
- Does phase 1 start from `f(x0)` and `f(f(x0))`, and test equality **after** moving? Yes.
- Does phase 2 restart only `slow` at `x0`, move both by one press, and count? Yes; zero moves is a valid `mu`.
- Does phase 3 start the counter at 1? Yes.
- Do we print `mu + lam` first and `lam` second? Yes.

How big can things get? Here is the largest value each step can produce, next to the largest value each type can hold:

```text
value                   largest here            int (32-bit)      long long / long (64-bit)
token x                 999999999               2147483647  ok    ok
x * x                   999999998000000001      too big           9223372036854775807  ok
x * x + c               about 10^18 + 10^9      too big           ok
```

So the token itself fits in 32 bits, which is exactly what makes the bug tempting: the input reads fine into an `int`, and only the multiplication breaks.

In JavaScript, numbers are exact only up to `2^53 ≈ 9 · 10^15`, so the reference uses `BigInt` for the tokens. In Python, integers never overflow. In C, C++ and Java, `long long` / `long` holds up to about `9.2 · 10^18`, and `x · x + c < 10^18 + 10^9` fits.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: the race of phase 1, the counting of `mu` in phase 2, and the one lap of phase 3.

[[visual:token-machine-dry-run]]

### What is the time complexity?

Let `L = mu + lam`. Phase 1 runs `r < mu + lam` rounds with 3 evaluations of `f` each. Phase 2 runs `mu` moves with 2 evaluations, and phase 3 runs `lam` evaluations. Each evaluation is `O(1)`. So the time complexity is `O(L)` per machine, and `O(2 · 10^5)` over the whole input: about a million evaluations of `f`.

On machine 1 the counts are small enough to see: phase 1 made 4 rounds (12 evaluations), phase 2 made 4 moves (8 evaluations), phase 3 made 2 evaluations. That is 22 evaluations for a sequence of 6 different tokens, about `3.7` per token, which matches the "a few evaluations per token" estimate.

### What is the space complexity?

A handful of 64-bit variables: `O(1)`. The dictionary brute force stores up to `L` tokens, and an array indexed by token would need `m = 10^9` cells, which is impossible.

### Interesting observations

- The "list" here has `m` nodes, up to `10^9`, and we never store any of it. Floyd only needs the rule.
- For a random-looking rule on `m` values, a walk usually repeats after roughly `sqrt(m)` steps, a famous birthday-paradox effect. That is why sequences with `m = 10^9` repeat after tens of thousands of presses instead of a billion.
- This exact rule, `x → x · x + c mod m`, is the heart of a well-known method for splitting large numbers into factors, which uses Floyd's two pointers to detect the loop without storing anything. Cycle detection is not only for linked lists.
- Changing `c` by even 1 usually changes the whole sequence, so `mu` and `lam` jump around a lot between machines with almost the same settings. There is no shortcut formula; you have to walk.
- The answer never depends on tokens the machine does not show. Out of `10^9` possible tokens, a machine may show only a few thousand, and those are all we look at.
- `mu` and `lam` describe the sequence completely: knowing them, you can say what any press `i` shows by reducing `i` into the loop.

### Common mistakes

- `int` tokens and an overflowing `x * x`.
- `x * x % m + c` instead of `(x * x + c) % m`.
- Printing the meeting round instead of `mu + lam`.
- Starting the lap counter at 0, which makes a fixed point look like no loop.
- Reading the three numbers in the wrong order: the line is `m c x0`, not `x0 c m`.
- Testing `slow == fast` before the first move: both start at `x0`, so the loop ends at once.
- Printing `mu` instead of `mu + lam` for the first answer: `mu` is the press where the loop **begins**, not the press that **repeats**.

### How to check an answer by hand

For a small `m`, write the tokens one per press until a token repeats. The press number of the repeat is the first answer, and the distance back to the earlier copy is the second. For `m = 100`, `c = 0`, `x0 = 2`: presses 0 to 6 show `2, 4, 16, 56, 36, 96, 16`; press 6 repeats press 2; the answers are 6 and 4. If your program disagrees on such a case, print its first ten tokens: the bug is almost always in the formula.

### Why answer `mu + lam` and not `mu`?

The statement asks for the first press that shows an **old** token. Press `mu` shows the first token of the loop, but that token is **new** at press `mu`; it becomes old only when it comes back, `lam` presses later. Choosing which of these two numbers a question means is a common source of off-by-`lam` errors, so read every "first time" in a statement twice.

### Many machines in one input

There can be up to 10,000 machines, but their sequences add up to at most `2 · 10^5` tokens, so the total work is small. Each machine is independent: the method keeps no state between them. Read the three numbers of a machine as 64-bit values directly, and build the output in one string before printing it.

### Edge cases our tests check

`m = 1`; fixed points (`f(x) = x`) at the start; two tokens that swap; starts on the loop; long tails with short loops; the largest `m`, `c` and `x0`; starts above 46340 with `m` near `10^9`, where an `int` overflows at the first press; up to 10,000 small machines; and single sequences of about `10^5` and `2 · 10^5` tokens, where scanning a list of past tokens is far too slow.

### Why the tests look the way they do

The large-`m` tests make `int` arithmetic go wrong at once. Tests with `mu > 0` (almost every random machine) separate the meeting round from `mu + lam`. Tests with `c > 0` and tokens close to `m` expose the misplaced remainder. And the long sequences are there for the list scan: at `2 · 10^5` tokens it needs about `2 · 10^{10}` comparisons, while Floyd needs about a million steps.

### Interview follow-ups

- "Can you find the loop with fewer evaluations of `f`?" There is a variant that moves one pointer in growing powers of two and resets the other; it finds `lam` directly with fewer evaluations. Floyd is the simplest to prove, and its cost here is already linear.
- "What does press `i = 10^18` show?" Reduce: if `i < mu`, compute directly; otherwise press `mu + (i − mu) mod lam` shows the same token, and that press is small.
- "What if the machine sometimes adds a random number?" Then the next token no longer depends only on the current one, the sequence is not a list any more, and none of this applies: a repeat does not imply a loop.
- "Same idea on an array?" Yes: `roll-call-repeat-number` reads `i → a[i]` as the rule.
- "Same idea on a real linked list?" `ring-road-loop-entry` and `parikrama-path-lengths`.

**Reflection links a new idea to an old one: a rule `x → f(x)` is a linked list whose `next` is computed instead of stored, so every tool of this chapter (racing pointers, restarting one, walking one lap) measures a sequence of a billion possible values with three variables.**
