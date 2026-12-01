## Problem

**A walk starts at the crossing `(0, 0)` and makes `n` steps, each `U`, `D`, `L` or `R`, moving 1 crossing up, down, left or right. Count how many different crossings the walk stands on, the start included.**

```
Input:
8
RULDRRUL

Output:
6
```

The walk goes `(0, 0) → (1, 0) → (1, 1) → (0, 1) → (0, 0) → (1, 0) → (2, 0) → (2, 1) → (1, 1)`. That is 9 positions, but `(0, 0)`, `(1, 0)` and `(1, 1)` each appear twice. The different crossings are `(0, 0)`, `(1, 0)`, `(1, 1)`, `(0, 1)`, `(2, 0)` and `(2, 1)`: 6 of them.

## Understand The Problem

Let's not jump to code. Let's first be sure what we are counting.

The walk is a list of **positions**: the start, then 1 new position after each step. So there are `n + 1` positions in all. We want the number of **different** positions in that list.

The details that matter:

- **The start counts.** `(0, 0)` is visited before any step. It is in the answer even if the walk never comes back to it.
- **A step always moves.** There is no "stay" letter, so the position after a step is never the same as the one before it. It can still be the same as an older one.
- **A position is 2 numbers.** `(1, 0)` and `(0, 1)` are different crossings. Whatever we use to remember a position must keep both numbers apart.
- **Coordinates can be negative.** `L` from the start gives `(-1, 0)`.

The shape of the program, before we know the method:

```
read n and s -> walk from (0, 0), remembering every position -> print how many different positions there were
```

So the whole problem is: **how do we remember a set of 2D points, and ask "have I been here before?" fast?**

> **Note:** When the answer is "how many different things", the question underneath is always "is this thing new?". Name the thing first. Here it is a pair `(x, y)`, not a single number, and that one fact drives every choice in the code.

### Questions about the input

- How long is the route? **From 1 to 2 · 10^5 letters.**
- Which letters? **Only `U`, `D`, `L` and `R`.**
- How far can the walk go? **At most `n` crossings from the start in each direction,** so `-2 · 10^5 ≤ x, y ≤ 2 · 10^5`.
- Can it come back to old crossings? **Yes, as often as it likes.**

### Questions about the output

- What do we print? **One integer, the count of different crossings.**
- What is the smallest answer? **2.** The start and the cell after the first step are always different. The walk `LRLRLR` keeps it at 2.
- What is the largest answer? **`n + 1`,** when every step lands on a new crossing, as in a straight line.

The questions are short, but they set the sizes. Coordinates up to 2 · 10^5 in size, positive or negative, are what make a simple grid array a bad idea, as we will see.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** `RULDRRUL` → `6`.

**Why this example?** The walk makes a small square, comes back to the start, and then crosses its own path again at `(1, 0)` and `(1, 1)`. It has both new cells and revisits, and it is short enough to draw on paper.

**Example 2:** `UUUU` → `5`.

**Why this example?** Every step is new: `(0, 1)`, `(0, 2)`, `(0, 3)`, `(0, 4)`. The answer is `n + 1`, and the `+ 1` is the start. A program that forgets the start prints 4.

**Example 3:** `LRLRLR` → `2`.

**Why this example?** The walk only bounces between `(0, 0)` and `(-1, 0)`. 7 positions, 2 different ones. It also has a negative coordinate.

Let's start from index 0 on Example 1, writing each position and asking "seen before?":

- start: `(0, 0)`, new. Seen: 1.
- `R`: `(1, 0)`, new. Seen: 2.
- `U`: `(1, 1)`, new. Seen: 3.
- `L`: `(0, 1)`, new. Seen: 4.
- `D`: `(0, 0)`, **seen before**. Still 4.
- `R`: `(1, 0)`, **seen before**. Still 4.
- `R`: `(2, 0)`, new. Seen: 5.
- `U`: `(2, 1)`, new. Seen: 6.
- `L`: `(1, 1)`, **seen before**. Still 6.

The answer is 6.

Observations:

- **Each step changes 1 coordinate by 1.** Keeping `x` and `y` and updating them is all the walking we need.
- **The only hard part is "seen before?".** We ask it `n` times, so it must be fast.
- **The thing we remember is a pair.** We need a set whose elements are pairs, or a way to turn a pair into 1 number without losing information.
- **The start goes into the set before the first step.**

### Brute force

The plain way keeps a **list** of visited positions. For each new position, scan the list; if it is not there, append it.

```
visited = [(0, 0)]
x = 0, y = 0
for each letter c in s:
    move (x, y) by c
    if (x, y) is not in visited:      // scans the whole list
        append (x, y) to visited
print length of visited
```

This is clearly correct: the list holds each different position exactly once, because we only append what is not there yet.

How slow is it? The scan costs up to the length of the list, which can grow to `n + 1`. On a straight walk every position is new, so the scans cost `1 + 2 + ... + n`, about `n^2 / 2`. For `n = 2 · 10^5` that is **2 · 10^10 comparisons** of pairs. Far too slow. Our `brute.py` uses a slightly smarter trick: write down all `n + 1` positions, sort them, and count positions that differ from the one before. That is O(n log n) and good enough as a checker.

A different "obvious" fix is a 2D boolean array, `visited[x][y]`. Coordinates run from -2 · 10^5 to 2 · 10^5, so we would shift them by 2 · 10^5 and need a grid of about `400001 × 400001`, that is 1.6 · 10^11 boxes. **Even at 1 bit per box, that is 20 GB.** The grid only works when the walk is short.

### Optimal

We want a hash set of pairs. There are two standard ways.

**Way 1: a set of pairs.** In C++, `set<pair<int, int>>` works out of the box, but it is a balanced tree, so each lookup is O(log n). `unordered_set<pair<int, int>>` does not compile without writing your own hash. In Java, a `record Point(int x, int y)` gets a correct `equals` and `hashCode` for free, so `HashSet<Point>` works. In Python, a tuple `(x, y)` can go straight into a `set`.

**Way 2: pack the pair into 1 number.** This is what our C++ and Java programs do. Shift both coordinates so they are never negative: `X = x + OFF` and `Y = y + OFF` with `OFF = 200000`. Now `0 ≤ X, Y ≤ 400000`. Then use

```
key = X * M + Y        with M = 400001
```

Why is this safe? Think of it as writing the pair in base `M`: `X` is the "tens digit" and `Y` the "ones digit". Since `Y < M`, the ones digit never spills into the tens. So 2 different pairs always get 2 different keys, and we can get the pair back with `X = key / M`, `Y = key % M`. **The rule is: `M` must be larger than every possible `Y`.**

How big is the key? `X * M` can be `400000 · 400001`, about **1.6 · 10^11**. That does not fit in a 32-bit `int`, which stops at about 2.1 · 10^9. So the key is a `long long` in C++ and a `long` in Java.

Now each step is: move, compute the key, look it up, insert it if new. 1 hash lookup per step.

Let's walk Example 1 with keys. With `OFF = 200000` and `M = 400001` the keys are long numbers, so let's look at the pairs and trust the packing:

- start `(0, 0)` → inserted. Size 1.
- `(1, 0)`, `(1, 1)`, `(0, 1)` → each new. Size 4.
- `(0, 0)` → its key is already in the set. Size stays 4.
- `(1, 0)` → already there. Size 4.
- `(2, 0)`, `(2, 1)` → new. Size 6.
- `(1, 1)` → already there. Size 6.

We print the size of the set, 6.

**Why is it correct?** The packing gives each crossing its own key, and the same crossing always the same key. A set keeps each key once. We insert the key of every position, the start included. So at the end the set holds exactly 1 key per different crossing, and its size is the answer.

Now the tempting wrong turns.

The first: **a multiplier that is too small**. A learner writes `key = x * 1000 + y`, thinking "1000 is big". It is not larger than every `y`. The cells `(1, 0)` and `(0, 1000)` both get key 1000, so a walk that visits both counts them as 1 cell. **But this gives the wrong answer!** The lesson: the multiplier must beat the whole range of the second coordinate, here more than 4 · 10^5 values once shifted.

The second: **the missing cast in Java**. The line

```java
long key = (x + OFF) * M + (y + OFF);
```

looks 64-bit, because the left side is `long`. But Java computes the right side first, in `int`, since every part of it is an `int`. `(x + OFF) * M` can be 1.6 · 10^11, so it wraps around in 32 bits, and only then is the wrong result widened to `long`. 2 different cells can end up with the same wrapped key. Our tests include a walk that goes right 10737 times and then up 156559 times; the cells `(0, 0)` and `(10737, 156559)` get the same 32-bit key, since their true keys differ by exactly 2^32. The fix is to cast before multiplying: `(long) (x + OFF) * M`.

The third: **forgetting the start**. If the set starts empty and we only insert after each step, `(0, 0)` is missing unless the walk returns to it. Example 2 prints 4 instead of 5.

> **Note:** When you pack 2 numbers into 1 key, check 3 things: no part is negative (shift it), the multiplier is larger than the largest second part, and the product fits in your type. In Java, the cast must sit on a factor, `(long) a * b`, not on the finished product.

**C++: `unordered_set<long long>` with a packed key.**

```cpp
const long long OFF = 200000, M = 400001;
unordered_set<long long> seen;
seen.reserve(2 * (n + 1));
long long x = 0, y = 0;
seen.insert((x + OFF) * M + (y + OFF));
for (int i = 0; i < n; i++) {
    char c = s[i];
    if (c == 'U') y++;
    else if (c == 'D') y--;
    else if (c == 'L') x--;
    else x++;
    seen.insert((x + OFF) * M + (y + OFF));
}
cout << seen.size() << "\n";
```

Since `x`, `y`, `OFF` and `M` are all `long long`, every multiplication is 64-bit. `insert` does nothing when the key is already there, so we can insert every time and read `size()` at the end.

**Java: `HashSet<Long>` with the cast on a factor.**

```java
final int OFF = 200000, M = 400001;
HashSet<Long> seen = new HashSet<>(2 * (n + 1));
int x = 0, y = 0;
seen.add((long) (x + OFF) * M + (y + OFF));
for (int i = 0; i < n; i++) {
    char c = s.charAt(i);
    if (c == 'U') y++;
    else if (c == 'D') y--;
    else if (c == 'L') x--;
    else x++;
    seen.add((long) (x + OFF) * M + (y + OFF));
}
System.out.println(seen.size());
```

`(long) (x + OFF)` turns the first factor into a `long`, so the multiplication and the addition happen in 64 bits. A `record Point(int x, int y)` with `HashSet<Point>` is the other clean choice in Java; it costs a little more memory per cell, but it can never collide.

## Writing The Solution

The sanity checks:

- Is the start `(0, 0)` in the set before the first step?
- Are both coordinates shifted so that the packed parts are never negative?
- Is the multiplier larger than the largest shifted `y`?
- Is the key 64-bit, and in Java, is the cast on a factor?
- Is the answer the size of the set, not `n + 1` minus something?

[[code-tabs]]

Python keeps tuples in a set. C++ and Java pack the pair into a 64-bit key. JavaScript packs it into a plain number: the key stays under 1.7 · 10^11, far inside the exact range of a JavaScript number (2^53). C has no hash set, so it writes the `n + 1` keys into an array, sorts them with `qsort`, and counts the keys that differ from the one before; that is O(n log n). The references also count revisits in `repeats`, only so the dry run can show them; the answer is the size of the set.

## Testing / Reflection

Let's run the code on Example 1 and watch each position either join the set or be found there.

[[visual:walk-cells-dry-run]]

5 positions join the set after the start, and 3 are found already there. The set ends with 6 keys.

**Time complexity:** O(n) on average. Each of the `n` steps does O(1) work to move and 1 hash lookup or insert. With `set<pair<int, int>>` it would be O(n log n), and the C version with sorting is O(n log n) too. Both are fast for 2 · 10^5.

**Space complexity:** O(n) for the set: at most `n + 1` keys.

Interesting observations:

- **A pair can be a key.** Either the language hashes the pair (Python tuple, Java record), or you pack it into 1 number.
- **Packing is base-`M` writing.** Shift to make parts non-negative, pick `M` larger than the second part, and the key is unique and reversible.
- **The danger is in the arithmetic, not the set.** Both wrong answers here have a correct set; the key is what breaks.
- **A grid array is a set too,** but only when the range is small. Range up to 4 · 10^5 in each direction rules it out.
- **"How many different?" is the size of a set.** Insert everything and read the size; no counting by hand.

How we tested it:

- The brute force, sorting all positions, checked every small test.
- Straight walks give the largest answer, `n + 1`, and catch a missing start.
- A walk that bounces `LRLR...` or circles `RULD...` gives tiny answers.
- A walk that climbs columns of height 2000 visits both `(0, 1000)` and `(1, 0)`, which breaks `x * 1000 + y`.
- A walk with 10737 `R` and then 156559 `U` makes the 32-bit key of Java collide.
- Walks of 2 · 10^5 new cells make the list-based check do about 2 · 10^10 comparisons.

Common mistakes:

- Not adding the start.
- A multiplier smaller than the range of the second coordinate.
- Computing the key in 32 bits, or casting after the multiplication in Java.
- Using negative coordinates in a key formula that assumes non-negative ones.
- Keeping visited cells in a list or vector and searching it.
- Trying a 2D boolean array over the full coordinate range.

Related problems in this chapter: `first-revisit-on-walk` (the same walk, but stop at the first crossing seen twice), `longest-consecutive-roll-numbers` (a set of single numbers instead of pairs), and `four-corner-plots` (a set of points used to check the corners of rectangles).

Interview follow-ups:

- **What if the walk is in 3D, with up and down floors?** Pack 3 parts: `key = (X * M + Y) * M + Z`. With `M = 400001` that is about 6.4 · 10^16, still under 9.2 · 10^18, so it fits in 64 bits. In 4D it would not.
- **What if you must report, after each step, how many different cells so far?** Print the set's size after every step; nothing else changes.
- **What if there are 10^6 walkers each with a short walk?** Clear or reuse the set between walkers, and avoid `unordered_set` rehash costs by `reserve` once.
- **What if the steps can be long, like `R 1000000`?** Then a step covers a whole segment of cells, and you need to count the union of segments, which calls for sorting segments per row and column instead of a set of cells.
- **What if the input comes from an attacker who knows your hash function?** A fixed hash can be forced into many collisions. Use a randomised hash, or fall back to `set<pair<int, int>>` with its guaranteed O(log n).

**Revision card:** start the set with `(0, 0)`; move `x`, `y` on each letter; key = `(x + OFF) * M + (y + OFF)` with `M` larger than the shifted range, in 64 bits (`(long)` on a factor in Java); answer = size of the set; O(n) on average.

**A set can hold anything you can turn into a key: make the key unique by choosing the multiplier with care, and make it fit by doing the arithmetic in 64 bits from the first multiplication.**
