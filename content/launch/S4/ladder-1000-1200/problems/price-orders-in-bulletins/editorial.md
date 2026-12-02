## Problem

**Given an array `a[1..n]`, a list of `m` orders "add `d` to `a[l..r]`", and `k` bulletins "carry out orders `x..y`", print the array after every bulletin has been carried out.**

```
Input:
4 3 3
10 20 30 40
1 2 5
2 4 1
3 3 10
1 2
2 3
1 1

Output:
20 32 42 42
```

Order 1 is named by the bulletins `1 2` and `1 1`, so it is carried out 2 times. Order 2 is named by `1 2` and `2 3`, also 2 times. Order 3 is named only by `2 3`, 1 time. So stall 1 gets `2 · 5 = 10` more, stall 2 gets `10 + 2 = 12`, stall 3 gets `2 + 10 = 12`, and stall 4 gets `2`. The rates become `20 32 42 42`.

## Understand The Problem

Let's not jump to code. First let's untangle the 2 levels of the story, because that is where the difficulty sits.

There are 2 kinds of ranges:

- **An order** is a range of **stalls**: `l..r`, with an amount `d`.
- **A bulletin** is a range of **orders**: `x..y`. It does not say an amount. It says "carry out these orders of the book".

So the effect of the whole day on a stall is: for every order that covers the stall, `d` times the number of bulletins that name that order. The bulletins only decide **how many times** each order happens.

Now the details that decide the output:

- **Both ranges include their ends.** A bulletin `1 2` carries out orders 1 **and** 2; an order `2 4` changes stalls 2, 3 **and** 4.
- **The same order can be carried out many times.** If 3 bulletins name order 5, order 5 adds its `d` 3 times.
- **Order of events does not matter.** Every change is an addition, and additions can be done in any order. So we may count first and add later.
- **Untouched stalls keep their morning rate.** Every stall is printed.
- **Only 1 test case** here, but a big one: up to 10^5 stalls, orders and bulletins.

The shape of the solution, before we know it:

```
read everything -> count how often each order is used -> apply each order with that weight -> print the rates
```

> **Note:** When a problem has "ranges of ranges", give each level its own name and its own array. Here: bulletins act on **orders**, orders act on **stalls**. Mixing the 2 index spaces (using `n` where `m` belongs) is the most common slip.

### Questions about the input

- How many stalls, orders and bulletins? **Each from 1 to 10^5.**
- How big are the rates and amounts? **Each from 1 to 10^5.**
- Can a bulletin name a single order? **Yes,** `x = y`. And an order can change a single stall, `l = r`.
- Can an order cover the last stall? **Yes,** `r = n`, so any "position `r + 1`" trick must have room for `n + 1`.

### Questions about the output

- How big can a rate get? **Up to about `10^5 + 10^5 · 10^5 · 10^5 = 10^15`:** a stall covered by all 10^5 orders, each with `d = 10^5`, each carried out by all 10^5 bulletins. Even 1 order with `d = 10^5` used `10^5` times adds `10^10`, which is above `2^31 - 1`. So every count, product and rate must be 64-bit: `long long` in C++, `long` in Java.
- What do we print? **All `n` rates on 1 line,** separated by spaces.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

The statement never says which tool to use. Let's look at the shape. An order is "add `d` to every stall from `l` to `r`": **many range additions, and we only need the final array**. That is exactly the job of a **difference array** from the chapter "2D prefix sums and difference arrays": mark `+d` at `l` and `-d` at `r + 1`, and 1 running sum at the end gives every stall's total change. And a bulletin is "do this to every order from `x` to `y`": **again range additions**, but on the orders, adding 1 to their use count. So the same tool works twice, 1 level above the other.

How would you spot this in a contest? Underline the verbs. "**Add** `d` to every stall from `l` to `r`" is a range addition. "**Carry out** orders `x` to `y`" is a range of operations. And the output asks only for the **final** array, with no questions in between. Range additions plus "only the end result" is the signature of a difference array. The second level is the twist: the same signature appears again, 1 floor up, so the same tool is used twice, and the only real decision is the order: count the uses first, because the stalls cannot be marked before we know how much each order adds.

Let's work out a few cases by hand first.

**Example 1:** 4 stalls `10 20 30 40`, orders `1 2 5`, `2 4 1`, `3 3 10`, bulletins `1 2`, `2 3`, `1 1` → `20 32 42 42`.

**Why this example?** Bulletins overlap (order 2 is in 2 of them), orders overlap (stall 2 is in orders 1 and 2), and 1 order is used only once. All the counting rules show up in a small case.

**Example 2:** 1 stall with rate 5, 1 order `1 1 3`, 1 bulletin `1 1` → `8`.

**Why this example?** The smallest case. Every range has length 1, so `x = y` and `l = r`, and every `+1` / `-1` pair sits at neighbouring positions. Off-by-one mistakes show up immediately.

**Example 3:** 2 stalls `100000 100000`, orders `1 2 100000` and `2 2 100000`, bulletins `1 2`, `1 2`, `2 2` → `300000 600000`.

**Why this example?** The same bulletin appears twice, so order 1 is used 2 times and order 2 is used 3 times. A solution that adds each used order only once prints `200000 300000`.

Let's start from index 0 on Example 1 and count by hand. In the story everything is 1-based.

First, the uses of each order:

- Bulletin `1 2` names orders 1 and 2.
- Bulletin `2 3` names orders 2 and 3.
- Bulletin `1 1` names order 1.

So order 1 is used 2 times, order 2 is used 2 times, order 3 is used 1 time.

Then the stalls:

- Order 1 (`1 2 5`), used 2 times: stalls 1 and 2 get `+10`.
- Order 2 (`2 4 1`), used 2 times: stalls 2, 3, 4 get `+2`.
- Order 3 (`3 3 10`), used 1 time: stall 3 gets `+10`.

Stall 1: `10 + 10 = 20`. Stall 2: `20 + 10 + 2 = 32`. Stall 3: `30 + 2 + 10 = 42`. Stall 4: `40 + 2 = 42`.

Observations:

- **Only the number of uses of an order matters,** not which bulletins used it or when.
- **"Carry out order `j` `c` times" is the same as "carry out order `j` 1 time with amount `c · d[j]`".** Additions just add up.
- **So the problem splits into 2 independent steps:** count the uses of each order, then apply each order once with its weighted amount.
- **Each step is a pile of range additions,** on orders in step 1 and on stalls in step 2.

### Brute force

The plain way does what the committee does.

```
for each bulletin (x, y):
    for j = x to y:
        for i = l[j] to r[j]:
            a[i] += d[j]
print a
```

It is clearly correct. How slow is it? 1 bulletin can name up to `m` orders, and 1 order can cover up to `n` stalls. So the worst case is `k · m · n = 10^15` additions. Even our heaviest test, with `n = 5 · 10^4`, `m = 1.5 · 10^4` and `k = 2.5 · 10^4` and wide ranges, needs about `2 · 10^13`. That would take hours. On small tests it is the perfect checker, and it is our `brute.py`.

### Better

The first improvement uses the observation: count the uses first. A bulletin `x..y` adds 1 to the use count of orders `x` to `y`. With a difference array over the orders, that is 2 marks per bulletin:

```
use[x] += 1
use[y + 1] -= 1
times[j] = use[1] + use[2] + ... + use[j]      // a running sum
```

Then apply each order by hand, once, with amount `d[j] · times[j]`:

```
for j = 1 to m:
    for i = l[j] to r[j]:
        a[i] += d[j] * times[j]
```

Now the bulletins cost only `O(k)`. But the orders still cost up to `m · n`, which is `10^10` at the limits. That is too slow, but notice what is left: **a pile of range additions on the stalls**. That is the same shape we just fixed for the bulletins.

How bad is "better" in practice? On our heaviest tests it does about `1.5 · 10^4` orders times up to `5 · 10^4` stalls, so around 7.5 · 10^8 additions: C++ may squeeze it into 1 second, Python certainly not. At the stated limits, `10^5 · 10^5 = 10^10`, no language can. A solution that passes only because the test files are smaller than the limits is not a solution, so we go 1 step further.

### Optimal

Use a second difference array, this time over the stalls. Order `j` adds `w = d[j] · times[j]` to stalls `l[j]..r[j]`, so:

```
add[l[j]] += w
add[r[j] + 1] -= w
```

After all `m` orders, a running sum over `add` gives the total increase of each stall:

```
run = 0
for i = 1 to n:
    run += add[i]
    print a[i] + run
```

Each step is linear: `O(k)` marks plus `O(m)` running sum for the orders, `O(m)` marks plus `O(n)` running sum for the stalls. In total **O(n + m + k)**.

Let's walk Example 1 through both arrays.

Step 1, over the orders (size `m + 2 = 5`, positions 1 to 4 used):

```
bulletin 1 2: use[1] += 1, use[3] -= 1
bulletin 2 3: use[2] += 1, use[4] -= 1
bulletin 1 1: use[1] += 1, use[2] -= 1

j:          1   2   3   4
use[j]:     2   0  -1  -1
times[j]:   2   2   1   0
```

`times[1..3] = 2, 2, 1`. Position 4 is beyond the last order; it only holds the `-1` of the bulletin that ends at order 3, and it is never read as an order.

Step 2, over the stalls (size `n + 2 = 6`, positions 1 to 5 used):

```
order 1 (1 2 5), w = 5 * 2 = 10:  add[1] += 10, add[3] -= 10
order 2 (2 4 1), w = 1 * 2 = 2:   add[2] += 2,  add[5] -= 2
order 3 (3 3 10), w = 10 * 1 = 10: add[3] += 10, add[4] -= 10

i:          1    2    3    4    5
add[i]:    10    2    0  -10   -2
run:       10   12   12    2    0
rate:      20   32   42   42
```

The rates `20 32 42 42` match the hand count. Notice `add[3]`: it gets `-10` from order 1 ending at stall 2 and `+10` from order 3 starting at stall 3, so it is 0. Marks from different orders simply add up in 1 box.

Example 3 is a good second check, because it repeats a bulletin. The bulletins `1 2`, `1 2` and `2 2` give `use[1] = 2`, `use[2] = 1`, `use[3] = -3`, so `times` is 2 for order 1 and 3 for order 2. Order 1 (`1 2 100000`) marks `add[1] += 200000` and `add[3] -= 200000`; order 2 (`2 2 100000`) marks `add[2] += 300000` and `add[3] -= 300000`. The sweep gives increases of 200000 and 500000, so the rates are 300000 and 600000. Each mark is small to write, but `d · times` is already 3 · 10^5 here, and at the limits it is 10^10.

**Why is it correct?** After the running sum, `times[j]` equals the number of bulletins with `x ≤ j ≤ y`: each such bulletin added 1 at `x ≤ j` and its `-1` sits at `y + 1 > j`, so it counts exactly once, and bulletins with `y < j` have both marks at or before `j` and cancel. That is exactly how many times order `j` is carried out. Carrying out order `j` that many times adds `d[j] · times[j]` to each stall in `l[j]..r[j]`. The same argument on the stalls shows that `run` at stall `i` equals the sum of `d[j] · times[j]` over all orders that cover `i`, which is the stall's total increase.

Now the tempting wrong turns.

The first is the classic slip in a difference array: putting the `-1` at `y` instead of `y + 1`. It feels natural, "the bulletin ends at `y`". On Example 1, bulletin `1 2` would then mark `use[1] += 1, use[2] -= 1`, so order 2 is not counted for it; bulletin `2 3` loses order 3, and bulletin `1 1` counts nothing at all. The program prints `15 26 31 41`. **But this gives the wrong answer!** The running sum at `j` must still include a range that ends at `j`, so its cancelling mark goes 1 step later. The lesson: in a difference array, the `-` mark goes just **after** the last covered position, `r + 1`, never at `r`.

The second is to treat "used" as a yes or no: find which orders are named by at least 1 bulletin, and add each such order's `d` once. On Example 3 that gives `200000 300000`, because it forgets that order 1 is named 2 times and order 2 is named 3 times. The story says every naming carries the order out again. Weight each order by its count.

The third is `int`. The marks in `use` are small, but `d[j] · times[j]` can be `10^5 · 10^5 = 10^10`. In C++, `int * int` overflows before it is stored in a `long long`, so even `long long w = d[j] * times[j];` is wrong if both are `int`. Make the factors 64-bit first. This is the `(long) a * b` placement trap of this stage.

The fourth is about array sizes. The `-1` of a bulletin with `y = m` goes to `use[m + 1]`, and the `-w` of an order with `r = n` goes to `add[n + 1]`. Arrays of size `m + 1` and `n + 1` (indices up to `m` and `n`) are 1 box too small. Size them `m + 2` and `n + 2`.

**C++: 2 difference arrays, everything in `long long`.**

```cpp
vector<long long> use(m + 2, 0);
for (int b = 0; b < k; b++) {
    int x, y;
    cin >> x >> y;
    use[x] += 1;
    use[y + 1] -= 1;
}
vector<long long> add(n + 2, 0);
long long times = 0;
for (int j = 1; j <= m; j++) {
    times += use[j];
    add[ol[j]] += od[j] * times;
    add[orr[j] + 1] -= od[j] * times;
}
long long run = 0;
for (int i = 1; i <= n; i++) {
    run += add[i];
    cout << a[i] + run << (i == n ? '\n' : ' ');
}
```

`od` is a `vector<long long>` and `times` is `long long`, so the product is computed in 64 bits. `times` is the running sum of `use`, computed in the same loop that reads it, so no separate `times` array is needed. The 2 loops over `j` and `i` are each 1 pass.

You could also first build a full `times` array with its own loop, and then loop over the orders again. That is the same O(m) and is easier to print while debugging. Computing `times` on the fly saves 1 array, but it only works because order `j` is handled exactly when the sweep reaches `j`. If you ever process the orders in another order, build the array first.

**Java: the same with `long`.**

```java
long[] use = new long[m + 2];
for (int b = 0; b < k; b++) {
    int x = in.nextInt(), y = in.nextInt();
    use[x] += 1;
    use[y + 1] -= 1;
}
long[] add = new long[n + 2];
long times = 0;
for (int j = 1; j <= m; j++) {
    times += use[j];
    add[ol[j]] += od[j] * times;
    add[orr[j] + 1] -= od[j] * times;
}
StringBuilder out = new StringBuilder();
long run = 0;
for (int i = 1; i <= n; i++) {
    run += add[i];
    out.append(a[i] + run).append(i == n ? '\n' : ' ');
}
System.out.print(out);
```

`od` is a `long[]`, so `od[j] * times` is 64-bit. Printing up to 10^5 numbers goes through 1 `StringBuilder`, and reading the up to 4 · 10^5 numbers goes through the `In` reader.

## Writing The Solution

If the 2 levels are clear, this part is short. Sanity checks first:

- Does the bulletin array live over the **orders** (size `m + 2`) and the second array over the **stalls** (size `n + 2`)?
- Is every `-` mark at `end + 1`: `use[y + 1]` and `add[r + 1]`?
- Is each order weighted by its use count, `d[j] · times[j]`?
- Is `times` the running sum of `use` up to `j`, computed before it is used for order `j`?
- Are the product and all sums 64-bit, with the factors made 64-bit before multiplying?
- Do you print every stall, adding the running increase to the morning rate?

[[code-tabs]]

All 5 programs read the orders into 3 arrays, mark the bulletins in a difference array over the orders, sweep it once while marking each weighted order in a difference array over the stalls, and sweep that once to print. C++, Java and C use 64-bit integers throughout. JavaScript numbers are exact up to 2^53, about 9 · 10^15, and the largest rate here is about 10^15, so plain numbers are safe, but only just: a version with larger limits would need `BigInt`.

In Python the same plan is fast enough only if the input is read in 1 go (`sys.stdin.buffer.read().split()`) and the output is joined into 1 string. Reading 4 · 10^5 numbers with `input()` line by line, or printing every rate with its own `print`, costs more than the 2 sweeps themselves. The Python reference finishes the heaviest test in well under half of its 3 second limit.

## Testing / Reflection

Let's run the code on Example 1 and watch the 2 levels of marks.

[[visual:bulletins-dry-run]]

The 3 bulletins put their `+1` and `-1` marks into `use`. Sweeping `use` gives the use counts 2, 2, 1, and each order puts its weighted marks into `add`. Sweeping `add` gives the increases 10, 12, 12, 2, and the rates `20 32 42 42`.

**Time complexity:** O(n + m + k): 2 marks per bulletin, 1 sweep over the orders with 2 marks each, and 1 sweep over the stalls. For the limits that is about 5 · 10^5 steps. The brute force is O(k · m · n), up to 10^15, and the "better" idea is O(k + m · n), up to 10^10.

**Space complexity:** O(n + m) for the orders, the 2 difference arrays and the rates.

Why did we build the heaviest tests with **wide** ranges? A brute force only suffers when every bulletin names many orders and every order covers many stalls. With short random ranges the 3 loops do much less work, so a slow solution could slip through. Wide ranges make each level as expensive as it can be.

Interesting observations:

- **A difference array turns many range additions into 2 marks each,** paid for by 1 running sum at the end.
- **Levels stack.** When the operations themselves are chosen by ranges, count the operations with 1 difference array, then apply them with another.
- **Repetition becomes multiplication.** "Do order `j` `c` times" is "do order `j` once with `c · d`". That is why only counts are needed.
- **The `-` mark goes at `end + 1`.** Both arrays need 1 box beyond their last real index.
- **Overflow hides in the product.** Every single number in the input is at most 10^5; the danger is `d · times`.

How we tested it:

- The 3-loop brute force checked every small test.
- Bulletins that end at the last order (`y = m`) and orders that end at the last stall (`r = n`), against arrays that are 1 box too small and marks at `y` or `r`.
- The same bulletin repeated, against "each used order once".
- 10^5 bulletins that all name every order, with `d = 10^5`, so `d · times = 10^10` and rates reach about 5 · 10^10, against `int`.
- A test with `n = 10^5` stalls and few orders, and a test with `m = 10^5` orders on 1 stall, so both index spaces reach their limit.
- The heaviest tests (5 · 10^4 stalls, 1.5 · 10^4 orders, 2.5 · 10^4 bulletins, wide ranges), where the brute force needs about 2 · 10^13 steps.

A few small edge tests, worked by hand:

- 4 stalls of 1, orders `1 4 2`, `1 4 3`, `1 4 4`, bulletins `3 3` and `1 2`: every order is used once, so every stall gets `2 + 3 + 4 = 9` and ends at 10. A `-1` at `y` loses order 2 from the bulletin `1 2` and the whole bulletin `3 3`, and prints 3 everywhere.
- Orders `4 4 10` and `1 1 10` on 4 stalls of 5: stall 4's order puts its `-10` at `add[5]`, which only exists if the array has `n + 2` boxes.
- The bulletin `1 1` 3 times, with order 1 covering all 3 stalls with `d = 1`: every stall rises by 3, and order 2 is never used.

Common mistakes:

- The `-` mark at `y` (or `r`) instead of `y + 1` (or `r + 1`): stage mistake **off-by-one in a window**, in its difference array form from the chapter "2D prefix sums and difference arrays".
- Arrays of size `m + 1` or `n + 1`: the same off-by-one, at the array's end; in C++ it is undefined behaviour, in Java an `ArrayIndexOutOfBoundsException`.
- Counting an order once however many bulletins name it: a **misread** of "carried out again".
- `int` counts or products: stage mistakes **overflow** and **`(long) a * b` placement**; `long long w = d * times` with `int` factors is already too late.
- Mixing the index spaces, for example sizing `use` by `n` or sweeping the orders up to `n`.
- Carrying out bulletins by hand, or even only the orders by hand (the "better" idea), which times out.

Related problems in this ladder: `telegraph-retries-letter-count` (counting how many operations reach each position), `whole-strip-beats-every-part` (a range question turned into 1 linear pass), and `same-house-neighbour-queries` (marks and a running sum answer many ranges).

Interview follow-ups:

- **What if questions about the rates come in between the bulletins?** Then the final-array trick is not enough, because marks are read before all of them are in. A Fenwick tree with range add and point query (marks updated in O(log n), a prefix sum read in O(log n)) handles both levels online. That is a later stage.
- **What if an order sets the rates to `d` instead of adding?** Setting does not add up, so counting uses no longer works: only the **last** bulletin that names the order, and the last order that covers each stall, matter. That needs a different idea, such as processing in reverse and skipping stalls that are already set.
- **What if a bulletin says "carry out orders `x..y`, each `c[b]` times"?** Put `+c[b]` and `-c[b]` instead of `+1` and `-1`. Everything else stays.
- **What if there is a third level, "festival days" that each repeat bulletins `p..q`?** Add a third difference array over the bulletins, count how often each bulletin is read, and weight its marks. Each level adds 1 more linear pass.
- **What if the stalls form a grid and orders are rectangles?** Use a 2D difference array for the stalls (4 marks per rectangle, then 2D prefix sums); the bulletins still use a 1D one over the orders.
- **What if only the sum of all final rates is asked?** Then no stall array is needed at all: order `j` adds `d[j] · times[j] · (r[j] - l[j] + 1)` to the sum. 1 difference array over the orders is enough.

**Revision card:** `use[x] += 1`, `use[y + 1] -= 1` for each bulletin; sweep to get `times[j]`; `add[l] += d · times`, `add[r + 1] -= d · times` for each order; sweep `add` and print `a[i] + run`; sizes `m + 2` and `n + 2`; 64-bit, factors widened before the product; O(n + m + k).

**When the operations themselves are chosen by ranges, count how often each operation happens with 1 difference array, then let a second difference array apply every operation just 1 time, with its count as the weight.**
