## Problem

**Given the spots `(x[i], y[i])` of `n` lamps, where several lamps can hang on the same pole, count the pairs of lamps `i < j` that share `x` or share `y`, but are not at the very same spot.**

```
Input:
5
1 1
1 4
3 1
1 1
3 4

Output:
6
```

Lamps 1 and 4 both hang on the pole at `(1, 1)`. They share `x` and they share `y`, but they are on the same pole, so they are not a pair. Every other pair that shares a line counts: lamps 1-2 and 2-4 share `x = 1`, lamps 1-3 and 3-4 share `y = 1`, lamps 3-5 share `x = 3`, and lamps 2-5 share `y = 4`. That is 6 pairs.

## Understand The Problem

Let's not jump to code. The story has lamps and poles, lines and spots, and it is easy to mix them up. So let's fix the words first.

A **lamp** is 1 entry of the input, 1 line `x y`. A **pole**, or **spot**, is a point `(x, y)`. Several lamps can share 1 spot. We count **pairs of lamps**, not pairs of poles. So if 3 lamps hang on 1 pole and a 4th lamp is on a pole further along the same street, that 4th lamp makes 3 pairs, 1 with each lamp on the first pole. That is exactly the second sample.

2 lamps are on 1 **street line** when their `x` is equal (the same north-south street) or their `y` is equal (the same east-west street). Then 1 straight cable can join them.

The exclusion: 2 lamps at **the very same spot** share both `x` and `y`. They need no cable, and they do not count. That is the only exclusion.

Here is a fact that will matter a lot: **2 lamps at different spots can share at most 1 line.** If they shared both `x` and `y`, they would be at the same spot. So for lamps at different spots, "shares `x`" and "shares `y`" never happen together, and each such pair is counted once, whichever line it is on.

The details that decide the output:

- **Pairs are unordered.** Lamps 1 and 2 form 1 pair, not 2. That is what `i < j` says.
- **Every lamp counts on its own.** 2 lamps on 1 pole are 2 lamps, each pairing separately with lamps elsewhere on the line.
- **Coordinates can be negative,** down to `-10^9`.
- **The answer can be 0,** for example when all lamps are on 1 pole, or no 2 lamps share a line.

The shape of the solution, before we know it:

```
for each lamp j, in order:
    add the earlier lamps on its x line and on its y line
    take out the earlier lamps on its very spot (they were added twice, and must count 0 times)
    remember lamp j
print the total
```

> **Note:** When a pair can satisfy 2 conditions ("shares `x`", "shares `y`"), first ask: can it satisfy both at once, and what does that mean? Here "both" means "same spot", which is exactly the case we must exclude. Finding the overlap first tells you what to subtract, and how many times.

### Questions about the input

- How many lamps? **From 1 to 2 · 10^5.**
- How big are the coordinates? **From -10^9 to 10^9.** They are too large and can be negative, so we cannot use them as array indices. We need hash maps.
- Can 2 lamps have the same spot? **Yes, many can.** That is where the trap lives.
- Is the input sorted in any way? **No.** Lamps come in any order.

### Questions about the output

- How large can the answer be? **Up to about `n · (n - 1) / 2`,** when every lamp shares a line with every other: for example, all lamps on 1 north-south line at different spots. For `n = 2 · 10^5` that is about **2 · 10^10**, far above `2^31 - 1 ≈ 2.1 · 10^9`. So the total must be 64-bit: `long long` in C++, `long` in Java.
- Can the answer be 0? **Yes.** We print 0.
- Is there exactly 1 right output? **Yes,** a single count.

Short questions, but each one shapes the code: hash maps because of the coordinates, a 64-bit total because of the size, and a careful subtraction because of the shared spots.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** the 5 lamps above → `6`.

**Why this example?** It has a pole with 2 lamps, `(1, 1)`, and every other lamp shares a line with at least 1 of them. It also has pairs on `x` lines and pairs on `y` lines, so both kinds of counting are tested. And it is small enough to list every pair by hand.

**Example 2:**

```
4
2 2
2 2
2 2
2 5
```

→ `3`.

**Why this example?** 3 lamps hang on 1 pole. The 3 pairs among them share both `x` and `y`, and none of them counts. The 4th lamp is on the same `x` line, at a different spot, so it pairs with each of the 3 lamps on the pole: 3 pairs. A solution that forgets the exclusion counts the 3 same-pole pairs once for `x` and once for `y`, and prints 9.

**Example 3:**

```
3
-1000000000 7
1000000000 7
-1000000000 -7
```

→ `2`.

**Why this example?** The coordinates are as large as allowed, positive and negative. Lamps 1 and 2 share `y = 7` although their `x` values are `2 · 10^9` apart, and lamps 1 and 3 share `x = -10^9`. It checks that the keys handle negative and large numbers, and that `y = 7` and `y = -7` are different lines.

Let's start from index 0 on Example 1 and list the pairs the slow way. The lamps are `L1 (1, 1)`, `L2 (1, 4)`, `L3 (3, 1)`, `L4 (1, 1)`, `L5 (3, 4)`.

- `L1` with `L2`: same `x = 1`, different spots. **Counts.**
- `L1` with `L3`: same `y = 1`. **Counts.**
- `L1` with `L4`: same `x` and same `y`, so the same spot. Does not count.
- `L1` with `L5`: `x` 1 vs 3, `y` 1 vs 4. Nothing shared.
- `L2` with `L3`: nothing shared.
- `L2` with `L4`: same `x = 1`. **Counts.**
- `L2` with `L5`: same `y = 4`. **Counts.**
- `L3` with `L4`: same `y = 1`. **Counts.**
- `L3` with `L5`: same `x = 3`. **Counts.**
- `L4` with `L5`: nothing shared.

6 pairs out of 10. That is the brute force: look at every pair.

Now let's look at the same pairs grouped by line, because that is where the faster idea hides.

- **The `x = 1` line** has lamps `L1, L2, L4`. Any 2 of them share `x`: that is `3 · 2 / 2 = 3` pairs: 1-2, 1-4, 2-4.
- **The `x = 3` line** has `L3, L5`: 1 pair.
- **The `y = 1` line** has `L1, L3, L4`: 3 pairs: 1-3, 1-4, 3-4.
- **The `y = 4` line** has `L2, L5`: 1 pair.

That is `3 + 1 + 3 + 1 = 8` pairs. But the true answer is 6. Which 2 are extra? The pair 1-4 appears twice: once in the `x = 1` group and once in the `y = 1` group. And it should not appear at all, because `L1` and `L4` are on the same pole. So we must take it out **twice**: `8 - 2 · 1 = 6`.

Observations:

- **Pairs sharing `x` come in groups.** If `c` lamps have the same `x`, they give `c · (c - 1) / 2` pairs. The same for `y`.
- **A pair at different spots is in exactly 1 group:** an `x` group or a `y` group, never both.
- **A pair at the same spot is in exactly 2 groups:** its `x` group and its `y` group. And it must be counted 0 times.
- **So:** answer = (pairs sharing `x`) + (pairs sharing `y`) - 2 · (pairs at the same spot). The pairs at the same spot also come in groups: `c` lamps on 1 pole give `c · (c - 1) / 2` such pairs.

This is **inclusion-exclusion**. Call `A` the set of pairs sharing `x`, and `B` the set sharing `y`. Their overlap `A ∩ B` is the set of same-spot pairs. We want the pairs in `A` or `B`, but not in both. Adding `|A| + |B|` counts each pair in the overlap 2 times. The usual formula `|A| + |B| - |A ∩ B|` would count it 1 time, which is right for "A or B". Here we want it 0 times, so we subtract the overlap twice: `|A| + |B| - 2 · |A ∩ B|`.

### Brute force

The literal way checks every pair:

```
pairs = 0
for i = 1 to n:
    for j = i + 1 to n:
        if (x[i] == x[j] or y[i] == y[j]) and not (x[i] == x[j] and y[i] == y[j]):
            pairs = pairs + 1
print pairs
```

The condition reads exactly like the statement: on 1 line, and not the same spot. The inner loop starts at `i + 1`, so every unordered pair is looked at once.

This is clearly correct. How slow is it? It checks `n · (n - 1) / 2` pairs. For `n = 2 · 10^5` that is about **2 · 10^10** checks. Each check is cheap, a few comparisons, but even at 10^9 simple steps per second that is 20 seconds, and the limit is 1 second. When we ran a C++ version on a test with `n = 2 · 10^5`, it needed close to a minute. On small tests it is a fine checker, and it is our `brute.py`.

> **Note:** "Count pairs with a property" is O(n^2) if you look at pairs. The way out is almost always to **group** items by what the property compares (here `x`, `y`, and the spot), and count pairs inside each group with a formula or with "count then add".

### Optimal

There are 2 equally good ways to turn the observation into code. Both use **3 hash maps of counts**:

- `cx[x]`: how many lamps have this `x`;
- `cy[y]`: how many lamps have this `y`;
- `cxy[(x, y)]`: how many lamps are at this exact spot.

**Way 1: count the groups, then use the formula.** Fill the 3 maps with all lamps. Then

```
pairs = sum over x of C(cx[x], 2) + sum over y of C(cy[y], 2) - 2 · sum over spots of C(cxy[spot], 2)
```

where `C(c, 2) = c · (c - 1) / 2`.

**Way 2: count then add, in 1 pass.** This is the pattern from the lesson. When lamp `j` arrives, every **earlier** lamp that shares its `x` makes a pair with it. There are `cx[x]` of them, as long as we have not stored lamp `j` yet. Similarly `cy[y]` earlier lamps share its `y`. And `cxy[(x, y)]` earlier lamps are on its very pole: they are inside both counts and must count 0 times, so we subtract them twice. Then we store lamp `j`.

```
pairs = 0
for each lamp j with spot (x, y), in input order:
    onx  = cx[x]           (0 if absent)
    ony  = cy[y]           (0 if absent)
    same = cxy[(x, y)]     (0 if absent)
    pairs = pairs + onx + ony - 2 · same
    cx[x] = onx + 1, cy[y] = ony + 1, cxy[(x, y)] = same + 1
print pairs
```

Why does "count then add" count each pair exactly once? Each pair `i < j` is seen only when the later lamp `j` arrives, because at that moment lamp `i` is already in the maps and lamp `j` is not. It is never seen from lamp `i`'s side, because when lamp `i` arrived, lamp `j` was not stored yet. And lamp `j` never pairs with itself, because it is stored **after** the lookup. That is the whole reason for the order "look up, then store".

Let's walk Example 1 with Way 2.

```
lamp  spot    onx  ony  same  added            pairs
1     (1, 1)  0    0    0     0 + 0 - 0 = 0    0
2     (1, 4)  1    0    0     1 + 0 - 0 = 1    1
3     (3, 1)  0    1    0     0 + 1 - 0 = 1    2
4     (1, 1)  2    2    1     2 + 2 - 2 = 2    4
5     (3, 4)  1    1    0     1 + 1 - 0 = 2    6
```

Look at lamp 4. Before it, the `x = 1` line has lamps 1 and 2, and the `y = 1` line has lamps 1 and 3. So `onx = 2`, `ony = 2`. But lamp 1 is on the same pole, and it is in both of those counts. The real new pairs are 2-4 and 3-4, which is `2 + 2 - 2 · 1 = 2`. The total is 6.

Now Example 2 with Way 1, to see the formula at work. The maps are

```
cx  = {2: 4}
cy  = {2: 3, 5: 1}
cxy = {(2, 2): 3, (2, 5): 1}
```

- Sharing `x`: `C(4, 2) = 6`.
- Sharing `y`: `C(3, 2) + C(1, 2) = 3 + 0 = 3`.
- Same spot: `C(3, 2) + C(1, 2) = 3 + 0 = 3`.

The answer is `6 + 3 - 2 · 3 = 3`. Correct.

Both ways are O(n) on average, and both are fine. Way 2 has 2 small advantages: it needs no `C(c, 2)` formula and no second loop over the maps, and it is the same "count then add" you will use for many pair problems in this chapter. Our reference programs use Way 2. The C program uses Way 1 with sorting instead of maps, as we will see.

**Why is it correct?** Every pair of lamps falls into exactly 1 of 3 cases. If they are at different spots and share 1 line, the pair is counted once, in `onx` or in `ony` when the later lamp arrives, and never subtracted. If they are at the same spot, the pair is counted once in `onx` and once in `ony`, and subtracted twice through `same`: net 0. If they share nothing, it is never counted. So the total is exactly the number of pairs on 1 line at different spots.

Now the tempting wrong turns.

The first is to forget the shared spots completely. You notice that "share `x` or share `y`" is 2 groups, you add `cx[x] + cy[y]` for every lamp, and on Example 1 you get 8. **But this gives the wrong answer!** The pair 1-4, on 1 pole, is in both groups, and it should be in neither. On Example 2 this version prints 9 instead of 3, because each of the 3 same-pole pairs counts twice. The lesson: when you add 2 overlapping counts, find the overlap and decide how many times it should count.

The second wrong turn is the textbook formula. Many people know `|A ∪ B| = |A| + |B| - |A ∩ B|`, and subtract `same` once. That counts a same-pole pair 1 time: correct if the problem were "share `x` or share `y`", but here same-pole pairs must count 0 times. On Example 2 this version prints `6 + 3 - 3 = 6`. The lesson: do not apply a formula from memory; count how many times the overlap is included (2) and how many times you want it (0), and subtract the difference.

The third wrong turn is the type of the total. On small tests every answer is tiny. But imagine `2 · 10^5` lamps whose coordinates are all between 0 and 9. Each `x` line holds about `2 · 10^4` lamps, giving about `2 · 10^8` pairs, and there are 10 such lines, plus 10 `y` lines: about `4 · 10^9` pairs in total. An `int` stops at `2^31 - 1 ≈ 2.1 · 10^9` and wraps around to a negative number. In Java that wrap is silent and well defined: you just get a wrong answer. In C++ signed overflow is undefined behaviour. Use `long long` / `long` for the total, and cast before adding, as in `(long long)onx + ony`.

The fourth wrong turn is a bad spot key. In Python a tuple `(x, y)` is a perfect key. In C++ and Java you might be tempted to use `x + y` or `x * y` as the key of a spot. But `(1, 2)` and `(2, 1)` then get the same key, and so do `(0, 5)` and `(5, 0)`. A spot key must be **exact**. 2 good choices:

- a pair type (`pair<long long, long long>` with `map`, or a custom hash for `unordered_map`), or a string like `"x,y"`;
- 1 number: shift both coordinates to be non-negative and combine them, `(x + 10^9) · (2 · 10^9 + 1) + (y + 10^9)`. Both shifted values are between 0 and `2 · 10^9`, so this is a 2-digit number in base `2 · 10^9 + 1`, unique for every spot, and it stays below about `4.1 · 10^18`, inside a signed 64-bit integer.

**C++: 3 `unordered_map`s and 1 number per spot.**

```cpp
unordered_map<long long, int> cx, cy, cxy;
cx.reserve(2 * n); cy.reserve(2 * n); cxy.reserve(2 * n);
const long long OFF = 1000000000LL, SPAN = 2000000001LL;
long long pairs = 0;
for (int j = 0; j < n; j++) {
    long long x, y;
    cin >> x >> y;
    long long spot = (x + OFF) * SPAN + (y + OFF);
    int &onx = cx[x], &ony = cy[y];
    int same = 0;
    auto it = cxy.find(spot);
    if (it != cxy.end()) same = it->second;
    pairs += (long long)onx + ony - 2LL * same;
    onx++;
    ony++;
    cxy[spot] = same + 1;
}
cout << pairs << "\n";
```

`int &onx = cx[x]` creates the key with count 0 if it is new, and gives us a reference, so `onx++` updates the map directly with no second lookup. The counts themselves fit in `int` (at most `2 · 10^5`); only the total needs 64 bits.

**Java: the same with `HashMap` and `getOrDefault`.**

```java
HashMap<Integer, Integer> cx = new HashMap<>(), cy = new HashMap<>();
HashMap<Long, Integer> cxy = new HashMap<>();
final long OFF = 1000000000L, SPAN = 2000000001L;
long pairs = 0;
for (int j = 0; j < n; j++) {
    int x = in.nextInt(), y = in.nextInt();
    long spot = (x + OFF) * SPAN + (y + OFF);
    int onx = cx.getOrDefault(x, 0), ony = cy.getOrDefault(y, 0);
    int same = cxy.getOrDefault(spot, 0);
    pairs += (long) onx + ony - 2L * same;
    cx.put(x, onx + 1);
    cy.put(y, ony + 1);
    cxy.put(spot, same + 1);
}
System.out.println(pairs);
```

`x + OFF` is computed in `long` because `OFF` is a `long`, so there is no `int` overflow there. Java's `HashMap` boxes every key and value, which makes it slower than C++, but `3 · 2 · 10^5` operations still take well under the 2 second limit.

## Writing The Solution

If the counting idea is clear, this part is short. Sanity checks first:

- Are there 3 maps: per `x`, per `y`, and per exact spot?
- Is the spot key exact, so that `(1, 2)` and `(2, 1)` differ, and negative coordinates work?
- For each lamp, are the 3 counts read **before** the lamp is stored?
- Is the same-spot count subtracted **2** times?
- Is the total 64-bit, and is the addition done in 64 bits?
- Is 0 printed when there are no pairs?

[[code-tabs]]

The Python program uses a tuple `(x, y)` as the spot key. The C++ and Java programs use the single-number key. The JavaScript program uses the coordinate strings as keys, and `"x,y"` for the spot; its total stays below 2 · 10^10, which is exact in a JavaScript number (exact up to 2^53). The C program has no hash map, so it uses Way 1: it sorts the lamps by `x`, by `y` and by `(x, y)`, and each run of equal keys of length `c` adds `c · (c - 1) / 2`; that is O(n log n). Java reads the input with the `In` reader, because 4 · 10^5 numbers through `Scanner` would be slow.

## Testing / Reflection

Let's run the code on Example 1 and watch each lamp add its new pairs.

[[visual:lamp-lines-dry-run]]

Lamps 1, 2 and 3 add 0, 1 and 1. Lamp 4 sees 2 lamps on its `x` line and 2 on its `y` line, but 1 of them is on its own pole, so it adds `2 + 2 - 2 = 2`. Lamp 5 adds 2. The total is 6.

**Time complexity:** O(n) on average. Each lamp does a constant number of hash map operations (3 lookups and 3 updates). For `n = 2 · 10^5` that is about 1.2 · 10^6 map operations, against about 2 · 10^10 pair checks for the brute force. The sorting version in C is O(n log n).

**Space complexity:** O(n): each map has at most `n` keys.

Interesting observations:

- **Group by what the condition compares.** "Share `x`" groups by `x`, "share `y`" groups by `y`, and the exclusion "same spot" groups by `(x, y)`. 3 groupings, 3 maps.
- **Inclusion-exclusion is a counting of counts.** Find how many times the overlap is included (2 here) and how many times you want it (0 here). The difference is what you subtract.
- **Count then add gives `i < j` for free.** Look up before storing, and each pair is counted once, from its later member.
- **Small inputs hide big answers.** The coordinates in the largest tests are single digits, yet the answer passes `2^31 - 1`.
- **A pair key must be exact.** Tuples, pair types, strings with a separator, or a carefully shifted 2-part number all work; a sum or a product does not.

How we tested it:

- The brute force, checking every pair, checked every small test.
- Tests with many lamps on few poles (all coordinates from a small pool of spots) catch the version that never subtracts and the version that subtracts once.
- A test with 9 · 10^4 lamps on 1 north-south line gives an answer of about 4 · 10^9, and tests with 2 · 10^5 lamps with coordinates from 0 to 9 give about 3.6 · 10^9, which breaks a 32-bit total.
- Tests with coordinates at -10^9 and 10^9, and with spots like `(0, 5)` and `(5, 0)`, check the spot key.
- Tests with `n = 2 · 10^5` make the brute force do about 2 · 10^10 pair checks, far beyond the time limit.
- Small edge cases: 1 lamp, all lamps on 1 pole (answer 0), a diagonal (answer 0), and the 4 corners of a square (answer 4).

Common mistakes:

- Adding `cx[x] + cy[y]` and forgetting the same-spot lamps.
- Subtracting the same-spot count only once.
- Keeping the total in a 32-bit `int`.
- Storing lamp `j` before looking up its counts, so it pairs with itself.
- Using `x + y` or `x * y` as a spot key.
- Checking every pair, which is far too slow at `n = 2 · 10^5`.

Related problems in this chapter: `matching-jersey-pairs` (equal pairs by count then add, the simplest form of this idea), `matching-domino-pairs` (pairs that are equal under a normalised key) and `sum-divisible-pairs-count` (pairs found through a complement key).

Interview follow-ups:

- **What if the question were "share `x` or share `y`", with same-spot pairs counted once?** Subtract `same` once instead of twice: plain `|A| + |B| - |A ∩ B|`.
- **What if lamps on the same pole should count as a pair too, since they share a line?** Then there is no exclusion at all, and the overlap must count once: again `|A| + |B| - |A ∩ B|`.
- **What about 3 dimensions, pairs that share at least 1 of `x`, `y`, `z`?** Use 7 maps: 3 single coordinates, 3 pairs of coordinates and the full triple, and inclusion-exclusion with signs `+, -, +`. The counting logic is the same, just with more overlaps.
- **What if lamps are added and removed over time, and you must report the count after each change?** Count then add works in both directions: on removal, first decrement the 3 maps, then subtract `cx[x] + cy[y] - 2 · cxy[(x, y)]`. Each change is O(1).
- **Why is this the same as the pairs whose straight-line distance equals their Manhattan distance?** `|dx| + |dy| = sqrt(dx^2 + dy^2)` holds exactly when `dx = 0` or `dy = 0`. That is "share `x` or share `y`", and only the treatment of same-spot pairs differs from problem to problem, so read that part of the statement twice.

**Revision card:** 3 maps `cx`, `cy`, `cxy`; for each lamp `pairs += cx[x] + cy[y] - 2 · cxy[(x, y)]`, then store it; 64-bit total; O(n); traps: no subtraction, subtracting once, int total, inexact spot key, O(n^2) pairs.

**When pairs can meet a condition in 2 overlapping ways, group by each way, then count how many times the overlap was added and how many times it should count: the difference is your subtraction.**
