## Problem

**Given `n` points `(x[i], y[i])` around the origin (none at the origin, repeats allowed), print the largest number of points that lie on 1 ray starting at `(0, 0)`.**

```
Input:
7
2 4
-1 -2
3 6
1 2
0 5
0 -3
-2 -4

Output:
3
```

The stalls `(1, 2)`, `(2, 4)` and `(3, 6)` lie on 1 ray. The stalls `(-1, -2)` and `(-2, -4)` lie on the same straight line, but on the other side of the tower, so the searchlight cannot light them together with the first 3. The answer is 3, not 5.

## Understand The Problem

Let's picture it first. The tower is at the centre. The searchlight beam is a half-line: it leaves the tower and goes out in 1 direction. Turn the searchlight a little and the beam passes through different stalls.

- **A ray, not a line.** A line through the tower goes both ways. A ray goes only 1 way. `(2, 4)` and `(-2, -4)` are on 1 line through the tower but on 2 opposite rays.
- **Distance does not matter.** `(1, 2)` and `(300, 600)` are on the same ray. The beam goes on forever, and nothing blocks it.
- **Repeats count.** 2 stalls at the point `(5, 0)` are 2 stalls, and both are lit.
- **No stall is at the tower.** So every stall has a clear direction. A stall at `(0, 0)` would be on every ray, and the problem rules that out.

A picture of Sample 1 helps. Put the tower in the middle of graph paper. The stalls `(1, 2)`, `(2, 4)` and `(3, 6)` climb up and to the right, each 1 step of "1 right, 2 up" further than the last. The stalls `(-1, -2)` and `(-2, -4)` go down and to the left with the same steepness. A ruler laid through the tower touches all 5, but the searchlight shines only to 1 side of the tower, so it reaches at most 3 of them. The stalls `(0, 5)` and `(0, -3)` sit straight above and straight below the tower, again on 2 different rays.

When is a stall `(x, y)` on the ray through another stall `(a, b)`? When `(x, y)` is a **positive** multiple of `(a, b)`: `(x, y) = t · (a, b)` for some `t > 0`. A negative `t` would put it on the opposite ray.

So we need, for each stall, a name for its ray that is **the same for all stalls on that ray and different for all others**. Then the task is "which name appears most often?", and that is a counting job for a hash map.

> **Note:** "On a line through the origin" and "on a ray from the origin" are different questions with different keys. Before writing any key, ask: should opposite points match? Here they must not.

The shape of the solution, before we know it:

```
read n stalls -> turn each stall into the name of its ray -> count the names in a hash map -> print the largest count
```

### Questions about the input

- How many stalls? **From 1 to 10^5.**
- How big are the coordinates? **From -10^9 to 10^9.** They can be negative and they can be 0, but not both 0 at once.
- Can 2 stalls share a point? **Yes.** Each still counts.
- Are the stalls sorted in any way? **No.**

### Questions about the output

- What is printed? **1 integer, a count of stalls.**
- How small can it be? **1.** Aim at any stall and it is lit.
- How big can it be? **`n`,** when all stalls are on 1 ray, for example all at the same point. That is at most `10^5`, so an `int` is enough for the count. The coordinates and the reduced directions need care, though: `|x| ≤ 10^9` fits in an `int`, but any key built from 2 of them needs 64 bits.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's look at small cases by hand.

**Example 1:** Sample 1, the 7 stalls above → `3`.

**Why this example?** It has 3 stalls on 1 ray at different distances, 2 stalls on the exactly opposite ray, and 2 stalls on the vertical axis pointing in opposite directions. A key that names lines instead of rays gives 5. A key that cannot handle `x = 0` crashes or mixes up `(0, 5)` and `(0, -3)`.

**Example 2:** `(5, 0), (5, 0), (10, 0), (-5, 0)` → `3`.

**Why this example?** 2 stalls share a point, and both must be counted. A solution that first removes repeated points prints 2. It also has a stall straight to the left, which a line key would add for 4.

**Example 3:** `(4, 6), (2, 3), (6, 9), (-2, 3)` → `3`.

**Why this example?** The first 3 stalls have no coordinate in common, yet they are on 1 ray: divide each by its gcd (2, 1 and 3) and all become `(2, 3)`. The last stall differs only in the sign of `x`, and it is on a different ray, at a different angle.

**Example 4:** `(1000000000, 999999999)` and `(999999999, 999999998)` → `1`.

**Why this example?** These 2 rays are different (no `t` turns one point into the other), but their angles differ by about `10^-18` radians. Any key that stores the angle or the slope as a `double` sees them as equal and prints 2.

Let's do Example 1 by hand, the way the code will.

For each stall, find the **smallest step** along its ray: the point `(dx, dy)` such that the stall is a whole multiple of it and `(dx, dy)` cannot be divided further. That is `(x / g, y / g)` with `g = gcd(|x|, |y|)`.

- `(2, 4)`: `g = 2`, step `(1, 2)`. Count of `(1, 2)`: 1.
- `(-1, -2)`: `g = 1`, step `(-1, -2)`. Count of `(-1, -2)`: 1.
- `(3, 6)`: `g = 3`, step `(1, 2)`. Count of `(1, 2)`: 2.
- `(1, 2)`: `g = 1`, step `(1, 2)`. Count of `(1, 2)`: 3.
- `(0, 5)`: `g = gcd(0, 5) = 5`, step `(0, 1)`. Count: 1.
- `(0, -3)`: `g = 3`, step `(0, -1)`. Count: 1.
- `(-2, -4)`: `g = 2`, step `(-1, -2)`. Count of `(-1, -2)`: 2.

The largest count is 3.

Observations:

- **The smallest step names the ray.** If `(x, y) = t · (a, b)` with `t > 0`, dividing both by their gcd gives the same coprime pair. If `t < 0`, the pairs differ in both signs.
- **The gcd is always positive.** `g = gcd(|x|, |y|)` is at least 1 because `(x, y) ≠ (0, 0)`. Dividing by a positive number keeps both signs, which is exactly what keeps the 2 sides apart.
- **`gcd(0, k) = k`.** A stall on an axis, like `(0, -3)`, becomes `(0, -1)`: no special case is needed.
- **Integers only.** Every step of the key is exact integer arithmetic, so no 2 different rays can collide by rounding.

**How the gcd is computed.** Euclid's rule: `gcd(a, b) = gcd(b, a mod b)`, and `gcd(a, 0) = a`, all on non-negative numbers. For the stall `(6, 9)`: `gcd(6, 9) = gcd(9, 6) = gcd(6, 3) = gcd(3, 0) = 3`, so the step is `(2, 3)`. For `(0, -3)` we take `gcd(0, 3) = gcd(3, 0) = 3`, and the step is `(0, -1)`. Why is it fast? After 2 rounds the larger number has at least halved, so even for numbers near `10^9` it takes at most about 60 rounds; the true worst case, 2 neighbouring Fibonacci numbers, takes about 45. Rounds like these are cheap, so `10^5` gcds cost a few million simple steps.

**A wrong turn first.** The first idea for "same direction" is the slope `y / x`. Store it in a `double` and count. On Example 1, `(2, 4)` and `(-2, -4)` both have slope 2, so they are counted together. **But this gives the wrong answer!** It prints 5. A slope describes a line, and a line has 2 sides. And `(0, 5)` has `x = 0`, so `y / x` divides by zero. Someone then switches to the angle `atan2(y, x)`, which does keep the 2 sides apart and handles `x = 0`. On Example 4 it fails anyway: the 2 angles differ by `10^-18`, far below what a `double` (about 16 significant digits) can show, so they become the same key and it prints 2. **Lesson: when a key must be exact, build it from integers. Floating-point numbers round, and rounding merges different things.**

**A second wrong turn.** The chapter lesson normalised a slope by its gcd **and by its sign**, so that `(dx, dy)` and `(-dx, -dy)` matched. Copying that step here makes `(1, 2)` and `(-1, -2)` the same key. On Example 1 it prints 5. **But this gives the wrong answer!** That sign rule was for lines, where both directions are the same thing. **Lesson: a sign fix answers "same line?". For "same ray?" leave the signs alone.**

### Brute force

The plain way compares stalls directly, with no keys at all. Stall `j` is on the ray through stall `i` exactly when:

- the 2 points are on 1 line through the origin: the cross product `x[i] · y[j] - y[i] · x[j]` is 0, and
- they are on the same side: the dot product `x[i] · x[j] + y[i] · y[j]` is positive.

```
best = 0
for i in 0..n-1:
    c = 0
    for j in 0..n-1:
        if cross(i, j) == 0 and dot(i, j) > 0: c += 1
    best = max(best, c)
print best
```

It is clearly correct, and it uses only exact integer arithmetic. Each product is up to `10^18` in size, and the difference up to `2 · 10^18`, which still fits in a signed 64-bit integer (up to about `9.2 · 10^18`).

How slow is it? `n²` pairs: for `n = 10^5`, that is `10^10` checks. A C++ loop does maybe `10^9` simple checks per second, so this takes 10 seconds or more against a 1 second limit. In our tests it runs past 20 seconds. It is a fine checker for a few hundred stalls.

Where is the waste? Each stall is compared with every other stall to find "its group". But the group of a stall can be **named** from the stall alone, with the gcd step. Once every stall carries its group name, counting the groups is 1 pass with a hash map.

### Optimal

For each stall:

1. `g = gcd(|x|, |y|)`. It is at least 1.
2. `dx = x / g`, `dy = y / g`. The division is exact, and the signs of `x` and `y` stay.
3. Add 1 to the count of the key `(dx, dy)` and update the best.

How do we store the key `(dx, dy)` in a hash map?

- In Python, a tuple `(dx, dy)` is a fine key.
- In C++, `unordered_map` has no hash for `pair` out of the box. Either use `map<pair<long long, long long>, int>` (O(log n) per step, still fast here) or **pack** the pair into 1 64-bit number.
- In Java, either a `record Dir(long dx, long dy)` (it gets `equals` and `hashCode` for free) or the same packed `long`.

**Packing.** `dx` and `dy` lie in `-10^9..10^9`. Shift both up by `OFF = 10^9`, so they lie in `0..2 · 10^9`. Then use the base `W = 2 · 10^9 + 1`, one more than the largest shifted value:

```
key = (dx + OFF) * W + (dy + OFF)
```

Different pairs always give different keys, because the second part is always smaller than `W`, exactly like 2 digits in base `W`. The largest key is `2 · 10^9 · (2 · 10^9 + 1) + 2 · 10^9`, about `4 · 10^18`, which fits in a signed 64-bit integer.

The base matters. If you write `dx * 1000000000 + dy`, the second part ranges over `2 · 10^9 + 1` values, more than the base, and keys collide: `(1, 999999999)` and `(2, -1)` both give `1999999999`. Those are 2 very different rays.

Let's walk Example 3 with the packed key, `OFF = 10^9`, `W = 2 · 10^9 + 1`:

| stall | g | step | key (shifted step) | count |
|---|---|---|---|---|
| (4, 6) | 2 | (2, 3) | (1000000002, 1000000003) | 1 |
| (2, 3) | 1 | (2, 3) | (1000000002, 1000000003) | 2 |
| (6, 9) | 3 | (2, 3) | (1000000002, 1000000003) | 3 |
| (-2, 3) | 1 | (-2, 3) | (999999998, 1000000003) | 1 |

The best is 3.

**C++.**

```cpp
const long long OFF = 1000000000LL, W = 2000000001LL;
unordered_map<long long, int> cnt;
int best = 0;
for (int i = 0; i < n; i++) {
    long long x, y;
    cin >> x >> y;
    long long g = std::gcd(llabs(x), llabs(y));
    long long dx = x / g, dy = y / g;
    long long key = (dx + OFF) * W + (dy + OFF);
    int now = ++cnt[key];
    best = max(best, now);
}
```

`std::gcd` (C++17, in `<numeric>`) is given the absolute values, so `g` is positive. `llabs` is the `long long` version of `abs`. Everything is `long long`, so `(dx + OFF) * W` never overflows.

**Java.**

```java
static long gcdAbs(long a, long b) {
    a = Math.abs(a);
    b = Math.abs(b);
    while (b != 0) {
        long t = a % b;
        a = b;
        b = t;
    }
    return a;
}
// for each stall (x, y):
long g = gcdAbs(x, y);
long dx = x / g, dy = y / g;
long key = (dx + OFF) * W + (dy + OFF);
int now = cnt.merge(key, 1, Integer::sum);
best = Math.max(best, now);
```

`cnt.merge(key, 1, Integer::sum)` adds 1 (or puts 1 for a new key) and returns the new count. The `Math.abs` calls are not decoration. A gcd written as `gcd(b, a % b)` on signed numbers returns a **negative** value for some inputs, because Java's `%` keeps the sign of the left side. For example `gcd(0, -5)` returns `-5`, and `(0, -5)` divided by `-5` is `(0, 1)`, the opposite ray. Worse, for any stall, the signed version gives `gcd(-x, -y) = -gcd(x, y)`, so `(x, y)` and `(-x, -y)` always get the same step: the signed gcd quietly turns the ray key into a line key. In Python `math.gcd` always returns a non-negative value, so this trap does not appear there.

**Why is it correct?** If 2 stalls are on 1 ray, one is `t` times the other with `t > 0`, so they reduce to the same coprime step with the same signs, and they share a key. If they are on different rays, either they are not on 1 line (their coprime steps differ) or they are on opposite sides (their steps differ in sign). Either way the keys differ, since the packing is 1-to-1. So the counts are exactly the numbers of stalls per ray, and the largest count is the answer.

**Why is the reduced step unique?** Suppose 2 stalls `(x, y)` and `(x', y')` are on 1 ray, so `(x', y') = t · (x, y)` with `t > 0`. Here `t` need not be a whole number: `(3, 6)` is `1.5` times `(2, 4)`. Write the 2 steps as `(a, b)` and `(a', b')`; both are coprime pairs with the stall a whole positive multiple of them. Then `(a', b')` is a positive multiple of `(a, b)`, say `s · (a, b)`, and `s = a' / a` (or `b' / b` when `a = 0`) is a fraction `p / q` in lowest terms. Because `a'` and `b'` are whole numbers, `q` divides both `a` and `b`, so `q = 1`. Because `a'` and `b'` have no common factor, `p` must be 1 too. So `s = 1` and the 2 steps are equal. That is the whole reason the gcd works: every ray has exactly 1 coprime step, and the gcd finds it.

**The `record` way in Java.** Instead of packing, you can write `record Dir(long dx, long dy) {}` and use a `HashMap<Dir, Integer>`. A record gets `equals` and `hashCode` from its fields, so 2 `Dir` objects with the same numbers are the same key. It is a little slower than a packed `long` (1 more object per stall), but it cannot overflow and it reads like the idea. In C++ the matching choice is `map<pair<long long, long long>, int>`, which costs O(log n) per step and is still far inside the limit for `10^5` stalls.

**The sorting way.** Again sorting is an alternative: compute every step, sort the `n` pairs, and find the longest block of equal pairs. That is O(n log n). The C reference does this, because C has no hash map. For counting groups, sorting and hashing are both fine; hashing wins when the pairs arrive one by one and you need the count at each moment.

## Writing The Solution

Sanity checks first:

- Is the gcd taken of the absolute values, so it is positive?
- Are the signs of `x` and `y` kept (no sign fix)?
- Is the key exact (integers, not `double`), and is the packing base bigger than the range of `dy + OFF`?
- Is everything that touches the key 64-bit?
- Do repeated points add to the count?
- Is the answer at least 1 for 1 stall?

**About the input size.** Up to `10^5` lines of 2 numbers each. C++ uses `ios::sync_with_stdio(false)` and `cin.tie(nullptr)`; Java uses the small `In` class. A boxed `HashMap<Long, Integer>` with `10^5` entries is comfortable within 2 seconds.

**Test it against the brute force.** A stress test with up to 8 random stalls and coordinates in `-3..3` finds the line-versus-ray bug and the signed-gcd bug within a few tries, because opposite points are common in a range that small. It cannot find the `double` bug or the small-base bug, because those need coordinates near `10^9`. That is why the hidden tests include stalls at `(t, t - 1)` for `t` near `10^9`, and pairs like `(1, 999999999 - j)` and `(2, -1 - j)`.

[[code-tabs]]

The C++, Java, Python and JavaScript versions use a hash map. JavaScript numbers are exact only up to `2^53`, about `9 · 10^15`, and the packed key reaches `4 · 10^18`, so the JavaScript version uses the string `"dx,dy"` as the key instead. The C version reduces every stall to its step, sorts the steps, and counts the longest block of equal steps.

## Testing / Reflection

Let's run the code on Sample 1 and watch each stall turn into its step, and the count of its ray grow.

[[visual:searchlight-dry-run]]

The step `(1, 2)` reaches 3, the step `(-1, -2)` reaches 2, and the 2 axis stalls get `(0, 1)` and `(0, -1)`. The answer is 3.

**Time complexity:** O(n log C), where `C = 10^9` is the largest coordinate. Each stall needs 1 gcd, which takes O(log C) steps (about 45 at most for numbers up to `10^9`), and 1 hash map update in O(1) on average. For `n = 10^5` that is a few million simple steps, against `10^10` for the brute force.

**Space complexity:** O(n) for the hash map, which has at most 1 entry per stall.

Interesting observations:

- **A normalised key turns a geometry question into a counting question.** Once each stall carries the name of its ray, nothing about angles or distances is left.
- **gcd and sign are 2 separate choices.** The gcd removes the distance. A sign rule, if you add one, merges opposite directions. Lines need both; rays need only the gcd.
- **Exact keys must be integer keys.** Slopes and angles in `double` work on small tests and fail on large coordinates, which is the worst kind of bug.
- **A packing base must exceed the range of the low part.** Shift to make the low part non-negative, then use a base 1 bigger than its maximum.
- **Repeats are free.** A hash count handles stalls at the same point with no extra code.

How we tested it:

- The brute force, with exact cross and dot products, checked every small test.
- Stalls on opposite rays, many of them on 1 line, catch the sign-fixed key.
- Stalls on the 4 half-axes and mixed-sign pairs like `(4, -6)` catch the signed gcd.
- Stalls at `(t, t - 1)` for `t` near `10^9` catch the `atan2` key.
- Pairs `(1, 999999999 - j)` and `(2, -1 - j)`, several stalls each, catch the base `10^9` packing.
- `10^5` stalls with many rays catch the O(n²) pair check.
- All `10^5` stalls at 1 point give the largest answer.

Common mistakes:

- Normalising the sign, so the key describes a line, not a ray.
- A gcd of signed values that can come out negative.
- Slopes or angles in `double`, and dividing by `x` when `x = 0`.
- Packing with a base that is smaller than the range of the second part.
- Removing repeated points before counting.

Related problems in this chapter: `distinct-directions-between-posts` (directions between pairs of posts, where opposite directions **are** the same, so the sign fix is needed), `distinct-cells-on-walk` (a pair key for a grid cell) and `four-corner-plots` (a set of point keys used to check corners).

Interview follow-ups:

- **What if the tower is at `(px, py)` instead of the origin?** Subtract it first: use `(x - px, y - py)`. The differences can reach `2 · 10^9`, so they need 64 bits and a bigger packing base.
- **What if the beam lights a whole line through the tower?** Add the sign rule: if `dx < 0`, or `dx == 0` and `dy < 0`, negate both. Then opposite rays share a key.
- **What if you want the most points on any line at all, not only through the tower?** Fix each point as the anchor and count the directions to all other points, which is O(n² log C). That is the classic "max points on a line", and it needs both the gcd and the sign rule.
- **What if the coordinates are real numbers, like `(0.5, 1.25)`?** The gcd needs whole numbers. If the input has a fixed number of decimal places, multiply everything by that power of 10 first and you are back to integers. With truly arbitrary reals, you must sort by angle and compare neighbours with a tolerance, and then you have to agree with the interviewer what "on the same ray" means.
- **What if the searchlight lights a sector, every stall within an angle `α` of its aim?** Then exact keys are not enough. Sort the stalls by angle, and slide a window of width `α` around the circle (2 pointers over the sorted list, taken twice for the wrap-around). That is O(n log n).
- **What if a stall can stand at the tower?** It is on every ray. Count such stalls separately and add them to the best ray (and if every stall is at the tower, the answer is `n`).

**Revision card:** key = `(x / g, y / g)`, `g = gcd(|x|, |y|)`, signs kept; count keys in a hash map; answer = largest count; pack as `(dx + 10^9) · (2 · 10^9 + 1) + (dy + 10^9)`; O(n log C); no doubles, no sign fix.

**Before you hash a direction, decide whether opposite directions are the same thing; the gcd removes distance, and only a sign rule merges the 2 sides.**
