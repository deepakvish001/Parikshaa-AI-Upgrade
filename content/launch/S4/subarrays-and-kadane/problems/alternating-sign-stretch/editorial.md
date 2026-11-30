## Problem

**Given `n` cards in a row with numbers `a[1..n]`, pick 1 block of consecutive cards `l..r`. Its score is `a[l] - a[l + 1] + a[l + 2] - ...`, where the signs start with `+` at the first card of the block and then take turns. Print the largest score a block can have.**

```
Input:
8
4 -3 2 6 -5 1 -2 3

Output:
17
```

The block of cards 4 to 8 is `6, -5, 1, -2, 3`. Its score is `6 - (-5) + 1 - (-2) + 3 = 6 + 5 + 1 + 2 + 3 = 17`. The 2 debt cards, `-5` and `-2`, sit at the minus places of the block, so they add to the score instead of taking away.

## Understand The Problem

Let's not jump to code. This looks like the best-block problem from the lesson, with a twist in the signs. The twist is the whole problem, so let's read it carefully.

- **The input** is 1 row of `n` integers. A card can be positive, 0 or negative.
- **A block** is a run of consecutive cards `l..r`, with at least 1 card. It is a subarray: no skipping cards in the middle.
- **The signs belong to the block, not to the row.** The first card of the block gets `+`, the second `-`, the third `+`, and so on. The same card can get `+` in one block and `-` in another.
- **The answer** is the largest score over all blocks.

Here is Sample 1 with 3 different blocks, to see how the signs move:

| card | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|
| a | 4 | -3 | 2 | 6 | -5 | 1 | -2 | 3 |
| block 1..3 | + | - | + | | | | | |
| block 2..4 | | + | - | + | | | | |
| block 4..8 | | | | + | - | + | - | + |

Block `1..3` scores `4 - (-3) + 2 = 9`. Block `2..4` scores `-3 - 2 + 6 = 1`. Card 3 is the same card in both, but it is `+2` in the first block and `-2` in the second. Block `4..8` scores 17, the best.

**Why does a minus help?** A debt card is bad under a `+` and good under a `-`, because `-(-5) = +5`. So the best block likes big positive cards at its odd places (1st, 3rd, 5th, ...) and big negative cards at its even places. Where the block starts decides which card lands on which kind of place.

> **Note:** In an interview, ask "does the first card of every block get a plus, or does the sign come from the position in the row?" before anything else. The 2 readings give different problems. Here it is the first one: the sign comes from the place inside the block.

The shape of the solution, before we know it:

```
read n and a[1..n] -> 1 pass that keeps a few numbers per card -> print 1 number
```

### Questions about the input

- How many cards? **From 1 to 2 · 10^5.** A single card is a valid input, and then the only block is that card.
- How big is a number? **From -10^9 to 10^9.** It can be 0 and it can be negative.
- Can all cards be negative? **Yes.** That does not make every score negative: `-1 - (-2) = 1`.
- Can all cards be equal? **Yes.** Then every block of even length scores 0, and every block of odd length scores the card value.

### Questions about the output

- How many numbers? **1.**
- Can the answer be negative? **Yes,** when every block scores below 0. For example the single card `-7`, or the rising debts `-9 -5 -4`.
- How big can it get? With signs that all help, every card adds up to 10^9, so a block of 2 · 10^5 cards can score `2 · 10^5 · 10^9 = 2 · 10^14`. An `int` stops at `2,147,483,647`. Just 3 cards like `10^9, -10^9, 10^9` give `3 · 10^9` and pass it. **That needs 64 bits:** `long long` in C++, `long` in Java.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's answer a few inputs by hand.

**Example 1:** Sample 1, `4 -3 2 6 -5 1 -2 3` → `17`.

**Why this example?** It mixes positive and negative cards, and the best block starts at card 4, in the middle of the row, at an even card number. Its debt cards land on minus places. A solution that only starts blocks at cards 1, 3, 5, ... cannot find it.

**Example 2:** `-9 -5 -4` → `-1`.

**Why this example?** Every block scores below 0: the singles are `-9`, `-5`, `-4`; the pairs are `-9 - (-5) = -4` and `-5 - (-4) = -1`; all 3 give `-9 + 5 - 4 = -8`. The best is `-1`. A solution that starts its best at 0 prints 0, which no block gives.

**Example 3:** `5 20 4` → `20`.

**Why this example?** The best block is 1 card alone. Any block of 2 or more cards that holds the 20 either puts a minus on it or takes away the 4 after it. A solution that forgets blocks of 1 card prints 16.

**Example 4:** `-5 3` → `3`.

**Why this example?** It is tiny and shows the sign rule at its cleanest. The block `-5, 3` scores `-5 - 3 = -8`, because the first card gets `+` even when it is a debt. Its flipped version, `-(-5) + 3 = 8`, is not a legal score. The answer is the single card 3.

Let's start from card 1 and list every block of Example 3, `5 20 4`, by hand. With 0-based indexes, as in the code, the cards are `a[0] = 5`, `a[1] = 20`, `a[2] = 4`.

- Start at index 0: `[5] = 5`, `[5, 20] = 5 - 20 = -15`, `[5, 20, 4] = -15 + 4 = -11`.
- Start at index 1: `[20] = 20`, `[20, 4] = 20 - 4 = 16`.
- Start at index 2: `[4] = 4`.

The largest is 20. Notice how each row grows: from a start, we walk right and add the next card with the opposite sign of the one before. That is the brute force, and it already works.

Observations:

- **The sign of card `r` in block `l..r` is `+` when `r - l` is even and `-` when it is odd.** So it depends only on the distance from the start.
- **Fix the row signs with `b[i] = (-1)^i · a[i]`.** Then a block that starts at an even index scores exactly `b[l] + ... + b[r]`, and a block that starts at an odd index scores exactly `-(b[l] + ... + b[r])`. On Sample 1, `b = 4, 3, 2, -6, -5, -1, -2, -3`, and block `3..7` (indexes) scores `-(-6 - 5 - 1 - 2 - 3) = 17`.
- **A card's sign depends on its neighbour's sign.** If card `i - 1` has a `+` in the block, card `i` has a `-`, and the other way round. A card with `+` can also be the first card of a new block. A card with `-` never can.
- **We need at least O(n).** Every card can change the answer, so every card must be read.

**A wrong turn first.** The lesson's Kadane is right there, so the hand writes "Kadane on `a`". On Example 4, `-5 3`, that gives 3, the right answer, but only by luck. On Sample 1, plain Kadane finds the best plain sum, `4 + (-3) + 2 + 6 = 9`, and calls it the answer. **But this gives the wrong answer!** The answer is 17. Plain Kadane ignores the signs completely. **Lesson: before reusing a known algorithm, check that the quantity it maximises is the quantity the problem asks for.**

**A second wrong turn, and a more tempting one.** With the observation about `b`, it seems we only need 2 Kadanes: run Kadane on `b` (for blocks starting at even indexes) and on `-b` (for blocks starting at odd indexes), and print the larger. On Sample 1 this prints 17, the right answer. On Example 2, `-9 -5 -4`, we get `b = -9, 5, -4`. Kadane on `b` finds the block `[5]` with sum 5. On `-b = 9, -5, 4`, it finds `9 - 5 + 4 = 9`. It prints 9. **But this gives the wrong answer!** The answer is -1. What went wrong? Kadane on `b` picked the block at index 1, an odd start, where `b`-sum 5 means a real score of -5. Kadane on `-b` picked the block at index 0, an even start, where the real score is `-9`. Each Kadane is only right for half of the starts, and plain Kadane may start a new block anywhere. Without that rule, this prints the largest `|score|`, not the largest score. **Lesson: a transform is only safe together with its rules. Here the rule is "on `b`, a block may start only at an even index; on `-b`, only at an odd index".**

### Brute force

The plain way is the hand run above: try every start, walk to the right, flip the sign each step.

```
best = -infinity
for l = 0 .. n - 1:
    s = 0, sign = +1
    for r = l .. n - 1:
        s += sign * a[r]
        sign = -sign
        best = max(best, s)
print best
```

It is clearly correct, because it scores every block exactly as the statement says. It uses 64-bit `s` and `best`, and `best` starts at the smallest value, not at 0.

How slow is it? There are `n (n + 1) / 2` blocks, and each costs 1 step. For `n = 2 · 10^5` that is about `2 · 10^10` steps. Even a fast machine does about 10^9 simple steps per second, so it needs 20 seconds or more against a 1 second limit. In our tests the C++ version takes about 14 seconds. It is a fine checker for small tests.

Where is the waste? For a fixed end `r`, the brute force looks at `r + 1` different starts. But only 2 things about those starts matter for the next card: the best score among blocks that put a `+` on card `r`, and the best among blocks that put a `-` on card `r`. Every other start is beaten by one of these 2 and can never win later, because adding the same next cards to both keeps the order. So we can forget all starts but 2 numbers.

### Optimal

This is Kadane's "start fresh or extend", with 2 states instead of 1.

- `plus` = the best score of a block that **ends at card `i`** and puts a **`+`** on card `i`.
- `minus` = the best score of a block that **ends at card `i`** and puts a **`-`** on card `i`.

How does card `i` get a `+`? Either it is the first card of a new block (score `a[i]`), or the card before it had a `-` (score `minus(i - 1) + a[i]`). We take the better one:

```
plus(i) = a[i] + max(minus(i - 1), 0)
```

It is exactly Kadane: extend only if the block before is worth something, else start fresh.

How does card `i` get a `-`? Only by following a card with a `+`. A `-` card can never start a block:

```
minus(i) = plus(i - 1) - a[i]
```

There is no "start fresh" here, and no `max` with 0. That missing option is the whole difference from plain Kadane.

**The first card.** Card 0 can only be the first card of its block, so `plus(0) = a[0]`. A block ending at card 0 with a `-` does not exist. We store that impossible state as the smallest number, `LLONG_MIN` in C++ and `Long.MIN_VALUE` in Java. Then `max(minus, 0)` at card 1 is 0, which means "start fresh", exactly right, and we never add anything to `LLONG_MIN`, so it cannot overflow.

The answer is the largest `plus` or `minus` over all cards. It starts at `a[0]`, the score of the first card alone, never at 0.

Let's run it on Sample 1, with 0-based indexes:

| i | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|---|
| a[i] | 4 | -3 | 2 | 6 | -5 | 1 | -2 | 3 |
| plus | 4 | -3 | 9 | 6 | -2 | 12 | -2 | 17 |
| minus | none | 7 | -5 | 3 | 11 | -3 | 14 | -5 |
| best | 4 | 7 | 9 | 9 | 11 | 12 | 14 | 17 |

Some steps in words:

- `i = 1`: `plus = -3 + max(none, 0) = -3` (the card starts fresh); `minus = 4 - (-3) = 7` (the block `4, -3`).
- `i = 2`: `plus = 2 + max(7, 0) = 9` (the block `4, -3, 2`); `minus = -3 - 2 = -5`.
- `i = 3`: `plus = 6 + max(-5, 0) = 6` (starting fresh at 6 beats extending); `minus = 9 - 6 = 3`.
- `i = 4`: `plus = -5 + 3 = -2`; `minus = 6 - (-5) = 11` (the block `6, -5`).
- `i = 5`: `plus = 1 + 11 = 12`; `minus = -2 - 1 = -3`.
- `i = 6`: `plus = -2 + max(-3, 0) = -2`; `minus = 12 - (-2) = 14` (the block `6, -5, 1, -2`).
- `i = 7`: `plus = 3 + 14 = 17`; `minus = -2 - 3 = -5`.

The best is 17, from the block `6, -5, 1, -2, 3`, as in the hand check. Look at `i = 3`: the old block `4, -3, 2` with score 9 is thrown away because putting a `-` on the 6 makes it 3, while starting fresh with a `+` on the 6 gives 6. That is "start fresh" at work. Later, at `i = 4`, the `-` on the `-5` is a gift: `6 - (-5) = 11`.

Example 2, `-9 -5 -4`: `plus` is `-9`, `-5`, `-4`, and `minus` is none, `-9 - (-5) = -4`, `-5 - (-4) = -1`. The best is `-1`. No 0 appears, because no block is empty.

Example 3, `5 20 4`: `plus` is 5, 20, 4 and `minus` is none, `5 - 20 = -15`, `20 - 4 = 16`. The best is 20, from `plus` at card 1, a block of 1 card.

> **Note:** "Impossible" is not the same as "worth 0". A block ending at card 0 with a minus does not exist; if you store it as 0, then `max(best, minus)` can report a score of 0 that no block has, and an all-negative input prints 0. Use the smallest value for impossible states, and only ever compare it with `max`, never add to it.

**C++.**

```cpp
long long plus = a[0];
long long minus = LLONG_MIN;
long long best = a[0];
for (int i = 1; i < n; i++) {
    long long newPlus = a[i] + max(minus, 0LL);
    minus = plus - a[i];
    plus = newPlus;
    best = max({best, plus, minus});
}
```

The order matters. The new `minus` needs the **old** `plus`, so we compute `newPlus` into a separate variable first, then update `minus`, then `plus`. Writing `plus = ...` first would make `minus` use the new value, a silent bug. `max({best, plus, minus})` takes an initializer list, so it compares 3 values at once.

**Java.**

```java
long plus = a[0];
long minus = Long.MIN_VALUE;
long best = a[0];
for (int i = 1; i < n; i++) {
    long newPlus = a[i] + Math.max(minus, 0L);
    minus = plus - a[i];
    plus = newPlus;
    best = Math.max(best, Math.max(plus, minus));
}
```

`Math.max` takes only 2 arguments, so we nest 2 calls. `0L` keeps the comparison in `long`. In Java an `int` overflow wraps around without any error, so every score must be `long` from the start.

**Why is it correct?** By induction on `i`. Suppose `plus(i - 1)` and `minus(i - 1)` are the true bests. Any block that ends at card `i` with a `+` is either the single card, score `a[i]`, or a block ending at `i - 1` with a `-`, plus `a[i]`. The best of the second kind is `minus(i - 1) + a[i]`. So `plus(i)` is the best of all such blocks. The same argument with "a `-` card follows a `+` card" gives `minus(i)`. Every block ends at some card with some sign, so the largest of all `plus` and `minus` values is the largest score.

**Complexity boxes.** The brute force is O(n^2). What could be better? Sorting breaks the order of the cards, which defines the blocks. A binary search needs something monotone, and scores are not. O(n) means 1 pass with O(1) work per card, and our 2 states give exactly that. We cannot do better, because every card must be read.

**Another way to see it, with parity-restricted Kadane.** The `b` idea was not wrong, only its rules were missing. Run Kadane on `b` but allow a fresh start only at an even index, and run Kadane on `-b` but allow a fresh start only at an odd index. At an index where a start is not allowed, the running sum must extend. The larger of the 2 bests is the answer. It is the same 2-state machine in a different coat: the run on `b` at an even index is our `plus`, at an odd index our `minus`, and the other way round for `-b`.

**And a third way, with prefix sums.** Let `P[k] = b[0] + ... + b[k - 1]`. Then block `l..r` scores `P[r + 1] - P[l]` when `l` is even, and `P[l] - P[r + 1]` when `l` is odd. For each end `r`, keep the smallest `P[l]` over even `l ≤ r` and the largest `P[l]` over odd `l ≤ r`. It is also O(n), and a good check that the 2-state version is right.

## Writing The Solution

If the table above is clear, the code is short. Sanity checks first:

- Do `plus` and `best` start at `a[0]`, and `minus` at the impossible value, not at 0?
- Does the loop start at `i = 1`, so card 0 is handled only by the start values?
- Does `plus` use `max(minus, 0)` (start fresh or extend), while `minus` uses the old `plus` with no `max`?
- Is the new `plus` stored in a temporary before `minus` is updated?
- Does `best` look at both `plus` and `minus` on every card?
- Are `a`, `plus`, `minus` and `best` all 64-bit?

**About the input size.** The largest tests have 2 · 10^5 numbers, about 800 KB of input. C++ uses `ios::sync_with_stdio(false)` and `cin.tie(nullptr)`, and Java uses the small `In` class (a `BufferedReader` with a `StringTokenizer`). The output is 1 number. The C version does not even store the array: it reads 1 card at a time, because each card is needed only once.

**Test it against the brute force.** A stress loop finds the classic bugs here quickly: random arrays with `n` from 1 to 8 and values from -5 to 5, the 2-state code against the O(n^2) brute force, stop at the first difference. With `n = 1` and a negative card it catches both "best starts at 0" and "Kadane on `b` and `-b`" at once. It catches "only even starts" within a few tries, since about half of all best blocks start at an odd index. It will not find an `int` overflow, because small values give small scores; that needs a test with 10^9, and the hidden tests have one.

[[code-tabs]]

The C++, Java and Python code match line by line: read `n` and the cards, set `plus`, `minus` and `best` from card 0, then 1 loop with the 2 updates and the `max`. Python updates both states in 1 tuple assignment, `plus, minus = a[i] + max(minus, 0), plus - a[i]`, where the right side is fully computed with the old values before anything is assigned; that is why it needs no temporary. JavaScript stores numbers as 64-bit floats, exact for whole numbers up to about 9 · 10^15; our scores stay below 2 · 10^14 in size, so plain numbers are safe, and `-Infinity` is the impossible state.

## Testing / Reflection

Let's run the code on Sample 1. For each card from index 1 on, we watch `plus`, `minus` and the best so far.

[[visual:plus-minus-dry-run]]

`best` climbs 7, 9, 9, 11, 12, 14, 17, and the program prints 17. The big jumps come from `minus` on the 2 debt cards: 11 at `-5` and 14 at `-2`.

**Time complexity:** O(n). Each card costs a constant number of additions and comparisons. For `n = 2 · 10^5` that is about `10^6` simple steps, against about `2 · 10^10` for the brute force.

**Space complexity:** O(1) besides the input. Only `plus`, `minus` and `best` are kept; the C version does not even keep the array.

Interesting observations:

- **When 1 state is not enough, add a state.** Plain Kadane asks "best block ending here". Here the next card's sign depends on more than that, so we ask "best block ending here with a `+`" and "with a `-`". Many Kadane variants (with 1 deletion, with 1 flip, with a product) are this same move.
- **Some states cannot start fresh.** `plus` has the "start fresh" option, `minus` does not. Writing down which states may start a block is half the design.
- **Impossible is not 0.** The missing `minus` at card 0 must be the smallest value. Storing it as 0 invents a block.
- **A transform needs its rules.** `b = (-1)^i · a[i]` turns the problem into ordinary sums, but only when each Kadane respects where a block may start. Without the rule, you get `max |score|`.
- **Signs in the block, not in the row.** The same card helps in one block and hurts in another. That is why there is no single "good" array to run plain Kadane on.

How we tested it:

- The O(n^2) brute force checked every sample, minimal, edge, random small and output edge test.
- Single negative cards, rising debts like `-3 -2 -1`, and large rising-debt tests catch starting the best at 0.
- `-5 3` and most inputs with debt cards catch "Kadane on `b` and `-b`", which prints the largest `|score|`.
- `1 100 1 100`, the `-V, +V, -V, ...` tests and most random tests catch trying only even starts.
- `5 20 4`, a single card of 10^9 between rising and falling cards, and `n = 1` catch forgetting blocks of 1 card.
- `10^9 -10^9 10^9`, and 7 · 10^4 cards of `+10^9, -10^9, ...`, push scores far past 2^31 - 1, which catches `int`.
- 2 · 10^5 cards of random and alternating data catch the O(n^2) walk.

Common mistakes:

- Running plain Kadane on `a`, ignoring the signs.
- Running Kadane on `b` and `-b` with fresh starts allowed anywhere.
- Trying only blocks that start at an even index.
- Starting `best` at 0, or storing the impossible `minus` as 0.
- Forgetting blocks of 1 card.
- Updating `plus` before computing `minus` from the old `plus`.
- Keeping scores in a 32-bit `int`.

Related problems in this chapter: `two-disjoint-best-stretches` (Kadane from both ends to choose 2 blocks that do not overlap), `best-stretch-one-deletion` (another Kadane with 2 states: no day removed yet, or 1 day removed) and `worst-loss-stretch` (Kadane for the smallest sum, the same as running Kadane on the negated array, which is what the `-b` half of the parity view does).

Interview follow-ups:

- **What if the signs come from the row, `+` at odd card numbers and `-` at even ones?** Then every card has a fixed sign, so build `b` and run plain Kadane on it. The 2-state machine is not needed.
- **What if the score must have at least `k` cards?** Combine this with the "at least `k` long" idea of the lesson: prefix sums of `b`, and the best start among indexes at least `k` back, kept separately for even and odd starts.
- **What if we also want the block itself?** Store, next to `plus` and `minus`, the start index of the block each one came from. When `plus` starts fresh, its start is `i`; otherwise it takes the start of `minus(i - 1)`, and `minus(i)` always takes the start of `plus(i - 1)`.
- **What if the signs follow a pattern of 3, like `+, +, -`?** Use 3 states, one for each place in the pattern. Only the state for the first place may start a block.
- **What if a player may pick 2 blocks?** Run this machine from the left and from the right, as in `two-disjoint-best-stretches`, and join the best on each side of every split.

**Revision card:** `plus = a[i] + max(minus, 0)`, `minus = old plus - a[i]`; card 0: `plus = a[0]`, `minus` impossible (`LLONG_MIN`); answer = max of every `plus` and `minus`, started at `a[0]`; O(n) time, O(1) space, 64-bit; never start at 0, never let a `-` card start a block.

**When the next step depends on more than "the best so far", keep one best for each situation: Kadane with states is still Kadane.**
