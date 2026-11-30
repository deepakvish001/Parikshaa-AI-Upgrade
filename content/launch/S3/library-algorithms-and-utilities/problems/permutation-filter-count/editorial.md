## Problem

**`n` boxes have price tags, and some prices can repeat. A row is the list of prices from left to right. Count the different rows in which every 2 neighbours differ by at least `d`, and print the first such row in dictionary order, or `NONE`.**

```
Input:
3 2
4 1 3

Output:
2
3 1 4
```

The prices are 4, 1 and 3, and neighbours must differ by at least 2. There are 6 rows. In dictionary order they are `1 3 4`, `1 4 3`, `3 1 4`, `3 4 1`, `4 1 3` and `4 3 1`. The row `1 3 4` fails, because 3 and 4 differ by only 1. The row `3 1 4` passes: 3 and 1 differ by 2, and 1 and 4 differ by 3. Only `3 1 4` and `4 1 3` pass, so the count is 2, and the first good row is `3 1 4`.

## Understand The Problem

Let's not jump to code. First let's be sure what is asked.

Break the statement into parts:

- **A row is a list of prices, not a list of boxes.** 2 boxes with the same price hold the same design. If we swap them, the row of prices does not change, so it is the same row. We count it once.
- **A row is good when every 2 neighbours differ by at least `d`.** "At least" means a gap equal to `d` is fine. A gap of `d - 1` is not.
- **Dictionary order compares prices as numbers.** Look at the first place where 2 rows differ. The row with the smaller price there comes first. So `9 10` comes before `10 9`, because 9 is smaller than 10 as a number.
- **We print 2 lines.** The number of good rows, then the first good row or the word `NONE`.

Small cases help to see the edges. With `n = 1` there are no neighbours at all, so the only row is always good, for any `d`. With `d = 0` every row is good, because every gap is at least 0. Then the count is simply the number of different rows.

The shape of the solution, before we know it:

```
read n, d and the prices -> visit every different row once -> test each row -> count the good ones, keep the first -> print
```

> **Note:** The first good row is not always the sorted row. In the sample, the sorted row `1 3 4` fails, and the answer starts with 3. We really have to search.

### Questions about the input

- How many boxes? **From 1 to 9.** This tiny limit is the biggest hint in the whole problem. It says: trying every row is allowed.
- How big are the prices? **From 1 to 10^9.** Each price fits in a 32-bit `int`, which holds up to 2147483647. A difference of 2 prices is at most 10^9 - 1 in size, so it fits too.
- How big is `d`? **From 0 to 10^9.** A `d` of 0 makes every row good. A huge `d` can make every row bad.
- Can prices repeat? **Yes.** This is the heart of the problem. With 9 boxes of only 2 different prices, there are far fewer different rows than 9!.

### Questions about the output

- How big can the count be? **At most 9! = 362880**, when all prices are different and every row is good. That fits in an `int`.
- Is the answer unique? **Yes.** The count is 1 number, and dictionary order puts the good rows in 1 fixed order, so the first one is fixed too.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's look at small cases by hand and see what happens.

**Example 1:** the sample above, with the answer `2` and `3 1 4`.

**Why this example?** It has 1 gap that is exactly `d`: 3 and 1 differ by 2, and `d = 2`. A program that reads "at least `d`" as "more than `d`" throws out both good rows and prints 0. The sample also shows that the sorted row is not the answer, and that the input order `4 1 3` is not the start of dictionary order.

**Example 2:**

```
4 3
5 2 5 2
```

The answer is `2` and `2 5 2 5`.

**Why this example?** The 4 boxes have only 2 different prices, each twice. The different rows are `2 2 5 5`, `2 5 2 5`, `2 5 5 2`, `5 2 2 5`, `5 2 5 2` and `5 5 2 2`: only 6 of them, not 4! = 24. 2 equal prices side by side differ by 0, so a good row must switch between 2 and 5 at every step. Only `2 5 2 5` and `5 2 5 2` do. A program that tries all 24 orders of the boxes finds each good row 4 times and prints 8.

**Example 3:**

```
3 5
7 7 9
```

The answer is `0` and `NONE`.

**Why this example?** No row works. The 2 boxes priced 7 cannot stand together, and 7 and 9 differ by only 2. Every row has 3 boxes and 2 pairs of neighbours, and each pair is too close. So the program must handle "no good row" and print `NONE`.

What do we notice?

- **The search space is tiny.** With 9 boxes there are at most 9! = 362880 rows. Each row has 8 pairs of neighbours. Testing them all is about 362880 · 8 ≈ 2.9 · 10^6 comparisons. A computer does that in a few milliseconds.
- **Copies are the trap.** The rows we count are rows of prices. If we build rows from box positions, the same row of prices shows up once for every way to swap equal boxes.
- **Order matters for the 2nd line.** If we visit the rows in dictionary order, the first good row we meet is the answer. Then we never need to compare rows.

So the plan is: visit every different row exactly once, in dictionary order. The C++ library has a tool made for this, `next_permutation`. But first let's build a slow solution that we fully trust.

### Brute force

Build every order of the boxes, turn each order into a row of prices, and put the rows in a set. The set keeps each different row once, so copies are counted once. Then test every row in the set.

```
rows = empty set
for each order of the n boxes:
    add the row of prices for this order to rows
good = the rows in which every 2 neighbours differ by at least d
print the size of good
print the smallest row in good, or NONE
```

Why is it correct? Every possible row of prices comes from some order of the boxes, so the set holds every row. The set removes repeats, so each row is counted once. The test is exactly the rule from the statement. The smallest row of a set of lists is the first one in dictionary order.

How fast is it? There are 9! = 362880 orders of 9 boxes. The set can hold up to 362880 rows of 9 numbers, which is about 3.3 · 10^6 numbers in memory. In Python that takes about 1 second and many megabytes. It works for `n = 9`, but it wastes memory: we store every row only to throw most of them away. We keep this method as a checker for the small tests.

### Optimal

Let's walk the rows one by one instead of storing them. `next_permutation` changes a sequence into the next sequence in dictionary order, in place. It returns `false` when the sequence was already the last one. So the walk is:

```cpp
sort(a.begin(), a.end());
do {
    // test the row a
} while (next_permutation(a.begin(), a.end()));
```

3 things in these 4 lines need care: why we sort, why we use `do`/`while`, and why copies are counted once. To see them, let's open `next_permutation` and look inside.

**How `next_permutation` finds the next row.** Take the row `1 4 3`. What is the next row after it in dictionary order? We want to change it as little as possible, and as far to the right as possible.

1. **Find the pivot.** Walk from the right end and find the last place `i` with `a[i] < a[i + 1]`. In `1 4 3`, the pair `4 3` goes down, but `1 4` goes up, so `i = 0` and the pivot is 1. Everything after the pivot, here `4 3`, never goes up. Such a tail is already the largest order of its values, so no change inside the tail can give a bigger row. The pivot must grow.
2. **Find the swap partner.** Walk from the right end again and find the last place `j` with `a[j] > a[i]`. Because the tail never goes up, this is the smallest value in the tail that is still bigger than the pivot. In `1 4 3`, that is 3 at `j = 2`.
3. **Swap them.** `1 4 3` becomes `3 4 1`. The new first price, 3, is the smallest price that can follow 1 in that place.
4. **Reverse the tail.** After the swap the tail `4 1` still never goes up. Reversing it gives `1 4`, its smallest order. The row is now `3 1 4`.

`3 1 4` is indeed the row after `1 4 3` in our list from the sample. If no pivot exists, the whole row never goes up. That is the largest row, the last one in dictionary order, and `next_permutation` sorts it back to the smallest order and returns `false`.

**Why we must sort first.** The walk only moves forward. If we start from the input order `4 1 3`, we visit `4 1 3` and `4 3 1` and then stop. The 4 rows before `4 1 3` are never seen. Sorting puts the row at the very start of dictionary order, so the walk sees every row.

**Why `do`/`while` and not `while`.** The sorted row is a row too. In a `do`/`while` loop the body runs first, so the sorted row is tested before the first call. A plain `while (next_permutation(...))` calls the function first and moves past the sorted row without testing it.

**Why copies are counted once.** Look at the 2 tests again: `a[i] < a[i + 1]` and `a[j] > a[i]`. Both are strict. So the pivot is always swapped with a value that is really bigger. 2 equal prices are never swapped with each other, and every step makes the row strictly bigger. A walk from the smallest row to the largest row, where each step goes to the very next row, visits each different row exactly once. With Example 2, the walk goes `2 2 5 5`, `2 5 2 5`, `2 5 5 2`, `5 2 2 5`, `5 2 5 2`, `5 5 2 2`: exactly the 6 different rows. The number of different rows is `n!` divided by the factorial of the number of copies of each price. For Example 2 that is 4! / (2! · 2!) = 24 / 4 = 6.

**The test with an early stop.** For each row we check the pairs from left to right and stop at the first pair whose gap is less than `d`. Most bad rows fail on an early pair, so the average test is much shorter than 8 comparisons. A good row needs all `n - 1` comparisons.

**The first good row is the answer.** The walk goes in dictionary order. So the first good row we meet comes before every other good row. We copy it once, the first time, and never touch it again.

Let's run Example 1. The sorted row is `1 3 4`, and `d = 2`.

- `1 3 4`: 1 and 3 differ by 2, fine. 3 and 4 differ by 1, less than 2. Bad.
- `1 4 3`: 1 and 4 differ by 3, fine. 4 and 3 differ by 1. Bad.
- `3 1 4`: gaps 2 and 3. Good. The count is 1, and this is the first good row, so we keep it.
- `3 4 1`: 3 and 4 differ by 1. Bad.
- `4 1 3`: gaps 3 and 2. Good. The count is 2.
- `4 3 1`: 4 and 3 differ by 1. Bad. `next_permutation` returns `false`, and the walk ends.

The answer is `2` and `3 1 4`. Correct.

**Why is it correct?** The walk starts at the smallest row and moves to the next row each time until the largest row. So it visits every different row of prices exactly once, and in dictionary order. The test is the rule from the statement. So the count is the number of good rows, and the first good row met is the first in dictionary order. If no row passes, nothing is kept, and we print `NONE`.

**How fast is it?** Let's count for the worst case: 9 different prices and `d = 0`, so every row is good. There are 9! = 362880 rows. Each test makes 8 comparisons, about 2.9 · 10^6 in all. Each `next_permutation` call scans and reverses at most 9 values, and on average it touches fewer than 3. So the whole walk is a few million simple steps. C++ finishes in a few milliseconds, and even the Python version runs in under 1 second.

**What would change at `n = 12`?** 12! = 479001600 rows. With 11 comparisons each, that is about 5.3 · 10^9 steps, too slow even in C++. The walk would no longer fit. A different idea is needed: build the rows box by box and remember only what matters, the set of boxes already used and the last price. That gives 2^12 · 12 = 49152 states, with at most 12 choices for the next box, about 6 · 10^5 steps. This idea is called a bitmask DP, and it comes in a later chapter. It counts orders of boxes, so it must divide by the factorials of the copies at the end. For `n ≤ 9` the walk is simpler and fast enough, so we use it.

**Java: there is no `nextPermutation`, so we write it.** Java has no such method in the library. The 4 steps above fit in a few lines:

```java
static boolean nextPerm(int[] a) {
    int n = a.length, i = n - 2;
    while (i >= 0 && a[i] >= a[i + 1]) i--;   // 1. the pivot
    if (i < 0) return false;                   // the last row
    int j = n - 1;
    while (a[j] <= a[i]) j--;                  // 2. the swap partner
    int t = a[i]; a[i] = a[j]; a[j] = t;       // 3. swap
    for (int l = i + 1, r = n - 1; l < r; l++, r--) {
        t = a[l]; a[l] = a[r]; a[r] = t;       // 4. reverse the tail
    }
    return true;
}
```

Notice the 2 loop tests: `a[i] >= a[i + 1]` and `a[j] <= a[i]`. They are the opposites of the strict tests `a[i] < a[i + 1]` and `a[j] > a[i]`. If you write `>` instead of `>=` in the 1st loop, a pair of equal prices can become the pivot, and copies break the walk. Then we sort with `Arrays.sort(a)` and use the same `do`/`while` as in C++.

> **Note:** Unlike `nextPerm` above, C++ `next_permutation` also sorts the row back to its smallest order when it returns `false`. Our hand-written version leaves the last row as it is. Here that does not matter, because we stop at that moment.

**Python, C and JavaScript.** C has no such function either, so the C reference has the same hand-written function. Python has `itertools.permutations`, but it works on positions: with copies it gives the same row many times, exactly like the wrong turn below. So the Python reference also writes the 4 steps by hand. JavaScript has no such function, and its default `sort` compares numbers as text, so `[10, 9]` stays `10 9`. We must sort with `(x, y) => x - y`.

> **Note:** All prices are at most 10^9, so `abs(a[i] - a[i + 1])` fits in an `int` in C++ and Java. Both prices are positive, and the difference of 2 positive `int` values never overflows. If prices could be negative, as low as -2 · 10^9, the difference could pass 2^31 and you would need `long long` or `long`.

### The tempting wrong turns

**Wrong turn 1: walk the orders of the boxes.** It looks safe to number the boxes 0 to `n - 1`, walk all `n!` orders of these numbers with `next_permutation`, and test the row of prices for each order:

```cpp
iota(idx.begin(), idx.end(), 0);
do {
    for (int i = 0; i < n; i++) row[i] = a[idx[i]];
    if (good(row)) count++;
} while (next_permutation(idx.begin(), idx.end()));
```

**But this gives the wrong answer!** The indices are all different, so the walk visits all `n!` orders, and 2 orders that only swap 2 boxes of equal price give the same row. In Example 2 each good row is made by 2! · 2! = 4 orders, so this prints 8 instead of 2. The fix is to walk the prices themselves, sorted, so that `next_permutation` sees the copies and skips them.

**Wrong turn 2: forget to sort.** Without `sort`, the walk starts from the input order. In Example 1 it starts at `4 1 3`, sees only `4 1 3` and `4 3 1`, and prints `1` and `4 1 3`. On a test where the prices come in decreasing order, it sees only 1 row.

**Wrong turn 3: `while` instead of `do`/`while`.** Take `5 10` and the prices `10 20 30 40 50`. Every gap between 2 of these prices is a multiple of 10, so every one of the 5! = 120 rows is good, and the first is `10 20 30 40 50`. A `while (next_permutation(...))` loop never tests the sorted row. It prints `119` and `10 20 30 50 40`.

**Wrong turn 4: a hand-written next permutation without the reverse.** In Java it is easy to write steps 1 to 3 and forget step 4. Each step still makes the row bigger, so the loop ends, but it jumps over many rows. From `1 3 4` it goes to `1 4 3`, then to `3 4 1`, and misses `3 1 4`. In Example 1 it prints 0 and `NONE`.

**Wrong turn 5: "more than `d`" instead of "at least `d`".** The test `abs(a[i] - a[i + 1]) <= d` for a bad pair throws out a gap equal to `d`. Example 1 has such a gap in both good rows, so it prints 0. Many of our tests have prices on a grid, where gaps equal to `d` are common.

**Wrong turn 6: build rows with a fresh list in every recursive call.** In Python a recursive function that makes `prefix + [x]` and `rest[:i] + rest[i + 1:]` at every step, and stores all rows in a set, is still correct. At `n = 9` it runs about 3 times slower than our walk and uses a lot of memory, but it passes. It is a fine checker. It is not a better solution, and at `n = 11` or `n = 12` it would be the first to run out of time and memory.

## Writing The Solution

The plan is clear, so the code is short. Sanity checks first:

- Are the prices sorted before the walk, as numbers?
- Is the loop a `do`/`while`, so that the sorted row is tested?
- Does the walk use the prices, not the box positions?
- Does the test use `< d` for a bad pair, so that a gap equal to `d` is fine?
- Is the first good row copied only once?
- Is `NONE` printed when the count is 0?
- Is the whole output built in 1 string and printed once?

[[code-tabs]]

The C++ and Java code match line by line: read `n`, `d` and the prices, sort, walk with `do`/`while`, test each row with an early stop, count, keep the first good row, print. C++ uses `sort` and `next_permutation` from the library. Java uses `Arrays.sort` and our own `nextPerm` with the same 4 steps. Java reads the numbers with a `StreamTokenizer`, which is fast and exact for whole numbers up to 10^9. Python and C also write the 4 steps by hand. JavaScript sorts with a number comparator.

> **Note:** `best = a` in C++ copies the vector, and `best = a.clone()` in Java copies the array. In Java, `best = a` would only copy the reference, so `best` would keep changing with the walk and end as the last row. In Python, `a[:]` makes the copy.

## Testing / Reflection

Let's run the Python reference on Example 1 and watch the row `a`, the place `i` of a bad pair, and the count.

[[visual:arrangement-dry-run]]

The sorted row `1 3 4` is tested first and fails on its 2nd pair. `1 4 3` fails too. `3 1 4` is the first good row, so it is counted and saved. `3 4 1` fails at once, `4 1 3` is the 2nd good row, and `4 3 1` fails. After the last row the walk stops, and the program prints 2 and `3 1 4`.

**Time complexity:** O(n! · n) in the worst case. There are at most n! different rows, each test makes at most `n - 1` comparisons, and each `next_permutation` step touches at most `n` values. For `n = 9` that is a few million steps. With copies there are fewer rows: `n!` divided by the factorial of each price's number of copies.

**Space complexity:** O(n). We keep the current row and 1 saved row. The brute force needs O(n! · n) for its set of rows.

Interesting observations:

- **A tiny `n` is a hint.** `n ≤ 9` means "try every row". `n ≤ 20` would mean "try every subset". `n ≤ 10^5` would mean something near O(n log n).
- **Sorting is what makes the walk complete.** `next_permutation` only moves forward, so it must start at the smallest row.
- **Strict comparisons handle copies for free.** The library never swaps 2 equal values, so it never makes the same row twice.
- **Dictionary order gives the 2nd answer for free.** Because the walk is in order, "the first good row" is just "the first good row we meet".

How we tested it:

- The brute force, which keeps every row in a set, checked every small test.
- Tests with only 2 or 3 different prices make many copies, so walking the box orders counts the same row many times.
- Tests with the prices in decreasing order make a walk without `sort` see only 1 row.
- Tests on a grid, where many gaps equal `d`, catch the strict check.
- A test where the sorted row itself is good catches the plain `while`.
- A test with prices 3, 9, 10 and 100 catches a text sort in JavaScript.
- Tests with `d = 0` and 9 different prices give the largest count, 362880, and the largest running time.

Common mistakes:

- Walking the orders of the box positions and counting each row once per order.
- Starting the walk without sorting.
- Using `while` instead of `do`/`while`, so the sorted row is skipped.
- Forgetting to reverse the tail in a hand-written next permutation.
- Writing `>` where `>=` belongs in its 1st loop, so equal values become a pivot.
- Reading "at least `d`" as "more than `d`".
- Saving the first good row by reference in Java, so it changes later.

Related problems in this chapter: `all-seating-orders` (print every different row with `next_permutation`) and `next-arrangement` (print only the row that comes right after a given one).

Interview follow-ups:

- **What if `n` is 12?** The walk needs about 5.3 · 10^9 steps. Use a bitmask DP over the set of used boxes and the last price, about 6 · 10^5 steps, and divide by the factorials of the copies.
- **Can the walk skip bad rows faster?** Yes. If the first bad pair is at places `i` and `i + 1`, every row that starts with the same `i + 2` prices fails too. Sort the part after place `i + 1` in decreasing order, and the next `next_permutation` call jumps past all those rows at once.
- **What if we want the last good row instead?** Walk the whole list and keep overwriting a saved copy, or walk backwards with `prev_permutation` from the largest row.
- **What if the rule is "at most `d`" instead of "at least `d`"?** The walk stays the same; only the test changes. With "at most `d`" the sorted row is good whenever any row is good, because sorting makes the largest gap as small as it can be.
- **How many rows does `next_permutation` visit with copies?** `n!` divided by the product of the factorials of the copy counts. For 9 boxes with 3 prices, 3 copies each, that is 362880 / 216 = 1680.

**Revision card:** sort, then `do { test } while (next_permutation(...))`; the walk visits each different row once, in dictionary order; the first good row is the smallest; Java, C, Python and JavaScript write the 4 steps by hand (pivot, partner, swap, reverse); 9! · 8 ≈ 2.9 · 10^6 checks fit easily, 12! does not.

**Sort the prices, walk every different row once with next permutation, test each row with an early stop, and keep the first good one: 9! is small enough to try them all.**
