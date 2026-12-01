## Problem

**Each of `n` guests is in the hall during `[a, b)`. Two guests meet if their stays share a moment; touching ends (one leaves at minute `x`, the other arrives at minute `x`) do not count. Print the number of pairs that met, then the guest who met the most others (smallest number on a tie) and that count. Up to `8 · 10^4` guests, times up to `10^4`.**

```text
Input          Output
5              5
0 30           1 3
10 20
20 50
50 60
25 55
```

Guest 1 (`[0, 30)`) meets guests 2, 3 and 5. Guest 2 (`[10, 20)`) leaves at minute 20, the very minute guest 3 arrives, so those two only touch. Guest 3 (`[20, 50)`) and guest 4 (`[50, 60)`) also only touch. The counts per guest are `3, 1, 2, 1, 3`, they add up to 10, and every pair was counted from both sides, so there are 5 pairs. Guests 1 and 5 both met 3 people, and the smaller number, 1, is printed.

## Understand The Problem

Let's not jump to code. Counting pairs sounds like "two loops", and the real work here is to find a way to count without looking at every pair.

> **Note:** In an interview, for any "pairs of intervals that overlap" problem, ask three things first: "do touching intervals count?", "do you want ordered or unordered pairs?" and "how large can the count get?". Here the answers are: no, unordered, and more than `2^31`.

Let's break the statement into its **key parts**:

- A stay is **half-open**, `[a, b)`: the guest is there at minute `a` and gone at the moment minute `b` starts.
- Two stays **meet** when they share a moment: `a < d` and `c < b` for stays `[a, b)` and `[c, d)`.
- **Touching is not meeting**: `[10, 20)` and `[20, 50)` never share a moment.
- We count **unordered pairs**: guests 1 and 2 are one pair, not two.
- For each guest we also need **how many others** they met, and we print the largest, with the **smallest guest number** on a tie.
- A guest never "meets" themself.

Before any logic, let's write the shape of the function we will fill in:

```python
def meetings(stays):
    # stays: list of (a, b); guest i (from 0 in code) is in the hall during [a, b)
    # return: (pairs, best_guest, best)
    #   pairs: number of unordered pairs of guests whose stays share a moment
    #   best_guest: the guest number (from 1) who met the most others, smallest on a tie
    #   best: how many others that guest met
    ...
```

We do not know what goes inside yet. But we know the input, the output and the size.

### Questions about the input

- How many guests? **1 to `8 · 10^4`.**
- What times? **Whole minutes from 0 to `10^4`**, with `a < b`.
- Can two guests have the same stay? **Yes.** Then they certainly meet.
- Can a stay be one minute long? **Yes.** `[7, 8)` is a stay of exactly one minute, and it still meets every stay that contains minute 7.
- Are the stays sorted? **No.** They come in the order of the register, and that order decides the guest numbers.

### Questions about the method

- May we check every pair? **It is correct, but slow.** `8 · 10^4` guests make about `3.2 · 10^9` pairs.
- May we sort? **Yes, but carefully.** The guest numbers come from the input order, so we must not lose which stay belongs to which guest. Sorting **copies** of the starts and ends is safe.
- Is it easier to count who **did not** meet a guest? **Yes.** That is the key idea of this problem.
- Does the order in which guests arrive matter for the answer? **No.** Meeting is a property of two stays only. That is why sorting copies cannot change any count.

### Questions about the output

- How big can the pair count be? With all `8 · 10^4` guests in the hall at the same moment, it is `8 · 10^4 · (8 · 10^4 − 1) / 2`, about `3.2 · 10^9`. That is past `2^31 − 1 = 2147483647`, so it needs **64 bits**. The sum of the per-guest counts is twice that, so it needs 64 bits too.
- Can the pair count be 0? **Yes**, for one guest, or when every stay only touches the others.
- What is printed for one guest? The pair count 0, then `1 0`: guest 1 met nobody.

### Turning the story into numbers

Let's draw the first sample on a time line, ten minutes per mark:

```text
minute     0    10   20   30   40   50   60
guest 1    [---------)
guest 2         [----)
guest 3              [--------------)
guest 4                             [----)
guest 5                   [---------------)
```

Read the picture column by column. Around minute 15, guests 1 and 2 are in the hall. Around minute 27, guests 1, 3 and 5. Around minute 52, guests 4 and 5. Every pair that ever stands in the same column is a pair that met: `{1,2}`, `{1,3}`, `{1,5}`, `{3,5}`, `{4,5}`. That is 5 pairs. At minute 20, guest 2 has just left as guest 3 walks in; at minute 50, guest 3 has just left as guest 4 walks in. Those two pairs never share a column.

## Coming Up With The Solution

Let's look at a few small examples first. Each one is chosen to break a wrong idea.

```text
stays [5, 10) [10, 15) [15, 20) [0, 100)   ->  pairs 3, guest 4 met 3
```

**Why this example?** It is the second sample. The first three stays only touch each other, so they meet nobody but guest 4. A solution that treats touching as meeting counts 5 pairs here.

```text
stays [0, 10) [0, 10) [0, 10)              ->  pairs 3, guest 1 met 2
```

**Why this example?** Identical stays all meet each other. It is also a tie of three guests, and the smallest number, 1, must be printed. A solution that keeps the last guest on a tie prints `3 2`.

```text
stays [7, 8)                               ->  pairs 0, guest 1 met 0
```

**Why this example?** One guest, nobody to meet. The best count is 0, and guest 1 is still printed. A solution that starts `best` at 0 and only updates on `>` never sets the best guest and prints guest 0.

```text
80000 stays, all [0, 10000)                ->  pairs 3199960000
```

**Why this example?** The pair count is past `2^31`. In 32-bit arithmetic it wraps around to a negative number or a wrong positive one.

Let's write down what we notice:

- Guest `j` **misses** guest `i` in exactly two ways: `j` left by the time `i` came (`b_j ≤ a_i`), or `j` came when `i` had already left (`a_j ≥ b_i`).
- These two ways **cannot both happen**. If `b_j ≤ a_i`, then `a_j < b_j ≤ a_i < b_i`, so `a_j < b_i`, and the second way is false.
- Guest `i` is never counted in either way against themself: `b_i ≤ a_i` and `a_i ≥ b_i` are both false, because `a_i < b_i`.

So the number of guests that guest `i` met is:

```text
met[i] = (n - 1) - #(guests j with b_j <= a_i) - #(guests j with a_j >= b_i)
```

Counting "how many values in a list are at most `x`" is easy once the list is sorted: a binary search finds the place. Two sorted lists, one of all starts and one of all ends, answer both counts for every guest.

Why is counting the **misses** easier than counting the meetings directly? A meeting needs two conditions at once: `a_j < b_i` **and** `b_j > a_i`. Counting guests that pass two conditions on two different numbers needs a two-dimensional count. A miss needs only **one** condition on **one** number: either the end of `j` is small, or the start of `j` is large. Each of those is a one-dimensional count, and a sorted list does one-dimensional counts with a single binary search. Turning an "and" into an "or" by looking at the complement is a trick that comes back again and again in counting problems.

And the pair count? Each pair `{i, j}` that met is counted once in `met[i]` and once in `met[j]`. So the number of pairs is `(met[0] + met[1] + ... + met[n − 1]) / 2`.

Let's say the whole argument once more in plain words, because it is short enough to remember. For a guest `i`, every other guest falls into exactly one of three boxes: "left before I came" (`b_j ≤ a_i`), "came after I left" (`a_j ≥ b_i`), or "met me". The first two boxes never share a guest, as we showed, and the third box is everything else. So the size of the third box is `n − 1` minus the sizes of the first two. The first box is counted by looking at ends only, the second by looking at starts only. Nothing else is needed.

### Brute force

The first correct idea checks every pair with the overlap test:

```python
def meetings(stays):
    n = len(stays)
    met = [0] * n
    pairs = 0
    for i in range(n):
        for j in range(i + 1, n):
            a, b = stays[i]
            c, d = stays[j]
            if a < d and c < b:          # they share a moment
                met[i] += 1
                met[j] += 1
                pairs += 1
    best = max(met)
    return pairs, met.index(best) + 1, best
```

This is what our `brute.py` does. `met.index(best)` finds the first guest with the largest count, which is the smallest number, as the tie rule wants. For `8 · 10^4` guests the double loop runs about `3.2 · 10^9` times. Even in C++ that takes several seconds, far over the limit.

What is wasted? For guest `i`, we look at every other guest, one by one, and ask "did you leave before I came, or come after I left?". But the answers to those two questions only depend on **how many** ends are `≤ a_i` and **how many** starts are `≥ b_i`, not on which guests they are. A sorted list answers a "how many" question with one binary search.

Could the brute force be saved by sorting the stays by start and stopping the inner loop early? Sort by `a`; for guest `i`, the guests after it in this order start at `a_i` or later, and once one of them starts at `b_i` or later, all the rest do too, so the inner loop can `break`. That helps when stays are short and spread out. But in a crowd, where everyone is in the hall at the middle minute, nobody starts after anyone else leaves, the `break` never fires, and we are back to `3.2 · 10^9` checks. A speed-up that only works on friendly inputs is not a speed-up; our tests include the crowd.

### Optimal

Make two sorted copies: `starts` (all `a`) and `ends` (all `b`). Then for each guest, two binary searches:

```text
starts = sorted(all a)
ends   = sorted(all b)
total = 0, best = -1, best_guest = 0
for i in 0 .. n - 1:
    gone  = number of values in ends   that are <= a_i     # bisect_right(ends, a_i)
    later = number of values in starts that are >= b_i     # n - bisect_left(starts, b_i)
    met   = n - 1 - gone - later
    total += met
    if met > best: best = met, best_guest = i + 1          # strict >: keep the smallest number
pairs = total / 2
```

The two binary searches are where the "touching is not meeting" rule lives, so let's be exact about them.

- `bisect_right(ends, a_i)` is the number of ends **`≤ a_i`**. A guest who left at exactly `a_i` is counted as gone, because they left at the moment guest `i` arrived. That is the touching rule. Using `bisect_left` would count only ends `< a_i`, and the touching guest would wrongly count as met.
- `n − bisect_left(starts, b_i)` is the number of starts **`≥ b_i`**. A guest who arrives at exactly `b_i` is counted as later. Again the touching rule. Using `bisect_right` would count only starts `> b_i`.

Let's run it by hand on the first sample, from index 0:

```text
starts (sorted)  0 10 20 25 50
ends   (sorted)  20 30 50 55 60
```

```text
guest  stay       gone   later   met    total   best (guest)
1      [0, 30)    0      1       3      3       3 (1)
2      [10, 20)   0      3       1      4       3 (1)
3      [20, 50)   1      1       2      6       3 (1)
4      [50, 60)   3      0       1      7       3 (1)
5      [25, 55)   1      0       3      10      3 (1)
```

Let's do guest 4 slowly, because it shows a touching end. Its stay is `[50, 60)`, so we count ends `≤ 50`: those are 20, 30 and 50. The 50 is guest 3, who left at the moment guest 4 came. So `gone = 3`. Starts `≥ 60`: none, `later = 0`. So `met = 4 − 3 − 0 = 1`: only guest 5.

The total is 10, so there are `10 / 2 = 5` pairs. Guest 5 also met 3, but `3 > 3` is false, so the best guest stays 1. Output `5`, then `1 3`, as expected.

Now the second sample, `[5, 10)`, `[10, 15)`, `[15, 20)`, `[0, 100)`:

```text
starts (sorted)  0 5 10 15
ends   (sorted)  10 15 20 100

guest  stay        gone (ends <= a)   later (starts >= b)   met
1      [5, 10)     0                  2  (10, 15)           1
2      [10, 15)    1  (10)            1  (15)               1
3      [15, 20)    2  (10, 15)        0                     1
4      [0, 100)    0                  0                     3
```

The total is 6, so 3 pairs, and guest 4 met 3. Every touching end was counted as "gone" or "later", never as met.

Let's also check the pair count of the first sample with the sweep, so we have a second opinion. Events sorted by time, departures before arrivals at the same minute:

```text
time  event          inside before   pairs added   inside after
0     guest 1 in     0               0             1
10    guest 2 in     1               1             2
20    guest 2 out    -               -             1
20    guest 3 in     1               1             2
25    guest 5 in     2               2             3
30    guest 1 out    -               -             2
50    guest 3 out    -               -             1
50    guest 4 in     1               1             2
55    guest 5 out    -               -             1
60    guest 4 out    -               -             0
                                     total 5
```

Each arrival meets everyone already inside, and nobody inside at that moment is missed, because anyone who arrives later is counted at their own arrival. At minute 20, guest 2 leaves before guest 3 is let in, so that pair is not counted. The sweep agrees: 5 pairs.

A **wrong turn** worth seeing: one could count meetings with the lesson's sweep. Put `+1` at every arrival and `−1` at every departure, sort the events, and when a guest arrives, add the number of guests already in the hall to the pair count. That gives the right pair count, **if** departures at the same minute are processed before arrivals (the end-before-start rule from the lesson). With arrivals first, every touching pair is counted. And the sweep alone does not give the per-guest counts: an arriving guest knows how many were inside, but not how many will come later while they stay. The complement formula gives both numbers at once. The lesson: before you sweep, ask whether the question is about the hall as a whole or about each guest.

## Writing The Solution

If the examples and the pseudocode are done, the code is short. Some sanity checks before we write:

- Are `starts` and `ends` **copies**, sorted, while the original pairs keep their input order? Yes. The guest numbers come from the input order.
- Is the first guest number printed as `i + 1`? Yes. The code counts from 0, the register from 1.
- Is "gone" the count of ends **`≤ a_i`** (upper bound), and "later" the count of starts **`≥ b_i`** (`n −` lower bound)? Yes. Both include the touching case.
- Do we subtract **`n − 1`**, not `n`? Yes. Guest `i` is never in "gone" or "later", so `n − 1` leaves out only themself.
- Is the total a **64-bit** number? Yes: `long long` in C++ and C, `long` in Java. In JavaScript a `Number` is exact up to `2^53`, far more than `6.4 · 10^9`.
- Is the best updated on **strict `>`**, starting from `best = −1`? Yes. Strict keeps the first (smallest) guest on a tie, and `−1` makes sure guest 1 is chosen even when everyone met 0 people.

In C++ we use `upper_bound` and `lower_bound`. Java's `Arrays.binarySearch` returns any one of several equal values, so it cannot count duplicates; we write two small loops, `countAtMost` and `countBelow`, and use them in the same way. C uses `qsort` and the same two loops. In JavaScript, `Int32Array.from(...).sort()` sorts numbers by value (a plain array's `sort()` would sort them as strings).

[[code-tabs]]

> **Note:** The C++ reference returns three values with a `tuple` and reads them with `auto [pairs, who, cnt]`, a C++17 feature. In Java we return a `long[]` of length 3, and in C we return the pair count and write the other two through pointers. Pick whatever your language makes clear; the logic is the same.

The `main` part is the same everywhere: read `n`, then `n` pairs `a b` into two arrays in register order, call the function once, and print two lines. Reading is the slowest part for `8 · 10^4` lines, so we read the whole input at once in Python and JavaScript, use the small `In` reader in Java, and turn off the stream sync in C++.

## Testing / Reflection

Let's watch the first sample: each guest's count, and the moment the best guest is set.

[[visual:shaadi-meet-dry-run]]

### What is the time complexity?

Two sorts cost `O(n log n)`. Then each guest does two binary searches, `O(log n)` each. The time complexity is **`O(n log n)`** in total.

```text
method                         n = 8 * 10^4
check every pair               about 3.2 * 10^9 pair tests
sort + two binary searches     about 4 * 10^6 steps
```

### What is the space complexity?

`O(n)` for the two sorted copies. Everything else is a few counters.

### How to check an answer by hand

For a small register, two quick checks catch most mistakes. First, the per-guest counts must add up to an **even** number, because each pair is counted twice; an odd sum means some meeting was counted from one side only, which happens when the two binary searches use different touching rules. Second, take the guest you printed as best and list the others one by one with the test `a < d and c < b`: the list must have exactly the printed count, and no guest with a smaller number may have a list that long. For the pair count, draw the time line as we did above and read it column by column; every pair that shares a column met, and every pair that only shares an edge did not.

### Interesting observations

- Times here go up to only `10^4`, so the two binary searches can be replaced by prefix counts: `endsUpTo[t]` = number of ends `≤ t`, `startsFrom[t]` = number of starts `≥ t`, built once in `O(n + 10^4)`. Then every guest costs `O(1)`. The binary search version works for times up to `10^9` too, which is why we teach it.
- The pair count alone can also come from the sweep with end-before-start ties: at each arrival, add how many guests are inside. Both methods must agree, which makes a good self-check.
- `met[i] = 0` does not mean guest `i` was alone in the hall forever; it means every other stay touches or misses theirs.
- The guest who met the most is not always the one with the longest stay. A short stay at the busiest moment can beat a long stay at a quiet time.
- The answer does not change if all times are shifted by the same amount, or stretched by the same factor. Only the order of the numbers matters, including which ones are equal.
- Duplicated stays are the fastest way to make a big answer: `k` guests with the same stay make `k · (k − 1) / 2` pairs on their own. The crowd test uses different stays that all cover the middle minute, which gives almost the same count without any duplicate.
- If stays were closed, `[a, b]`, the only change would be the two counts: "gone" would be ends `< a_i` and "later" starts `> b_i`. The bound functions swap; the formula stays.
- The largest possible `met[i]` is `n − 1`, reached by a guest whose stay covers every other stay's moments, like guest 4 of the second sample. If the answer ever prints more than `n − 1`, the subtraction is wrong.
- Sorting starts and ends separately breaks the link between a guest's own start and end, and that is fine: the formula never needs to know whose end is whose, only how many ends are small.

### Common mistakes

- Using `bisect_left` for "gone" or `bisect_right` for "later". Then a touching guest counts as met.
- Keeping the total in a 32-bit `int`. With `8 · 10^4` guests in one crowd it wraps around.
- Updating the best guest on `>=`. Then a tie prints the last guest, not the smallest number.
- Starting `best` at 0 with a strict `>`. When everyone met nobody, the best guest is never set.
- Sorting the stays themselves and then printing the index in the sorted order, not the register number.
- Forgetting to divide by 2: the per-guest counts see every pair twice.
- Dividing each `met[i]` by 2 before adding, instead of dividing the total once. Odd counts lose their halves, and the answer comes out too small.
- Checking every pair: correct, but `O(n^2)`.

How sure can we be? A **stress test**: thousands of random registers with up to 10 guests and times up to 12 (so many stays touch or repeat), comparing the formula with the pair-by-pair check. The touching bug and the tie bug show up within the first few dozen registers.

### Edge cases our tests check

One guest; two guests who touch; two guests with the same stay; a chain of stays that only touch; stays nested inside each other; a three-way tie for the best guest; a guest who meets everyone; `8 · 10^4` guests all in the hall at the middle minute, where the pair count passes `2^31` and checking every pair runs out of time; the largest times, `0` and `10^4`.

### Interview follow-ups

- "Print, for every guest, how many people they met." The loop already computes `met[i]`; print it instead of keeping only the best.
- "The hall has a capacity; was it ever over capacity?" That is the peak question again, answered by the sweep, and the pair count does not help: many pairs can come from a long day with a small crowd.
- "Count pairs that were together for at least `k` minutes." The complement trick breaks: the overlap length depends on both stays. Sort by start and use a sweep with a structure that counts active stays ending at least `k` after the new arrival, for example a Fenwick tree over end times.
- "Count triples who were all in the hall at the same moment." At each arrival, with `m` guests inside, the new guest closes `m · (m − 1) / 2` triples. The sweep extends naturally; the complement formula does not.
- "Guests arrive live and we must answer after each arrival." Keep the ends of guests who have already arrived in a sorted structure; each new arrival needs the count of those ends that are later than its arrival.
- "Which moment had the most guests?" That is the lesson's peak sweep: `+1` at arrivals, `−1` at departures, ends first on ties, and keep the maximum of the running sum.
- "Each guest gives a gift to every guest they meet; how many gifts change hands?" That is `2 · pairs`, the sum of `met[i]` before the division. A good reminder of why the division by 2 exists.
- "There are two halls, and a guest can be in only one; count pairs that met in the same hall." Split the register by hall and run the same method on each part. Pairs from different halls never meet, so the two counts simply add.
- "Two guests meet only if they were together and at least one of them is family." Count pairs among all guests, then subtract pairs among non-family guests, computed with the same formula on the non-family stays.

**Reflection links a new idea to an old one: overlap tests are usually about two intervals at a time, but counting overlaps for everyone at once is easier from the other side; the guests a person did not meet split into "left before I came" and "came after I left", and two sorted lists count both with one binary search each.**
