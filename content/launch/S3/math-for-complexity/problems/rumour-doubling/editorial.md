## Problem

**On day 0, 1 person in Shanti Nagar knows a rumour. Every day, each person who knows it tells exactly 1 new person, so the number of people who know it doubles. For each given day `k`, print how many people know the rumour.**

```
Input:
3
0
5
40

Output:
1
32
1099511627776
```

Day 0 has 1 person. Day 5 has 1 · 2 · 2 · 2 · 2 · 2 = 2^5 = 32. Day 40 has 2^40 = 1099511627776, a number with 13 digits.

## Understand The Problem

Let's not jump to a solution. Let's read the problem slowly and ask questions first; it lowers the chance of a silly mistake.

> **Note:** In an interview, ask about the input before you write code. "How large can k be?" is the question that decides this whole problem.

Break the statement into parts:

- **Day 0 has 1 person.** So the count on day `k` is not "k people" and not "2k people".
- **Each person tells exactly 1 new person.** So every day the count is multiplied by 2.
- **Answer for each `k`.** There are `t` questions, one answer per line.

The shape of the solution, before we know it:

```
answer(k) -> number of people on day k
```

### Questions about the input

- Can `k` be 0? **Yes.** The answer is 1.
- How large can `k` be? **Up to 62.**
- How many questions? **1 to 100.**
- Can `k` be negative? **No.**

### Questions about the output

- How large is the biggest answer? **2^62 = 4611686018427387904**, which has 19 digits.
- Does it fit in a 32-bit `int`? **No.** An `int` holds at most 2^31 − 1 = 2147483647.
- Does it fit in a 64-bit `long long` (C++) or `long` (Java)? **Yes.** They hold up to 2^63 − 1.

Now we know the input, the output and the one danger: size. Let's find the solution.

## Coming Up With The Solution

Let's try a few examples by hand.

**Example 1:** `k = 0` → 1.

**Why this example?** It is the smallest day. A program that starts the count at 0 or 2 fails here.

**Example 2:** `k = 3` → 1 → 2 → 4 → 8.

**Why this example?** It is small enough to check by hand, and it shows the pattern: day `k` has 2^k people.

**Example 3:** `k = 31` → 2147483648.

**Why this example?** It is the first day where the answer does not fit in a 32-bit `int`. This is where most wrong programs break.

**Example 4:** `k = 62` → 4611686018427387904.

**Why this example?** It is the largest input. It checks that our type really is 64-bit.

Let's pick `k = 5` for the walk. It is small, but it still doubles 5 times.

Start at day 0 and walk:

- Day 0: count = 1.
- Day 1: count = 1 · 2 = 2.
- Day 2: count = 2 · 2 = 4.
- Day 3: count = 4 · 2 = 8.
- Day 4: count = 8 · 2 = 16.
- Day 5: count = 16 · 2 = 32. Answer 32.

Observations:

- The count on day `k` is **2^k**.
- 2^10 = 1024, which is about 10^3. So 2^40 is about 10^12 and 2^60 is about 10^18. This is the quickest way to guess how big a power of two is.
- The answer grows very fast, but `k` is small (at most 62). So even a loop of `k` steps is cheap.

### Brute force

Multiply by 2, `k` times, in a 64-bit variable:

```
count = 1
repeat k times:
    count = count * 2
print count
```

Each question takes at most 62 steps. With 100 questions that is 6,200 multiplications: nothing for a computer.

A tempting wrong turn is the shift `1 << k` in C++ or Java. The `1` there is an `int`, so the shift is done in 32 bits. **But this gives the wrong answer!** For `k = 31` it gives a negative number, and for larger `k` it gives garbage. The fix is to make the `1` 64-bit: `1LL << k` in C++ and `1L << k` in Java.

> **Note:** The type of `1 << k` is the type of the `1`, not the type of the variable you store it in. `long long x = 1 << 40;` is still wrong.

### Optimal

The loop is already fast enough, but the shift is the textbook answer: `1LL << k` (C++) or `1L << k` (Java) is 2^k in one step, for `0 ≤ k ≤ 62`. Both are correct. The reference code uses the loop because it is easier to follow in the dry run.

## Writing The Solution

If the examples and the pseudocode are clear, this part is easy. Sanity checks first:

- Is the count started at **1**, not 0?
- Is the variable **64-bit** (`long long`, `long`)? In JavaScript, is it a `BigInt`, since 2^62 is above 2^53?
- Does the loop run exactly `k` times (`day < k`, not `day <= k`)?
- Is there one line of output per question?

[[code-tabs]]

> **Note:** Look how short the code is. The real work was asking "how large can the answer be?"

## Testing / Reflection

Let's run the code on two questions, `k = 0` and `k = 5`, and watch the count.

[[visual:rumour-dry-run]]

**Time complexity:** O(k) per question with the loop, O(1) with the shift; at most 62 · 100 steps in all.

**Space complexity:** O(1) besides the output.

Interesting observations:

- **Powers of two grow by about 1000 every 10 steps.** 2^10 ≈ 10^3, 2^20 ≈ 10^6, 2^30 ≈ 10^9.
- **The number of steps was tiny, but the numbers were huge.** Small work does not mean small values; always check both.
- **The type of a literal matters.** `1` is an `int`; `1LL` and `1L` are 64-bit.
- **Doubling and halving are mirror images.** Starting from 1, doubling reaches n after about log₂ n steps; halving n reaches 1 after the same number of steps. The next problems in this chapter use this.

Common mistakes:

- Starting the count at 0 (every answer becomes 0).
- Storing the answer in `int`.
- Writing `1 << k` and storing it in a `long long`.

Related problems in this chapter: `halving-steps` (the reverse question: how many halvings bring a number down to 1) and `jar-of-doubling-coins` (adding powers of two).

Interview follow-ups:

- What if `k` could be 100? Then 2^100 does not fit in 64 bits; use a big-integer type or work modulo a number.
- What if each person told 2 new people? Then the count triples each day: 3^k.

**Revision card:** day `k` has 2^k people; 2^10 ≈ 10^3; use `1LL << k` / `1L << k`, never `1 << k` past 30.

**Every big number in a contest starts with one question: what type holds it?**
