## Problem

**A road has stops `0` to `L`; stretch `s` runs from stop `s` to stop `s + 1`. Each of `n` groups has `c` passengers who ride from stop `a` to stop `b`, so they are on stretches `a` to `b − 1`; at a stop, people get off before others get on. Print the largest load on one stretch, the first stretch with that load, and how many stretches have it. Up to `4 · 10^4` groups, `10^5` stops, `10^5` passengers per group.**

```text
Input        Output
4 10         7 5 1
3 0 4
2 2 6
4 4 9
1 5 10
```

The loads on stretches 0 to 9 are `3 3 5 5 6 7 5 5 5 1`. On stretch 4 the group of 3 has left (it got off at stop 4) and the group of 4 has joined, so the load is `2 + 4 = 6`. On stretch 5 the single passenger joins: 7, the largest load. It happens on one stretch only, stretch 5.

## Understand The Problem

Let's not jump to code. The words "stop" and "stretch" are easy to mix up, and every off-by-one in this problem comes from mixing them.

> **Note:** In an interview, for any "load over a route" problem, ask three things first: "at a stop, do people get off before others get on?", "do you want loads at stops or on the road between stops?" and "how large can a load get?". Here: yes, on the road, and past `2^31`.

Let's break the statement into its **key parts**:

- Stops are points `0, 1, ..., L`. **Stretches** are the pieces of road between them, `0` to `L − 1`.
- A group `c a b` rides on stretches **`a, a + 1, ..., b − 1`**. That is the half-open range `[a, b)`.
- **Getting off comes first**: a group that leaves at stop `x` is not on stretch `x`, even if another group gets on at `x`.
- The **load** of a stretch is the total `c` of all groups on it.
- We print three numbers: the **largest load**, the **first** stretch with it, and the **count** of stretches with it.
- A load can be **larger than `2^31`**.

Before any logic, let's write the shape of the function we will fill in:

```python
def peak_load(groups, L):
    # groups: list of (c, a, b): c passengers ride on stretches a .. b - 1
    # L: stops are 0 .. L, stretches are 0 .. L - 1
    # return: (best, first, times)
    #   best:  the largest load on one stretch
    #   first: the smallest stretch index with that load
    #   times: how many stretches have exactly that load
    ...
```

We do not know what goes inside yet. But we know the input, the output and the size.

### Questions about the input

- How many groups? **1 to `4 · 10^4`.**
- How many stops? **`L + 1`, with `L` from 1 to `10^5`.**
- How big is a group? **1 to `10^5` passengers.**
- Is `a < b` always? **Yes.** Every group rides at least one stretch.
- Are the groups sorted? **No.** They are in booking order, which does not matter here.

### Questions about the method

- May we add each group to every stretch it rides? **It is correct, but slow.** A group can ride all `10^5` stretches, so that is up to `4 · 10^4 · 10^5 = 4 · 10^9` additions.
- May we compute each stretch's load by scanning all groups? **Same cost**, `L · n`.
- Is there something that changes **only a little** from one stretch to the next? **Yes**: the load. Going from stretch `s − 1` to stretch `s`, only the groups that get on or off at stop `s` make a difference.

### Questions about the output

- How big can the load be? With `4 · 10^4` groups of `10^5` passengers all on one stretch, `4 · 10^9`. That is past `2^31 − 1 = 2147483647`, so it needs **64 bits**.
- Is the largest load ever 0? **No.** There is at least one group, and it rides at least one stretch.
- Can `times` be larger than 1? **Yes.** The same largest load can come back on later stretches, and all of them count.

### Questions about the order of work

- Do the bookings depend on each other? **No.** Every group rides whether or not others do; the load is just a sum.
- So can all the groups be recorded first and the loads read afterwards? **Yes.** No question is asked in between, which is exactly the situation a difference array is made for.
- In which order do we read the stretches? **Left to right**, from stretch 0 to stretch `L − 1`, because each load is built from the one before it.

### Turning the story into numbers

Let's write the first sample as a table: one row per group, a mark on every stretch it rides.

```text
stretch      0  1  2  3  4  5  6  7  8  9
3 0 4        3  3  3  3
2 2 6              2  2  2  2
4 4 9                    4  4  4  4  4
1 5 10                      1  1  1  1  1
load         3  3  5  5  6  7  5  5  5  1
```

Each column adds up to the load of that stretch. Look at column 4: the group `3 0 4` has no mark there, because it got off at stop 4, the start of stretch 4. The group `4 4 9` starts there. Look at the load row from left to right, too: it only changes where some row starts or ends. That is the observation the fast method is built on.

## Coming Up With The Solution

Let's look at a few small examples first. Each one is chosen to break a wrong idea.

```text
L = 6, groups 5 0 3, 5 3 6, 2 1 5   ->  7 1 4
```

**Why this example?** It is the second sample. At stop 3 a group of 5 gets off and another group of 5 gets on. Because getting off comes first, the load on stretch 3 is `5 + 2 = 7`, not 12. The loads are `5 7 7 7 7 5`: the largest load 7 first appears on stretch 1 and appears 4 times. A solution that keeps the old group on stretch 3 prints `12 3 1`.

```text
L = 1, groups 9 0 1                  ->  9 0 1
```

**Why this example?** The smallest route: one stretch, one group. Stretch 0 is both the first and the only stretch with the largest load. The difference array has 2 cells, `+9` at stop 0 and `−9` at stop 1, and the loop reads only the first.

```text
L = 5, groups 4 0 2, 4 3 5           ->  4 0 4
```

**Why this example?** The loads are `4 4 0 4 4`. The largest load comes back after a gap. The first stretch with it is 0, not 3, and it appears 4 times. A solution that remembers the **last** stretch with the largest load prints 3, and one that resets the count when the load returns prints 2.

```text
40000 groups of 100000, all riding stretch 50000   ->  load 4000000000
```

**Why this example?** The load is past `2^31`. In 32-bit arithmetic it wraps around to a negative number.

```text
L = 4, groups 2 0 4, 3 1 3           ->  5 1 2
```

**Why this example?** One group rides the whole road, from stop 0 to the last stop `L`. Its minus goes into cell `L`, the extra cell past the last stretch. A solution with an array of only `L` cells writes outside it.

Let's write down what we notice:

- The load of stretch `s` is the sum of `c` over the groups with `a ≤ s < b`.
- From stretch `s − 1` to stretch `s`, the groups that **get on at stop `s`** add their `c`, and the groups that **get off at stop `s`** subtract theirs. Nobody else changes.
- So if we write, for each stop, the total change there, the load of stretch `s` is the **running sum** of the changes at stops `0, 1, ..., s`.

That list of changes is called a **difference array**:

```text
diff[x] = (total c of groups that get on at x) - (total c of groups that get off at x)
load[s] = diff[0] + diff[1] + ... + diff[s]
```

Why does a group get off at index `b`, and not `b + 1`? Because a group with `a ≤ s < b` must be counted for `s = a, ..., b − 1` and not for `s = b`. Adding `c` at `a` makes it count from `a` on; subtracting `c` at `b` makes it stop counting from `b` on. That is exactly the rule "people get off before others get on": at stop `b`, the minus comes into the running sum at the same time as any plus at `b`, and stretch `b` sees both.

Let's convince ourselves that the running sum really is the load, step by step. Before stretch 0 nobody is in the jeep, and `diff[0]` is exactly the total of the groups that get on at stop 0, so the running sum after one step is the load of stretch 0. Now suppose the running sum after step `s − 1` is the load of stretch `s − 1`. The groups on stretch `s` are the groups on stretch `s − 1`, minus those that got off at stop `s`, plus those that got on at stop `s`. That is the old load plus `diff[s]`, which is what the running sum adds. So by the same step, again and again, every running sum is the right load. This "if it is true for one, it is true for the next" argument is called **induction**, and it is the standard way to trust a loop that builds each answer from the previous one.

### Brute force

The first correct idea follows the story literally: put each group on every stretch it rides.

```python
def peak_load(groups, L):
    load = [0] * L
    for c, a, b in groups:
        for s in range(a, b):          # every stretch this group rides
            load[s] += c
    best = max(load)
    return best, load.index(best), load.count(best)
```

Our `brute.py` does the same thing from the other side: for each stretch, it adds up every group with `a ≤ s < b`. Both are correct. Both cost up to `n · L`, which is `4 · 10^9` steps when every group rides the whole road. That is several seconds even in C++ and Java, far over the limit.

What is wasted? Think of a group that rides from stop 10 to stop 90000. The brute force writes its `c` into 89990 cells, one by one. But between stretch 10 and stretch 89999 that group never **changes** anything: the load goes up by `c` when it gets on, and down by `c` when it gets off. Everything in between is the same `+c` repeated. We only need to remember the two places where it changes.

Could the brute force be saved by skipping groups cleverly? For example, by sorting the groups and only visiting stretches where something happens? That is the right instinct, and it leads straight to the method below: the only stretches where the load can change are the ones that start at some `a` or some `b`. Everything between two such stops has the same load as the stretch before it. Once you write that down, you have a difference array.

### Optimal

Write each group's two changes into the difference array, then take one running sum:

```text
diff = [0] * (L + 1)                 # index L is needed: a group may get off at stop L
for each group (c, a, b):
    diff[a] += c
    diff[b] -= c
load = 0, best = -1, first = -1, times = 0
for s in 0 .. L - 1:
    load += diff[s]                  # the load of stretch s
    if load > best:  best = load, first = s, times = 1
    elif load == best: times += 1
```

Two details are worth checking. The array has **`L + 1`** cells, because `b` can be `L`, the last stop. But the loop over stretches stops at **`L − 1`**: there is no stretch `L`, and the change at index `L` would only bring the load back to 0. And `best` starts at `−1`, so the first stretch always becomes the first best, with `times = 1`.

Let's run it by hand on the first sample, from index 0. First the changes:

```text
group 3 0 4:   diff[0] += 3, diff[4] -= 3
group 2 2 6:   diff[2] += 2, diff[6] -= 2
group 4 4 9:   diff[4] += 4, diff[9] -= 4
group 1 5 10:  diff[5] += 1, diff[10] -= 1

stop      0   1   2   3   4   5   6   7   8   9   10
diff      +3  0   +2  0   +1  +1  -2  0   0   -4  -1
```

At stop 4 two things happen: `−3` (a group gets off) and `+4` (a group gets on). They add to `+1` in one cell. The difference array does not care about the order of the two; only their sum enters the running total, and stretch 4 sees both.

```text
stretch s   diff[s]   load   best   first   times
0           +3        3      3      0       1
1           0         3      3      0       2
2           +2        5      5      2       1
3           0         5      5      2       2
4           +1        6      6      4       1
5           +1        7      7      5       1
6           -2        5      7      5       1
7           0         5      7      5       1
8           0         5      7      5       1
9           -4        1      7      5       1
```

The answer is `7 5 1`, as expected. Notice how `times` rises to 2 while the load stays at 3, and then resets to 1 each time a new, larger load appears. Only the count of the final largest load survives.

Now the second sample, `L = 6`:

```text
stop      0   1   2   3   4   5   6
diff      +5  +2  0   0   0   -2  -5

stretch s   load   best   first   times
0           5      5      0       1
1           7      7      1       1
2           7      7      1       2
3           7      7      1       3
4           7      7      1       4
5           5      7      1       4
```

At stop 3, `−5` and `+5` cancel to `0`: the jeep loses one group and gains another of the same size. The load stays 7. The answer is `7 1 4`.

A **wrong turn** worth seeing: someone who thinks of a group as riding "from stop `a` to stop `b`, both included" writes `diff[b + 1] -= c`. Then the group is still counted on stretch `b`, the first stretch after it got off, and at a stop where one group gets off and another gets on, both are counted together. In the second sample that gives a load of 12 on stretch 3. The lesson: before you write a difference array, decide which cells an interval covers, and put the minus at the **first cell it does not cover**.

There is also a **sort-based** method that does not need an array of size `L`: make an event `(a, +c)` and an event `(b, −c)` for every group, sort the events by stop, and walk them, applying all events of one stop together before looking at the load of the stretch that starts there. It costs `O(n log n)` and works even when stops go up to `10^9`. Here `L ≤ 10^5`, so the array is simpler and just as fast. If you use the sort, remember the lesson's tie rule: at the same stop, the minus events must be applied before the load is read, so a careless "plus first, read, then minus" counts the leaving group and the arriving group together.

## Writing The Solution

If the examples and the pseudocode are done, the code is short. Some sanity checks before we write:

- Is the difference array of size **`L + 1`**? Yes. `b = L` must have a cell.
- Is the minus at **`b`**, not `b + 1`? Yes. A group is not on stretch `b`.
- Does the loop over stretches stop at **`L − 1`**? Yes. Stretch `L` does not exist.
- Are `diff`, `load` and `best` **64-bit**? Yes: `long long` in C++ and C, `long` in Java. One cell can hold `4 · 10^9` too, when every group gets on at the same stop.
- Is `first` updated only on **strict `>`**, and `times` on `==`? Yes. Strict keeps the first stretch; equality counts the repeats.

In JavaScript we use a `Float64Array` for the differences: every value is a whole number below `2^53`, so a double holds it exactly. In C the difference array is a static array of `10^5 + 5` cells, cleared at the start of `peak_load` so the function is safe to call again.

In Java the groups come as three parallel `int` arrays, and the result goes back as a `long[]` of length 3, because Java has no tuples; the C++ reference returns a `tuple` and unpacks it with `auto [best, first, times]`.

[[code-tabs]]

> **Note:** The difference array turns "add `c` to a whole range" into two single updates, and a prefix sum turns the updates back into values. It is the right tool whenever all the range updates come first and all the questions come after. If questions and updates were mixed, you would need a Fenwick tree or a segment tree instead.

The `main` part reads `n` and `L`, then `n` lines `c a b`, calls the function once and prints the three numbers on one line, separated by spaces.

## Testing / Reflection

Let's watch the first sample: the running load on each stretch.

[[visual:hill-jeep-dry-run]]

### What is the time complexity?

Filling the difference array costs `O(n)`: two updates per group. The running sum costs `O(L)`. The time complexity is **`O(n + L)`**, about `1.4 · 10^5` steps for the largest input.

```text
method                                n = 4 * 10^4, L = 10^5
add every group stretch by stretch    up to 4 * 10^9 additions
difference array + prefix sum         about 1.4 * 10^5 steps
```

### What is the space complexity?

`O(L)` for the difference array. We never need the loads of all stretches at once: the running sum gives one load at a time, and only `best`, `first` and `times` are kept.

### How to check an answer by hand

Pick the stretch you printed as `first` and add up, by hand, the groups with `a ≤ first < b`. The sum must equal `best`. Then check one stretch before it: its load must be smaller, or there is no stretch before it. For `times`, list the stretches where the load equals `best` using the table method above; their number must match. A quick sanity check that needs no table: `best` can never be smaller than the largest single group, and never larger than the sum of all groups. If your answer breaks either bound, the bug is in the array, not in the comparison.

### Interesting observations

- The difference array sums to 0 over all `L + 1` stops: every passenger who gets on also gets off. If your array does not sum to 0, some minus went to the wrong place or was lost.
- The load of the last stretch, `L − 1`, is the total of the groups that ride to stop `L`. It is the running sum before the final change at index `L`.
- Two groups with the same `a` share one cell, and so do a group that gets off at `x` and one that gets on at `x`. The array stores totals, not groups, and that is why the method never cares how many groups there are on a stretch.
- The same idea works backwards: given the loads, the changes are `load[s] − load[s − 1]`. A prefix sum and a difference undo each other, like multiplication and division.
- The answer does not depend on the order of the bookings. Any order of the updates gives the same array, because addition does not care about order.
- `times` counts stretches, not separate runs. In the example `4 4 0 4 4`, the largest load 4 appears in two separate runs, and `times` is 4.
- The first stretch with the largest load is always a stretch where some group gets on, at stop `first`. The load can only go up at a stop with a plus in it, so a new record is always set right where a group boards. That gives another quick check on an answer: some group must have `a = first`.
- The method never looks at a single passenger, only at groups. A group of `10^5` people costs exactly as much as a group of 1.

### Common mistakes

- Subtracting at `b + 1` instead of `b`, so a group is still in the jeep on the stretch after it got off.
- Making the array of size `L`, so `diff[L]` is out of range when a group rides to the last stop.
- Running the loop to `s = L` and reading a load for a stretch that does not exist.
- Keeping the load in a 32-bit `int`: it wraps around past `2147483647`.
- Updating `first` on `>=`: then it reports the last stretch with the largest load instead of the first.
- Resetting `times` to 1 whenever the load equals `best` again, instead of adding 1. The count then says 1 even when the peak lasts many stretches.
- Adding each group to every stretch it rides: correct, but `O(n · L)`.

How sure can we be? A **stress test**: thousands of random routes with `L` up to 12 and up to 8 groups, many of them getting on and off at the same few stops, comparing with the brute force that adds group by group. The `b + 1` bug and the tie bug fail within a few dozen routes.

### Edge cases our tests check

One stretch and one group; a group that gets off where another of the same size gets on; a largest load that comes back after a gap; the largest load on the very first and the very last stretch; groups that all ride the whole road; `4 · 10^4` groups of almost `10^5` passengers crowded on the middle stretch, where the load passes `2^31`; groups that hand over at the same stops so the largest load appears on many stretches; `10^5` stops with every group riding almost all of them, where adding stretch by stretch is too slow.

### Interview follow-ups

- "The jeep has `C` seats; which bookings must be refused?" Now the order of bookings matters. Process them in booking order, keep the loads in a segment tree with range add and range max, and refuse a booking if adding it would push the maximum on its stretches above `C`.
- "Print the load on every stretch." The running sum already computes each one; print them instead of keeping only the best.
- "How many passengers in total travel more than `k` stretches?" That needs no difference array at all: it is a plain filter on `b − a > k` over the groups, summing `c`. Knowing when a tool is not needed is part of knowing the tool.
- "Stops go up to `10^9`." Use the event sort instead of an array, or compress the stops that appear in bookings to indices `0 .. 2n − 1` and use the array on those.
- "Bookings arrive while the jeep is already moving." Then the loads behind the jeep no longer matter, and each booking only changes stretches ahead. A Fenwick tree over the difference array answers "load on stretch `s`" after any number of updates in `O(log L)`.
- "Find the longest run of stretches where the load stays at most `C`." Compute the loads with the difference array, then scan for the longest block of stretches with load `≤ C`, one pass with a counter.
- "There are many trips in a day, each with its own bookings; answer for every trip." Reuse one difference array, but clear only the cells a trip touched, or clear the whole array per trip if the total of all `L` values is small. Clearing `10^5` cells for each of `10^4` trips would cost `10^9` steps on its own.
- "Two jeeps run the route; split the groups between them so that the larger peak is as small as possible." That is a much harder problem, close to scheduling. Say so, suggest trying all splits for small inputs, and do not promise a fast exact method.

**Reflection links a new idea to an old one: the lesson's sweep puts `+1` at a start and `−1` at an end and reads a running sum; the difference array is the same sweep laid out in an array, with the weight of a group instead of 1, and the "get off before getting on" rule becomes the simple fact that the minus goes into cell `b` itself.**
