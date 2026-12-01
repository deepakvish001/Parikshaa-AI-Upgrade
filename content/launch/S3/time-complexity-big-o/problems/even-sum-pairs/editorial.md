## Problem

**Kavya has `n` tokens at her mela stall, and token `i` shows the number `a_i`. Count the pairs of positions `i < j` for which `a_i + a_j` is even.**

```
Input:
5
3 8 5 6 1

Output:
4
```

The even numbers are 8 and 6. The odd numbers are 3, 5 and 1. The winning pairs are (8, 6), (3, 5), (3, 1) and (5, 1). Each of these sums is even: 14, 8, 4 and 6. Every other pair mixes 1 even number with 1 odd number, and its sum is odd. So the answer is 4.

This problem is about the question "is my loop too slow?" The obvious solution checks every pair. It is correct, and for small `n` it is fine. For `n = 2·10^5` it needs about 2·10^10 checks, and that is far too many. We will count how many steps it takes, see why it fails, and then replace it with a solution that reads each number only once.

## Understand The Problem

Let's not jump to a solution. Let's read the problem slowly and ask questions first; it lowers the chance of a silly mistake.

> **Note:** In an interview, ask about the input before you write code. Here the two most useful questions are "how large is `n`?" and "how large can the answer be?" The first one decides the algorithm. The second one decides the type.

Break the statement into parts:

- **A pair means 2 different positions.** A token is never paired with itself. The pair (3, 5) and the pair (5, 3) are the same pair, because we only count `i < j`.
- **Positions, not values.** If two tokens both show 7, they are still 2 different tokens. The pair of them counts.
- **"Even" is about the sum.** We do not care how big the sum is. We only care whether it divides by 2.
- **One number to print.** The count of winning pairs.

The shape of the solution, before we know it:

```
count = number of (i, j) with i < j and (a[i] + a[j]) % 2 == 0
```

### Questions about the input

- How large can `n` be? **Up to 2·10^5.** This is the number that will decide our algorithm.
- How large can each `a_i` be? **Up to 10^9.** It fits in a 32-bit `int`.
- Can `a_i` be 0? **Yes.** 0 is an even number, so it behaves like 2 or 8.
- Can `n` be 1? **Yes.** Then there is no pair at all, and the answer is 0.

### Questions about the size of the answer

How many pairs are there in total? Position 1 can pair with `n − 1` later positions. Position 2 can pair with `n − 2`. And so on, down to 0. The sum is `n(n − 1)/2`.

For `n = 2·10^5` that is 200000 · 199999 / 2 = 19999900000. That is about 2·10^10. If all numbers are even, every pair wins, and the answer is exactly this number.

A 32-bit `int` holds at most 2147483647, which is about 2.1·10^9. The answer can be about 10 times larger. So the answer needs a 64-bit type: `long long` in C++, `long` in Java. Python integers never overflow. In JavaScript a plain `Number` is exact up to 2^53, which is about 9·10^15, so 2·10^10 is safe there.

What about a single sum `a_i + a_j`? It is at most 2·10^9 = 2000000000. That is just under 2147483647, so even the sum fits in an `int`. Good to know, but we will see that we never need to add two numbers at all.

## Coming Up With The Solution

Let's try a few examples by hand.

**Example 1:** `3 8 5 6 1` → 4.

**Why this example?** It is the sample. It has both even and odd numbers, so both kinds of winning pairs show up: 1 pair of evens and 3 pairs of odds.

**Example 2:** `0 1000000000 7 7 7 13` → 7.

**Why this example?** It has the extreme values 0 and 10^9. Both are even, so they form 1 pair. It also has repeated values: the three 7s are 3 different tokens. Together with 13 there are 4 odd tokens, and 4 odd tokens make 6 pairs. In total 1 + 6 = 7.

**Example 3:** `42` → 0.

**Why this example?** With 1 token there is no pair. A program must print 0 here, not crash and not print 1.

**Example 4:** `2 4 6 10` → 6.

**Why this example?** Every number is even, so every pair wins. There are 4 tokens, and 4 · 3 / 2 = 6 pairs in all. This is the shape of the largest answer.

**Example 5:** `1 2 3 4 5 6` → 6.

**Why this example?** Even and odd alternate. The evens are 2, 4, 6 and make 3 pairs. The odds are 1, 3, 5 and make 3 pairs. The order of the tokens does not matter at all; only how many of each kind there are.

### When is a sum even?

Look at what the examples have in common. Every winning pair was 2 evens or 2 odds. Every losing pair was 1 even and 1 odd. This is always true:

- even + even is even. Example: 8 + 6 = 14.
- odd + odd is even. Example: 3 + 5 = 8.
- even + odd is odd. Example: 8 + 3 = 11.

Why? Write an even number as `2p` and an odd number as `2q + 1`. Then:

- `2p + 2r = 2(p + r)`, a multiple of 2.
- `(2q + 1) + (2s + 1) = 2(q + s + 1)`, also a multiple of 2.
- `2p + (2q + 1) = 2(p + q) + 1`, which leaves remainder 1.

So **`a_i + a_j` is even exactly when `a_i` and `a_j` have the same parity.** Parity means "even or odd". This one fact is the whole key to the problem. Keep it in mind while we look at the brute force.

### Brute force

The direct way follows the statement word for word. Try every pair and test it:

```
count = 0
for i = 0 to n - 1:
    for j = i + 1 to n - 1:
        if (a[i] + a[j]) % 2 == 0:
            count = count + 1
```

This is correct. Let's count its steps, because that is the point of this chapter. The inner test runs once for every pair, so it runs `n(n − 1)/2` times.

| n | checks n(n − 1)/2 | time at 10^8 checks a second |
|---|---|---|
| 10 | 45 | instant |
| 1000 | 499500 | instant |
| 10^4 | about 5·10^7 | about half a second |
| 10^5 | about 5·10^9 | about 50 seconds |
| 2·10^5 | about 2·10^10 | about 200 seconds |

The time limit is 1 second for C++. Even if the computer were 10 times faster than our rough guess, 200 seconds would still be 20 seconds. This is a TLE, and no small trick inside the loop can save it. The loop does too many steps, not slow steps.

The table also shows how a quadratic loop behaves. When `n` grows 10 times, from 10^4 to 10^5, the work grows 100 times. When `n` doubles, the work grows 4 times. That is what O(n²) means in practice.

> **Note:** Before you write a double loop, put the largest `n` into `n²` and compare with about 10^8. Here (2·10^5)² = 4·10^10. Half of that is still 2·10^10, about 200 times too much. You know the loop fails before you write a single line.

So we must stop looking at pairs one by one. But we have the parity fact. Let's use it.

### Optimal

The parity fact says that the actual values do not matter. Only their parity matters. So the first step is to **classify**: go through the numbers once, and count how many are even and how many are odd. Call these counts `E` and `O`. Note that `E + O = n`.

The second step is to **count** pairs without listing them.

- A winning pair of evens is any 2 of the `E` even tokens.
- A winning pair of odds is any 2 of the `O` odd tokens.
- A mixed pair never wins.

How many ways are there to choose 2 tokens out of `k` tokens? Each of the `k` tokens can be paired with each of the other `k − 1` tokens. That gives `k(k − 1)` ordered choices. But each pair was counted twice, once as (x, y) and once as (y, x). So the number of pairs is `k(k − 1)/2`.

The division is always exact. Out of `k` and `k − 1`, one is even, so their product is even.

The answer is:

`answer = E(E − 1)/2 + O(O − 1)/2`

Let's check it on the sample `3 8 5 6 1`. The evens are 8 and 6, so `E = 2`. The odds are 3, 5 and 1, so `O = 3`. Then `E(E − 1)/2` = 2 · 1 / 2 = 1, and `O(O − 1)/2` = 3 · 2 / 2 = 3. The answer is 1 + 3 = 4. It matches.

On Example 2 we have `E = 2` (0 and 10^9) and `O = 4` (7, 7, 7, 13). We get 1 + 6 = 7. On Example 3, `E = 1` and `O = 0`. Then `E(E − 1)/2` = 1 · 0 / 2 = 0, and `O(O − 1)/2` = 0 · (−1) / 2 = 0. The answer is 0, and the formula handles a count of 0 or 1 by itself. No special case is needed.

There is a nice check for the formula. Every pair is either an even pair, an odd pair or a mixed pair. The mixed pairs are `E · O`, because any even token can go with any odd token. So these three must add up to all pairs:

`E(E − 1)/2 + O(O − 1)/2 + E · O = n(n − 1)/2`

For the sample: 1 + 3 + 2 · 3 = 10, and 5 · 4 / 2 = 10. It works. You can prove it in general by putting `n = E + O` into the right side and expanding.

**Attempt: count "pairs" as `E · E / 2`.**

**But this gives the wrong answer!** Some people remember "pairs is about half of the square" and write `E · E / 2`. For `E = 2` that gives 2 instead of 1. For `E = 3` it gives 4 (after rounding down 4.5) instead of 3. The square `E · E` includes the pairs of a token with itself, and those do not exist. The same mistake in another form is to count all `i ≤ j`, which gives `E(E + 1)/2`. For the sample it prints 3 + 6 = 9 instead of 4. The `i < j` in the statement is there for a reason.

**Attempt: keep `E` and `O` in an `int`.**

**But this gives the wrong answer!** The counts themselves fit in an `int`: they are at most 2·10^5. The trouble is the product. In C++ and Java, if `E` is an `int`, then `E * (E - 1)` is computed in 32 bits, even when you store the result in a `long long` or `long`. For `E = 2·10^5` the true product is 39999800000. That is far above 2147483647, so it wraps around. The program prints a number that looks normal and is wrong. With all-even input of size 2·10^5, one such program printed 672547168 instead of 19999900000.

When does the wrap start? The product `E(E − 1)` first passes 2147483647 at `E = 46342`. For `E = 46341` the product is 2147441940, which still fits. So the bug hides on every small test and appears only when one parity has at least 46342 tokens.

> **Note:** The type of a result is decided by the types of the operands, not by the variable on the left. `long long ans = e * (e - 1) / 2;` with `int e` still multiplies in 32 bits. Make the counts `long long` (C++) or `long` (Java), or write `1LL * e * (e - 1) / 2` and `1L * e * (e - 1) / 2`.

**Do we even need `a_i % 2`?** Yes, and it is safe here, because every `a_i` is at least 0. With negative numbers, `-3 % 2` is `-1` in C++ and Java, not 1. A check `x % 2 == 1` would then miss negative odd numbers. Our constraints rule this out, but the safe habit is to test `x % 2 == 0` for even and treat everything else as odd. The references do exactly that.

## Writing The Solution

If the two steps, classify and count, are clear, this part is easy. Sanity checks first:

- Do we read all `n` numbers, even though we only keep 2 counters?
- Are the counters and the answer **64-bit** in C++ (`long long`) and Java (`long`)?
- Is the formula `E(E − 1)/2`, not `E · E / 2` and not `E(E + 1)/2`?
- Is input fast? In C++ use `ios::sync_with_stdio(false)` and `cin.tie(nullptr)`. In Java use `StreamTokenizer` over a `BufferedReader`, never `Scanner`. Reading 2·10^5 numbers with a slow reader can cost more than the whole algorithm.
- In Java, is `StreamTokenizer` exact? It stores every number as a `double`. A `double` is exact for whole numbers up to 2^53, and our values are at most 10^9, so it is safe here. It would not be safe for values near 10^18.
- In JavaScript, plain numbers are fine: the answer is at most about 2·10^10, far below 2^53.

[[code-tabs]]

Notice that the solution never stores the array. Each number is read, its parity is noted, and then it is forgotten. So the extra memory is 2 counters, no matter how large `n` is.

## Testing / Reflection

Let's run the code on the sample `3 8 5 6 1` and watch the counters.

[[visual:even-pairs-dry-run]]

The value 3 is odd, so `odd` becomes 1. The value 8 is even, so `even` becomes 1. Then 5 makes `odd` 2, 6 makes `even` 2, and 1 makes `odd` 3. After the loop the code computes 2 · 1 / 2 = 1 pair of evens and 3 · 2 / 2 = 3 pairs of odds, and prints 4.

Now think about the largest test without the visual: 2·10^5 even numbers. The loop runs 2·10^5 times and ends with `E` = 200000 and `O` = 0. The formula gives 200000 · 199999 / 2 = 19999900000. The brute force would have made 19999900000 checks to find the same number; we made 2·10^5 steps and 1 multiplication. That is about 100000 times less work.

**Time complexity:** O(n). One pass to classify, then O(1) for the formula.

**Space complexity:** O(1) besides the input reading. We keep 2 counters, not the array.

Interesting observations:

- **Classify, then count.** When a pair condition depends only on a small property of each element (here: its parity), group the elements by that property. Then count pairs inside or between groups with a formula.
- **The `k(k − 1)/2` formula is everywhere.** Handshakes in a room, matches in a league where everyone plays everyone once, and the steps of a double loop `for i, for j > i` are all the same count.
- **The brute force is still useful.** It is the plainly correct program. Run it against the fast one on small random tests. If they ever disagree, the fast one has a bug.

Common mistakes:

- A double loop over all pairs. It is correct but O(n²), and TLE for `n = 2·10^5`.
- `int` counters in C++ or Java. The product `E(E − 1)` wraps from `E = 46342`.
- `E · E / 2` or `E(E + 1)/2`. Both count a token paired with itself.
- Counting ordered pairs `E(E − 1)`, without dividing by 2. That doubles every answer.
- `Scanner` in Java for 2·10^5 numbers. It is slow, and it is not needed.

Related problems in this chapter: `same-badge-pairs` (the same "classify, then count" idea, with up to 10^6 groups instead of 2) and `running-best-score` (another case where one pass over the input replaces a double loop).

Interview follow-ups:

- **Count the pairs with an odd sum.** Those are exactly the mixed pairs, so the answer is `E · O`. For the sample it is 2 · 3 = 6. Check: 4 + 6 = 10 = 5 · 4 / 2.
- **Count the pairs whose sum is divisible by 3.** Classify by remainder mod 3 into counts `c0`, `c1` and `c2`. Two numbers with remainder 0 work, and a number with remainder 1 works with a number with remainder 2. So the answer is `c0(c0 − 1)/2 + c1 · c2`. Two numbers with remainder 1 do not work, since 1 + 1 = 2.
- **Count the triples `i < j < k` with an even sum.** A sum of 3 numbers is even when it has 0 or 2 odd numbers. Choosing 3 evens gives `E(E − 1)(E − 2)/6`, and choosing 2 odds and 1 even gives `O(O − 1)/2 · E`. Add the two. The answer can reach about 1.3·10^15 for `n = 2·10^5`, which still fits in 64 bits.
- **What if numbers arrive one by one and you must print the answer after each?** Keep `E` and `O`. When a new even number arrives, it forms a new pair with each of the `E` earlier evens, so add `E` to the answer and then add 1 to `E`. The same holds for odds. Each update is O(1).

**Revision card:** an even sum means same parity. Count `E` evens and `O` odds in one pass, then the answer is `E(E − 1)/2 + O(O − 1)/2`. It can be about 2·10^10, so use `long long` / `long`; an `int` product wraps from `E = 46342`. The brute force over all pairs is O(n²) and needs about 2·10^10 checks at `n = 2·10^5`.

**Do not look at every pair when a pair only cares about which group each element is in: count the groups.**
