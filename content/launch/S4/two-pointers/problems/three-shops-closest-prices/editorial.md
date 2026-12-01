## Problem

**Given 3 sorted price lists, pick 1 price `x` from shop 1, `y` from shop 2 and `z` from shop 3 so that the gap `max(x, y, z) − min(x, y, z)` is as small as possible. On a tie, take the smallest total, then the smallest `x`, then the smallest `y`. Print the gap and the 3 prices.**

```
Input:
3 3 3
30 80 150
60 100 200
90 120 140

Output:
20
80 100 90
```

The prices 80 (shop 1), 100 (shop 2) and 90 (shop 3) all lie between 80 and 100, so the gap is `100 − 80 = 20`. No other choice is closer: `80, 60, 90` has a gap of 30, and `30, 60, 90` a gap of 60.

## Understand The Problem

Let's not jump to the solution. This problem has 3 lists, a gap, and a tie rule with 3 levels, and each of them is a place to slip. So let's take it apart first.

- **1 price from each shop.** Exactly 3 prices: 1 from shop 1, 1 from shop 2, 1 from shop 3. Not 2 from the same shop.
- **The gap is "dearest minus cheapest".** For `80, 100, 90` it is `100 − 80 = 20`. The middle price does not matter at all, as long as it lies between the other 2.
- **The lists are sorted,** cheapest first, and a price can repeat inside 1 list.
- **Ties are broken by the total, then by `x`, then by `y`.** So if 2 choices both have the smallest gap, the cheaper one wins.
- **We print the prices, not their positions.** 2 equal prices in 1 shop give the same output, so it never matters which copy we pick.
- **The order of the output is fixed:** shop 1's price first, then shop 2's, then shop 3's. Not sorted.

> **Note:** In an interview, ask "what happens on a tie?" before you start. A problem that asks for "the best choice" and prints the choice, not just its value, needs a tie rule. If the interviewer has none, propose one, and write it down, because it changes your comparisons.

The shape of the program, before we know the idea:

```
read n, m, p and the 3 sorted lists a, b, c
find the triple (x, y, z) with the smallest gap, smallest total on a tie
print the gap
print x y z
```

We do not know the middle line yet, but we know what goes in and what comes out.

### Questions about the input

- How many prices per shop? **From 1 to 10^5.** A shop can have just 1 price.
- Are the lists sorted? **Yes,** in non-decreasing order.
- Can a price repeat inside a list? **Yes.**
- Can the same price appear in 2 or 3 shops? **Yes.** Then a gap of 0 may be possible.
- How big is a price? **From 1 to 10^9.** Never 0, never negative.
- Can the lists have different lengths? **Yes,** for example 1, 5 and 2 prices.

> **Note:** The questions are small but they matter. "Sorted" is the property the whole solution will lean on. "A shop can have 1 price" is exactly the case that breaks a careless stopping rule. "Repeats are allowed" tells us the tie rule will be tested hard.

### Questions about the output

- Is there always an answer? **Yes.** Every shop has at least 1 price, so at least 1 triple exists.
- How big is the gap? **From 0 to 10^9 − 1.** That fits in a 32-bit `int`.
- How big is a total? Up to `3 · 10^9`. **That does not fit in an `int`.** If we ever compare totals, they must be 64-bit. (We will see that the fast solution never needs to add the prices up at all.)
- Is the output unique? **Yes.** The tie rule picks exactly 1 triple of prices.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's look at a few cases by hand.

**Example 1:** shops `30 80 150`, `60 100 200`, `90 120 140` → gap `20`, prices `80 100 90`.

**Why this example?** It is Sample 1: 3 prices per shop, 27 triples, small enough to reason about and big enough that the best triple sits in the middle of the lists, not at the start or the end. The 3 lists overlap, so the walk has real choices to make.

**Example 2:** shops `1 4`, `2 5`, `3 6` → gap `2`, prices `1 2 3`.

**Why this example?** It is the tie example. 4 different triples share the gap 2: `1 2 3`, `4 2 3`, `4 5 3` and `4 5 6`, with totals 6, 9, 12 and 15. The tie rule must pick `1 2 3`.

**Example 3:** shops `50`, `10 20 30 40 60`, `45 55` → gap `10`, prices `50 40 45`.

**Why this example?** Shop 1 has a single price. Shops 2 and 3 must climb up to it, and the answer is found long after shop 1 is "at its last price". It also has a tie: `50 60 55` has gap 10 too, with a bigger total.

**Example 4:** shops `7 7 7`, `7 7 7`, `7 7 7` → gap `0`, prices `7 7 7`.

**Why this example?** Every triple is the same. The gap 0 is the smallest possible, and repeats must not confuse the walk.

**Example 5:** shops `1 2`, `50 60`, `100 200` → gap `98`, prices `2 50 100`.

**Why this example?** The shops do not overlap at all: shop 1 is cheap, shop 2 middle, shop 3 dear. The best triple takes the dearest of shop 1 and the cheapest of shop 3. It checks that a big gap is handled like any other.

Let's start from index 0 and do Example 2 by hand, the plain way: every triple, in list order.

- `1, 2, 3`: gap `3 − 1 = 2`, total 6.
- `1, 2, 6`: gap `6 − 1 = 5`, total 9.
- `1, 5, 3`: gap `5 − 1 = 4`, total 9.
- `1, 5, 6`: gap `6 − 1 = 5`, total 12.
- `4, 2, 3`: gap `4 − 2 = 2`, total 9.
- `4, 2, 6`: gap `6 − 2 = 4`, total 12.
- `4, 5, 3`: gap `5 − 3 = 2`, total 12.
- `4, 5, 6`: gap `6 − 4 = 2`, total 15.

The smallest gap is 2, reached 4 times. Among those, the smallest total is 6, so the answer is `1 2 3`.

Observations:

- **Only the cheapest and the dearest of the 3 count.** The gap of `4, 5, 3` is `5 − 3`; the 4 in the middle could be anything between 3 and 5.
- **The lists are sorted.** Moving right in a list can only raise that shop's price.
- **To shrink a gap, raise the cheapest.** If you raise the dearest price, the gap gets bigger. If you raise the middle one, the gap stays the same or grows. Only raising the cheapest one can bring the 3 closer.
- **The tie rule likes cheap triples.** The best triple of Example 2 is the very first one in list order. That is a hint we will come back to.

### Brute force

Write down what we did by hand: 3 loops, and a key that holds the whole rule.

```
best = none
for x in a:
    for y in b:
        for z in c:
            key = (max(x, y, z) - min(x, y, z), x + y + z, x, y)
            if best is none or key < best:
                best = key, and remember (x, y, z)
print the gap and (x, y, z)
```

Comparing the keys as tuples applies the rule in order: first the gap, then the total, then `x`, then `y`. Once the gap, the total, `x` and `y` are fixed, `z` is fixed too, so the key decides everything. The total must be 64-bit.

How slow is it? `n · m · p` triples. At the limits that is `10^5 · 10^5 · 10^5 = 10^15`. Even our test with 10^5 prices in 1 shop and 2 · 10^4 in each other has `4 · 10^13` triples: hours, not seconds. It is still our checker for small tests.

> **Note:** A brute force with a full comparison key is worth writing even when it is far too slow. It states the problem exactly, with every tie rule, in 5 lines. Every faster idea gets compared against it on thousands of small random inputs.

### Better

The complexity boxes: O(N log N) usually means sorting or binary search; O(N) means 1 pass with O(1) per step. Here the lists are already sorted, so binary search is free to use. Let's find something to search for.

**A wrong turn first.** "For every shop 1 price `x`, find the closest price to `x` in shop 2 and the closest in shop 3." It sounds natural: we want prices close together, so take the neighbours of `x`. Try it on Example 3 with `x = 50`: the closest in shop 2 is 40 or 60 (both 10 away), the closest in shop 3 is 45 or 55 (both 5 away). Taking 60 and 45 gives `50, 60, 45` with gap 15. **But this gives the wrong answer!** The answer is 10, with `50, 40, 45`. Being close to `x` is not the goal: the 3 prices must be close to each other, and `x` does not have to be in the middle. **Lesson: when a goal depends on the minimum and the maximum, fix one of them, not an arbitrary element.**

So let's fix the cheapest price. Suppose we already knew that the best triple's cheapest price is `v`, and that it comes from shop 1. What should shops 2 and 3 offer? Each must offer a price **at least `v`** (`v` is the cheapest), and to keep the gap small, as small as possible. That is "the first price ≥ `v`" in each shop, a lower bound, found with 1 binary search per shop.

**Why is that enough?** Take any best triple, and let `v` be its cheapest price, from some shop. Replace each of the other 2 prices by the first price ≥ `v` in its shop. Each new price is at least `v` (so `v` is still the cheapest) and at most the old price (because the old price was also ≥ `v`, and we took the first one). So the dearest price can only go down: the gap does not grow. And the total does not grow either. So **some best triple is always "a price `v`, plus the first price ≥ `v` in each other shop"**.

That gives a correct algorithm: for every price `v` of every shop, take the lower bounds of `v` in the 2 other shops (skip `v` if a shop has no price ≥ `v`), compute the gap and the total, and keep the best key. In pseudocode, for `v` from shop 1:

```
for v in a:
    j = first index in b with b[j] >= v   (binary search)
    k = first index in c with c[k] >= v   (binary search)
    if j and k exist:
        try the key (max(b[j], c[k]) - v, v + b[j] + c[k], v, b[j])
```

and the same with `v` from shop 2 (searching shops 1 and 3) and from shop 3 (searching shops 1 and 2). That is `n + m + p` candidates and 2 binary searches each: O(N log N) with `N = n + m + p`.

On Example 1, `v = 80` from shop 1 gives lower bounds 100 (shop 2) and 90 (shop 3): `80, 100, 90`, gap 20. `v = 60` from shop 2 gives 80 and 90: gap 30. `v = 30` gives 60 and 90: gap 60. Every other `v` does worse or has no lower bound in some shop (`v = 150` has none in shop 3). The best is 20.

This is fast enough for our limits. But look at the lower bounds as `v` grows through 1 list: they only move right. That is the smell of 2 pointers. Let's turn the binary searches into pointers that never go back.

### Optimal

**3 pointers: always move the cheapest.** Put `i`, `j`, `k` at the start of the 3 lists. Repeat:

1. Look at the triple `a[i], b[j], c[k]`. Compute `lo` (the smallest of the 3), `hi` (the largest) and the gap `hi − lo`. If the gap is **strictly smaller** than the best so far, remember it and the 3 prices.
2. Move the pointer that points at `lo` 1 step right.
3. If that shop has no next price, stop.

Why move the cheapest? Say shop 1 holds `lo = a[i]`. Every triple that still uses `a[i]` together with prices at or after `j` and `k` has a dearest price of at least `hi` (the lists are sorted, so those prices are ≥ `b[j]` and ≥ `c[k]`) and a cheapest price of at most `a[i]`. Its gap is at least `hi − a[i]`, the gap we just looked at. So `a[i]` has nothing better left to give: we can drop it for good. Moving any other pointer instead would only raise `hi` and keep `lo` where it is.

Why stop when the cheapest shop runs out? If shop 1 holds `lo` and `a[i]` is its last price, then every triple not yet seen uses `a[i]` (there is nothing else left in shop 1) and later prices of shops 2 and 3. By the same argument, all of those have a gap of at least the current one. Nothing better is ahead.

Let's walk Example 1:

| step | a[i] | b[j] | c[k] | gap | best | move |
|---|---|---|---|---|---|---|
| 1 | 30 | 60 | 90 | 60 | 60 | i (30 is cheapest) |
| 2 | 80 | 60 | 90 | 30 | 30 | j (60) |
| 3 | 80 | 100 | 90 | 20 | 20 | i (80) |
| 4 | 150 | 100 | 90 | 60 | 20 | k (90) |
| 5 | 150 | 100 | 120 | 50 | 20 | j (100) |
| 6 | 150 | 200 | 120 | 80 | 20 | k (120) |
| 7 | 150 | 200 | 140 | 60 | 20 | k (140): shop 3 has no next price, stop |

The answer is 20 with `80, 100, 90`. 7 triples looked at, out of 27.

And Example 5, the shops that do not overlap, `1 2`, `50 60`, `100 200`:

- `1, 50, 100`: gap 99, best 99. The cheapest is 1 (shop 1): move `i`.
- `2, 50, 100`: gap 98, best 98. The cheapest is 2 (shop 1), and it is shop 1's last price: stop.

2 steps, and the answer `98` with `2 50 100`. The walk never touched 60 or 200, and it did not need to: any triple with them is even wider. A short walk is normal when 1 shop is far cheaper than the others.

**A picture that helps.** Put all the prices on 1 number line and colour them by shop: shop 1 red, shop 2 green, shop 3 blue. A triple is 1 red, 1 green and 1 blue point, and its gap is the length of the shortest stretch of the line that holds all 3. So the question becomes: **what is the shortest stretch of the number line that contains at least 1 point of every colour?** Our walk slides the left end of that stretch along the line, from the cheapest price up. At each moment the left end is the current cheapest price `lo`, and the right end is the smallest place that still reaches 1 point of every colour, which is `hi`. Moving the cheapest pointer is moving the left end past 1 point. This view explains why the answer only depends on the merged order of the prices, why repeats are harmless, and why the same idea works for any number of shops: it is a sliding window over the merged list.

**A wrong turn: move the dearest.** "The gap is too big because the top is too high, so move the top." On Example 1: `30, 60, 90` (gap 60), the dearest is 90 in shop 3, move it: `30, 60, 120` (gap 90), then `30, 60, 140` (gap 110), then shop 3 runs out. It prints 60. **But this gives the wrong answer!** Moving right in a sorted list makes a price bigger, never smaller. Moving the dearest pointer raises the top even more. **Lesson: in a sorted list a pointer moves in 1 direction only, so ask which move can possibly help. Here only raising the bottom can.**

**A second wrong turn: stop when any shop is at its end.** It looks safe to write the loop as "while every shop has a next price". On Example 3, shop 1 has only `50`, so that loop looks at `50, 10, 45` (gap 40) and stops at once. **But this gives the wrong answer!** The pointer that must move is shop 2's, at 10, and shop 2 has plenty left. The real walk goes on: `50, 20, 45` (gap 30), `50, 30, 45` (gap 20), `50, 40, 45` (gap 10), `50, 60, 45` (gap 15), `50, 60, 55` (gap 10, not strictly better), and then shop 1 is the cheapest at its last price, so it stops. **Lesson: stop only when the pointer you need to move cannot move. A shop at its last price is fine as long as it is not the cheapest.**

**Equal cheapest prices.** If 2 shops share `lo`, which pointer moves? Either. Say `a[i] = b[j] = lo`. The argument for dropping `a[i]` still holds: every remaining triple with `a[i]` has a gap of at least the current one. Our code moves shop 1 first, then shop 2, then shop 3, but any fixed choice gives the same answer. Example 4, all 7s: the first triple `7, 7, 7` has gap 0, the walk moves shop 1 three times, and stops when shop 1 runs out. Gap 0, prices `7 7 7`.

**The tie rule comes for free.** Now the interesting part. The rule says: smallest gap, then smallest total, then smallest `x`, then smallest `y`. Our loop only compares gaps, with a strict `<`. Why does it pick the right triple?

Look at Example 2. The walk:

| step | a[i] | b[j] | c[k] | gap | kept? | move |
|---|---|---|---|---|---|---|
| 1 | 1 | 2 | 3 | 2 | yes, best = 2 | i |
| 2 | 4 | 2 | 3 | 2 | no, 2 is not < 2 | j |
| 3 | 4 | 5 | 3 | 2 | no | k |
| 4 | 4 | 5 | 6 | 2 | no | i: shop 1 runs out, stop |

The first triple with gap 2 is `1 2 3`, the cheapest. That is not luck.

**Fact 1: every pointer only moves forward, so every price only grows.** Compare any 2 triples the walk looks at, an earlier one and a later one. Shop by shop, the later price is at least the earlier price. So the later triple's total is at least the earlier one's, and if the totals are equal, the 3 prices are equal too. In other words, among the triples the walk sees, "earlier" means "cheaper or the same".

**Fact 2: the walk sees the best triple.** Let `T` be the triple the tie rule wants, and `v` its cheapest price. By the "Better" argument, the other 2 prices of `T` are the first prices ≥ `v` in their shops (otherwise replacing them would give a smaller total with the same gap). And `v` itself is the first price ≥ `v` in its own shop, as a value. So `T` is "the first price ≥ `v` in every shop". Now watch the walk. While the cheapest of the current triple is below `v`, the walk moves a pointer away from a price below `v`. So no pointer ever jumps over a price ≥ `v`, and no pointer runs out (each shop still has its price from `T` ahead). The first moment the cheapest price is ≥ `v`, every pointer sits on a price ≥ `v` without having skipped one, that is, exactly on the first price ≥ `v`. That triple is `T`, and the walk looks at it.

Put the 2 facts together. The walk sees `T`. Any triple it sees before `T` with the same smallest gap would be at most as dear as `T` in every shop, so its total would be at most `T`'s, and since `T` has the smallest total among best-gap triples, it would equal `T`. So **the first triple with the smallest gap is `T`**, and a strict `<` keeps the first one.

Let's check Fact 2 on Example 3. There `T` is `50, 40, 45`, and its cheapest price is `v = 40`, from shop 2. The first price ≥ 40 is 50 in shop 1, 40 in shop 2 and 45 in shop 3: exactly `T`. In the walk, the cheapest price is 10, then 20, then 30, all below 40, and each time the walk moves shop 2's pointer, the one on a price below 40. Shop 1's 50 and shop 3's 45 are never skipped. When shop 2 reaches 40, the cheapest of `50, 40, 45` is 40, and the walk is looking at `T`, at step 4. The later triple `50, 60, 55` has the same gap, but it is dearer in shops 2 and 3, as Fact 1 promises.

Bonus: the 2 facts also show that the last 2 levels of the rule never decide anything. Every best-gap triple with the smallest total is a "first price ≥ `v`" triple (by the "Better" argument), so the walk sees it (Fact 2). And 2 triples the walk sees with equal totals are equal (Fact 1). So there is only 1 such triple, and "smallest total" already picks it. We kept "then `x`, then `y`" in the statement so the rule is complete on paper.

**A third wrong turn: `<=` instead of `<`.** Change 1 character, `gap <= best`, and the walk of Example 2 keeps replacing the answer: `1 2 3`, then `4 2 3`, then `4 5 3`, then `4 5 6`. It prints `4 5 6`. **But this gives the wrong answer!** By Fact 1, the last best-gap triple is the dearest one. **Lesson: when a walk visits candidates in a known order, choose `<` or `<=` on purpose: `<` keeps the first, `<=` keeps the last.**

> **Note:** The same choice shows up everywhere: "first index of the maximum" needs `>`, "last index of the maximum" needs `>=`. Before you type the comparison, say out loud which of the equal candidates you want, and which one the loop meets first.

**Complexity.** Each step moves 1 pointer 1 step right, and the 3 pointers together can move at most `n + m + p − 3` times before 1 list runs out. So the walk looks at most `n + m + p − 2` triples, with O(1) work each: O(n + m + p). It reads each list once and needs no extra memory beyond the lists. We cannot do better, since we must at least read the input.

## Writing The Solution

If the table of Example 1 is clear, the code is short. Sanity checks first:

- Do all 3 pointers start at 0?
- Is the gap `hi − lo`, with `lo` and `hi` taken over all 3 current prices?
- Is the answer updated only when the gap is **strictly** smaller (or on the very first triple)?
- Does the loop move the pointer at `lo`, and only that one?
- Does it stop only when the moved pointer runs past the end of its list, not when any list is at its last price?
- Are the 3 prices printed in shop order, `x y z`, not sorted?
- Is a shop with 1 price fine? (Its pointer can move only once, and only when it is the cheapest, which ends the walk.)

**C++.**

```cpp
int i = 0, j = 0, k = 0;
long long best = -1;   // -1 means none yet
long long pa = 0, pb = 0, pc = 0;
while (true) {
    long long lo = min({a[i], b[j], c[k]});
    long long hi = max({a[i], b[j], c[k]});
    long long gap = hi - lo;
    if (best < 0 || gap < best) {
        best = gap;
        pa = a[i], pb = b[j], pc = c[k];
    }
    if (a[i] == lo) {
        if (++i == n) break;
    } else if (b[j] == lo) {
        if (++j == m) break;
    } else {
        if (++k == p) break;
    }
}
cout << best << '\n' << pa << ' ' << pb << ' ' << pc << '\n';
```

`min({...})` and `max({...})` take an initializer list, so 3 values need no nesting. The pointers are moved with `++i == n`: move first, then check if the list ran out, which is exactly "that shop has no next price". The order matters: a version that moves `i` and then reads `a[i]` in the next round without checking would read 1 past the end of the vector, which in C++ is undefined behaviour and may print garbage instead of crashing. The gap fits in an `int`, but `long long` everywhere costs nothing and removes 1 thing to think about.

**Java.**

```java
int i = 0, j = 0, k = 0;
long best = -1;   // -1 means none yet
long pa = 0, pb = 0, pc = 0;
while (true) {
    long lo = Math.min(a[i], Math.min(b[j], c[k]));
    long hi = Math.max(a[i], Math.max(b[j], c[k]));
    long gap = hi - lo;
    if (best < 0 || gap < best) {
        best = gap;
        pa = a[i]; pb = b[j]; pc = c[k];
    }
    if (a[i] == lo) {
        if (++i == n) break;
    } else if (b[j] == lo) {
        if (++j == m) break;
    } else {
        if (++k == p) break;
    }
}
System.out.print(best + "\n" + pa + " " + pb + " " + pc + "\n");
```

`Math.min` takes 2 arguments, so 3 values need 2 calls. The `-1` start value works because every real gap is at least 0; `Long.MAX_VALUE` would work too. The comparison `a[i] == lo` on `long` values is a plain number comparison. (On `Long` objects, `==` would compare references and fail for big values. Keep the prices in a `long[]`.)

**Why the code never adds the prices.** The tie rule talks about totals, and a total can reach `3 · 10^9`, past an `int`. A solution that compares totals must use 64-bit. Ours does not compare totals at all: Fact 1 and Fact 2 turn the whole rule into "keep the first best gap". Fewer operations, fewer places for an overflow to hide.

**Test it against the brute force.** A stress loop is the best way to gain trust in a tie rule. Make random inputs with up to 8 prices per shop and prices up to 10 (so repeats and ties are everywhere), run the walk and the brute force with its full key, compare, and repeat a few thousand times. Moving the dearest, stopping when any shop is at its end, and `<=` all fail within a few tries, on inputs small enough to check by hand. When we built this problem, such a loop also confirmed Fact 2 on hundreds of thousands of inputs before we wrote the proof down.

[[code-tabs]]

The C++ and Java code match step by step: read the 3 lists, walk with 3 pointers, print 2 lines. The C version uses 2 small helpers for the minimum and maximum of 3 numbers. The JavaScript version uses `Math.min` and `Math.max` with 3 arguments; prices up to `10^9` are exact in JavaScript numbers. All versions read the whole input at once, because the largest tests are close to 900 KB.

> **Note:** The loop is 15 lines. The real work was before it: seeing that only the cheapest price is worth moving, choosing the stopping rule, and proving that "first" already means "cheapest". Code is the short part when the thinking is done.

## Testing / Reflection

Let's run the code on Sample 1 and watch the 3 pointers and the best gap.

[[visual:three-shops-dry-run]]

The walk looks at 7 triples. The best gap drops from 60 to 30 to 20 in the first 3 steps; the remaining 4 triples are all worse, and the walk stops when shop 3 is the cheapest and has no next price.

**Time complexity:** O(n + m + p). Each step does O(1) work and moves 1 pointer forward, so there are at most `n + m + p − 2` steps. The brute force needs `n · m · p` steps, up to `10^15`.

**Space complexity:** O(n + m + p) for the 3 lists we read. The walk itself needs only the 3 pointers and the best triple.

Interesting observations:

- **Only the cheapest can move usefully.** Sorted lists let a pointer move 1 way only, and only raising the bottom can shrink a gap.
- **Every move retires a price for good.** That is why the walk is linear: each price is looked at as the cheapest at most once.
- **Monotone walks make tie rules easy.** When every visited triple is at least as dear as the ones before, "first best" equals "cheapest best". A strict `<` does the tie rule.
- **Fix the minimum, take lower bounds.** The "Better" idea is a general tool: when a goal depends on the minimum and the maximum, fix the minimum and make everything else as small as allowed.
- **The stopping rule must match the move rule.** We stop when the pointer we must move cannot move, not when some other pointer is at its end.

How we tested it:

- The brute force with the full key checked every small test.
- Lists with prices on a grid of 10, and lists sharing values, create many triples with the same smallest gap, which catches `<=`.
- A shop of 1 high price with the others climbing slowly to it puts the best triple after that shop is at its last price, which catches stopping when any list is at its end.
- Non-overlapping shops (cheap, middle, dear) and shops of all 1s against all `10^9`s give the largest gaps.
- Lists with up to 10^5 prices catch the triple loop.
- Samples and random tests catch moving the dearest pointer.

Common mistakes:

- Moving the pointer at the dearest price, or at a fixed shop.
- Stopping when any list reaches its last price.
- Updating with `<=`, which keeps the dearest of the equal-gap triples.
- Comparing totals in `int`: totals reach `3 · 10^9`.
- Printing the 3 prices sorted instead of in shop order.
- Reading past the end of a list, by checking the end after using the moved pointer instead of before.

Related problems in this chapter: `smallest-gap-two-lists` (the same walk with 2 lists, where the gap is just `|x − y|`), `common-in-two-sorted` (2 pointers over 2 sorted lists, moving the smaller), `count-pairs-in-range-sum` (opposite-end pointers on 1 sorted list) and `three-sum-zero-unique` (fix 1 element, then 2 pointers on the rest).

Interview follow-ups:

- **What if there are `K` shops instead of 3?** Keep 1 pointer per shop in a min-heap keyed by price, and track the largest current price. Pop the cheapest, check the gap, push that shop's next price, stop when a shop runs out. That is O(N log K) for `N` prices in all. It is the classic "smallest range covering 1 element from each list".
- **What if the lists are not sorted?** Sort each one first: O(N log N), then the same walk.
- **Can you prove it in 3 sentences?** Moving the cheapest pointer is safe, because every remaining triple with that price has at least the current gap. Stopping when the cheapest shop runs out is safe, for the same reason. Every pointer only moves forward, so the first triple with the best gap is also the cheapest one.
- **What if we must minimise `|x − y| + |y − z| + |z − x|`?** For 3 numbers this sum is always `2 · (max − min)`, so it is the same problem. Write the 3 numbers in order to see it: the middle one cancels.
- **What if we want the positions, not the prices?** Keep `i`, `j` and `k` in the best record. With repeats, decide with the interviewer which copy to report; the walk naturally gives the first position of each price.
- **What if the total must also stay within a budget B?** Fact 2 works for any value `v`, not only the best one: for every price `v` that every shop can match or beat, the walk looks at the triple "first price ≥ `v` in every shop". That triple has both the smallest gap and the smallest total among the triples whose cheapest price is `v`. So keep the same walk and accept a triple only if its total is at most B (in 64-bit). If the triple for `v` is over budget, every triple with cheapest price `v` is too.
- **How many triples have the smallest gap?** The walk cannot tell, because it skips most triples. Fix the cheapest price `v` again, and in each other shop count the prices in `[v, v + gap]` with 2 binary searches. Multiply, and take care that a triple whose cheapest price appears in 2 shops is not counted twice.

**Revision card:** 3 pointers at 0; look at the triple, keep it if the gap is strictly smaller; move the pointer at the smallest price; stop when that list runs out. O(n + m + p). `<` keeps the first best triple, and since prices only grow, that is the cheapest one.

**When every candidate can be improved only from 1 side, move that side and nothing else; when the walk is monotone, "first best" is also "smallest best".**
