## Problem

**Given the weights of `n` mithai boxes, decide if they can stand in a strict wave `b[0] < b[1] > b[2] < b[3] > ...`. If they can, print the shop rule's line: the lighter half on the even places and the heavier half on the odd places, each half heaviest first. If they cannot, print `-1`. The total `n` can be `10^5`.**

```text
Input          Output
2              3 5 1 4 1
5              -1
3 1 4 1 5
3
2 2 1
```

The first shelf becomes `3 5 1 4 1`, and `3 < 5 > 1 < 4 > 1` holds. The second shelf has no wave at all.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** This problem has two parts that feel like one. Part one is a **decision**: does any wave exist? Part two is a **construction**: build one fixed line. The statement promises that the fixed line works whenever any wave works. We will prove that promise ourselves, because the proof is also the reason the code is short.

Let's break the statement into its **key parts**:

- A **wave** means: every even place (0, 2, 4, ...) is a **valley**, lighter than its neighbours, and every odd place is a **peak**, heavier than its neighbours.
- The signs are **strict**. Two equal weights side by side always break the wave.
- The **shop rule** is exact: sort the weights, the `⌈n / 2⌉` lightest go to the valleys, the rest to the peaks, and inside each group the heaviest goes first.
- If no wave exists, print **`-1`**.
- One box is a wave on its own.

Before any logic, let's write the shape of the functions we will fill in:

```cpp
void quickSort3(vector<long long>& a, int lo, int hi) {
    // sort a[lo..hi]: random pivot, split into < v, == v, > v
}

vector<long long> waveOrder(vector<long long> a) {
    // sort, build the shop rule's line, check it
    // return the line, or {} if it is not a wave
}
```

We don't know every line yet. But the names already say the plan: sort, build, check.

### Questions about the input

- Can two boxes have the same weight? **Yes**, and that is the whole difficulty.
- Can all boxes have the same weight? **Yes.** Then the answer is `-1` for `n ≥ 2`.
- Can the weights arrive already sorted? **Yes**, also reversed, and rising then falling.
- How big is a weight? **Up to `10^9`**: it fits in a 32-bit `int`.
- How many boxes in total? **Up to `10^5`** over all shelves.

### Questions about the method

- Do we need the line that the shop rule gives, or any wave? **The shop rule's line**, exactly. The checker compares the output character by character.
- Can we just build the line and check it? **Yes**, if we know that a broken shop line means no wave exists. That is the promise in the statement, and we will prove it.
- Must we write our own sort? The statement asks for a quick sort with a random pivot and a three-way split, and allows the library sort. **The point is the hidden tests**: sorted, reversed and equal weights break a careless quick sort.

### Questions about the output

- What do we print for a shelf with no wave? **`-1`.**
- What do we print for one box? **Its weight.**
- How long is the output? Up to `10^5` numbers, one line per shelf.

> **Note:** "Print exactly this one answer, out of many valid ones" is how a problem with many answers can still be checked by plain comparison. The fixed rule is not a hint about the best method; it only makes the answer unique.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
weights 1 2 2 3   ->  2 3 1 2
```

**Why this example?** The middle weight 2 appears twice out of 4. The shop rule puts one 2 at the **left end** of the valleys and the other 2 at the **right end** of the peaks, so the two 2s end up far apart. A careless line such as `1 2 2 3` puts them side by side.

```text
weights 2 2 2 1 3   ->  -1
```

**Why this example?** Three 2s among 5 boxes. Three equal boxes that never touch need places 0, 2 and 4: all valleys. But then the box 1 sits on a peak next to a 2, and a peak must be heavier. No wave exists, though no weight appears more than `⌈5 / 2⌉ = 3` times.

```text
weights 1 1 1 2 3   ->  1 3 1 2 1
```

**Why this example?** Again three equal boxes among 5, again they fill places 0, 2 and 4. This time they are the **lightest** boxes, so every peak is heavier, and the wave works. The same count gives two different answers, depending on which weight repeats.

Let's take the first shelf of the first sample, `3 1 4 1 5`, as our main example. It has a repeated weight, an odd `n`, and it is small enough to check by hand.

Sort it: `s = 1 1 3 4 5`. Here `n = 5` and `m = ⌈5 / 2⌉ = 3`, so the lighter half is `s[0..2] = 1 1 3` and the heavier half is `s[3..4] = 4 5`. Now fill the places, starting from index 0:

```text
place 0 (valley): heaviest of the lighter half left   s[2] = 3
place 1 (peak):   heaviest of the heavier half left   s[4] = 5
place 2 (valley): next of the lighter half            s[1] = 1
place 3 (peak):   next of the heavier half            s[3] = 4
place 4 (valley): last of the lighter half            s[0] = 1
line: 3 5 1 4 1
check: 3 < 5 yes, 5 > 1 yes, 1 < 4 yes, 4 > 1 yes  -> a wave
```

Now the second shelf, `2 2 1`. Sorted it is `1 2 2`, `m = 2`, the lighter half is `1 2`, the heavier half is `2`.

```text
place 0 (valley): s[1] = 2
place 1 (peak):   s[2] = 2
place 2 (valley): s[0] = 1
line: 2 2 1
check: 2 < 2 no  -> not a wave, print -1
```

Some observations:

- **Every valley is lighter than both its neighbours, every peak heavier.** So, roughly, valleys should hold light boxes and peaks heavy boxes. Splitting the sorted weights into halves is natural.
- **The only danger is equal weights.** With all weights different, any split into a lighter and a heavier half works, because every light box is strictly lighter than every heavy box.
- **The copies of the middle weight are the problem.** They can sit in both halves, and if a copy in a valley meets a copy on a peak, the wave breaks.

### Brute force

The first idea follows the definition: try every line of the boxes and look for a wave.

```python
def any_wave(cnt, prev, pos, left):
    if left == 0:
        return True
    for v in list(cnt):
        if cnt[v] == 0:
            continue
        if pos > 0 and not (prev < v if pos % 2 == 1 else prev > v):
            continue
        cnt[v] -= 1
        found = any_wave(cnt, v, pos + 1, left - 1)
        cnt[v] += 1
        if found:
            return True
    return False
```

This backtracking places one box at a time, tries each distinct weight that is still left, and cuts a branch as soon as the new box breaks the sign at its place. If any full line survives, a wave exists, and we then print the shop rule's line. It is correct. But in the worst case it looks at about `n!` lines: for 8 boxes that is 40320, for 20 boxes about `2.4 · 10^18`. For `10^5` boxes it would never finish.

Keep it anyway. It is the referee: on small random shelves, the fast solution must print exactly what the brute force prints. Our tests were made that way.

What would be better? The complexity boxes:

- **`O(n log n)`**: sorting. The shop rule itself talks about sorted weights, so this box is the natural one.
- **`O(n)`**: one pass with counting. That can answer "is there a wave?" (we will see how), but not "print the sorted halves in order".
- Anything slower than `O(n log n)` is wasted on `10^5` boxes.

### Optimal

The plan is simple: sort, build the shop rule's line, check every neighbour pair, print the line or `-1`. Two questions remain. Why is a broken shop line proof that no wave exists? And how do we sort safely when the hidden tests attack quick sort?

**Part 1: what the shop line compares.** Let `s` be the sorted weights, `m = ⌈n / 2⌉`. The rule gives

```text
b[2i]     = s[m - 1 - i]     (valleys: the lighter half, heaviest first)
b[2i + 1] = s[n - 1 - i]     (peaks: the heavier half, heaviest first)
```

The wave needs two kinds of checks:

- `b[2i] < b[2i + 1]`, that is `s[m − 1 − i] < s[n − 1 − i]`. The two sorted indices are `n − m = ⌊n / 2⌋` apart.
- `b[2i + 1] > b[2i + 2]`, that is `s[n − 1 − i] > s[m − 2 − i]`. These indices are `⌊n / 2⌋ + 1` apart.

Here is the key fact about a sorted list: `s[j] < s[j + g]` fails only when `s[j] = s[j + g]`, and then every item between them is equal too. So one weight fills `g + 1` places of `s` in a row. Both gaps are at least `⌊n / 2⌋`, so:

**If no weight appears more than `⌊n / 2⌋` times, every check passes, and the shop line is a wave.**

**Part 2: when a weight appears more often.** Now we show that in this case no wave exists at all, except one special case where the shop line still works.

- Equal boxes can never be neighbours. In `n` places, at most `⌈n / 2⌉` boxes can avoid each other (every second place). So a weight that appears more than `⌈n / 2⌉` times makes any wave impossible.
- If `n` is even, `⌈n / 2⌉ = ⌊n / 2⌋`, so we are done: more than `n / 2` copies means `-1`.
- If `n` is odd, say `n = 2k + 1`, there is one gap: a weight with exactly `k + 1` copies. `k + 1` boxes that never touch in `2k + 1` places must take **exactly** the places 0, 2, 4, ..., `2k`: all the valleys. A valley must be lighter than its neighbours, so every other box must be heavier. That works only if the repeated weight is the **lightest** weight. If it is, the shop rule puts exactly these `k + 1` copies into the lighter half (they are the `k + 1` smallest), all on the valleys, and every peak is heavier: a wave. If it is not the lightest, no wave exists.

Put together, the exact condition is:

```text
a wave exists  <=>  every weight appears at most floor(n / 2) times,
                    or n is odd and the lightest weight appears (n + 1) / 2 times
```

And in every case where a wave exists, the shop line is one. So **build the shop line and check it**: if the check fails, `-1` is correct. We do not even need the counting rule in the code. The check is simpler and cannot be wrong.

> **Note:** The counting rule is still worth knowing. It answers the yes or no question in `O(n)` with a hash map, without sorting. It is also exactly what the two wrong solutions get wrong, as we will see.

Why does the shop rule take each half **heaviest first**? Look at the copies of the middle weight `v`. Some may sit at the end of the lighter half, some at the start of the heavier half. Heaviest first puts the lighter half's copies of `v` at the **left** end of the line (place 0, 2, ...) and the heavier half's copies of `v` at the **right** end (the last peaks). The two groups are pushed to opposite ends, so they meet only if there are so many copies that they fill the line. That is exactly the count bound above.

**Part 3: sorting safely.** The hidden tests include `10^5` weights that are already sorted, reversed, rising then falling, and all equal. These are the inputs the lesson warned about.

Count the work of a quick sort that always takes the **first item** as the pivot, on sorted weights. The pivot is the smallest item of its range, so the partition puts nothing on the left and everything else on the right. Each call peels off one item:

```text
call 1: range of 100000 items, 99999 comparisons, pivot lands at 0
call 2: range of 99999 items,  99998 comparisons, pivot lands at 1
call 3: range of 99998 items,  99997 comparisons, pivot lands at 2
...
total: 99999 + 99998 + ... + 1 = 4999950000 comparisons, 100000 calls deep
```

About `5 · 10^9` comparisons: several seconds in C++. And 100000 nested calls are close to the stack limit. A reversed list is just as bad: the first item is the largest. All-equal weights are bad too, because a two-way partition sends every equal item to one side.

A **random pivot** fixes sorted and reversed input: no input is bad for a random choice. A **three-way split** fixes equal weights: the pass moves every item equal to the pivot into a middle block, and that block is never touched again. We counted it on `10^5` items:

```text
input              first-item pivot           random pivot, three-way split
random             about 2 * 10^6             about 2.2 * 10^6 comparisons
sorted             4999950000                 about 2.1 * 10^6
all equal          4999950000                 100000 (one pass, done)
```

The three-way split works like the Dutch national flag pass from the lesson. Three pointers keep this rule true before every step:

```text
a[lo..lt-1]  < v      a[lt..i-1] == v      a[i..gt] not seen yet      a[gt+1..hi] > v
```

Look at `a[i]`. If it is smaller than `v`, swap it into the small zone and move `lt` and `i` on. If it is bigger, swap it with `a[gt]` and move `gt` back, but do **not** move `i`: the item that came from `gt` has not been seen yet. If it is equal, just move `i` on. When `i` passes `gt`, the range is split into three blocks, and only the outer two need sorting.

Then **recurse into the smaller side** and loop on the bigger one. Each recursive call gets at most half of its parent's range, so the stack depth is at most about `log2(10^5) ≈ 17`, whatever the random choices do.

Pseudocode:

```text
quickSort3(a, lo, hi):
    while lo < hi:
        v = a[random index in lo..hi]
        three-way pass: a[lo..lt-1] < v, a[lt..gt] == v, a[gt+1..hi] > v
        if the left block is smaller:
            quickSort3(a, lo, lt - 1);  lo = gt + 1
        else:
            quickSort3(a, gt + 1, hi);  hi = lt - 1

waveOrder(a):
    s = sorted copy of a;  m = (n + 1) / 2
    for i in 0 .. n-1:
        b[i] = s[m - 1 - i/2] if i is even, else s[n - 1 - i/2]
    if some neighbour pair breaks the wave: return empty
    return b
```

Let's run the three-way pass once, on the second sample's first shelf, `1 1 2 1 3`, with pivot `v = 1`:

```text
start: lt = 0, i = 0, gt = 4     1 1 2 1 3
a[0] = 1 == v: i = 1             1 1 2 1 3
a[1] = 1 == v: i = 2             1 1 2 1 3
a[2] = 2 >  v: swap with a[4], gt = 3     1 1 3 1 2
a[2] = 3 >  v: swap with a[3], gt = 2     1 1 1 3 2
i = 2 <= gt = 2: a[2] = 1 == v: i = 3     1 1 1 3 2
i > gt: stop. Blocks: < v empty, == v is a[0..2], > v is a[3..4]
```

Only `3 2` is left to sort, one more call. Then `s = 1 1 1 2 3`, `m = 3`, and the line is `s[2] s[4] s[1] s[3] s[0] = 1 3 1 2 1`. The three 1s are on the valleys and the check passes.

Here are the frames of that sort, the calls going down and coming back. Say the random pivot of the range `3..4` is 3:

```text
quickSort3(0..4)   pivot 1: blocks  < v = 0..-1,  == v = 0..2,  > v = 3..4
  left block (0 items) is smaller: quickSort3(0..-1) returns at once
  loop goes on with lo = 3: range 3..4 holds 3 2
  pivot 3: blocks  < v = 3..3,  == v = 4..4,  > v = 5..4
    right block (0 items) is smaller: quickSort3(5..4) returns at once
    loop goes on with hi = 3: one item, the while loop ends
quickSort3(0..4)   returns: 1 1 1 2 3
```

The stack never held more than two frames. The bigger block is always handled by the loop, not by a new frame.

One more run of the shop rule, with even `n` and the median repeated `n / 2` times: `5 5 5 1 9 9`. Sorted it is `1 5 5 5 9 9`, `m = 3`. The lighter half is `1 5 5`, the heavier half is `5 9 9`.

```text
valleys, heaviest first: 5 5 1      peaks, heaviest first: 9 9 5
line: 5 9 5 9 1 5
check: 5 < 9, 9 > 5, 5 < 9, 9 > 1, 1 < 5  -> a wave
```

**Why this example?** Three copies of 5 among 6 boxes, the most that even `n` allows. The two copies in the lighter half went to places 0 and 2, at the left end. The copy in the heavier half went to the last peak, place 5, at the right end. Between them stand the 9s and the 1, so no two 5s touch.

Now the most tempting wrong turn. A learner fills the halves **lightest first**, from the front:

```text
b[2i]     = s[i]
b[2i + 1] = s[m + i]
```

On `1 2 2 3` that gives `1 2 2 3`, and `2 > 2` fails. The learner prints `-1`, but `2 3 1 2` is a wave. What happened? The last box of the lighter half and the first box of the heavier half are the two copies of the middle weight, and the front order puts them **next to each other**, at places 1 and 2. The peak check now compares indices only `⌈n / 2⌉ − 1` apart, so `n / 2` copies of the median are already enough to break it.

**Lesson: with many equal medians, fill both halves from the heavy end. Reversing pushes the equal copies to opposite ends of the line.**

A second wrong turn is a counting rule from memory. "No two equal neighbours" has the well known limit `⌈n / 2⌉`, so a learner writes: if some weight appears more than `⌈n / 2⌉` times print `-1`, else print the shop line without checking it. On `2 2 2 1 3` that prints `2 3 2 2 1`, which is not a wave. The limit `⌈n / 2⌉` is right for "no equal neighbours", but a wave needs more: the repeated weight must also be the lightest when it fills the valleys.

A third wrong turn overcorrects: "more than `n / 2` copies (integer division) means `-1`". For even `n` this is exactly right. For odd `n` it rejects `1 1 1 2 3`, where the lightest weight fills the valleys and `1 3 1 2 1` works. It even rejects a single box: `n / 2 = 0`, and one copy is more than 0.

**Lesson: when a counting rule has a special case, building the answer and checking it is safer than remembering the rule.**

How deep is the recursion in our references? With the smaller side first, at most about 17 frames for `10^5` boxes. The Python reference uses list comprehensions, `less + equal + more`, and recurses on both sides. With a random pivot its depth is about 40 for `10^5` items, far below the limit.

## Writing The Solution

If the proof and the pseudocode are done, this part is easy. Some sanity checks before we write:

- Is the pivot chosen at random inside `lo..hi`, not always `a[lo]` or `a[hi]`? Yes.
- In the three-way pass, does `i` stay put after a swap with `a[gt]`? Yes, that item is new.
- Does the loop recurse into the **smaller** of the two outer blocks? Yes.
- `m = (n + 1) / 2`, the size of the lighter half. For `n = 1`, `m = 1` and the line is the one box. Yes.
- Valley `i` (even) takes `s[m − 1 − i / 2]`, peak `i` (odd) takes `s[n − 1 − i / 2]`. For `i = 0` and `i = 1` these are the heaviest of each half. Yes.
- The check uses `<` on even `i` and `>` on odd `i`, both strict. Yes.

[[code-tabs]]

Notice that the counting rule from the proof is not in the code at all. The proof tells us that the check is enough; the code only builds and checks.

> **Note:** Java's `Arrays.sort` on an `int[]` is a quick sort too (dual pivot). It is fast on sorted and equal input, but special inputs built against it exist. On judges with open hacking, shuffle the array first, or sort an `Integer[]`: object arrays use a merge-based sort. Our own `quickSort3` with a random pivot has no bad input.

## Testing / Reflection

Let's watch the code on the first sample: the sorted weights, the places filled one by one from both halves, and the check that breaks on the second shelf.

[[visual:wave-dry-run]]

### What is the time complexity?

Sorting with a random-pivot three-way quick sort takes expected **`O(n log n)`** time: about `2 · 10^6` comparisons for `10^5` boxes, for every input shape, sorted and equal included. Building the line and checking it is `O(n)`. The time complexity is **`O(n log n)`** expected, summed over all shelves. The fixed-pivot sort is `O(n^2)` on the anti tests: about `5 · 10^9` comparisons.

```text
total n      first-item pivot, sorted input      random pivot, three-way
1000         499500                               about 10^4
70000        about 2.45 * 10^9                    about 1.4 * 10^6
100000       about 5 * 10^9                       about 2.1 * 10^6
```

### What is the space complexity?

`O(n)` for the sorted copy and the line, plus `O(log n)` stack frames when we recurse into the smaller side.

### Interesting observations

- The whole difficulty is one weight: the **median**. Weights below it go to valleys, weights above it go to peaks, and only its copies can end up on both sides.
- The exact condition has an asymmetry: for odd `n` the **lightest** weight may fill `(n + 1) / 2` places, the heaviest may not. That is because there is one more valley than peaks. If the wave started with a peak (`b[0] > b[1] < ...`), the heaviest weight would get the special case instead.
- "No equal neighbours" and "strict wave" sound alike but have different limits: `⌈n / 2⌉` against `⌊n / 2⌋` plus a special case.
- The yes or no question needs only counts and the minimum, `O(n)` with a hash map. The fixed line needs the halves in order, so sorting cannot be avoided.
- The anti tests are not exotic. Sorted data, reversed data and many equal values are what real shops, schools and railways produce every day.

### Common mistakes

- Filling the halves lightest first: the copies of the median meet in the middle.
- Deciding with `⌈n / 2⌉`: prints a broken line for a repeated middle weight.
- Deciding with `n / 2` for odd `n`: rejects the lightest weight filling the valleys, and even a single box.
- A quick sort with the first or last item as the pivot: `O(n^2)` and `10^5` frames deep on sorted or reversed input.
- A two-way partition with a random pivot: still `O(n^2)` when all weights are equal.
- Using `<=` instead of `<` in the check: a line with equal neighbours is accepted.
- Splitting at `n / 2` instead of `⌈n / 2⌉`: for odd `n` the valleys get one box too few.

Before trusting the fast solution, compare it with the brute force on many small random shelves, with tiny weight ranges like 1 to 4 so that equal weights are common. This **stress test** finds the front-filling bug and both counting bugs in seconds.

### Edge cases our tests check

One box, two equal boxes, two different boxes in the wrong order, a middle weight 3 times out of 5 (no wave), the lightest weight 4 times out of 7 (a wave), exactly `n / 2` copies of the median for even `n`, one copy too many, all weights equal, `10^4` shelves of 7 boxes, and `10^5` weights that are sorted, reversed, rising then falling, and all equal, where a fixed-pivot quick sort runs out of time.

### Interview follow-ups

- "Any wave is fine, can you do it in `O(n)` expected time?" Yes. Find the median with quickselect, then do a three-way pass around it in which index `i` is mapped to the place `(1 + 2i) mod (n | 1)`: the big items fill the peaks from the left, the small items fill the valleys from the right, and the median copies end up between them. It needs care to prove, and the line it gives is not the shop's.
- "What if the wave is not strict, `b[0] ≤ b[1] ≥ b[2] ≤ ...`?" Then a wave always exists: sort and swap each pair `(1, 2)`, `(3, 4)`, ... Even simpler: one pass that swaps `b[i]` and `b[i + 1]` when the sign is wrong.
- "Only answer yes or no?" Count each weight with a hash map, find the minimum, and apply the exact condition: `O(n)`.
- "The wave starts with a peak instead?" Mirror everything: the heavier half goes to the even places, and the special odd case belongs to the heaviest weight.
- "How many waves are there?" That is a counting problem with repeated values, much harder; for small `n` the backtracking brute force can count them.

**Reflection: the answer was sort, split, reverse each half, check. The proof showed that only the copies of the median can collide, that reversing the halves keeps them apart whenever that is possible at all, and that a random pivot with a three-way split is what keeps the sort fast on the sorted, reversed and equal inputs the tests are made of.**
