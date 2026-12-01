## Problem

**There are `n` main dishes with prices `a[i]` and `m` drinks with prices `b[j]`. A combo is one of each and costs `a[i] + b[j]`. List all `n · m` combos from the cheapest up, equal prices counted separately. Print the price at place `k`.**

```text
Input                 Output
3 2 5                 55
50 20 30
15 5
```

Sorted, the mains are `20 30 50` and the drinks `5 15`. The six combos cost `25 35 35 45 55 65`. Both 35s take a place, so place 5 is 55.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, "k-th smallest" always needs two questions before anything else: is `k` counted from 1 or from 0, and do equal values count once or every time? Here `k = 1` is the cheapest, and equal prices count every time. Change either answer and the code changes.

Let's break the statement into its **key parts**:

- A combo is a **pair `(i, j)`**, one main and one drink. Its price is **`a[i] + b[j]`**.
- There are **`n · m`** combos, up to `9 · 10^8`. Far too many to list.
- We want the **`k`-th smallest price** in the full list, with **duplicates counted**.
- `k` is at most `200000`, much smaller than `n · m` can be.
- The menus come **unsorted**.
- Prices go up to `1500000000`, so a combo goes up to **`3000000000`**, past `2^31 - 1`.

Before any logic, let's write the shape of the function we will fill in:

```cpp
long long kthCheapest(vector<long long> a, vector<long long> b, long long k);  // price at place k
```

We do not know the method yet, but we know what goes in and what comes out.

### Questions about the input

- Can `n` or `m` be 1? **Yes.** With one drink, the answer is just the `k`-th main plus that drink.
- Can prices repeat inside a menu? **Yes.** Two mains can both cost 20.
- Can `k = n · m`? **Yes**, when `n · m ≤ 200000`. Then the answer is the dearest combo, `max(a) + max(b)`.
- Is the input sorted? **No.** That is our job.

### Questions about the output

- Is it a price or a pair? **A price.** We never need to say which pair it is.
- Is there always an answer? **Yes.** `k ≤ n · m`.
- Does it fit in 32 bits? **No.** Up to `3000000000`.

### Questions about the speed

- Can we list all combos? **No.** `9 · 10^8` numbers is gigabytes of memory.
- Can we afford `O(n)` work per place? **No.** `30000 · 200000 = 6 · 10^9`.
- What can we afford? **About `k log n`**, a few million steps.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
a = 50 20 30, b = 15 5, k = 5   ->  55
```

**Why this example?** It is the first sample. The menus are out of order, two combos tie at 35, and the tie sits before place `k`, so counting duplicates matters. It is small enough to draw completely.

```text
a = 10 1, b = 5 7 6, k = 2   ->  7
```

**Why this example?** Sorted, the mains are `1 10` and the drinks `5 6 7`. The combos are `6 7 8 15 16 17`, so place 2 is 7. A program that forgets to sort the drinks walks the row of main 1 as `6, 8, 7`, out of order, and says 8.

```text
a = 1 2 3 4, b = 1 2 3 4, k = 6   ->  4
```

**Why this example?** The combo prices are `2 3 3 4 4 4 5 5 5 5 6 6 6 7 7 8`. Many cells share a price, and many cells can be reached in two ways in the grid. It is the test that breaks "push both neighbours" without a seen set.

### Drawing the grid

Sort both menus. Now put the mains down the side and the drinks across the top, and write each combo price in its cell. For the first sample:

```text
           b[0]=5   b[1]=15
a[0]=20      25       35
a[1]=30      35       45
a[2]=50      55       65
```

Two facts jump out:

- Each **row** is sorted from left to right, because `b` is sorted and the row adds the same `a[i]` to every drink.
- Each **column** is sorted from top to bottom, for the same reason with `a`.

The full list of combos is just all the cells, sorted. We want the `k`-th of them, without sorting all the cells.

Some observations:

- The cheapest combo is always the top-left cell, `a[0] + b[0]`.
- The dearest is the bottom-right cell.
- Within a row, a cell is never cheaper than the cell on its left. So when we take cells from cheapest up, each row is used up **from left to right**, a prefix at a time.
- Row `i` starts with `a[i] + b[0]`, and rows further down start at the same price or higher. If `i ≥ k`, then rows `0 .. k - 1` each start at or below row `i`'s start, so at least `k` combos are no dearer than row `i`'s first cell. Row `i` is then never needed: only the first `min(n, k)` rows matter.

### Brute force

The most direct idea: list every combo, sort, and pick place `k`.

```python
print(sorted(x + y for x in a for y in b)[k - 1])
```

On the first sample it builds `[65, 55, 45, 35, 35, 25]` in some order, sorts it to `25 35 35 45 55 65`, and prints the 5th, 55. Correct. But with `n = m = 30000` it builds `9 · 10^8` numbers. That is too slow, and it does not even fit in memory.

### A better idea: one pointer per row

Each row is sorted, and we use each row from left to right. So keep a pointer `ptr[i]` into every row: the next unused cell of row `i`. To find the next cheapest combo, look at the cell under every pointer and take the smallest; then move that row's pointer one step right. Do it `k` times.

```text
ptr = 0 0 0
step 1: cells 25 35 55     -> take 25 (row 0), ptr = 1 0 0
step 2: cells 35 35 55     -> take 35 (row 0), ptr = 2 0 0
step 3: cells  - 35 55     -> take 35 (row 1), ptr = 2 1 0
step 4: cells  - 45 55     -> take 45 (row 1), ptr = 2 2 0
step 5: cells  -  - 55     -> take 55 (row 2): place 5 is 55
```

This is correct, and it uses only `O(n)` memory. But every step scans all `n` rows. With `n = 30000` and `k = 200000`, that is `6 · 10^9` comparisons. Our anti tests are exactly that size, and this idea gets TLE. Still, it showed us the real question: **"which row has the cheapest cell under its pointer?"** A question of the shape "smallest of many, where one changes at a time" is a heap's job.

### Optimal

Put the cell under each pointer into a **min-heap** as a triple `(price, i, j)`. Then the scan becomes a single pop:

1. Start with `(a[i] + b[0], i, 0)` for every row `i < min(n, k)`.
2. Pop the top `(price, i, j)`. That is the next combo on the list.
3. If row `i` has a next cell, push `(a[i] + b[j + 1], i, j + 1)`.
4. The `k`-th pop is the answer.

```python
def kth_cheapest(a, b, k):
    a = sorted(a)
    b = sorted(b)
    n, m = len(a), len(b)
    heap = [(a[i] + b[0], i, 0) for i in range(min(n, k))]
    heapq.heapify(heap)
    for taken in range(1, k + 1):
        price, i, j = heapq.heappop(heap)
        if taken == k:
            return price
        if j + 1 < m:
            heapq.heappush(heap, (a[i] + b[j + 1], i, j + 1))
    return -1
```

This is the lesson's **k-way merge** with `(value, list, index)` entries, where list `i` is row `i`. The only new thing is that the rows are not stored anywhere; a cell is computed when it is needed, `a[i] + b[j]`.

Let's run it by hand on the first sample, from index 0. After sorting, `a = 20 30 50` and `b = 5 15`, `k = 5`:

```text
taken  heap before pop               pop          push
1      (25,0,0) (35,1,0) (55,2,0)    (25,0,0)     (35,0,1)
2      (35,0,1) (35,1,0) (55,2,0)    (35,0,1)     -  (row 0 used up)
3      (35,1,0) (55,2,0)             (35,1,0)     (45,1,1)
4      (45,1,1) (55,2,0)             (45,1,1)     -  (row 1 used up)
5      (55,2,0)                      (55,2,0)     answer: 55
```

At pop 2 the two 35s tie; the triple order takes row 0 first, but either order gives the same prices. Both 35s are popped, so both take a place on the list, which is what the statement asks.

Now the second sample, where the numbers are large. Sorted, `a = 1 1500000000` and `b = 1499999999 1500000000`, `k = 3`:

```text
taken  heap before pop                              pop                    push
1      (1500000000,0,0) (2999999999,1,0)            (1500000000,0,0)       (1500000001,0,1)
2      (1500000001,0,1) (2999999999,1,0)            (1500000001,0,1)       -  (row 0 used up)
3      (2999999999,1,0)                             (2999999999,1,0)       answer
```

The answer `2999999999` is bigger than `2147483647`. With 64-bit prices the heap order is right at every step. With 32-bit prices, the cell `(1, 0)` would hold a negative number and sit at the top from the very first step.

> **Note:** Each cell `(i, j)` enters the heap **once**, and only from its left neighbour `(i, j - 1)`, or at the start for `j = 0`. Since there is only one way in, no cell can be counted twice, and we need no "seen" set. That is the main reason to merge rows instead of walking the grid in two directions.

### Wrong turns

A first wrong turn is to forget sorting. The heap code still runs, but a row `a[i] + b[0], a[i] + b[1], ...` is no longer sorted, so "the next cell of the row" is not the next cheapest cell. On `a = 10 1`, `b = 5 7 6`, the unsorted code pops `6, 8, 7, 15`: 8 comes before 7. With `k = 4` it still prints the right 15 by luck, but with `k = 2` it prints 8 instead of 7. **Lesson: a k-way merge needs sorted lists. Check that each list really is sorted before you merge.**

A second wrong turn is the "grid walk": start at `(0, 0)`, and after popping `(i, j)` push both `(i + 1, j)` and `(i, j + 1)`. It looks natural, because the grid is sorted both ways. But `(1, 1)` is the right neighbour of `(1, 0)` and the lower neighbour of `(0, 1)`, so it is pushed twice and counted twice. On the first sample, place 5 comes out as 45 instead of 55. **Lesson: if a cell can be reached in two ways, you need a seen set, or a way of moving that reaches each cell in one way only.** The row merge is that way.

A third wrong turn is an `int` combo price. Each price fits in an `int`, so `int a[i] + b[j]` compiles without a warning. On the second sample, `1500000000 + 1499999999` wraps to a negative number, the heap puts it first, and the program prints nonsense. **Lesson: the sum of two values that each fit can still overflow.**

A fourth wrong turn is speed: the pointer scan from above, `O(n · k)`. It is correct, but it does `6 · 10^9` steps on the anti tests.

### Another road: binary search on the price

There is a second clean method, and it is worth knowing. Ask a yes/no question: **"Are there at least `k` combos with price `≤ x`?"** As `x` grows, the answer goes from "no" to "yes" once and stays "yes". The smallest `x` with "yes" is our answer.

Counting the combos with price `≤ x` is easy with sorted menus and two pointers: for each main `a[i]` from the cheapest up, count drinks with `b[j] ≤ x - a[i]`; as `a[i]` grows, that limit falls, so one pointer moves down through `b` once. Each count is `O(n + m)`, and the binary search over prices from 2 to `3 · 10^9` takes about 32 counts. In total `O((n + m) log V)`, where `V` is the price range, and it does not depend on `k` at all. If `k` could be `10^12`, this is the method to use. With `k ≤ 200000`, both methods are fast, and the heap is the one this chapter is about.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Are both menus sorted before anything else? Yes.
- Does the heap start with `min(n, k)` rows, each at `j = 0`? Yes.
- Is the order of the heap by price first? Yes; the `i` and `j` after it only make the order fixed.
- After a pop, do we push the **right** neighbour only, and only if `j + 1 < m`? Yes.
- Do we return on the `k`-th pop, not the `k + 1`-th? Yes: `taken` starts at 1.
- Are prices 64-bit? Yes.

A few notes on the languages:

- **C++**: `priority_queue<tuple<long long, int, int>, vector<...>, greater<...>>` compares tuples item by item, so it is a min-heap by price, then row, then column.
- **Java**: a `PriorityQueue<long[]>` with a comparator that uses `Long.compare` on each field. A comparator written as `(int)(x[0] - y[0])` breaks for prices near `3 · 10^9`.
- **Python**: tuples in `heapq` compare the same way as in C++. `heapify` builds the first heap in `O(n)`.
- **C**: we keep three arrays and do "replace the top and sift down" instead of pop plus push. When a row is used up, the last item moves to the top instead.
- **JavaScript**: sort with `(x, y) => x - y`. The default `sort()` compares numbers as **strings**, so `100` would come before `20`. Prices stay below `2^53`, so numbers are exact.

[[code-tabs]]

All five versions are the same three lines at heart: pop the cheapest cell, stop at pop `k`, push the next cell of the same row.

## Testing / Reflection

Let's watch the code on the first sample, step by step: each pop takes the cheapest remaining combo, and the row it came from offers its next cell.

[[visual:combo-merge-dry-run]]

### What is the time complexity?

Sorting the menus costs `O(n log n + m log m)`. Building the heap of at most `min(n, k)` entries costs `O(n)`. Each of the `k` steps does one pop and at most one push on a heap of at most `n` entries: `O(log n)` each. So the time complexity is **O((n + m) log(n + m) + k log n)**.

| method | time | memory | anti test (`n = m = 30000`, `k = 200000`) |
|---|---|---|---|
| list and sort all combos | `O(nm log(nm))` | `O(nm)` | `9 · 10^8` numbers: too big |
| a pointer per row, scan | `O(n · k)` | `O(n)` | `6 · 10^9` steps: TLE |
| heap of rows | `O(k log n)` after sorting | `O(n)` | about `200000 · 15 · 2 = 6 · 10^6` steps |
| binary search + count | `O((n + m) log V)` | `O(1)` extra | about `32 · 60000 = 2 · 10^6` steps |

### What is the space complexity?

The sorted copies of the menus take `O(n + m)`, and the heap holds at most one cell per row: **O(n + m)**.

### Why the heap's top is always the next combo

At any moment, the cells not yet popped are, in each row, everything from that row's pointer to the right end. In each row the cheapest of these is the cell at the pointer, because the row is sorted. The heap holds exactly those pointer cells, one per row (rows that are used up hold nothing, and rows below `min(n, k)` never matter). So the heap's top is the cheapest cell not yet popped, which is the next combo on the list. After the pop, the row's next cell becomes its new pointer cell, and we push it. Nothing else changes, so the claim stays true.

### The grid walk, done right

The grid walk is not a bad idea in itself; it only needs one more piece. Keep a set of the cells that have **ever been pushed**. When you pop `(i, j)`, push `(i + 1, j)` and `(i, j + 1)` only if they are inside the grid and not in the set yet. Then each cell enters the heap once, and the walk is correct. It starts with one cell instead of `min(n, k)`, and the heap stays at most about `k + 1` cells.

Why do we prefer the row merge here? It needs no set at all, so there is nothing to hash and nothing to forget. Its proof is one sentence: each cell has exactly one way in. And its heap is never bigger than the number of rows. The grid walk with a seen set is the better choice when the grid is not made of rows you can start all at once, for example when only the top-left corner is known at the start. Knowing both, and why each is correct, is what an interviewer is checking when they ask this problem.

### Counting the work on the anti test

Let's count the steps on our biggest test, `n = m = 30000` and `k = 200000`, to be sure the heap is fast enough. Sorting two menus of `30000` numbers costs about `2 · 30000 · 15 = 9 · 10^5` comparisons. The first heap holds `30000` rows, built in `O(n)`. Then `200000` pops and at most `200000` pushes, each about `log2(30000) ≈ 15` levels deep: about `6 · 10^6` small steps. Even Python finishes this in well under a second. The pointer scan, on the same test, compares `30000` cells for each of the `200000` places: `6 · 10^9` comparisons, a thousand times more. That factor of a thousand is the difference between `O(n)` and `O(log n)` per place, and it is why the heap is not a small improvement but the whole solution.

### Reading the code once more

Read the main loop as three sentences. "Take the cheapest combo nobody has listed yet." "If it is the `k`-th one, we are done." "Its row now offers the combo one drink to the right." The first sentence is the heap. The second is a counter. The third is the k-way merge. Everything else in the code, the sorting and the first `min(n, k)` rows, is set-up that makes those three sentences true.

### Where this shows up for real

Pair sums of two sorted lists appear all over. A travel site lists flight plus hotel packages by total price. A shop shows "phone plus cover" bundles from cheapest up. A scheduler pairs two queues of jobs by total cost. In each case the full list of pairs is far too big, but only the first few hundred are ever shown. The row merge gives exactly those, in order, as fast as they are needed.

### Interesting observations

- The heap never holds more than `min(n, k)` cells, even though the grid has `n · m`.
- When `k = 1`, nothing is pushed at all: the answer is `a[0] + b[0]`.
- When `m = 1`, every row has one cell, nothing is ever pushed, and the merge is just "the `k`-th smallest main, plus the drink".
- Swapping the roles of mains and drinks gives the same answer. If `m < n`, using the drinks as rows makes the heap smaller; it is a free speed-up.
- The duplicates are not a problem for the heap at all: two cells with the same price are two separate entries, popped one after the other.
- The answer is always some `a[i] + b[j]`, so the binary-search method can also search only over those sums, but over plain integers is simpler.

### How to test your own code

Before you submit, try these small cases by hand:

- `3 2 5`, `50 20 30`, `15 5`: must print `55`. A grid walk without a seen set prints 45.
- `2 3 2`, `10 1`, `5 7 6`: must print `7`. Forgetting to sort prints 8.
- `4 4 6`, `1 2 3 4`, `1 2 3 4`: must print `4`.
- `3 3 9`, `1 2 3`, `10 20 30`: must print `33`, the last combo.
- `2 2 3`, `1500000000 1`, `1499999999 1500000000`: must print `2999999999`.

Then compare with the brute force on a few hundred random tests with `n, m ≤ 12` and prices from 1 to 10. Small prices create many ties, and ties are where duplicate-counting bugs show up.

### How our anti tests are built

The anti tests use the largest sizes: `n = m = 30000` and `k = 200000`. With random prices, the pointer scan needs `6 · 10^9` comparisons and runs out of time. With prices near `1.5 · 10^9`, every combo passes `2^31 - 1`, so `int` sums wrap on every cell. With prices from 1 to 10, the grid is full of equal sums, and almost every cell can be reached from two sides, so a grid walk without a seen set counts many of them twice.

### Common mistakes

Almost every mistake here is about the shape of the merge, not about the heap itself. Before you code, say out loud which lists you are merging, why each one is sorted, and how each item gets into the heap; then check every line of the code against those three answers.

- Forgetting to sort one of the menus (often the second one).
- Walking the grid in two directions with no seen set.
- Putting all `n` rows in the heap even when `k` is small: correct, but wasteful; and listing all `n · m` cells, which is not even possible.
- Returning on pop `k + 1`, or on pop `k - 1`, by starting the counter at the wrong number.
- An `int` combo price, or an `int` comparator subtraction in Java.
- In JavaScript, sorting numbers with the default `sort()`.

### Edge cases our tests check

One combo; one main or one drink; `k = 1` and `k = n · m`; every combo the same price; unsorted menus where the order changes the answer; ties at place `k`; many equal sums along the diagonals; combos of `3 · 10^9`; and the largest tests, where only `O(k log n)` is fast enough.

### Interview follow-ups

- "Print the `k` cheapest combos, not just the `k`-th." Print every pop. The heap gives them in order.
- "Three menus: main, drink and dessert." Merge two menus first into their `k` cheapest sums (a sorted list of `k` numbers), then solve this problem with that list and the third menu.
- "`k` can be `10^12`." Use the binary search on the price with the two-pointer count, `O((n + m) log V)`.
- "Each combo gets a 10% discount if the main and drink are from the same stall." Now the grid is no longer sorted along rows, and the merge breaks. Say so, and ask how many stalls there are.
- "Find the `k`-th smallest `a[i] + b[j]` with `i < j` in a single array." Same row merge, but row `i` starts at `j = i + 1`.
- "What if both menus are huge but `k` is tiny, like 5?" Only the 5 cheapest mains and 5 cheapest drinks can matter. Pick them with a size-5 heap each, and merge a 5 by 5 grid.

**Reflection: when a list is too big to build, look for sorted rows inside it. A min-heap with one entry per row turns "the k-th of everything" into k cheap pops, and giving each cell exactly one way in keeps every combo counted once.**
