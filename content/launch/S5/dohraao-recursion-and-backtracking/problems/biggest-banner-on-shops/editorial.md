## Problem

**Shops stand in a row; shop `i` is `w_i` wide and its awning is `h_i` high. Over a stretch of neighbouring shops a banner can be as wide as the stretch and as high as its lowest awning. Find the largest banner area, `min(h) × sum(w)`, over all stretches.**

```text
Input        Output
4            12
2 1 3 1
4 6 1 5
```

Shops 0 and 1 make a banner 3 metres wide and 4 centimetres high: area 12. Taking all four shops gives width 7 but height 1, only 7. Shop 2 is the low one that spoils every stretch that contains it.

## Understand The Problem

Let's not jump to code. This is a revision problem, so it mixes two ideas from the module. One is a recursion that splits a range in half. The other is a careful way to combine the two halves. The statement names neither of them.

> **Note:** When a problem asks for the best **stretch** (a contiguous range) and `n` is `10^5`, the number of stretches, about `n^2 / 2`, is the first thing to compute. `5 · 10^9` stretches cannot be tried one by one, so the plan must avoid looking at each stretch.

Let's break the statement into its **key parts**:

- There are `n` **shops** in a row. Shop `i` has a **width** `w_i` and an **awning height** `h_i`.
- A **stretch** is shops `l..r`, next to each other, with `l ≤ r`. One shop is a stretch too.
- The banner over a stretch is `min(h_l..h_r)` high and `w_l + ... + w_r` wide.
- We want the **largest area** over all stretches.

Before any logic, let's write the shape of the function we will fill in:

```cpp
long long bestArea(int lo, int hi) {
    // return the largest min(h) * sum(w) over all stretches inside shops lo..hi
}
```

We don't know the body yet. But we know the input (two arrays), the output (one number) and its type.

### Questions about the input

- Can `n` be 1? **Yes.** Then the answer is `h_0 × w_0`.
- Can two shops have the same height? **Yes.** That does not change anything special.
- Are the widths all 1? **No.** That is what makes this problem different from a row of equal bars: a wide shop counts more.
- Is a stretch allowed to skip a shop? **No.** It is always shops next to each other.
- Are the shops given in any special order of height? **No.** Heights can rise, fall or jump around; our tests have all three.
- Can a stretch be the whole row? **Yes**, and with all heights equal it is always the best one.

### Questions about the numbers

- How big can an area be? Height up to `10^9`, width up to `10^5 · 10^4 = 10^9`, so the area reaches `10^18`. That fits in a signed 64-bit integer (up to about `9.2 · 10^18`), but not in 32 bits.
- Is the answer ever 0? **No.** Every height and width is at least 1.

### Questions about the output

- One number? **Yes**, the largest area.
- Do we print which stretch? **No.**

> **Note:** In C++ and Java, `long long area = low * width;` is only safe when `low` and `width` are already 64-bit. If both are `int`, the product is computed in `int` first, wraps, and only then is copied. Our second sample, area `29999999970000`, catches that.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at three examples first.

```text
n = 2, w = [1, 1], h = [10, 2]   ->  10
```

**Why this example?** The tall shop alone beats the pair (`2 × 2 = 4`). A solution that always takes the whole row, or that assumes wider is better, prints 4.

```text
n = 4, w = [3, 1, 1, 3], h = [2, 9, 9, 2]   ->  18
```

**Why this example?** The best banner is the two tall shops in the **middle**, `9 × 2 = 18`. If we cut the row into two halves, `[0, 1]` and `[2, 3]`, the best banner lies across the cut. Neither half can see it on its own. It shows that any split must also handle the stretches that cross it.

```text
n = 4, w = [2, 5, 2, 3], h = [4, 7, 5, 1]   ->  36
```

**Why this example?** Shops 1 and 2 make `5 × 7 = 35`. Adding shop 0 on the left (2 metres, awning 4) gives `4 × 9 = 36`, the best. Adding shop 3 on the right instead is tempting, because it is wider (3 metres), but its awning is only 1, and the banner drops to `1 × 10 = 10`. When we grow a stretch, a wide shop is tempting, but its low awning is what matters. This example breaks the idea "grow towards the wider shop".

Some observations:

- **Observation 1:** for a fixed stretch, the area is fixed. The hard part is that there are `n(n + 1) / 2` stretches.
- **Observation 2:** cut the row at the middle, between shop `mid` and shop `mid + 1`. Every stretch is in exactly one of three groups: all in the left half, all in the right half, or **crossing** (it contains both `mid` and `mid + 1`).
- **Observation 3:** the first two groups are the same problem on half the shops. That is a job for recursion. Only the crossing group is new.
- **Observation 4:** a crossing stretch is a piece that ends at `mid` (going left) joined with a piece that starts at `mid + 1` (going right). Its height is the smaller of the two pieces' minimums.

### Brute force

Fix the left end `l`. Move the right end `r` from `l` to `n - 1`, keeping the running minimum height and the running width. Every stretch is checked once, in `O(1)` each.

```python
best = 0
for l in range(n):
    low = h[l]
    width = 0
    for r in range(l, n):
        low = min(low, h[r])
        width += w[r]
        best = max(best, low * width)
```

This is correct and very short. On the first sample it checks 10 stretches. But for `n = 10^5` it checks about `5 · 10^9` stretches. Even at `10^9` simple steps per second that is five seconds in C++, and the limit is one. **Lesson: when every pair `(l, r)` is a candidate, `n = 10^5` rules out checking them one by one.**

### Optimal

Observation 2 gives the shape of a divide and conquer, the same shape as merge sort:

```text
bestArea(lo, hi):
    if lo == hi: return h[lo] * w[lo]           # one shop
    mid = (lo + hi) / 2
    return max(bestArea(lo, mid),               # all in the left half
               bestArea(mid + 1, hi),           # all in the right half
               crossBest(lo, mid, hi))          # crossing the middle
```

Use the leap of faith for the two recursive calls: trust that `bestArea(lo, mid)` returns the best area of the stretches inside `lo..mid`, and the same for the right. Then we only need `crossBest`, the best area among stretches that contain both `mid` and `mid + 1`. If `crossBest` takes `O(hi - lo)` time, the whole algorithm is `O(n log n)`, like merge sort.

**How to find the best crossing stretch in linear time?** Start with the smallest crossing stretch, shops `mid` and `mid + 1`. Then grow it one shop at a time, either to the left or to the right, until it covers `lo..hi`. At every size, compute its area and keep the best. The only question is which side to grow at each step. The rule:

> Grow towards the side whose next shop is **taller**. If one side has no shop left, grow the other side.

```python
def cross_best(h, w, lo, mid, hi):
    i, j = mid, mid + 1
    low = min(h[i], h[j])
    width = w[i] + w[j]
    best = low * width
    while i > lo or j < hi:
        if j < hi and (i == lo or h[j + 1] >= h[i - 1]):
            j += 1
            low = min(low, h[j])
            width += w[j]
        else:
            i -= 1
            low = min(low, h[i])
            width += w[i]
        best = max(best, low * width)
    return best
```

The idea behind the rule: the height of the banner can only go down as it grows, so we want it to go down as **slowly** as possible. The taller next shop lowers it less (or not at all). This greedy looks at only `hi - lo` stretches out of the many crossing ones, so we must prove that it never misses the best.

#### Why the greedy finds the best crossing banner: a proof

Let `W` be a best crossing stretch, with lowest awning `m`. Every shop inside `W` has height at least `m`. Watch the greedy window `G` grow from `{mid, mid + 1}`. At the start, `G` is inside `W` (every crossing stretch contains both middle shops).

**Claim:** as long as `G` does not yet contain all of `W`, every shop the greedy adds has height at least `m`.

Why? Suppose `G` is inside `W` but not equal to it. Then at least one side of `G` still has a shop of `W` next to it, and that shop is at least `m` tall.

- If both sides still have shops of `W` next to them, the greedy adds one of them: height at least `m`.
- If only one side has a shop of `W` next to it, the other side's next shop is outside `W` (or does not exist). If the other side has no shop at all, the greedy must take the `W` side. If it does have one, the greedy takes the taller of the two next shops, and the shop on the `W` side is at least `m`, so whatever it takes is at least `m` tall.

So `G` only gains shops of height `≥ m` until the first moment it contains all of `W`. At that moment, `G` contains `W` (it may also contain some extra shops), its lowest awning is at least `m`, and its width is at least the width of `W` because widths are positive. So the area of `G` at that moment is at least `m × width(W)`, the area of `W`. The greedy records that area, so its best is at least the best crossing area. And everything it records is a real crossing stretch, so it is never more. ∎

Notice the proof uses that widths are **positive**: a bigger window is never narrower. That is why the same greedy works with different widths, not only with equal ones.

#### Hand run from index 0

Let's run the first sample: `w = [2, 1, 3, 1]`, `h = [4, 6, 1, 5]`. The recursion tree, with the value each call returns:

```text
                    bestArea(0, 3) = 12
                  /                    \
        bestArea(0, 1) = 12        bestArea(2, 3) = 5
         /          \               /          \
  bestArea(0,0)=8  bestArea(1,1)=6  bestArea(2,2)=3  bestArea(3,3)=5
```

The frames, in the order they finish:

```text
bestArea(0, 0): one shop, 4 * 2 = 8
bestArea(1, 1): one shop, 6 * 1 = 6
bestArea(0, 1): mid = 0, crossing starts at shops 0..1: min(4, 6) * (2 + 1) = 12
                nothing left to grow; returns max(8, 6, 12) = 12
bestArea(2, 2): one shop, 1 * 3 = 3
bestArea(3, 3): one shop, 5 * 1 = 5
bestArea(2, 3): mid = 2, crossing shops 2..3: min(1, 5) * (3 + 1) = 4
                returns max(3, 5, 4) = 5
bestArea(0, 3): mid = 1, crossing below; returns max(12, 5, 7) = 12
```

The crossing step of the top call, `crossBest(0, 1, 3)`:

```text
start  i=1, j=2   shops 1..2   low = min(6, 1) = 1   width = 4   area 4
next left is h[0] = 4, next right is h[3] = 5: grow right
       i=1, j=3   shops 1..3   low = 1               width = 5   area 5
right side is done: grow left
       i=0, j=3   shops 0..3   low = 1               width = 7   area 7
best crossing = 7
```

The answer is 12, from shops 0..1, which the left half found by itself. Every crossing stretch here contains shop 2 with its awning at 1, so the crossing best is small.

#### Hand run on the middle example

`w = [3, 1, 1, 3]`, `h = [2, 9, 9, 2]`. The halves give `bestArea(0, 1) = max(6, 9, 2 · 4) = 9` and `bestArea(2, 3) = max(9, 6, 8) = 9`. The top crossing step:

```text
start  i=1, j=2   shops 1..2   low = 9   width = 2   area 18
next left h[0] = 2, next right h[3] = 2: equal, grow right
       i=1, j=3   shops 1..3   low = 2   width = 5   area 10
       i=0, j=3   shops 0..3   low = 2   width = 8   area 16
best crossing = 18
```

The answer is `max(9, 9, 18) = 18`. This is the case where the crossing part is the whole point: without it the program prints 9.

#### A bigger crossing step, step by step

Small samples hide how the greedy moves, so let's take eight shops:

```text
shop    0  1  2  3  4  5  6  7
w       1  2  1  3  2  1  1  2
h       3  5  6  4  7  2  8  5
```

The top call has `lo = 0`, `hi = 7`, `mid = 3`. The left half `0..3` returns 24 (shops 1..3, height 4, width 6). The right half `4..7` returns 15 (shops 6..7, height 5, width 3). Now the crossing step:

```text
start  shops 3..4   low = 4   width = 5    area 20
left h[2] = 6, right h[5] = 2: grow left
       shops 2..4   low = 4   width = 6    area 24
left h[1] = 5, right h[5] = 2: grow left
       shops 1..4   low = 4   width = 8    area 32
left h[0] = 3, right h[5] = 2: grow left
       shops 0..4   low = 3   width = 9    area 27
left side done: grow right
       shops 0..5   low = 2   width = 10   area 20
       shops 0..6   low = 2   width = 11   area 22
       shops 0..7   low = 2   width = 13   area 26
best crossing = 32
```

The answer is `max(24, 15, 32) = 32`, from shops 1..4. Look at how the greedy avoided shop 5, whose awning is only 2: it kept growing to the left while the left side was taller, and took shop 5 only when there was nothing else. Out of the `4 · 4 = 16` crossing stretches of this range, the greedy looked at just 7, and the proof tells us that the best of the 16 is among them.

#### How we tested the greedy

A greedy with a proof is good; a greedy with a proof **and** a check is better. While writing this problem we ran the divide and conquer against the brute force on thousands of random rows of 1 to 12 shops, with small widths and heights so that ties and low shops happen often. Every answer matched. We did the same for the "grow towards the wider shop" rule, and a difference showed up quickly: that is how the third example above was found. This is a habit worth copying. When you invent a greedy step, write the slow, obviously correct version too, and let a small random test search for a counterexample before you trust your proof.

#### Wrong turns worth seeing

**Wrong turn 1: grow towards the wider shop.** "Area is height times width, so take more width" sounds natural. In the third example the crossing window starts at shops 1..2 (area 35). The next shop on the right is wider (3 metres against 2), so this rule takes it, and the height crashes to 1. From then on every window contains shop 3, and the stretch 0..2 with area 36 is never built. **Lesson: the greedy must protect the quantity that can only get worse (the minimum height); the width grows anyway.**

**Wrong turn 2: forget the crossing stretches.** `bestArea = max(left, right)` with no crossing step returns the best **single shop**, because every call ends at a single shop. On `[2, 9, 9, 2]` it prints 9. **Lesson: in divide and conquer, the combine step must cover everything the two halves cannot see.**

**Wrong turn 3: split at the lowest shop.** Another natural recursion: the lowest shop `k` in `lo..hi` gives the banner `h_k × (all widths)`; every other good stretch avoids `k`, so recurse on `lo..k-1` and `k+1..hi`. This is correct, but if the heights rise steadily, the lowest shop is always at the left end. Each call removes one shop and scans the rest to find the minimum: `O(n^2)` time, and `n` frames deep, `10^5` frames. Our anti tests with rising and falling heights are exactly that. **Lesson: a split helps only when it cuts the problem into parts of similar size. Splitting at the middle guarantees it.**

**Wrong turn 4: `int` areas.** `low * width` with `int` values wraps as soon as the area passes `2147483647`. The second sample's area is `29999999970000`. **Lesson: multiply in 64 bits, not just store in 64 bits.**

#### The split at the lowest shop, in numbers

Wrong turn 3 deserves a closer look, because it is not a wrong answer; it is a right answer that arrives too late. Take five shops with rising heights, `h = [1, 2, 3, 4, 5]`, all one metre wide. The calls are:

```text
range 0..4: lowest shop 0, banner 1 * 5 = 5, recurse on 1..4
range 1..4: lowest shop 1, banner 2 * 4 = 8, recurse on 2..4
range 2..4: lowest shop 2, banner 3 * 3 = 9, recurse on 3..4
range 3..4: lowest shop 3, banner 4 * 2 = 8, recurse on 4..4
range 4..4: banner 5 * 1 = 5
```

The answer, 9, is right. But each call scanned its whole range to find the lowest shop: `5 + 4 + 3 + 2 + 1` steps, and the calls were nested five deep. For `10^5` rising shops that is about `5 · 10^9` steps and `10^5` frames on the stack, which crashes a C++ program with an 8 MB stack and a Java program on most judges. Splitting at the middle gives the same kind of answer with at most 17 frames and about `1.7 · 10^6` steps. The difference is only **where** we cut.

#### Where the two ideas of the module meet

The recursion part is the leap of faith from the first chapter of the module: we never trace the halves, we trust them. The merge part is the merge sort chapter's lesson, that the work across the middle can be done in one linear pass if we walk it in the right order. In merge sort the right order was "take the smaller head". Here it is "grow towards the taller neighbour". Both are small greedy rules with short proofs, and both make the combine step linear, which is what turns `n^2` into `n log n`.

#### Why is it `O(n log n)`?

Let `T(n)` be the time for `n` shops. The two halves cost `2 T(n / 2)` and the crossing step costs about `n` (it adds each shop of the range at most once). So `T(n) = 2 T(n / 2) + O(n)`. This is the merge sort recurrence. Its recursion tree has `log2 n` levels, and each level does `O(n)` work in total, because the ranges on one level do not overlap. For `n = 10^5` that is about `17` levels and `1.7 · 10^6` steps of the crossing loop. The brute force needs `5 · 10^9`.

```text
level 0:  one range of n shops            work n
level 1:  two ranges of n/2               work n
level 2:  four ranges of n/4              work n
...
level 17: n ranges of 1 shop              work n
```

#### How deep, how much memory?

The depth of the recursion is the number of levels, about `17` for `10^5` shops (`log2 10^5 ≈ 16.6`). That is tiny, so no stack trouble in any language, unlike the split-at-the-lowest-shop idea, which can go `10^5` deep. The memory is the two arrays, `O(n)`, plus `O(log n)` frames.

> **Note:** JavaScript numbers are exact only up to `2^53 ≈ 9 · 10^15`, and our areas reach `10^18`. So the JavaScript reference keeps areas as `BigInt`. Heights, widths and the running sums stay ordinary numbers, because they are far smaller.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is the base case one shop, returning `h[lo] * w[lo]`? Yes.
- Is `mid = (lo + hi) / 2`, and do the halves `lo..mid` and `mid + 1..hi` cover the range with no overlap? Yes.
- Does the crossing step start with **both** `mid` and `mid + 1`? Yes.
- Does it grow towards the **taller** next shop, and take the only side left when one side is done? Yes.
- Is the area computed after **every** growth step, including the first window? Yes.
- Are `low`, `width` and the area 64-bit? Yes.

The Python, C++ and Java references keep `left_best`, `right_best`, `cross` and `res` in named variables, so the dry run can show each combine.

[[code-tabs]]

The C and JavaScript references follow the same plan. JavaScript keeps the areas as `BigInt`, as the note above explains, and checks a rough `Number` value first so that it does not build a `BigInt` for every step.

Notice how short this part is. The real work was in the thinking: the three groups of stretches and the proof of the greedy.

## Testing / Reflection

Let's watch the code on the first sample. The four single shops return their own areas, then each range combines its two halves with its best crossing banner.

[[visual:banner-dry-run]]

### What is the time complexity?

`T(n) = 2 T(n / 2) + O(n)`, so the time complexity is `O(n log n)`: about `1.7 · 10^6` crossing steps for `n = 10^5`. The brute force is `O(n^2)`, about `5 · 10^9` steps.

### What is the space complexity?

`O(n)` for the arrays and `O(log n)` for the recursion, about 17 frames.

### Interesting observations

- The divide and conquer skeleton is the same as merge sort and as counting inversions: solve both halves, then handle what crosses the middle. Only the crossing step changes from problem to problem.
- The crossing step is a **greedy with a proof**. Many greedy ideas sound right and are wrong; the proof here rests on one fact, that the greedy window keeps a height of at least `m` until it covers the best window.
- A wider window is never narrower, because widths are positive. With zero or negative widths the proof would break.
- The answer of the whole row is always one of three kinds of stretches, and every stretch is counted in exactly one call: the call whose middle it crosses (or a single shop at the bottom). That is why no stretch is checked twice and none is missed, even though most of them are never looked at one by one.
- With all widths equal to 1, this is the classic "largest rectangle under bars" problem. The different widths do not change the method at all.
- There is also an `O(n)` method with a stack, which finds for each shop how far it can stretch left and right while staying the lowest. You may meet it in the stacks stage. The divide and conquer here is simpler to prove and fast enough.

### Common mistakes

- Forgetting the crossing stretches.
- Growing towards the wider shop, or always to the right first.
- Starting the crossing window at `mid` alone, which counts non-crossing stretches (harmless but wasteful) and, if the loop is written for two shops, can read out of range.
- `int` areas, or `int` multiplication stored into a `long`.
- Splitting at the lowest shop and hitting `O(n^2)` time and `10^5`-deep recursion on sorted heights.

### Edge cases our tests check

One shop (smallest and largest single area), two shops where one or both win, rising heights, falling heights, a valley (high ends, low middle), all heights equal (the whole row wins), wide low shops between narrow tall ones, a best stretch fully inside one half, a best stretch exactly across the middle, areas of `8 · 10^13` and `29999999970000`, and `10^5` shops with sorted heights.

### Interview follow-ups

- "Also print the best stretch." Return the area together with its `l` and `r` from every call; the crossing step knows `i` and `j` when it records its best.
- "Do it in `O(n)`." Use a monotonic stack: for each shop, find the nearest lower shop on each side; the banner with that shop as the lowest spans the shops between them. Prefix sums of widths give the width in `O(1)`.
- "What if the banner may be at most `H` high?" Use `min(H, lowest awning)` as the height. The proof still works, because `min(H, ·)` keeps the order of heights.
- "The shops form a circle around a roundabout, so shop `n - 1` is next to shop `0`." Then a stretch may wrap around. Double the row (shops `0..n-1` followed by the same shops again) and allow only stretches of at most `n` shops. The crossing step needs one more check, that the window never grows past `n` shops.
- "Every shop owner pays `w_i` rupees per metre and we want the banner with the best area per rupee." That changes the score, and the greedy proof must be checked again from the start. A proof is tied to its score; never reuse a greedy step without re-reading why it worked.
- "Many questions, each on a range of shops `a..b`." Then precomputation helps; the divide and conquer becomes a segment tree that stores, for each node, enough to combine ranges. That is a topic for a later stage.

**Reflection: this problem joined two tools of the module. Divide and conquer split the row like merge sort, so only the stretches across the middle were new, and a greedy with a short proof found the best of those in linear time, for `O(n log n)` in all.**
