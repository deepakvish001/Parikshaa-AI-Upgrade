## Problem

**Given `n` points (repeats allowed), consider the line through every pair of points at different positions. Print how many different directions these lines have, where parallel lines share a direction.**

```
Input:
4
0 0
2 2
3 1
1 -1

Output:
4
```

The 6 pairs give the directions `(1, 1)`, `(3, 1)`, `(1, -1)`, `(1, -1)`, `(1, 3)` and `(1, 1)`. The pairs `(0, 0)-(2, 2)` and `(3, 1)-(1, -1)` are parallel, and so are `(0, 0)-(1, -1)` and `(2, 2)-(3, 1)`. So there are 4 different directions.

## Understand The Problem

Let's make the words exact first.

- **A wire joins 2 posts** at different points and lies along the line through them.
- **Its direction** is what the clamp cares about. Moving a wire sideways does not change its direction, and neither does its length. 2 parallel wires have 1 direction.
- **A wire has no arrow.** The wire from A to B is the same wire as from B to A. So the vector `(dx, dy)` from A to B and the vector `(-dx, -dy)` from B to A must count as 1 direction.
- **2 posts at 1 point give nothing.** There is no line through a single point with a fixed direction, so such a pair is skipped.

So the task is: look at every pair, turn it into a **name for its direction**, and count how many different names appear. Counting different names is the job of a hash set.

A picture of Sample 1 helps. The 4 posts `(0, 0)`, `(2, 2)`, `(3, 1)` and `(1, -1)` are the corners of a parallelogram: walk from `(0, 0)` to `(2, 2)`, then to `(3, 1)`, then to `(1, -1)` and back. Opposite sides of a parallelogram are parallel, so its 4 sides give only 2 directions, `(1, 1)` and `(1, -1)`. The 2 diagonals, `(0, 0)-(3, 1)` and `(2, 2)-(1, -1)`, add 2 more. That is where the 4 comes from, and it also shows why the sign matters: walking around the shape, the 2 opposite sides are walked in opposite directions.

How many pairs are there? With `n = 1500` posts, `n · (n - 1) / 2 = 1500 · 1499 / 2 = 1,124,250` pairs. That is about a million, and a million is easy for a computer if each pair costs a few simple steps. So looking at every pair is fine here. The real question is the **name**: it must be equal for 2 pairs exactly when they are parallel.

> **Note:** This is the classic "normalise, then hash" pattern. The trouble is never the hashing; it is choosing a normal form that is equal exactly when the things are equal. Spend your thinking time on the normal form.

The shape of the solution, before we know it:

```
read n posts -> for every pair, build the name of its direction -> put the name in a hash set -> print the size of the set
```

### Questions about the input

- How many posts? **From 1 to 1500.** So at most 1,124,250 pairs.
- How big are the coordinates? **From -10^9 to 10^9.** A difference can be as big as `10^9 - (-10^9) = 2 · 10^9`.
- Can 2 posts stand at 1 point? **Yes.** Such a pair gives no direction.
- Is anything sorted? **No.**

### Questions about the output

- What is printed? **1 integer, the number of different directions.**
- How small can it be? **0,** when there is 1 post or every post is at the same point. If at least 2 posts differ, it is at least 1.
- How big can it be? **At most 1,124,250,** when no 2 pairs are parallel. That fits in an `int`.
- Do the types matter? **Yes.** A difference of `2 · 10^9` fits in a 32-bit `int` (which holds up to `2,147,483,647`), but only just. Any key or product built from 2 such numbers needs 64 bits.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work some cases by hand.

**Example 1:** Sample 1, the posts `(0, 0)`, `(2, 2)`, `(3, 1)`, `(1, -1)` → `4`.

**Why this example?** It has 2 pairs of parallel wires, and in one of them the 2 vectors point in opposite ways: `(2, 2)` from `(0, 0)` and `(-2, -2)` from `(3, 1)` to `(1, -1)`. It also has vectors that need a gcd, like `(2, 2)`. A solution without the sign rule counts 5.

**Example 2:** `(5, 5), (5, 5), (5, 8), (1, 5)` → `3`.

**Why this example?** 2 posts stand at the same point, so 1 pair has the vector `(0, 0)`. A solution that divides by its gcd divides by 0 and crashes. The same 2 posts also make the directions `(0, 1)` and `(1, 0)` appear twice each, which the set must count once.

**Example 3:** `(0, 0), (2, 4), (-1, -2), (5, 10)` → `1`.

**Why this example?** All 4 posts are on 1 line. The 6 vectors are `(2, 4)`, `(-1, -2)`, `(5, 10)`, `(-3, -6)`, `(3, 6)` and `(6, 12)`. Every one of them reduces to `(1, 2)` or `(-1, -2)`, and the sign rule turns them all into `(1, 2)`. The answer is 1.

**Example 4:** `(0, 0), (0, 5), (0, -7)` → `1`.

**Why this example?** Every wire is vertical, so `dx = 0`. The vectors are `(0, 5)`, `(0, -7)` and `(0, -12)`. After the gcd they are `(0, 1)`, `(0, -1)` and `(0, -1)`. A sign rule that only looks at `dx` ("make `dx` positive") does nothing here, and counts 2. The rule must also say what to do when `dx = 0`.

Let's run Example 1 by hand. For every pair `i < j`, take `(dx, dy) = (x[j] - x[i], y[j] - y[i])`, divide by `g = gcd(|dx|, |dy|)`, and then fix the sign:

| pair | vector | g | reduced | sign-fixed |
|---|---|---|---|---|
| (0, 0)-(2, 2) | (2, 2) | 2 | (1, 1) | (1, 1) |
| (0, 0)-(3, 1) | (3, 1) | 1 | (3, 1) | (3, 1) |
| (0, 0)-(1, -1) | (1, -1) | 1 | (1, -1) | (1, -1) |
| (2, 2)-(3, 1) | (1, -1) | 1 | (1, -1) | (1, -1) |
| (2, 2)-(1, -1) | (-1, -3) | 1 | (-1, -3) | (1, 3) |
| (3, 1)-(1, -1) | (-2, -2) | 2 | (-1, -1) | (1, 1) |

The last column has 4 different pairs: `(1, 1)`, `(3, 1)`, `(1, -1)` and `(1, 3)`.

Now Example 2, where the trap is the zero vector. The posts are `(5, 5)`, `(5, 5)`, `(5, 8)` and `(1, 5)`:

- `(5, 5)-(5, 5)`: vector `(0, 0)`, `g = 0`. Skip it: no wire.
- `(5, 5)-(5, 8)`: vector `(0, 3)`, `g = 3`, reduced `(0, 1)`. New.
- `(5, 5)-(1, 5)`: vector `(-4, 0)`, `g = 4`, reduced `(-1, 0)`, sign-fixed `(1, 0)`. New.
- The second `(5, 5)` with `(5, 8)` and `(1, 5)`: `(0, 1)` and `(1, 0)` again. Already there.
- `(5, 8)-(1, 5)`: vector `(-4, -3)`, `g = 1`, sign-fixed `(4, 3)`. New.

3 different directions. The skip on the first line is not optional: without it, the next step divides by 0.

Observations:

- **The gcd removes the length.** `(2, 2)` and `(1, 1)` are 1 direction. Dividing by the gcd gives the shortest whole-number vector along the line, and it is the same for every parallel vector that points the same way.
- **The sign rule removes the arrow.** After the gcd, `(1, 1)` and `(-1, -1)` are still different. One fixed rule picks 1 of the 2: make `dx` positive, and when `dx = 0`, make `dy` positive.
- **The gcd of `(0, 0)` is 0.** That is exactly the case of 2 posts at 1 point. It must be skipped before any division.
- **2 different directions always get 2 different names**, and 2 parallel pairs always get the same name. So the number of different names is the answer.

**A wrong turn first.** The quick name for a direction is the slope `dy / dx` as a `double`. It needs no sign rule (the slope of `(1, 2)` and of `(-1, -2)` are both 2), and vertical wires get a special value. On the samples it works. **But this gives the wrong answer!** Take the posts `(0, 0)`, `(1000000000, 999999999)` and `(999999999, 999999998)`. The 2 wires from `(0, 0)` have slopes `0.999999999` and `0.999999998999...`, which differ by about `10^-18`. A `double` keeps about 16 significant digits, so both become the same number, and the 2 directions are counted once. **Lesson: a key that must tell things apart exactly must be built from exact integers. The gcd form is exact; a `double` slope is not.**

**A second wrong turn.** The previous problem, the searchlight, used the gcd and **no** sign rule, because a ray has a side. Copying that code here counts `(1, 1)` and `(-1, -1)` as 2 directions, and Sample 1 gives 5. **But this gives the wrong answer!** A wire has no side. **Lesson: decide, before writing the key, whether the 2 orientations of a vector are the same thing. Rays: no. Lines and wires: yes.**

### Brute force

The plain way avoids any key: keep a list with 1 sample vector for every direction found so far. For each pair, compare its vector with every vector in the list using the cross product. If none is parallel, it is a new direction; add it.

```
dirs = empty list
for every pair i < j with different points:
    v = (dx, dy)
    if v is parallel to no vector in dirs (cross product != 0 for all):
        add v to dirs
print size of dirs
```

The cross product of `(a, b)` and `(c, d)` is `a · d - b · c`, and it is 0 exactly when the 2 vectors are parallel, in either orientation. So this needs no gcd and no sign rule, and it is clearly correct. With raw differences up to `2 · 10^9`, each product is up to `4 · 10^18` and the difference of 2 products up to `8 · 10^18`, which just fits in a signed 64-bit integer.

How slow is it? There are up to `P = 1,124,250` pairs, and the list can grow to almost as many directions (random posts make almost every pair a new direction). Each pair scans the list, so the total is about `P² / 2`, roughly `6 · 10^11` comparisons. At `10^9` per second that is 10 minutes. It is fine for 50 posts, where `P = 1225`.

Where is the waste? Each pair asks "have I seen this direction?" by scanning a list. That is the question a hash set answers in O(1), **if** the direction has a name that is equal exactly when the directions are equal. So the work is to build that name.

### Optimal

For each pair `i < j`:

1. `dx = x[j] - x[i]`, `dy = y[j] - y[i]`.
2. `g = gcd(|dx|, |dy|)`. If `g = 0`, the posts are at 1 point: skip the pair.
3. `dx /= g`, `dy /= g`.
4. If `dx < 0`, or `dx == 0` and `dy < 0`, negate both.
5. Insert `(dx, dy)` into a hash set.

The answer is the size of the set.

**Why does step 4 pick exactly 1 of the 2 orientations?** For a reduced vector `(dx, dy)`, the 2 orientations are `(dx, dy)` and `(-dx, -dy)`. If `dx ≠ 0`, exactly 1 of them has a positive `dx`, and the rule keeps that one. If `dx = 0`, then `dy ≠ 0` (because the vector is not `(0, 0)`), so exactly 1 has a positive `dy`, and the rule keeps that one. Either way, the 2 orientations end up as the same pair, and 2 non-parallel vectors still differ.

**Packing the key.** After step 4, `dx` lies in `0..2 · 10^9` and `dy` in `-2 · 10^9..2 · 10^9`. Shift `dy` by `OFF = 2 · 10^9` into `0..4 · 10^9`, and use the base `W = 4 · 10^9 + 1`:

```
key = dx * W + (dy + OFF)
```

The largest key is `2 · 10^9 · (4 · 10^9 + 1) + 4 · 10^9`, about `8.000000006 · 10^18`, still below the 64-bit limit `9.22 · 10^18`. It is tight, so check it once on paper. The products must be done in 64 bits: in Java, `dx * W` with a `long W` is fine, but `dx * 1000000007` with `int dx` is an **int** multiplication that wraps around before the result is stored in a `long`. That bug compiles, passes small tests and quietly merges different directions on big ones.

Let's check the packing on 1 key from Sample 1. The direction `(1, -1)` becomes `1 · 4000000001 + (-1 + 2000000000) = 4000000001 + 1999999999 = 6000000000`. The direction `(1, 1)` becomes `4000000001 + 2000000001 = 6000000002`. The 2 keys differ, as they must, and every key with `dx = 1` lies between `4000000001` and `8000000001`, so it cannot meet a key with `dx = 0` or `dx = 2`. That is the base doing its job: each value of `dx` owns its own block of `W` keys.

How much work is this at the limit? `1,124,250` pairs, each with 2 subtractions, 1 gcd (at most about 45 rounds of `%` for numbers up to `2 · 10^9`, usually far fewer), 2 divisions, 1 comparison and 1 insert. That is a few tens of millions of simple steps: well under a second in C++ and Java, and about 1 second in Python, against a 3 second limit.

**C++.**

```cpp
const long long OFF = 2000000000LL, W = 4000000001LL;
vector<long long> keys;
for (int i = 0; i < n; i++) {
    for (int j = i + 1; j < n; j++) {
        long long dx = x[j] - x[i], dy = y[j] - y[i];
        long long g = std::gcd(llabs(dx), llabs(dy));
        if (g == 0) continue;
        dx /= g;
        dy /= g;
        if (dx < 0 || (dx == 0 && dy < 0)) {
            dx = -dx;
            dy = -dy;
        }
        keys.push_back(dx * W + (dy + OFF));
    }
}
sort(keys.begin(), keys.end());
long long different = unique(keys.begin(), keys.end()) - keys.begin();
```

Wait, a vector and a sort, in a hashing chapter? Yes, on purpose. The C++ code first used an `unordered_set<long long>`, and it was correct: about 0.45 seconds on the largest test on our machine. But with about a million keys, every insert into `unordered_set` allocates a node and jumps around in memory. Putting the keys in 1 vector, sorting it and counting the different values with `unique` does the same job in about 0.26 seconds, with less memory (8 bytes per key instead of about 40). **This is the "when sorting beats hashing" case from the lesson: all the keys are known up front, and only the count of different ones is needed.** Both versions are O(n² log C) in total; the difference is the constant.

**Java.**

```java
final long OFF = 2000000000L, W = 4000000001L;
HashSet<Long> seen = new HashSet<>(n * n + 16);
for (int i = 0; i < n; i++) {
    for (int j = i + 1; j < n; j++) {
        long dx = x[j] - x[i], dy = y[j] - y[i];
        long g = gcdAbs(dx, dy);
        if (g == 0) continue;
        dx /= g;
        dy /= g;
        if (dx < 0 || (dx == 0 && dy < 0)) {
            dx = -dx;
            dy = -dy;
        }
        seen.add(dx * W + (dy + OFF));
    }
}
System.out.println(seen.size());
```

The coordinates are stored as `long`, so every difference and every product is 64-bit from the start. `gcdAbs` takes the absolute values first, as in the searchlight problem, so `g` is never negative. Giving the `HashSet` an initial capacity of about `n²` (2.25 million) avoids rehashing while it grows to a million entries. A million boxed `Long` keys plus the table take roughly 70 MB, well inside 256 MB, and the whole run takes about half a second.

**Why is it correct?** 2 pairs are parallel exactly when their vectors are multiples of each other, positive or negative. The gcd step maps all positive multiples of a direction to 1 coprime vector, and the sign step maps the 2 orientations to 1 of them. So parallel pairs get the same key, non-parallel pairs get different keys (the packing is 1-to-1), and pairs of identical points are skipped. The number of different keys is the number of different directions.

## Writing The Solution

Sanity checks first:

- Is the pair skipped when `g = 0`, **before** any division?
- Is the gcd taken of absolute values?
- Does the sign rule handle `dx = 0` (look at `dy` then)?
- Is every difference, product and key 64-bit?
- Is the packing base bigger than the range of `dy + OFF`, and does the largest key fit below `9.22 · 10^18`?
- Is each pair visited once (`j > i`)? Visiting both orders is still correct thanks to the sign rule, but it doubles the work.

**About the input size.** At most 1500 lines, about 33 KB, so reading is cheap. The work is in the million pairs: keep the inner loop simple, with no allocation per pair.

**Test it against the brute force.** A stress test with up to 10 random posts and coordinates in `-3..3` finds the missing sign rule, the missing `dx = 0` case and the crash on identical points almost at once, because small grids are full of parallel and repeated pairs. It does not find the `double` slope bug or the `int` key product bug, because both need coordinates near `10^9`; the hidden tests have posts at `(t, t - 1)` for `t` near `10^9`, and posts near the corners of the field.

[[code-tabs]]

The Python version uses a `set` of tuples, and Java a `HashSet<Long>`. The C++ and C versions collect the packed keys and sort them. JavaScript numbers are exact only up to `2^53`, about `9 · 10^15`, so the packed key does not fit; but after the sign rule both `dx` and `dy` fit in a 32-bit int, so the JavaScript version keeps a small hash set of pairs in 2 `Int32Array` columns with linear probing.

A note on the Python version. Its inner loop runs over a million times, so small things count. It reads the coordinates into 2 plain lists once, keeps `xs[i]` and `ys[i]` in the local names `xi` and `yi` before the inner loop, and stores `seen.add` in a local name `add`, which saves a lookup on every pair. `math.gcd` already returns a non-negative value for negative inputs, so no `abs` is needed there. With these, the largest test runs in about 1 second, under half of the 3 second limit.

## Testing / Reflection

Let's run the code on Sample 1 and watch each of the 6 pairs turn into its reduced, sign-fixed direction, and the set grow.

[[visual:wire-directions-dry-run]]

The set reaches 1, 2, 3, 3, 4 and 4 directions. The answer is 4.

**Time complexity:** O(n² log C) for about `n² / 2` pairs, each with 1 gcd of numbers up to `C = 2 · 10^9`, plus O(1) average per hash insert (or O(n² log n) for the sort). For `n = 1500` that is about `1.1 · 10^6` gcds and inserts, a fraction of a second in C++ and Java and about 1 second in Python. The brute force needs about `6 · 10^11` comparisons.

**Space complexity:** O(n²) for the set of up to 1,124,250 keys.

Interesting observations:

- **Normal form = gcd + sign.** The gcd removes length; the sign rule removes orientation. Each one is a separate decision, and this problem needs both.
- **The 0 vector is the special case.** Its gcd is 0, and every formula after that breaks. Skip it first.
- **`dx = 0` is the second special case.** A sign rule on `dx` alone does nothing for vertical lines.
- **A million keys is where constants start to matter.** Hashing and sorting are both fast enough, but sorting a flat array beats a node-based hash set when all keys are known up front.
- **All pairs is fine at 1500, hopeless at 10^5.** The same loop over pairs goes from a million steps to 5 billion. The limit `n ≤ 1500` is the problem telling you that O(n²) is expected.
- **Exactness first.** `double` slopes fail only on big, nearly parallel inputs, so tests with small numbers never catch them.

How we tested it:

- The brute force, with exact cross products, checked every small test.
- Every sample and most random tests catch the missing sign rule.
- Vertical-only and horizontal-only posts catch a sign rule that ignores `dx = 0`.
- Repeated points (2 at 1 point, and a few crowded points) catch the division by a zero gcd.
- Posts near the corners of the field catch the `int` key product.
- Posts at `(t, t - 1)` with `t` near `10^9` catch the `double` slope.
- 1500 random posts, with about a million different directions, catch the list-based brute force.
- All posts on 1 line give 1; all posts at 1 point give 0; random posts give the largest answer, 1,124,250.

Common mistakes:

- No sign rule, so every direction is counted twice.
- A sign rule that only looks at `dx`.
- Dividing by the gcd of `(0, 0)`.
- Building the key with an `int` multiplication, or with a base smaller than the range of `dy`.
- Using `double` slopes or angles.

Related problems in this chapter: `most-stalls-in-one-line-of-sight` (rays from 1 fixed point, where the sign must be **kept**), `four-corner-plots` (another all-pairs loop with a set of point keys) and `distinct-cells-on-walk` (a pair key for grid cells).

Interview follow-ups:

- **What if you need the most posts on 1 line?** Fix each post as an anchor, count the normalised directions to all later posts in a hash map, and add the repeated copies of the anchor to the best count. That is O(n² log C) as well.
- **What if `n` is `10^5`?** There are `5 · 10^9` pairs, too many to list. Then the question must change, for example to "count directions among pairs with 1 fixed post", or you need structure in the input.
- **What if the coordinates go up to 10^18?** The differences then reach `2 · 10^18`, which still fits in 64 bits, but the packed key does not. Use a pair key instead: `pair<long long, long long>` in a C++ `set` or `map`, a `record` in Java, a tuple in Python.
- **What if posts arrive 1 by 1 and you must print the count after each?** A new post makes `k` new pairs with the `k` posts before it. Insert those `k` keys into the same set and print its size. Each arrival costs O(k log C), and all of them together cost the same O(n² log C) as before.
- **What if the posts are in 3D?** Normalise `(dx, dy, dz)` by the gcd of all 3, and fix the sign by the first nonzero coordinate. The idea is the same.
- **What if you must report, for each direction, how many pairs have it?** Replace the set with a hash map from key to count.

**Revision card:** for each pair, `(dx, dy)` divided by `gcd(|dx|, |dy|)`; skip `g = 0`; sign rule: `dx < 0`, or `dx = 0` and `dy < 0` → negate; count different keys with a hash set (or sort); 64-bit key `dx · (4 · 10^9 + 1) + (dy + 2 · 10^9)`; O(n² log C).

**To count different directions, give every vector 1 exact name: divide out the gcd to forget its length, apply 1 sign rule to forget its arrow, and let a set count the names.**
