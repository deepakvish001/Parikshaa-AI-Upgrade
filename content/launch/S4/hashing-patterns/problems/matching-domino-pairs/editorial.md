## Problem

**Given `n` domino tiles, each with 2 numbers `a` and `b`, count the pairs of tiles `i < j` that match. 2 tiles match when they show the same 2 numbers, if needed after 1 of them is turned round.**

```
Input:
5
3 5
5 3
4 4
3 5
2 6

Output:
3
```

Tiles 1, 2 and 4 all show the numbers 3 and 5: tile 2 just shows them the other way round. From 3 tiles we can choose 3 pairs: (1, 2), (1, 4) and (2, 4). Tile 3, `4 4`, and tile 5, `2 6`, have no partner. So the answer is 3.

## Understand The Problem

Let's not jump to code. Let's first be sure what "match" means, because the whole problem lives in that one word.

A tile is a small piece of wood with 2 numbers on it. It has no fixed top or bottom. If you pick up the tile `5 3` and turn it round, it reads `3 5`. So `5 3` and `3 5` are **the same tile shape**. Here is the list of facts that decide every answer:

- **`(a, b)` matches `(a, b)`.** Same numbers in the same order. Obvious.
- **`(a, b)` matches `(b, a)`.** Turn 1 tile and they look the same.
- **`(a, a)` matches only `(a, a)`.** A double reads the same both ways, and it matches only another double with the same number.
- **`(a, b)` does not match `(a, c)` when `b ≠ c`.** Sharing 1 number is not enough.
- **We count pairs, not tiles.** If 3 tiles share a shape, that is 3 pairs, not 3 tiles or 2 pairs.
- **A tile never pairs with itself.** The pair needs `i < j`, 2 different positions.

The last 2 points are the counting part. If `f` tiles have the same shape, how many pairs do they make? Every tile can pair with each of the other `f - 1`, which gives `f · (f - 1)`, but that counts every pair twice, once from each end. So it is **`f · (f - 1) / 2`** pairs. For `f = 3` that is 3, as in the example. For `f = 1` it is 0, which is right: a lonely tile has no partner.

The shape of the solution, before we know it:

```
read the tiles -> give every tile a name that ignores turning -> count tiles per name -> add up pairs
```

> **Note:** "Equal after turning" is a hint about a **signature**: a way to write each object so that 2 objects match exactly when their signatures are equal. Here the signature is the tile written with its smaller number first.

### Questions about the input

- How many tiles? **From 1 to 2 · 10^5.** With 1 tile the answer is 0.
- How big is a number on a tile? **From 1 to 10^9.** Too big for an array indexed by the number. We need a map.
- Can both numbers be the same? **Yes.** Those are doubles, like `4 4`.
- Can the same tile appear many times? **Yes.** That is the whole point: repeats make pairs.

### Questions about the output

- How big can the answer be? If all `2 · 10^5` tiles match, there are `200000 · 199999 / 2 = 19999900000` pairs. That is about `2 · 10^10`, **far above `2^31 - 1`**, so the count must be 64-bit: `long long` in C++, `long` in Java.
- Can the answer be 0? **Yes,** when no 2 tiles match. Print 0.
- Is the answer unique? **Yes,** it is a count.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** tiles `3 5`, `5 3`, `4 4`, `3 5`, `2 6` → 3.

**Why this example?** It has a group of 3 equal shapes, and 1 of them is written the other way round. It also has a double, `4 4`, with no partner, and a plain tile with no partner. Every rule from the list shows up once.

**Example 2:** tiles `4 4`, `4 4`, `1 2`, `2 2` → 1.

**Why this example?** It is all about doubles. The 2 copies of `4 4` match each other. `2 2` does not match `1 2`, even though both have a 2. A careless "do they share a number?" test would count wrong pairs here.

**Example 3:** tiles `1 6`, `2 5`, `4 3` → 0.

**Why this example?** All 3 tiles add up to 7, but no 2 of them show the same numbers. This is a trap for a tempting shortcut that we will meet soon. It is also the "no pairs" case, where we must print 0.

Let's start from index 0 on Example 1 and do what a person would do with real tiles on a table. Take tile 1, `3 5`. Look at every later tile: tile 2 is `5 3`, which turned is `3 5`, a match. Tile 3 is `4 4`, no. Tile 4 is `3 5`, a match. Tile 5 is `2 6`, no. That is 2 pairs starting at tile 1. Then tile 2 against tiles 3, 4, 5: only tile 4 matches, 1 more pair. Tile 3 against tiles 4 and 5: nothing. Tile 4 against tile 5: nothing. Total 3.

That is the brute force. It needs 1 helper: "do these 2 tiles match?" The check is `(a1 == a2 and b1 == b2) or (a1 == b2 and b1 == a2)`.

Observations:

- **Turning is the only freedom.** A tile has exactly 2 ways to be read. If we always read it in **one fixed way**, the "turn it round" part disappears.
- **The fixed way: smaller number first.** `5 3` becomes `3 5`. `3 5` stays `3 5`. `4 4` stays `4 4`. Now 2 tiles match exactly when their fixed forms are equal.
- **Equal fixed forms are a counting job.** Once every tile has a name, we only need "how many tiles have each name", and that is a frequency map.
- **Pairs inside a group do not depend on other groups.** A `3 5` tile never pairs with a `2 6` tile, so we can add the groups' pairs separately.

### Brute force

```
pairs = 0
for i = 1 to n:
    for j = i + 1 to n:
        if tile i and tile j match (as they are, or with j turned round):
            pairs = pairs + 1
print pairs
```

This is clearly correct: it looks at every pair `i < j` exactly once and checks both ways of reading tile `j`. Turning tile `i` instead would give the same result, so 2 checks are enough.

How slow is it? It looks at `n · (n - 1) / 2` pairs. For `n = 2 · 10^5` that is about **2 · 10^10 checks**. A fast machine does maybe 10^9 simple steps in a second, so this takes 20 seconds or more, and the limit is 1 second. For small tests it is a fine checker, and it is our `brute.py`.

> **Note:** "Count pairs `i < j` with some property" almost always has an O(n²) brute force. The way out is nearly always the same: find a key such that the property means "same key" (or "key + something"), then count with a map.

### Optimal

Give every tile a **signature**: the pair `(min(a, b), max(a, b))`. Turning a tile swaps `a` and `b`, but min and max do not care about the order, so a tile and its turned copy get the same signature. And 2 tiles with different number sets get different signatures. So:

**2 tiles match ⇔ their signatures are equal.**

Now we count pairs with equal signatures. The lesson showed 2 ways.

**Way 1: count, then add.** Walk the tiles from left to right. Keep a map `cnt` from signature to "how many tiles so far have it". For tile `j`, the earlier tiles that match it are exactly `cnt[signature of j]`. Each of them makes a pair `(i, j)` with `i < j`. So add that number to the answer, **then** increase `cnt` by 1. Each pair is counted once, at its right end `j`.

**Way 2: count everything, then use the formula.** Build the full map first. Then for every signature with `f` tiles add `f · (f - 1) / 2`.

Both give the same total. Way 1 is 1 pass and makes the "count before you add" rule visible, so the references use it. The C reference uses Way 2 in a different form: C has no built-in map, so it sorts the signatures and counts runs of equal values.

Let's walk Way 1 on Example 1. `cnt` starts empty and `pairs = 0`.

- Tile 1, `3 5`: signature `(3, 5)`. `cnt[(3, 5)]` is 0, so 0 new pairs. Now `cnt[(3, 5)] = 1`. `pairs = 0`.
- Tile 2, `5 3`: signature `(3, 5)`. `cnt[(3, 5)]` is 1: tile 1 matches. `pairs = 1`. Now `cnt[(3, 5)] = 2`.
- Tile 3, `4 4`: signature `(4, 4)`. `cnt[(4, 4)]` is 0. `pairs = 1`. Now `cnt[(4, 4)] = 1`.
- Tile 4, `3 5`: signature `(3, 5)`. `cnt[(3, 5)]` is 2: tiles 1 and 2 match. `pairs = 3`. Now `cnt[(3, 5)] = 3`.
- Tile 5, `2 6`: signature `(2, 6)`. `cnt[(2, 6)]` is 0. `pairs = 3`.

We print 3. Check with Way 2: the group `(3, 5)` has 3 tiles, `3 · 2 / 2 = 3`; the other groups have 1 tile each, 0 pairs. Same answer.

**Why is it correct?** Every pair `(i, j)` with `i < j` that matches has equal signatures. When the loop reaches tile `j`, tile `i` has already been put in the map under that signature, so it is inside `cnt[signature of j]` and the pair is counted once. A pair that does not match has different signatures, so it is never counted. And tile `j` is added to the map **after** its count is read, so it never pairs with itself.

**How do we store a pair as a map key?** In Python a tuple `(lo, hi)` is a fine key. In C++ and Java we can pack the 2 numbers into 1 64-bit number: `key = lo · (10^9 + 1) + hi`. Since `hi ≤ 10^9 < 10^9 + 1`, the value `hi` acts like the last "digit" in base `10^9 + 1`, so different pairs never give the same key. The largest key is about `10^18`, which fits in a signed 64-bit number (up to about `9.2 · 10^18`). In JavaScript numbers are exact only up to `2^53`, about `9 · 10^15`, so the JavaScript reference uses the string `"lo,hi"` as the key instead.

Now the tempting wrong turns.

The first is the **sum shortcut**. "Turning a tile does not change `a + b`, so let's group by `a + b`." It is a clean 1-number key, and it really is unchanged by turning. Try it on Example 1: `3 + 5`, `5 + 3`, `4 + 4`, `3 + 5` and `2 + 6` are **all 8**. So it puts all 5 tiles in 1 group and prints `5 · 4 / 2 = 10`. **But this gives the wrong answer!** The right answer is 3. Example 3 shows the same trap on a smaller scale: `1 6`, `2 5` and `4 3` all sum to 7, so it prints 3 instead of 0. The lesson: a signature must be equal **only** for objects that really match. "Unchanged by turning" is needed, but it is not enough; the key must also tell different tiles apart. Ask both questions of any signature: does it stay the same for matching objects, and does it change for objects that do not match?

The second is **forgetting to turn**. Using `(a, b)` as it is read gives a key that tells different tiles apart, but now `3 5` and `5 3` get different keys. On Example 1 it finds only the pair (1, 4) and prints 1. The fix is the 1 line `lo = min(a, b), hi = max(a, b)`.

The third is **a 32-bit count**. Each `cnt` value fits in an `int` (at most `2 · 10^5`), but the sum of pairs does not. With 2 · 10^5 equal tiles the answer is 19999900000. In Java an `int` silently wraps around and prints a wrong number; in C++ signed overflow is undefined behaviour. Keep `pairs` in `long long` or `long`.

**C++: 1 pass, a packed 64-bit key.**

```cpp
unordered_map<long long, int> cnt;
cnt.reserve(2 * n + 1);
long long pairs = 0;
for (int i = 0; i < n; i++) {
    long long a, b;
    cin >> a >> b;
    long long lo = min(a, b), hi = max(a, b);
    long long key = lo * 1000000001LL + hi;
    int seen = cnt[key];
    pairs += seen;
    cnt[key] = seen + 1;
}
cout << pairs << "\n";
```

`cnt[key]` creates the entry with value 0 the first time, which is exactly the count we want for a new shape. `reserve` makes room for all the keys up front, so the map does not keep growing and rehashing while we insert.

**Java: the same with `HashMap<Long, Integer>`.**

```java
HashMap<Long, Integer> cnt = new HashMap<>(2 * n + 1);
long pairs = 0;
for (int i = 0; i < n; i++) {
    long a = in.nextLong(), b = in.nextLong();
    long lo = Math.min(a, b), hi = Math.max(a, b);
    long key = lo * 1000000001L + hi;
    int seen = cnt.getOrDefault(key, 0);
    pairs += seen;
    cnt.put(key, seen + 1);
}
System.out.println(pairs);
```

Write `1000000001L` with the `L`. Here `lo` is already a `long`, so the product is 64-bit anyway, but if `lo` were an `int`, `lo * 1000000001` would be done in 32 bits and overflow before it is stored. The `L` makes the 64-bit intent visible. `getOrDefault` returns 0 for a shape not seen yet.

## Writing The Solution

Sanity checks before the full programs:

- Is every tile turned to `(min, max)` before it is used as a key?
- Does the key keep different pairs apart? (A tuple, a string with a separator, or `lo · (10^9 + 1) + hi`.)
- Is the count read **before** the tile is added, so a tile never pairs with itself?
- Is `pairs` 64-bit?
- Does 1 tile print 0?

[[code-tabs]]

The Python, C++, Java and JavaScript programs do 1 pass with a map: read the count of the tile's signature, add it, then increase it. The C program has no map, so it turns every tile into a 64-bit key, sorts the keys, and for each run of `f` equal keys adds `f · (f - 1) / 2`. Java reads with the `In` reader, because 4 · 10^5 numbers through `Scanner` would be slow.

## Testing / Reflection

Let's run the code on Example 1 and watch the map answer "how many earlier tiles match this one?"

[[visual:domino-dry-run]]

Tile 2 finds 1 earlier match and tile 4 finds 2, so `pairs` goes 0, 1, 1, 3, 3. The doubles and the lonely `2 6` add nothing.

**Time complexity:** O(n) on average. Each tile costs 1 map lookup and 1 map update. For `n = 2 · 10^5` that is about 4 · 10^5 map operations, against 2 · 10^10 checks for the brute force. The C version is O(n log n) because of the sort, still far below the limit.

**Space complexity:** O(n) for the map, 1 entry per different shape.

Interesting observations:

- **A signature turns "match" into "equal".** `(min, max)` forgets the 1 thing that should not matter, the direction, and keeps everything else.
- **Test a signature in both directions.** Matching tiles must get the same key (turned copies do), and tiles that do not match must get different keys (`a + b` fails this).
- **Count before you add.** Reading `cnt` and then increasing it counts each pair once, at its right end, and never pairs a tile with itself.
- **Pairs grow like `n²`.** Even when each count is small, their sum needs 64 bits.
- **No map? Sort.** Equal keys become neighbours, and runs give the group sizes.

How we tested it:

- The brute force, checking every pair both ways, checked every small test.
- Tests where many different tiles share a sum catch the `a + b` key.
- Tests where tiles appear as both `(x, y)` and `(y, x)` catch a key that is not turned.
- Tests with up to 2 · 10^5 copies of 1 tile give answers near 2 · 10^10 and catch a 32-bit count.
- Tests with doubles, numbers at 10^9, 1 tile and no matches cover the edges.

Common mistakes:

- Grouping by `a + b`, or by `a · b`, which also collide for different tiles.
- Forgetting to put the smaller number first.
- Packing the key as `lo · 1000 + hi` when numbers go up to 10^9, so different tiles share a key.
- Adding the tile to the map before reading its count, which pairs it with itself.
- Keeping the number of pairs in an `int`.

Related problems in this chapter: `matching-jersey-pairs` (the same pair counting with a plain number as the key), `same-route-groups` (a signature for a whole list of stops), and `mirror-word-pairs` (a match between a word and its reversed form).

Interview follow-ups:

- **What if a tile had 3 numbers and could be rotated or flipped in any way?** Sort the 3 numbers: the sorted triple is the signature. The idea "write every object in 1 fixed form" scales to any size.
- **What if only rotation was allowed, not flipping, for a ring of `k` numbers?** Then the signature is the smallest rotation of the ring, which is a harder string problem.
- **What if the numbers were only from 0 to 9?** There are only 55 different shapes, so a 10 × 10 count array would beat a map. Use the map when the values are large or unknown.
- **What if you had to print the shape with the most copies?** Keep the same map and look for the largest count at the end; break ties by the smaller signature.
- **What if tiles arrive 1 by 1 and you must print the pair count after each?** Way 1 already does this: `pairs` after tile `j` is the answer for the first `j` tiles.

**Revision card:** signature `(min(a, b), max(a, b))`; walk the tiles, `pairs += cnt[sig]`, then `cnt[sig] += 1`; 64-bit `pairs`; not `a + b`; O(n).

**When objects match "up to some change", write each one in a fixed form that removes that change, check that the form still tells different objects apart, and then count equal forms with a map.**
