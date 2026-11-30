## Problem

**A floor is `W × H` cm (1 to 10^6 each) and a square tile has side `s` cm (1 to 10^4). Cut pieces cannot be reused. Print the number of whole tiles needed: `ceil(W / s) × ceil(H / s)`, in 64-bit.**

```text
Input:  250 180 50
Output: 20
```

This is the stretch problem of the chapter. It joins 2 ideas you have met: ceil division with `(a + b − 1) / b`, and `long long` for a product that grows past 2·10^9. The tricky part is not the code. It is deciding **where** to round up.

## Understand The Problem

**Input.** One line with 3 whole numbers, `W`, `H` and `s`. The starter has already read them into `long long` (C, C++) or `long` (Java) variables.

- Can the floor be smaller than one tile? **Yes**, like `1 1 10000`. Then one cut tile covers it: the answer is 1.
- Can a side be an exact multiple of `s`? **Yes.** Then no tile is cut on that side.
- How big can the answer be? With `s = 1`, it is `W × H`, up to 10^6 × 10^6 = 10^12. That is far past the `int` limit of 2147483647.
- Is `W + s − 1` safe? It is at most 10^6 + 10^4, so yes, even in `int`.

**Output.** One whole number, the tile count.

**Process.** Picture the grid. The tiles form `cols` columns along the length and `rows` rows along the width. The last column may stick out past the floor and be cut; the same for the last row. Every column has the same number of tiles, so the total is `cols × rows`.

> **Note:** "Pieces cannot be reused" is the rule that decides the method. It means each side is rounded up **on its own**. If pieces could be joined, the area alone would decide the count.

## Coming Up With The Solution

Let us tile some floors by hand.

**Example 1:** `250 180 50` → `20`

Why this example? It is the first sample. Along 250: 250 / 50 = 5 exactly. Along 180: 3 tiles reach 150 cm, so a 4th is needed for the last 30 cm. So 5 × 4 = 20. By area: 250 × 180 = 45000, and one tile is 2500, so 45000 / 2500 = 18. The area method says 18, but the 2 missing tiles are the cut pieces that cannot be joined.

**Example 2:** `300 200 100` → `6`

Why this example? It is the second sample, and both sides are exact. (300 + 99) / 100 = 3 and (200 + 99) / 100 = 2. The ceil formula does not add a tile when nothing is left over. Here the area method also gives 6, which is why exact floors never catch the area mistake.

**Example 3:** `100 100 30` → `16`

Why this example? Both sides are cut. 100 / 30 is 3.33, so 4 tiles each way, and 4 × 4 = 16. By area, 10000 / 900 = 11.1, rounded up to 12. The gap of 4 tiles is big, and it is the whole lesson of this problem.

**Example 4:** `1000000 1000000 1` → `1000000000000`

Why this example? The largest answer. Each count is 10^6, which fits in `int`. Their product is 10^12, which does not. If `cols` and `rows` are `int`, then `cols * rows` is computed in `int` and overflows before it is stored anywhere.

**Observations.**

- Rounding up each side, then multiplying, is never less than rounding up the area. It is often more.
- They agree when both sides are exact multiples of `s`.
- The single counts never pass 10^6, but the product can reach 10^12. Overflow happens only in the last step.
- If either count were 0 the answer would be 0. That cannot happen, because `W` and `H` are at least 1.

### Brute force

Use the definition with exact fractions. Python's `Fraction` keeps `W / s` exact, `math.ceil` rounds it up, and Python numbers never overflow:

```text
cols ← ceil(exact W / s)
rows ← ceil(exact H / s)
PRINT cols × rows
```

It is clearly right, so it is a good checker. But in C, C++ and Java there is no `Fraction`, and the size of the product is a real problem.

### Optimal

```text
READ W, H, s                     (64-bit)
cols  ← (W + s − 1) / s
rows  ← (H + s − 1) / s
total ← cols × rows              (64-bit)
PRINT total
```

In C and C++, declare `long long` and print with `%lld` in C. In Java, use `long` and `in.nextLong()`. In Python, `//` and plain `*` are fine. In JavaScript, `Math.floor((W + s - 1) / s)` gives the count, and 10^12 is well below 2^53, so `Number` stays exact.

**A wrong turn.** The area method: `ceil(W × H / s²)`. It sounds clever, and it is right for exact floors. But it pretends the cut-off pieces can be glued into whole tiles. For `250 180 50` it says 18, and the team would be 2 tiles short on the last row.

**Another wrong turn.** `int` for the counts and the total. Every sample passes, because the numbers are small. On `1000000 1000000 1`, `cols * rows` is worked out in 32 bits and wraps around. Making only `total` a `long long` is not enough either, if `cols` and `rows` are still `int`: the multiply happens first, in `int`. The lesson's rule was to use `1LL *` or make the inputs `long long`.

**A third wrong turn.** `(W / s) * (H / s)`. That is the floor: only the tiles that fit whole. The edges stay bare. For `250 180 50` it gives 5 × 3 = 15.

> **Note:** When a product of 2 values can pass 2·10^9, make sure at least one of them is already 64-bit **before** the `*`. The type of the result box does not change how the multiply is done.

## Writing The Solution

Check these before you submit:

- Do I round up **each side** with `(x + s - 1) / s`?
- Do I multiply the 2 counts, not divide the area?
- Are `cols`, `rows` and `total` all 64-bit?
- In C, do I print with `%lld`?
- Did I test `250 180 50` (20), `300 200 100` (6) and `1000000 1000000 1` (10^12)?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the sample `250 180 50`.

[[visual:platform-tiles-dry-run]]

| Step | W | H | s | cols | rows | total |
|---|---|---|---|---|---|---|
| read | 250 | 180 | 50 | – | – | – |
| cols | 250 | 180 | 50 | 5 | – | – |
| rows | 250 | 180 | 50 | 5 | 4 | – |
| total | 250 | 180 | 50 | 5 | 4 | 20 |

Then `20` is printed. Check the `rows` line on paper: (180 + 49) / 50 = 229 / 50 = 4. The 49 pushed the leftover 30 cm over the next multiple of 50.

**What is the time complexity?** O(1). Two ceil divisions and one multiplication, whatever the size of the floor. The brute force is also O(1). A loop that places tiles one by one would need up to 10^12 steps, far too slow.

**What is the space complexity?** O(1): 6 number boxes.

**Interesting observations.**

- The same "round each part on its own" rule appears with boxes in a truck, chairs in rows, or pages per chapter when every chapter starts on a new page.
- Bigger tiles can mean more waste. A 30 cm tile on a 100 cm side wastes 20 cm of the last tile; a 25 cm tile wastes nothing.
- The count of cut tiles is `total − (W / s) × (H / s)`: the full grid minus the tiles that fit whole.

**Common mistakes.**

- Rounding up the area instead of each side.
- Using floor `W / s` instead of ceil.
- Keeping the counts in `int`, so the product overflows.
- In C, printing a `long long` with `%d`.

> **Note:** Ask "can the leftover be shared?" before you choose where to round. If no, round each part separately. If yes, round only the total.

**Related problems.** `floor-division-negatives` shows when plain `/` is not the floor. `packets-needed-ceil` uses the same ceil formula for one quantity, without the product.

**Interview follow-up.** What if the tiles were rectangles, `a × b` cm, and the team may turn all of them either way? Then there are 2 layouts: `ceil(W / a) × ceil(H / b)` and `ceil(W / b) × ceil(H / a)`. Work out both in 64-bit and print the `min` of the two, a tool from this same chapter.

**Round up each side on its own, then multiply in 64-bit: cut pieces cannot be joined, and 10^12 does not fit in `int`.**
