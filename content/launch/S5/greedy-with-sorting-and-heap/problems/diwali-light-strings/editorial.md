## Problem

**There are `n` houses at positions `x[i]` on a straight lane and `k` light strings, all of the same length `L`. A string from `p` to `p + L` lights the houses in between, both ends included. Print the smallest whole `L` for which `k` strings can light every house.**

```text
Input      Output
1          9
8 3
12 0 5 9 30 21 17 33
```

Sorted, the houses stand at `0 5 9 12 17 21 30 33`. With `L = 9`, strings from 0 to 9, from 12 to 21 and from 30 to 39 light all eight houses. With `L = 8`, the strings would cover 0 to 8, 9 to 17, 21 to 29 and 30 to 38: four strings, one too many. So the answer is 9.

## Understand The Problem

Let's not jump to code. "Find the smallest value such that something is possible" is a sentence that hides a powerful trick, and it also invites a tempting shortcut that is wrong. If we understand the problem with a system first, we make fewer mistakes later.

> **Note:** In an interview, ask: "if you gave me a candidate answer, could I check it quickly?" When the answer is yes, and a bigger candidate is never worse, you can binary search on the answer. That question is the heart of this problem.

Let's break the statement into its **key parts**:

- Houses stand on a **line**, at positions `x[i]`. Positions can **repeat** and come **unsorted**.
- There are **`k` strings**, all of **one length `L`**.
- A string placed at `p` lights every house with **`p ≤ x ≤ p + L`**. Both ends count.
- We may place the strings **anywhere**; they may **overlap**; we need not use all of them.
- We want the **smallest whole `L`** that lights **every** house.
- `t` lanes, each on its own.

Before any logic, let's write the shape of the function we will fill in:

```python
def shortest_string(pos, k):
    # pos[i]: the position of house i on the lane
    # k:      the number of strings, all of one length
    # return: the smallest whole length L such that k strings of length L light every house
    ...
```

We don't know the body yet. But we know it gets one lane and returns one number.

### Questions about the input

- How many houses? **1 to `10^5`**, and `10^5` over the whole file.
- How many strings? **1 to `n`**. More strings than houses is never needed.
- Are positions sorted? **No.** Can two be equal? **Yes.**
- How big are positions? **0 to `10^9`**.

### Questions about a covering

- Does a string ever need to start somewhere other than at a house? **No.** Sliding a string to the right until its left end touches the first house it lights loses nothing on the left (there is nothing there to light) and can only gain on the right.
- If `L` works, does `L + 1` work? **Yes**: keep the same starts; longer strings light at least the same houses.
- Is there always an answer? **Yes**: with `L = max - min`, one string lights everything.

### Questions about the method

- May we try every way to hang the strings? **Correct, but endless**: a string can start at any of a billion positions.
- May we sort? **Yes.** Positions are just points on a line; their input order means nothing.
- May we try every length? **Correct, but up to `10^9` lengths**, each needing a check over all houses.
- Is there a faster way to find "the first length that works"? **Yes**, if the lengths that work form one unbroken block at the top: then binary search finds the first one in about 30 checks.

### Questions about the output

- At least 0 (when the houses stand on at most `k` different spots), at most `max - min ≤ 10^9`.
- The far end of a string, `p + L`, is at most `10^9 + 10^9 = 2 · 10^9`, which still fits in a 32-bit `int` (the largest is `2147483647`). The references use 64 bits anyway.
- One number per lane.

> **Note:** Questions are short but important; if one answer changes, the solution changes. "If `L` works, `L + 1` works" is the answer that makes a binary search possible.

Now we understand the input and the output. Let's move towards a solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
k = 1:  5 5 5            ->  0
```

**Why this example?** All houses stand at one spot. A single bulb (length 0) lights them all. Our search must be able to answer 0.

```text
k = 1:  0 1000000000     ->  1000000000
```

**Why this example?** The largest answer: one string must reach across the whole lane. Our search range must include `max - min`.

```text
k = 2:  0 1 2 3 4 5 7    ->  3
```

**Why this example?** It breaks the tempting shortcut "cut at the biggest gaps". The biggest gap is between 5 and 7, so the shortcut makes the groups `0..5` and `7`, needing length 5. But `0..3` and `4..7` need only length 3.

```text
k = 2:  10 0 11 1        ->  1
```

**Why this example?** The houses are not sorted in the input. Sorted they are `0 1 10 11`, two pairs one metre apart: length 1. A check that walks the houses in input order gets confused here.

We will use the first sample, `12 0 5 9 30 21 17 33` with `k = 3`, for the hand runs. It is unsorted, the answer is neither 0 nor the full span, and the binary search takes five steps on it, enough to see it move both ways.

Some observations:

- Only the **sorted** positions matter. Sort first.
- A string always lights a **block** of houses that are next to each other in sorted order. So the problem is: cut the sorted row into at most `k` blocks, making the **longest block** (last minus first) as short as possible.
- The answer is **monotone**: if `L` works, so does every bigger `L`.
- Checking one `L` looks easy: start at the leftmost house, cover as far as possible, repeat.

### Brute force

Let's start from index 0, as on paper. The direct way is to try every way of cutting the sorted row into at most `k` blocks. A small table does it. Let `best[g][i]` be **the smallest possible longest block when the first `i` houses are lit by `g` strings**:

```python
for g in range(1, k + 1):
    for i in range(1, n + 1):
        for j in range(i):
            # houses j .. i-1 form the last block
            best[g][i] = min(best[g][i], max(best[g - 1][j], xs[i - 1] - xs[j]))
```

The answer is `best[k][n]` (or the best over `g ≤ k`).

Let's fill a little of it by hand for `0 1 2 3 4 5 7` with `k = 2`. With one string, `best[1][i]` is just the span of the first `i` houses: 0, 1, 2, 3, 4, 5 and 7 for `i = 1 .. 7`. With two strings and all seven houses, the last block can start at any house `j`:

```text
last block 1..7:   max(best[1][1], 7 - 1) = max(0, 6) = 6
last block 2..7:   max(best[1][2], 7 - 2) = max(1, 5) = 5
last block 3..7:   max(best[1][3], 7 - 3) = max(2, 4) = 4
last block 4..7:   max(best[1][4], 7 - 4) = max(3, 3) = 3
last block 5..7:   max(best[1][5], 7 - 5) = max(4, 2) = 4
last block 7:      max(best[1][6], 7 - 7) = max(5, 0) = 5
best[2][7] = 3
```

The best split is `0..3` and `4..7`, length 3, the true answer. Notice the table's row: as the last block shrinks, the first block grows, and the best is where they balance. That balance is what "cut at the biggest gap" ignores.

This is our `solutions/brute.py`. It is correct, and it never uses any greedy idea, which makes it a fair judge. But it costs `O(k · n^2)`: for `n = 10^5` and `k = 10^3` that is `10^13` steps.

Another slow way uses the monotone observation: **try `L = 0, 1, 2, ...`** and check each one, stopping at the first that works. If the check is fast, `O(n)`, the whole thing is `O(answer · n)`. That is fine when the answer is tiny and hopeless when it is `5 · 10^8`. It is our TLE solution, `solutions/wrong-grow-by-one.py`.

Let's look at the **complexity boxes**:

- `O(n log n + n log X)`: sort, then a **binary search** over the length, `X = max - min`, with an `O(n)` check each time. About `30 · n` checks.
- `O(n log n)` alone: a direct formula after sorting. Not likely: the answer depends on how the blocks fall.
- `O(k · n^2)` and `O(answer · n)`: what we have.

> **Note:** Don't decide yet which observation will help; look at all of them. "Monotone" plus "a fast check" together are the recipe for binary search on the answer.

### Optimal

Let's try the most natural shortcut first.

**Wrong turn: "cut the sorted row at the `k - 1` biggest gaps".** It sounds perfect: big gaps are where strings should end. Run it on `0 1 2 3 4 5 7` with `k = 2`: the gaps are `1 1 1 1 1 2`, the biggest is between 5 and 7, so the blocks are `0..5` and `7`, and the longest block needs length 5. **But this is a wrong answer!** The answer is 3. Cutting at the biggest gaps makes the **total** length of the strings as small as possible: here `5 + 0 = 5`, against `3 + 3 = 6` for the best split. But we want the **longest** string to be short, a different goal. The lesson for our toolbox: **check which quantity is being minimised: the sum and the maximum need different methods.**

Why exactly is the biggest-gaps rule right for the **total**? If the sorted row runs from `min` to `max`, the total length of all blocks is `(max - min)` minus the gaps we cut at. To make the total small, cut at the gaps that are **largest**: that is the rule. For the **longest** block, a single big gap does not help much if one side of it is still a long block, as `0..5` shows. The two goals pull in different directions, and the editorial of a problem must start by naming which one it wants.

So let's do it properly, in two parts: a **check** for one length, and a **search** over lengths.

**Part 1: the greedy check.** Fix a length `L`. Walk the sorted houses. The leftmost house must be lit by some string. Place that string so that it **starts exactly at the leftmost house**: it lights everything up to `x[0] + L`. Skip those houses. The next dark house starts the next string. Count the strings.

```text
count = 1, start = first house
for each house v, left to right:
    if v > start + L:
        count = count + 1
        start = v
L works  <=>  count <= k
```

Why is starting at the leftmost dark house never worse? This is an exchange argument. Take any covering that uses as few strings as possible. Its string that lights the leftmost house `x[0]` starts at some `p ≤ x[0]`, so it reaches only up to `p + L ≤ x[0] + L`. Slide it right so that it starts at `x[0]`: there is nothing to its left to lose, and it now reaches `x[0] + L`, at least as far as before. So the covering stays valid with the same number of strings, and its first string is the greedy's first string. Remove the houses it lights and repeat the argument for the rest. So the greedy count is the smallest possible count for this `L`.

**Part 2: the binary search.** The answer lies between `0` and `max - min`. Because longer is never worse, the lengths that work form a block `answer, answer + 1, ..., max - min`. Binary search finds the first one:

```text
lo = 0, hi = max - min
while lo < hi:
    mid = (lo + hi) / 2
    if check(mid) needs <= k strings:  hi = mid
    else:                             lo = mid + 1
return lo
```

When `mid` works, the answer is `mid` or smaller, so `hi = mid` (not `mid - 1`: `mid` itself may be the answer). When `mid` fails, the answer is bigger, so `lo = mid + 1`. The loop ends when `lo = hi`, and that is the answer.

Why does the loop end at exactly the right place? Keep this in mind: **the answer is always inside `[lo, hi]`**. At the start it is, since `hi = max - min` works and `lo = 0` is the smallest possible. When `mid` works, the answer is at most `mid`, so `[lo, mid]` still holds it. When `mid` fails, every length up to `mid` fails too (monotone), so the answer is at least `mid + 1`. Each step shrinks the range and keeps the answer inside; when the range has one value, that value is the answer.

Let's also look closely at the check for the answer itself, `L = 9`, on the sorted sample `0 5 9 12 17 21 30 33`:

```text
house 0:   first string starts at 0, reaches 9
house 5:   5 <= 9, lit
house 9:   9 <= 9, lit (the far end counts)
house 12:  12 > 9, second string starts at 12, reaches 21
house 17:  lit
house 21:  21 <= 21, lit
house 30:  30 > 21, third string starts at 30, reaches 39
house 33:  lit
strings: 3
```

Two houses, 9 and 21, sit exactly on a far end. With `>=` instead of `>` in the check, each would start a new string, and length 9 would look too short.

A **recap**:

1. Sort the positions.
2. Binary search `L` in `[0, max - min]`.
3. For each `L`, count strings greedily: start a new string at the first house past `start + L`.
4. `L` works if the count is at most `k`.

Let's run it by hand on the first sample, from the start. Sorted: `0 5 9 12 17 21 30 33`, `k = 3`, so `lo = 0` and `hi = 33`.

```text
lo 0,  hi 33:  mid 16   strings 0..16, 17..33            -> 2 <= 3, works:  hi = 16
lo 0,  hi 16:  mid 8    strings 0..8, 9..17, 21..29, 30..38  -> 4 > 3, fails:  lo = 9
lo 9,  hi 16:  mid 12   strings 0..12, 17..29, 30..42    -> 3 <= 3, works:  hi = 12
lo 9,  hi 12:  mid 10   strings 0..10, 12..22, 30..40    -> 3 <= 3, works:  hi = 10
lo 9,  hi 10:  mid 9    strings 0..9, 12..21, 30..39     -> 3 <= 3, works:  hi = 9
lo 9,  hi 9:   stop
answer: 9
```

That is 9, the expected output. Look at the check for `mid = 8` in detail: the first string starts at 0 and reaches 8, so the house at 9 is dark and starts the second string, which reaches 17 and lights 12 and 17. The house at 21 starts the third string, reaching 29. The house at 30 is dark again: a fourth string. Too many.

Now the trap `0 1 2 3 4 5 7` with `k = 2`: `lo = 0`, `hi = 7`.

```text
lo 0, hi 7:   mid 3   strings 0..3, 4..7     -> 2, works:  hi = 3
lo 0, hi 3:   mid 1   strings 0..1, 2..3, 4..5, 7..8  -> 4, fails:  lo = 2
lo 2, hi 3:   mid 2   strings 0..2, 3..5, 7..9  -> 3, fails:  lo = 3
answer: 3
```

And `5 5 5` with `k = 1`: `lo = hi = 0` at once, so the loop does not run and the answer is 0. A search that starts at `lo = 1` would print 1 here.

One more run, `4 4 9 9 4 9` with `k = 2`, where the answer is 0. Sorted: `4 4 4 9 9 9`, so `lo = 0` and `hi = 5`.

```text
lo 0, hi 5:   mid 2   strings 4..6, 9..11   -> 2, works:  hi = 2
lo 0, hi 2:   mid 1   strings 4..5, 9..10   -> 2, works:  hi = 1
lo 0, hi 1:   mid 0   strings 4..4, 9..9    -> 2, works:  hi = 0
answer: 0
```

Two bulbs, one over each spot. Every length works here, so the search keeps moving `hi` down until it reaches 0.

**Remaining problem #1: sort first.** The greedy check walks the houses from left to right. On unsorted input, as in `10 0 11 1`, it starts strings in the wrong places: with `L = 0` it starts at 10, treats 0 as "already lit" (0 is not past 10), and so on. Always sort.

**Remaining problem #2: the search bounds.** `lo` starts at **0**, because 0 can be the answer. `hi` starts at `max - min`, which always works.

**Remaining problem #3: `hi = mid`, not `mid - 1`.** A length that works may be exactly the answer. Throwing it away can end the search on a length that is too short.

Here is what `hi = mid - 1` does to the first sample. After 16 works, it sets `hi = 15`; 7 fails, `lo = 8`; 11 works, `hi = 10`; 9 works, `hi = 8`; now `lo = hi = 8`, and it returns 8, a length that needs four strings. The answer 9 was tested, found to work, and thrown away.

**Remaining problem #4: `>` in the check.** A house at exactly `start + L` is lit (both ends count), so a new string starts only when `v > start + L`.

**Remaining problem #5: the middle value.** `mid = (lo + hi) / 2` rounds down, which is what makes `lo = mid + 1` and `hi = mid` always shrink the range. Here `lo + hi` is at most `2 · 10^9`, which fits in an `int`, but in other problems with bigger ranges write `lo + (hi - lo) / 2` to be safe.

## Writing The Solution

If the examples and the pseudocode are done, this part is easy. Some sanity checks before we write:

- Do we **sort** the positions first? Yes.
- Does the search start at **`lo = 0`** and **`hi = max - min`**? Yes.
- Is it **`hi = mid`** when `mid` works, and **`lo = mid + 1`** when it fails? Yes.
- Does the check start a new string only when **`v > start + L`**? Yes.
- Does the check start with **one** string at the first house? Yes.
- Does one house work? Yes: `hi = 0`, the loop does not run, the answer is 0.

[[code-tabs]]

> **Note:** See how short each part is: a loop that counts and a loop that halves. The real work was seeing that the question "smallest `L`" can be turned into "does this `L` work?", and that the answer to that question only flips once, from no to yes, as `L` grows.

> **Note:** The biggest-gaps idea is a classic wrong turn because it is right for a nearby problem. Whenever a shortcut feels too easy, test it against the small table on random tiny lanes. It fails within seconds, and the failing case shows that it optimises the wrong thing.

## Testing / Reflection

Let's watch the binary search on the first sample. Each step tries the middle length, counts the strings it needs, and keeps the half where the answer must be.

[[visual:light-strings-dry-run]]

### What is the time complexity?

Sorting costs `O(n log n)`. The binary search makes about `log2(10^9) ≈ 30` steps, each with an `O(n)` check. The time complexity is `O(n log n + n log X)` per lane, where `X = max - min ≤ 10^9`: about `30 · 10^5 = 3 · 10^6` steps for the largest lane. Trying every length instead could need `10^9 · 10^5` steps.

Why not search smarter, only among the differences `x[j] - x[i]`? There are up to `n^2 / 2` of them, about `5 · 10^9` for `10^5` houses: listing them is already too slow. The plain binary search over the numbers `0 .. max - min` needs no list at all, and 30 checks are cheap.

### What is the space complexity?

The sorted copy of the positions: `O(n)`. The search keeps three numbers.

### Interesting observations

- The greedy here answers a yes/no question, and the binary search turns yes/no answers into the optimum. This "greedy inside a binary search" pairing is the same as the lesson's smallest press speed.
- The check is itself an exchange argument: the first string can always be slid right until it starts at the first house. One sentence of proof, and the whole check follows.
- Minimising the **largest** block and minimising the **total** length are different problems with different tools. For the total, cutting at the biggest gaps is exactly right.
- The binary search does not care how many possible lengths there are: a billion values take only about 30 steps, because each step halves the range.
- The real answer is always one of the differences `x[j] - x[i]`. A cleverer search could try only those, but the plain binary search is already fast enough and much simpler.
- The binary search and the greedy check are independent pieces. The same search works with any check that is monotone, and the same check answers "how many strings for this length?" on its own. Keeping them as two small functions, as the references do, makes each one easy to test.
- On the first sample the search tried 16, 8, 12, 10 and 9. It never tried 11 or 13, and it did not need to: each answer it got ruled out half of the remaining lengths at once.
- The order of houses with equal positions does not matter: they are lit together by any string that reaches their spot.

**How to spot this pattern in a new problem.** Three signs together: the question asks for the **smallest** (or largest) value of something; for a **fixed** value, checking "is it enough?" is much easier than finding the best value; and the answer is **monotone**, so once a value is enough, every bigger one is too. When you see all three, write the check first, test it on a few values by hand, and only then wrap the binary search around it.

### Common mistakes

- **Cutting at the biggest gaps.** Our `even` tests use evenly spaced houses with one slightly bigger gap.
- **Forgetting to sort.** Our edge test `10 0 11 1` and every random test with shuffled houses catch it.
- **Starting the search at 1.** Our `dup` tests often have the answer 0.
- **`hi = mid - 1` after a success.** It can skip the exact answer; the first sample already shows it.
- **`>=` in the check.** A house exactly at the far end is lit; starting a new string for it overcounts.
- **`lo = mid` instead of `lo = mid + 1`.** With `mid = (lo + hi) / 2`, the range `[lo, lo + 1]` gives `mid = lo` again and again: an endless loop.
- **Trying every length.** Correct, but our `big` tests have answers in the hundreds of millions.

### Edge cases our tests check

One house, two houses with one or two strings, all houses at one spot, as many strings as houses, the full span of `10^9` as the answer, houses near `10^9` with one at 0, the biggest-gap trap, unsorted input, two far clusters, many duplicates, and `5000` small lanes in one file.

### Interview follow-ups

- "Print where to hang each string." Run the check once with the answer and record each `start`.
- "The strings may have different lengths, and we want the smallest total length." Then cut at the `k - 1` biggest gaps: exactly the method that was wrong here.
- "The lane is a circle (a ring road)." One simple way is to try each gap as the place where the circle is cut open and run the same search; that is slow for big `n`, and finding something faster is a good discussion question.
- "Positions are real numbers, and we want `L` to 6 decimal places." Binary search on real numbers for a fixed number of steps; the check stays the same.
- "The length `L` is fixed, and we want the fewest strings." That is just the greedy check on its own, without any search: one sort and one pass.
- "Each string may be at most `L` long, and shorter ones are allowed." The same problem: a shorter string never helps, so all strings may as well have length `L`.
- "Houses appear one by one, and after each one we want the new answer." The answer only grows; a smarter structure can update it, but a fresh binary search per query is a fine first answer.

**Reflection links a new idea to an old one: when the question is "the smallest value that makes something possible" and bigger values never hurt, binary search on the value and answer each "is it enough?" with a greedy; it is the lesson's press-speed idea, with a covering check in place of a deadline check.**
