## Problem

**A grid has `r` rows and `c` columns, and every cell holds one value of a given type: `char` (1 byte), `int` (4 bytes), `long` (8 bytes) or `double` (8 bytes). For each plan, print how many bytes the grid needs and whether it fits in 256 MB, where 1 MB = 2^20 bytes.**

```
Input:
3
1000 1000 int
5000 5000 double
20000 20000 char

Output:
4000000 FITS
200000000 FITS
400000000 TOO-BIG
```

The first grid has 10^6 cells of 4 bytes, so it needs 4000000 bytes, about 4 MB. The second has 25 · 10^6 cells of 8 bytes: 200000000 bytes, still under the limit. The third has 4 · 10^8 cells of 1 byte, and 400000000 is more than 268435456.

## Understand The Problem

Let's not jump to code. Let's read the problem slowly and ask questions first.

> **Note:** In a contest you do this check in your head before every big array. "How many cells, how many bytes each, how many MB in all?" takes 10 seconds and saves a Memory Limit Exceeded.

Break the statement into parts:

- **Cells.** A grid of `r` rows and `c` columns has r · c cells.
- **Bytes per cell.** The type decides it: 1, 4, 8 or 8.
- **Total bytes.** r · c · size. We print this number.
- **The limit.** 256 MB = 256 · 2^20 = 268435456 bytes. A grid that needs exactly that many bytes fits.

The shape of the solution, before we know it:

```
check(r, c, type) -> (bytes, FITS or TOO-BIG)
```

### Questions about the input

- How many plans? **From 1 to 10^4.**
- How large can `r` and `c` be? **Up to 10^6 each.**
- Which types? **Only the 4 names above, written exactly like that.**

### Questions about the output

- How large can the byte count get? **10^6 · 10^6 · 8 = 8 · 10^12.** That is far above an `int` (about 2.1 · 10^9), so we need `long long` in C++ and `long` in Java.
- What if the grid needs exactly 268435456 bytes? **It fits.** The check is "at most", not "less than".

## Coming Up With The Solution

Let's try a few plans by hand.

**Example 1:** `1000 1000 int` → 10^6 cells · 4 = 4000000 bytes → FITS.

**Why this example?** It is the everyday case. A million `int` values cost about 4 MB, a number worth remembering.

**Example 2:** `8192 8192 int` → 2^13 · 2^13 · 2^2 = 2^28 = 268435456 → FITS.

**Why this example?** It is exactly 256 MB. A program that uses `<` instead of `≤` says TOO-BIG here.

**Example 3:** `16000 16384 char` → 262144000 → FITS.

**Why this example?** It sits between 256 · 10^6 and 256 · 2^20. If you take 1 MB as 10^6 bytes, this grid looks too big, but it is not.

**Example 4:** `65536 65536 char` → 2^32 = 4294967296 → TOO-BIG.

**Why this example?** In 32 bits, 2^32 wraps around to exactly 0. A program with an `int` product prints "0 FITS".

Observations:

- The answer is one multiplication and one comparison. The whole difficulty is in the **type** and the **exact limit**.
- Powers of two make the limit easy: 256 MB = 2^8 · 2^20 = 2^28 bytes.
- 2^28 bytes hold 2^28 `char`, 2^26 `int` (about 6.7 · 10^7), or 2^25 `long` or `double` (about 3.3 · 10^7).

### Brute force

The safest way to think is in megabytes as an exact fraction: need / 2^20 ≤ 256. Python can do that with `Fraction` and never overflows. It is slow-ish and fussy, but plainly correct, so we use it to test the real solution.

### Optimal

Compare whole numbers only:

```
need = r * c * size        (64-bit)
if need <= 268435456: FITS
else: TOO-BIG
```

That is O(1) per plan. The tempting wrong turn is in C++ and Java: you read `r` and `c` as `int`, then write `long long need = r * c * size;`. It looks safe, because the left side is 64-bit. **But this gives the wrong answer!** The right side is computed first, in `int`, because all three values are `int`. It wraps around before it is stored. For `46341 46341 char` the true value is 2147488281, but the `int` product is negative, so the program prints a negative number and FITS.

> **Note:** The type of `a * b` is decided by `a` and `b`, not by the variable on the left. Read `r` and `c` as `long long` / `long`, or write `1LL * r * c * size` in C++ and `(long) r * c * size` in Java.

The second wrong turn is the size of a megabyte. Judges count 1 MB as 2^20 = 1048576 bytes. With 10^6 the limit drops to 256000000, and grids like Example 3 get the wrong verdict.

Where does the grid live? Even a grid that fits in 256 MB can crash if you declare it as a local array inside `main`. Local arrays live on the stack, and the stack is often only 8 MB. A big grid belongs in a global array or a `vector` in C++. In Java every array is on the heap already. The byte count tells you whether the grid fits; the place you put it decides whether the program survives.

## Writing The Solution

Sanity checks first:

- Is `need` 64-bit, and are `r` and `c` 64-bit **before** the multiplication?
- Is the limit 256 · 1024 · 1024, written as `256LL * 1024 * 1024` or `256L * 1024 * 1024`?
- Is the comparison `<=`?
- Is `long` 8 bytes? In this problem, yes, as in Java. In C++ on Windows `long` is only 4 bytes, so contest code says `long long`.
- In JavaScript, 8 · 10^12 is below 2^53, so a plain `Number` is exact here.

[[code-tabs]]

> **Note:** The C++ and Java code is the same line by line. The only choice that matters is `long long` in C++ and `long` in Java.

## Testing / Reflection

Let's run the code on the first sample and watch the byte count of each plan.

[[visual:grid-memory-dry-run]]

**Time complexity:** O(1) per plan, O(t) in all.

**Space complexity:** O(1) besides the output. We never build the grid; we only count its bytes.

Interesting observations:

- **10^6 `int` ≈ 4 MB.** Scale from there: 10^7 `int` is 40 MB, a 5000 × 5000 `long long` grid is 200 MB.
- **Most "fits or not" questions are about the edge.** Real grids that need 250 MB are rare, but they decide whether a solution passes.
- **Count the bytes before you write the array.** A program that tries to allocate 8 · 10^12 bytes does not print a helpful message; it just dies.

How we tested it:

- Grids of exactly 268435456 bytes for each type, and grids 1 cell bigger.
- Grids between 256 · 10^6 and 2^28 bytes, to catch 1 MB = 10^6.
- Grids just past 2^31 and exactly 2^32 bytes, to catch `int` products.

Common mistakes:

- Multiplying `int` values and storing the result in a 64-bit variable.
- Taking 1 MB as 10^6 bytes in an exact check.
- Writing `<` instead of `≤`.

Related problems in this chapter: `max-elements-in-limit` (the reverse question: how many values fit in M MB) and `memory-plan-pick` (choose the smallest layout that fits).

Interview follow-ups:

- What if the grid were a `vector<vector<int>>`? Each row is its own heap block with about 24 bytes of bookkeeping, so add about 24 · r bytes. With 1000 rows that is about 24 KB, nothing; with 10^6 rows of 1 cell, it is 24 MB.
- What if 3 grids of the same size were needed? Multiply by 3 before comparing.
- What is the largest square `int` grid that fits? 2^26 cells, and the square root of 2^26 is 2^13 = 8192. So 8192 × 8192 `int` is the biggest one: Example 2.

**Revision card:** bytes = r · c · size in 64-bit; 256 MB = 2^28 = 268435456 bytes; fits means ≤.

**Before every big array, say its size in MB out loud. If you can't, you are not ready to declare it.**
