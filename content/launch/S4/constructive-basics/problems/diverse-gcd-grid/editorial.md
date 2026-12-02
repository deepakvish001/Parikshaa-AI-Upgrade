## Problem

**For each board size `r x c`, print a grid of positive integers (each at most `10^9`) whose `r` row gcds and `c` column gcds are `r + c` different numbers, with the largest of them as small as possible. Print 0 if no such grid exists.**

```
Input:
3
2 3
3 1
1 1

Output:
3 4 5
6 8 10
2
3
4
0
```

Board 1: the rows have the gcds `gcd(3, 4, 5) = 1` and `gcd(6, 8, 10) = 2`, and the columns have `gcd(3, 6) = 3`, `gcd(4, 8) = 4` and `gcd(5, 10) = 5`. That is 5 different badges, the largest 5. Board 2 has 1 column: the rows give 2, 3, 4 and the column gives `gcd(2, 3, 4) = 1`. Board 3 has a single card, which is the badge of its row and of its column at once, so the badges can never differ: 0.

## Understand The Problem

This is an **optimisation by construction**. There is a number to minimise, the largest badge, and we must print a grid that reaches the minimum. That gives us 2 jobs, and good solutions always do both:

1. **A lower bound:** prove that no grid can do better than some value `L`.
2. **A matching construction:** build a grid whose largest badge is exactly `L`.

When the 2 meet, the grid is optimal, and nobody needs to search.

Let's name the pieces.

- **A card:** the number in row `i`, column `j`. Positive, at most `10^9`.
- **A row badge:** the gcd of the `c` cards in a row. A **column badge:** the gcd of the `r` cards in a column.
- **The badges:** all `r + c` of them together. They must be pairwise different.

A quick reminder about gcd. `gcd(x, y)` is the largest number that divides both. It divides each of them, so a badge is never larger than any card in its line. A few facts we will use:

- `gcd(k · x, k · y) = k · gcd(x, y)`: a common factor comes out.
- `gcd(x, x + 1) = 1`: any common divisor of 2 consecutive numbers also divides their difference, 1.
- If one of the numbers is 1, the gcd is 1.

> **Note:** The output must be **a** best grid, not **the** best grid. The sample prints `3 4 5 / 6 8 10` for the 2 x 3 board, but swapping the 2 rows gives the same badges in a different order, and other grids work too. The checker recomputes the badges of your grid; it never compares text.

The shape of the solution:

```
read t -> for each board read r, c -> 1 x 1: print 0 -> else print r rows of c cards
```

### Questions about the input

- How many boards? **From 1 to 10^4.**
- How big is a board? **`r` and `c` from 1 to 500,** and **at most 10^5 cards in all the boards together.**
- Can `r` or `c` be 1? **Yes,** and those boards need care.

### Questions about the output

- What do we print? **`r` lines of `c` cards, or the single line `0`.**
- When is the answer 0? We will prove: **only for the 1 x 1 board.**
- How large can the cards get? At most `10^9` is allowed. Our cards will stay below `5 · 10^5`.
- How big is the output? Up to 10^5 cards of up to 6 digits, under 700 KB. Build it in 1 string.

## Coming Up With The Solution

Let's solve the smallest boards by hand.

**1 x 1.** 1 card `x`. The row badge is `x` and the column badge is `x`. They are equal, always. **No answer: print 0.**

**1 x 2.** Cards `a b`. The column badges are `a` and `b` themselves (a column of 1 card). The row badge is `g = gcd(a, b)`. We need `a`, `b` and `g` all different. Since `g` divides both, `g = a` would mean `a` divides `b`; so neither card may divide the other. The badges are 3 different positive integers, so the largest is at least 3. And `2 3` reaches it: badges `gcd(2, 3) = 1`, 2, 3. **Best value 3.**

**2 x 1.** The same board turned on its side: cards `2` and `3` down the column, badges 2, 3 and 1. **Best value 3.**

**2 x 2.** 4 different badges, so the largest is at least 4. Can we get exactly `{1, 2, 3, 4}`? Let's give the rows 1 and 2, and the columns 3 and 4. A card must be a multiple of its row badge and of its column badge. Try `3 4 / 6 8`: row 1 is `gcd(3, 4) = 1`, row 2 is `gcd(6, 8) = 2`, column 1 is `gcd(3, 6) = 3`, column 2 is `gcd(4, 8) = 4`. **Best value 4.**

Is that the only way for 2 x 2? No. Give the rows 1 and 4 and the columns 2 and 3, and use the lcm of each pair: `2 3 / 4 12`. Row 1 is `gcd(2, 3) = 1`, row 2 is `gcd(4, 12) = 4`, column 1 is `gcd(2, 4) = 2`, column 2 is `gcd(3, 12) = 3`. Also optimal. But not every split of `{1, 2, 3, 4}` works: rows 1 and 3 with columns 2 and 4 give the cards `2 4 / 6 12`, and row 1 has the badge 2, not 1, because both of its cards are even. **Which badge goes where matters**, and that is what the brute force below searches over.

**Example 1:** `2 x 3` → `3 4 5 / 6 8 10`, best value 5.

**Why this example?** It shows the general pattern on a board that is not square: row `i` is `i` times the row `3 4 5`. The common factor `i` comes out of the row gcd, and `3, 4, 5` are consecutive, so their gcd is 1. The columns are `(2 + j)` times `1, 2`, whose gcd is 1.

**Example 2:** `3 x 1` → `2 / 3 / 4`, best value 4.

**Why this example?** A single column breaks the general pattern. With 1 column, each row badge is just its card, so the cards are the row badges. The column badge is the gcd of all the cards. Using `2, 3, 4` makes the column badge 1, and the badges are 1, 2, 3, 4.

**Example 3:** `1 x 4` → `2 3 4 5`, best value 5.

**Why this example?** A single row looks like the single column, but the general pattern already handles it: row 1 times `2, 3, 4, 5`. It is a reminder that only `c = 1` (and `1 x 1`) is special.

**Example 4:** `1 x 1` → `0`.

**Why this example?** The only impossible board. It is the case a quick solution forgets, and the reason the output has a 0 at all.

**The lower bound.** In every board with an answer, the `r + c` badges are different positive integers. The smallest possible set of `r + c` different positive integers is `{1, 2, ..., r + c}`, whose largest is `r + c`. Any other set has a larger maximum. So **the largest badge is always at least `r + c`.** And if a grid reaches exactly `r + c`, its badges are **exactly `1, 2, ..., r + c`**, each once. So 1 must be a badge, and every number up to `r + c` must appear.

Observations:

- **The answer is `r + c` whenever we can build it.** The examples above reach it on every board except 1 x 1.
- **A card must be a multiple of its row badge and of its column badge.** A row badge divides every card in its row.
- **Multiplying a row by `i` multiplies its gcd by `i`.** That is how to give row `i` the badge `i`.
- **Consecutive numbers are coprime.** That is how to make a factor's gcd exactly 1.

**A wrong turn first.** A tempting first grid is "fill the cards 1, 2, 3, ... row by row", hoping that different cards give different badges. For `2 x 3` that is `1 2 3 / 4 5 6`. The row badges are `gcd(1, 2, 3) = 1` and `gcd(4, 5, 6) = 1`. **But this gives the wrong answer!** 2 rows share the badge 1. Different cards do not make different gcds; consecutive cards make the gcd 1 again and again. **Lesson: decide the badges first, then build the cards to produce exactly those badges.**

**A second wrong turn.** "1 is a boring gcd, let's avoid it": give the rows `2, 3, ...` and the columns after them. All badges differ, but the largest is `r + c + 1`. **But this gives the wrong answer!** The lower bound says the badges must be exactly `1..r + c`, so 1 is not optional. **Lesson: a lower bound tells you not only the target value but also what the optimal object must look like.**

**A third wrong turn.** After finding the pattern `i · (r + j)`, someone uses it for every board. On `3 x 1` it gives the column `4 / 8 / 12`: the row badges are 4, 8, 12 and the column badge is `4 · gcd(1, 2, 3) = 4`. **But this gives the wrong answer!** Row 1 and the column share 4. The proof of the pattern needs at least 2 columns (we will see where). **Lesson: every step of a proof has a condition; find it and handle the cases where it fails separately.**

### Brute force

Here the brute force needs a little thought, because the cards can be any numbers up to `10^9`, far too many to try. The lower bound helps: an optimal grid has the badges exactly `1..r + c`. So the brute force tries **every way to hand out the badges**: a permutation of `1..r + c`, where the first `r` values go to the rows (`R[1..r]`) and the rest to the columns (`C[1..c]`).

For a fixed choice, which cards should we try? The card at `(i, j)` must be a multiple of `R[i]` and of `C[j]`, so a multiple of `lcm(R[i], C[j])`. Take exactly that lcm. **If any grid works with these badges, the lcm grid works too.** Why: in a working grid, every card is a multiple of its lcm, so the gcd of row `i` in the lcm grid divides the gcd of row `i` in the working grid, which is `R[i]`; and it is a multiple of `R[i]`, because every lcm in that row is. So it equals `R[i]`. Columns work the same way.

```
for each permutation perm of 1..r+c:
    R = perm[0..r-1], C = perm[r..r+c-1]
    card(i, j) = lcm(R[i], C[j])
    if every row gcd is R[i] and every column gcd is C[j]: print the grid, stop
print 0
```

It is correct by the 2 arguments above, and it also proves that 1 x 1 has no answer (no permutation of `{1, 2}` works). But it tries up to `(r + c)!` permutations: 40,320 for `r + c = 8`, about `2.4 · 10^18` for `r + c = 20`. It is a helper for tiny boards only.

Where is the waste? The brute force searches badge assignments, but the small cases already suggest one assignment that always works: rows get `1..r`, columns get `r + 1..r + c`.

### Optimal

**The construction.**

- **`r = c = 1`:** print 0.
- **`c = 1` (and `r ≥ 2`):** the cards down the column are `2, 3, ..., r + 1`.
- **`c ≥ 2`:** the card in row `i`, column `j` (both from 1) is `i · (r + j)`.

**Proof for `c ≥ 2`.**

- **Row `i`.** Its cards are `i · (r + 1), i · (r + 2), ..., i · (r + c)`. The factor `i` comes out: the gcd is `i · gcd(r + 1, r + 2, ..., r + c)`. The list contains the 2 consecutive numbers `r + 1` and `r + 2` (this is where `c ≥ 2` is needed), and they are coprime, so the gcd of the whole list is 1. **Row `i` has the badge `i`.**
- **Column `j`.** Its cards are `1 · (r + j), 2 · (r + j), ..., r · (r + j)`. The factor `r + j` comes out: the gcd is `(r + j) · gcd(1, 2, ..., r) = (r + j) · 1`, because the list contains 1. **Column `j` has the badge `r + j`.**
- **All different, largest `r + c`.** The row badges are `1..r` and the column badges are `r + 1..r + c`. Together they are `1..r + c`, each once.

This also covers `r = 1` with `c ≥ 2`: the single row is `2, 3, ..., c + 1` with the badge 1, and the columns have the badges `2..c + 1`.

**Proof for `c = 1`, `r ≥ 2`.** Each row has 1 card, so the row badges are the cards `2, 3, ..., r + 1`. The column badge is `gcd(2, 3, ..., r + 1)`, and the list contains the consecutive numbers 2 and 3, so it is 1. The badges are `1..r + 1 = 1..r + c`.

**Proof for 1 x 1.** The only card is both badges, so they are equal. Print 0.

**The cards fit.** The largest card is `r · (r + c) ≤ 500 · 1000 = 5 · 10^5`, far below `10^9`, and it fits in an `int`. (Using `long long` costs nothing and avoids worry if the limits grow.)

**A hand run of the gcds, card by card.** It is worth computing the badges of Sample 1's first board the way a program does, folding the gcd from 0 (since `gcd(0, x) = x`, 0 is the neutral start). Row 1 is `3 4 5`: start at 0, then `gcd(0, 3) = 3`, then `gcd(3, 4) = 1`, then `gcd(1, 5) = 1`. Once a fold reaches 1 it stays 1. Row 2 is `6 8 10`: 0, then 6, then `gcd(6, 8) = 2`, then `gcd(2, 10) = 2`. Column 1 is `3 6`: 0, 3, `gcd(3, 6) = 3`. Column 2 is `4 8`: 4, then 4. Column 3 is `5 10`: 5, then 5. The badges are 1, 2, 3, 4, 5. Notice how each column's fold never drops below its first card's factor `r + j`: every later card is a multiple of it, so the gcd cannot lose it, and the first card `1 · (r + j)` caps it from above. That is the column proof in miniature.

Let's run Sample 3, `3 x 3`: the cards are `i · (3 + j)`.

| | j = 1 | j = 2 | j = 3 | row badge |
|---|---|---|---|---|
| i = 1 | 4 | 5 | 6 | 1 |
| i = 2 | 8 | 10 | 12 | 2 |
| i = 3 | 12 | 15 | 18 | 3 |
| column badge | 4 | 5 | 6 | |

The badges are 1, 2, 3, 4, 5, 6, and the largest is 6 = `r + c`. Notice that the card 12 appears twice; the problem does not ask for different cards, only different badges.

**Other optimal grids.** Swapping roles works too: give the columns `1..c` and the rows `c + 1..c + r`, with the card `j · (c + i)`, except when `r = 1`. Reordering rows or columns, or any other grid whose badges are `1..r + c`, is equally accepted.

**How to write the checker.** The checker must recompute everything from the printed cards:

1. For 1 x 1, accept only the single token 0. For any other size, a 0 is wrong, because an answer exists.
2. Read exactly `r · c` tokens. Each must be a positive integer without signs or leading zeros, at most `10^9`.
3. Compute the `r` row gcds and the `c` column gcds (start from 0 and fold with gcd; `gcd(0, x) = x`).
4. Reject if 2 badges are equal. Reject if the largest badge is not exactly `r + c`. (It cannot be smaller, by the lower bound, so "the largest equals `r + c`" is the same as "optimal".)
5. Reject any extra token after the last board.

The work is O(r · c · log) per board. A checker that only tests "all different" would accept the "avoid 1" grid, which is not optimal, so step 4 needs both parts.

> **Note:** Proving a lower bound is what lets the checker be exact. Without it, the checker would have to search for the true optimum itself. With it, the checker only compares the largest badge with `r + c`.

**Complexity boxes.** The brute force is factorial. Is there anything between? We print `r · c` cards, so O(r · c) is the floor, and the construction reaches it: each card is 1 multiplication.

## Writing The Solution

Sanity checks first:

- Is 1 x 1 answered with exactly 1 line `0`?
- Is `c = 1` handled before the general formula?
- Are `i` and `j` counted from 1 in the formula `i · (r + j)`?
- Is the product computed in a type that holds it?
- Does every row end with a newline, and does the board print exactly `r` lines?
- Is the output built in 1 string and printed once?

**C++.**

```cpp
if (r == 1 && c == 1) {
    out += "0\n";
} else {
    for (int i = 1; i <= r; i++) {
        for (int j = 1; j <= c; j++) {
            long long val = (c == 1) ? i + 1 : 1LL * i * (r + j);
            out += to_string(val);
            out += (j < c ? ' ' : '\n');
        }
    }
}
```

The `1LL` makes the product 64-bit before it is computed. At these limits an `int` would also do, but the habit is cheap.

**Java.**

```java
if (r == 1 && c == 1) {
    out.append("0\n");
} else {
    for (int i = 1; i <= r; i++) {
        for (int j = 1; j <= c; j++) {
            long val = (c == 1) ? i + 1 : (long) i * (r + j);
            out.append(val).append(j < c ? ' ' : '\n');
        }
    }
}
```

`(long) i * (r + j)` casts `i` first, so the multiplication is done in 64 bits. Writing `(long) (i * (r + j))` would multiply in `int` first, which is the classic overflow bug when limits are larger.

**A checker bug to avoid.** When you write the checker (or a self-check), fold the gcd starting from 0, not from 1. Starting from 1 gives 1 for every line, so every board looks like it has equal badges, and a correct solution is rejected. Starting from the first card also works, but 0 needs no special case for the first element.

**About the output.** Up to 10^5 cards in all. C++ appends to a `string`, Java to a `StringBuilder`, and each prints once.

**Test it with the checker.** As in every construction problem, compare properties, not text. Run the solution on every size with `r, c ≤ 8`, give each output to the checker, and also run the brute force on the sizes with `r + c ≤ 8` to confirm that it finds an answer exactly when ours does (only 1 x 1 is 0). That covers the single row, the single column and the squares, which are where the bugs live.

[[code-tabs]]

All 5 programs follow the same 3 branches: 1 x 1, 1 column, and the general formula. The C version prints with `printf`; JavaScript builds each row as an array and joins it with spaces.

## Testing / Reflection

Let's run the code on Sample 1. We watch the 2 x 3 board fill card by card, then the single column, then the 1 x 1 board.

[[visual:gcd-grid-dry-run]]

The 2 x 3 board becomes `3 4 5 / 6 8 10`, the 3 x 1 board becomes `2 / 3 / 4`, and the 1 x 1 board prints 0.

**Time complexity:** O(r · c) per board, 1 multiplication per card. Over all boards that is O(total of r · c), at most 10^5 steps, against `(r + c)!` for the brute force.

**Space complexity:** O(1) besides the output string; no grid needs to be stored.

Interesting observations:

- **Bound first, then build.** The lower bound `r + c` told us the exact set of badges, `1..r + c`, which made the construction easy to guess.
- **gcd of a scaled list.** `gcd(k · x, k · y) = k · gcd(x, y)` turns "give this line the badge `k`" into "multiply it by `k` and make the rest coprime".
- **Consecutive numbers are coprime.** It is the cheapest way to make a gcd exactly 1, and it appears in many constructions.
- **The lcm trick makes the brute force finite.** Searching badges instead of cards turns an infinite search into a finite one.
- **Special cases come from proof conditions.** The `c ≥ 2` in the row proof is exactly why the single column is special.

How we tested it:

- The brute force, trying every badge assignment, checked every size with `r + c ≤ 8`.
- 1 x 1 alone and several in a row, 1 x 2, 2 x 1, 1 x 7, 7 x 1.
- Squares 2 x 2, 3 x 3, 4 x 4, 316 x 316, and wide and tall boards like 200 x 500 and 500 x 200.
- Many single-column boards, which catch using the general formula for `c = 1`.
- Many single-row boards, which catch printing 0 for every single line.
- Large boards, which catch the O((r · c)^2) recheck.

Common mistakes:

- Forgetting that 1 x 1 has no answer.
- Using `i · (r + j)` for a single column.
- Printing 0 for every board with 1 row or 1 column.
- Avoiding the badge 1, which makes the largest `r + c + 1`.
- Filling the cards 1, 2, 3, ... and hoping the gcds differ.

Related problems in this chapter: `odd-sum-blocks-split` (an invariant gives the impossible case, a simple construction the rest), `k-distinct-gaps-order` (a construction with a checker, where the joint between 2 parts must be checked) and `array-with-mex-k` (a lower bound on the size, then a direct construction).

Interview follow-ups:

- **What if all `r · c` cards must be different too?** Our 3 x 3 board repeats 12. One idea is to multiply single cards by different primes: a prime that appears in only 1 card of a row (with at least 2 cards in it) cannot divide that row's gcd, and the same holds for columns. Making that fit under `10^9` is a good exercise.
- **What if only the row badges must be different?** Then the best largest badge is `r`: give row `i` the card `i` in every column, so row `i` has the badge `i`, and the lower bound `r` is reached.
- **Can the best value ever be larger than `r + c`?** Not for any size except 1 x 1: the construction always reaches the bound. That is why the checker needs no search of its own.
- **Why is the brute force allowed to use the lcm?** Because the lcm is the smallest card that fits both badges, and making cards smaller (as divisors) can only lower the gcds to exactly the badges. This "smallest witness" idea shows up whenever a search space looks infinite.

**Revision card:** lower bound `r + c`; badges must be `1..r + c`; 1 x 1 → 0; `c = 1` → `2..r + 1`; else card `i · (r + j)`; row gcd `i`, column gcd `r + j`; O(r · c).

**When a problem asks for the best object, prove a lower bound first; it usually tells you what the best object must look like, and then building it is a short step.**
