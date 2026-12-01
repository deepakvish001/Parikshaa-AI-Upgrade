## Problem

**A board has n × n cells, with n up to 10^6. Count every square on it, of every size from 1 × 1 to n × n. The answer is `n × (n + 1) × (2n + 1) / 6`. The product in the middle reaches about 2·10^18, so it needs a 64-bit box, and the division by 6 must come last.**

```text
Input:  3
Output: 14
```

This problem teaches 3 things at once. First, how to find a formula by counting small cases. Second, how big the middle of that formula gets. Third, why the place of the `/ 6` changes the answer.

## Understand The Problem

Start with the words. A "square" here is any block of cells that has the same number of cells across and down, and whose sides follow the lines of the board. A single cell is a 1 × 1 square. A block of 2 cells by 2 cells is a 2 × 2 square. The whole board is one n × n square. Squares may overlap: the same cell can be part of many squares.

**Input.** One line with one whole number `n`, the side of the board. The starter has already read it into `long long` (C, C++), `long` (Java) or `BigInt` (JavaScript).

- The smallest board is n = 1. It has exactly 1 square.
- The largest board is n = 10^6. That is a giant mat with 10^12 cells.

**Output.** One line with one whole number: the total count of squares.

**Process.** The statement gives the formula. Our job is to understand why it is right, to work out how big its steps get, and to write those steps in an order that loses nothing.

> **Note:** A formula given in a statement is still worth checking by hand on a tiny case. If you trust it blindly and copy it wrongly, for example with `2n − 1` instead of `2n + 1`, no amount of testing on big inputs will tell you why.

Let us size the numbers now, before any code. For n = 10^6:

- `n` is 10^6.
- `n + 1` is about 10^6.
- `2n + 1` is about 2·10^6.
- The product of all 3 is about 10^6 × 10^6 × 2·10^6 = 2·10^18. The exact value is 2000003000001000000.

Compare that with the limits:

- `int` holds up to 2147483647, about 2.1·10^9. The product is about a billion times too big.
- A JavaScript `Number` is exact up to 2^53 − 1, about 9·10^15. The product is still too big.
- `long long` / `long` holds up to about 9.2·10^18. The product fits, with room for about 4 times more.

So 64 bits are needed, and 64 bits are enough. The final answer is smaller, about 3.3·10^17, but it also does not fit in `int`.

## Coming Up With The Solution

Before we trust the formula, let us find it ourselves. Count squares on small boards by hand, one size at a time.

**Example 1:** n = 1 → 1

Why this example? It is the smallest board. There is one cell and it is the only square. Any formula must give 1 here.

**Example 2:** n = 2 → 5

Why this example? It is the first board with 2 sizes. There are 4 small 1 × 1 squares and 1 big 2 × 2 square: 4 + 1 = 5. It shows that the big squares count too.

**Example 3:** n = 3 → 14

Why this example? It is the first sample, and the first board where a middle size appears. Count the 2 × 2 squares carefully. A 2 × 2 block can have its top-left cell in column 1 or 2, and in row 1 or 2. That is 2 × 2 = 4 places. So there are 9 squares of size 1, 4 of size 2 and 1 of size 3: 9 + 4 + 1 = 14.

**Example 4:** n = 4 → 30

Why this example? It confirms the pattern. Size 1: 16. Size 2: the top-left cell can be in 3 columns and 3 rows, so 9. Size 3: 2 × 2 = 4. Size 4: 1. Total 16 + 9 + 4 + 1 = 30.

Now look at the counts per size. On a 4 × 4 board they are 16, 9, 4, 1. These are 4², 3², 2², 1². That is not luck. A k × k square needs k cells across. Its left edge can start in column 1, 2, and so on, up to column `n − k + 1`, because after that it would stick out of the board. So there are `n − k + 1` places across, and the same number down. That gives `(n − k + 1)²` squares of size k.

When k runs from 1 to n, `n − k + 1` runs from n down to 1. So the total is simply:

```text
squares(n) = 1² + 2² + 3² + ... + n²
```

Here is the table so far, with the formula from the statement next to it:

| n | count by hand | n × (n + 1) × (2n + 1) | divided by 6 |
|---|---|---|---|
| 1 | 1 | 6 | 1 |
| 2 | 5 | 30 | 5 |
| 3 | 14 | 84 | 14 |
| 4 | 30 | 180 | 30 |
| 5 | 55 | 330 | 55 |

The hand counts 1, 5, 14, 30, 55 and the formula agree on every row. Each new row adds the next square: 5 = 1 + 4, 14 = 5 + 9, 30 = 14 + 16, 55 = 30 + 25.

**Where does the formula come from?** Here is one short way, using only algebra you know. Expand a cube:

```text
(k + 1)³ − k³ = 3k² + 3k + 1
```

Write this line for k = 1, 2, ..., n and add all the lines. On the left, almost everything cancels: 2³ − 1³, then 3³ − 2³, and so on. Only (n + 1)³ − 1 is left. On the right we get 3 times our sum S, plus 3 times (1 + 2 + ... + n), plus n. The sum 1 + 2 + ... + n is n(n + 1) / 2. Solve for S, and after tidying the algebra you get S = n(n + 1)(2n + 1) / 6. You do not need to redo this in a contest. But it shows the formula is not magic: it is the sum of squares, packed into 3 multiplies and 1 divide.

> **Note:** Counting small cases and putting them in a table is the most useful habit in this whole course. It finds patterns, it checks formulas, and it gives you test cases with known answers for free.

**Observations.**

- The count grows very fast, roughly like n³ / 3. Doubling n makes it about 8 times bigger. That is why a 10^6 board gives an answer near 3.3·10^17.
- The product `n × (n + 1) × (2n + 1)` is always a multiple of 6, so `/ 6` never leaves a remainder when it comes last.
- Why always a multiple of 6? One of n and n + 1 is even, so the product is a multiple of 2. And one of n, n + 1, 2n + 1 is a multiple of 3. If n leaves remainder 0 when divided by 3, n itself is. If it leaves 2, then n + 1 is. If it leaves 1, then 2n + 1 leaves 2 + 1 = 3, so 2n + 1 is.

### Brute force

The brute force follows the counting idea directly. For each size k, add `(n − k + 1)²`:

```text
total ← 0
FOR k FROM 1 TO n:
    total ← total + (n − k + 1) × (n − k + 1)
PRINT total
```

This is correct and easy to trust, because it is exactly what we did by hand. Every value it makes is at most the final answer, so it needs `long long` / `long` for `total`, but no huge middle product. It needs a loop, which you will meet later in the course, and it takes n steps. For n = 10^6 that is a million steps: fine for a computer, but far more work than 3 multiplies. We use it as a checker on small boards.

### Optimal

Use the formula, in a 64-bit box, with the division last:

```text
READ n                         (already in long long / long / BigInt)
product ← n × (n + 1) × (2n + 1)
squares ← product / 6          (exact: product is a multiple of 6)
PRINT squares
```

Now the order of operations, carefully. In C, C++, Java, Python and JavaScript, `*` and `/` have the same priority, and they are done from left to right. So `n * (n + 1) * (2 * n + 1) / 6` means: first `n * (n + 1)`, then times `(2 * n + 1)`, then divide by 6. The brackets around `n + 1` and `2 * n + 1` matter too: without them, `n * n + 1` would mean (n × n) + 1.

Each of those steps happens in the type of its 2 sides. Because `n` is `long long` / `long`, every step is 64-bit, and the biggest value, the full product, fits.

**A wrong turn: divide early.** "The product is huge, so let me divide by 6 first to keep it small: `n / 6 * (n + 1) * (2 * n + 1)`." Whole-number division drops the remainder at that moment. For n = 3, `3 / 6` is 0, and the program prints 0 instead of 14. For n = 7, `7 / 6` is 1, and it prints 1 × 8 × 15 = 120 instead of 140. It works only when n itself is a multiple of 6, which is why a test like n = 6 can fool you. The 6 is spread over the 3 factors in different ways for different n, so you cannot pick one factor to divide.

**Another wrong turn: cast too late.** "I read `n` into `int`, but I put the answer in a big box": `long long squares = n * (n + 1) * (2 * n + 1) / 6;`. The right side is worked out first, in `int`, because all its parts are `int`. For n = 1024 the product is 2150630400, which is already past 2147483647, so it wraps. The broken value is divided by 6 and only then copied into the 64-bit box. The box on the left does not change how the right side is computed.

**A third wrong turn, in JavaScript.** A plain `Number` holds the product only roughly once it passes 2^53 − 1. The low digits are rounded away, and after dividing by 6 the count is off by a little. A count that is off by a little is still a Wrong Answer. Use `BigInt` (note the `n` suffix on number literals, like `6n`).

> **Note:** If you want to shrink the middle value safely, divide where it is guaranteed to be exact: `n * (n + 1) / 2 * (2 * n + 1) / 3`. Here `n * (n + 1)` is always even, and after that the product is always a multiple of 3. It gives the same answer with a middle value about 3 times smaller.

## Writing The Solution

The code is 2 lines of work, but each character matters. Check these before you submit:

- Is `n` (and so every step) a `long long` (C, C++) or `long` (Java)?
- In JavaScript, is `n` a `BigInt`, and are the constants written `1n`, `2n`, `6n`?
- Are the brackets right: `(n + 1)` and `(2 * n + 1)`, not `2 * n - 1`?
- Is `/ 6` the very last step, after the whole product?
- In C, do I print with `%lld`?
- In Python, did I use `//` so the answer prints as `14`, not `14.0`?
- Did I test n = 3, n = 7, n = 1024 and n = 1000000?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the sample n = 3.

[[visual:chess-squares-dry-run]]

| Step | n | product | squares | printed |
|---|---|---|---|---|
| read | 3 | – | – | – |
| product | 3 | 84 | – | – |
| divide | 3 | 84 | 14 | – |
| print | 3 | 84 | 14 | `14` |

The product row is the one to watch. For n = 3 it is 3 × 4 × 7 = 84. For n = 100000, the second sample, it is 2000030000100000, and for n = 1000000 it is 2000003000001000000. With an `int` box, that row would show a wrapped number for any n from 1024 up. With early division, the product row would be built from `n / 6` and would already be too small.

Here is a second trace, for n = 7, comparing the right order with the early-division order:

| Version | first step | product | answer |
|---|---|---|---|
| divide last | 7 × 8 = 56 | 56 × 15 = 840 | 840 / 6 = 140 |
| divide first | 7 / 6 = 1 | 1 × 8 × 15 = 120 | 120 |

**What is the time complexity?** O(1): 3 multiplies, a few additions and 1 division, whatever n is. The brute force is O(n).

**What is the space complexity?** O(1): 3 boxes.

**Interesting observations.**

- n = 1023 is the last board whose product, 2144338944, still fits in `int`. n = 1024 is the first that breaks. So an `int` program passes every board up to 1023 and fails from 1024 on. A small sample hides this completely.
- The answer for an 8 × 8 chessboard is 204. Many people guess 64, then 65. Counting by size gives 64 + 49 + 36 + 25 + 16 + 9 + 4 + 1.
- The same "make the whole product, divide last" rule appears for any formula with a fraction in front, like n(n + 1) / 2 for handshakes or for 1 + 2 + ... + n.

**Common mistakes.**

- An `int` input, or `long long squares = ...` with an `int` right side.
- Dividing by 6 too early.
- A plain `Number` in JavaScript, or mixing `BigInt` with plain numbers like `6` (that is a TypeError).
- `2 * n - 1` instead of `2 * n + 1`. Check the formula on n = 2: it must give 5.
- `%d` instead of `%lld` in C.
- Python `/`, which prints `14.0` and, for big n, a rounded float.

> **Note:** Test the two edges of every type: the last input that fits in `int` (here 1023) and the first that does not (1024). Then test the largest input. Those 3 tests catch almost every overflow bug.

**Related problems.** `product-mod-billion` has a 2-factor product up to 10^18 and a remainder. `handshakes-big` uses a smaller cousin of this formula, n(n − 1) / 2, where the division also has to come last.

**Interview follow-up.** "What if n could be up to 2·10^6?" Then the full product is about 1.6·10^19, which passes the `long long` limit of about 9.2·10^18. The fix is the safe early division from the Note: `n * (n + 1) / 2 * (2 * n + 1) / 3`. Its biggest middle value is about 2·10^12 × 4·10^6 = 8·10^18, which still fits, just barely. For even bigger n you would need a 128-bit type such as `__int128` in GCC, or `BigInt` / Python's big integers. A second follow-up: "How many rectangles are on the board?" Count by the same method: choose 2 of the n + 1 vertical lines and 2 of the n + 1 horizontal lines.

**Count small boards to find the pattern, size the full product before you code, and divide by 6 only at the very end.**
