## Problem

**`n` lamps stand on a closed path of `L` metres with marks `0..L-1` (2 lamps may share a mark). The distance between 2 lamps is the shorter way around the path. Print the smallest distance between 2 different lamps.**

```
Input:
5 20
3 17 8 12 6

Output:
2
```

Sorted, the marks are `3 6 8 12 17`. Neighbours are 3, 2, 4 and 5 metres apart, and from 17 across the gate back to 3 is `20 - 17 + 3 = 6` metres. The smallest is 2, between the lamps on marks 6 and 8.

This is a problem from the stress-testing chapter, so here is the plan. "Sort and look at neighbours" is the first idea almost everyone has, and it passes all 3 samples. It is still wrong. We will see why on paper, then write a 40-line program that finds the failing test by itself in 2 tries.

## Understand The Problem

Let's not jump to code. The path is a **loop**, and loops break the habits we built on straight lines.

The statement has **3 parts**:

- **The path:** `L` metres long, marks `0, 1, ..., L - 1`, numbered clockwise from the gate. **After mark `L - 1`, 1 more metre brings you back to mark 0.** So the step from `L - 1` to 0 is a real metre of path, like any other step.
- **The lamps:** `n` of them, on marks `p[i]`, **in any order**, and **2 lamps can share a mark**.
- **The distance:** for 2 lamps whose marks differ by `d`, you can walk `d` metres one way or `L - d` metres the other way, across the gate. The distance is the **shorter** one, `min(d, L - d)`.

The question is the smallest distance over all pairs of **different lamps**. "Different lamps" is not "different marks": 2 lamps on 1 mark are 2 different lamps at distance 0.

> **Note:** On any problem with a circle, a clock or a loop, ask 2 questions out loud before coding: "what happens across the joint?" (here, the gate) and "how long is the step across it?" Most loop bugs live exactly there.

The shape of the solution, before we know it:

```
read n, L and the marks -> sort them -> look at the arcs between neighbours, including the one across the gate -> print the smallest
```

### Questions about the input

- How many lamps? **From 2 to 2 · 10^5.** There is always a pair.
- How long is the path? **From 1 to 10^9 metres.** With `L = 1` the only mark is 0.
- Are the marks sorted? **No.** They come in any order.
- Can marks repeat? **Yes.** Then the answer is 0.
- Do the numbers fit in `int`? **Yes,** every mark and every distance is below 10^9. We still use `long long` / `long`; it costs nothing and keeps the habit.

### Questions about the output

- What is printed? **1 number,** the smallest distance in metres.
- What is the largest possible answer? **`L / 2` rounded down**, for 2 lamps exactly opposite each other. No pair can be farther apart than half the loop.
- Can it be 0? **Yes,** exactly when 2 lamps share a mark.

Now we know the task. Let's look for the solution.

## Coming Up With The Solution

Let's work some examples by hand.

**Example 1:** Sample 1, `L = 20`, marks `3 17 8 12 6` → `2`.

**Why this example?** The marks come unsorted, and the closest pair (6 and 8) is not next to each other in the input. It also has an arc across the gate (17 to 3, 6 metres) that we must at least look at.

**Example 2:** Sample 2, `L = 100`, marks `60 30` → `30`.

**Why this example?** Only 2 lamps, the smallest `n`. The 2 ways around are 30 and 70 metres, so the answer is the shorter one.

**Example 3:** Sample 3, `L = 10^9`, marks `750000000 250000007 250000000` → `7`.

**Why this example?** Large numbers. The answer is tiny compared with the path, and it checks that nothing overflows or gets rounded.

**Example 4:** `L = 7`, marks `5 1` → `3`.

**Why this example?** It is the smallest test that shows the loop. The marks differ by 4, but walking from 5 to 6, then to 0 at the gate, then to 1 is 3 metres. The short way crosses the gate.

**Example 5:** `L = 3`, marks `0 0` → `0`.

**Why this example?** 2 lamps on 1 mark. The answer is 0, the smallest possible, and any method that "cleans up" repeated marks loses it.

Let's start from the first lamp and do Example 1 the plain way: every pair, `d = |p[i] - p[j]|`, distance `min(d, 20 - d)`.

- `3` and `17`: `d = 14`, distance `min(14, 6) = 6`.
- `3` and `8`: `d = 5`, distance 5.
- `3` and `12`: `d = 9`, distance 9.
- `3` and `6`: `d = 3`, distance 3.
- `17` and `8`: `d = 9`, distance 9.
- `17` and `12`: `d = 5`, distance 5.
- `17` and `6`: `d = 11`, distance `min(11, 9) = 9`.
- `8` and `12`: `d = 4`, distance 4.
- `8` and `6`: `d = 2`, distance 2.
- `12` and `6`: `d = 6`, distance 6.

10 pairs, and the smallest is 2. That is `n · (n - 1) / 2` pairs in general.

Observations:

- **The marks in sorted order cut the loop into `n` arcs.** For Example 1: `3→6`, `6→8`, `8→12`, `12→17`, and `17→(gate)→3`. Their lengths are 3, 2, 4, 5 and 6, and together they make the whole loop: `3 + 2 + 4 + 5 + 6 = 20`.
- **Every pair is at least 1 whole arc apart.** Whichever way you walk from one lamp to another, you pass every arc in between. So no pair is closer than the shortest arc.
- **The 2 ends of the shortest arc are exactly that far apart.** If an arc is the shortest of all, the other way around is the other `n - 1` arcs, which is at least as long. So the shortest arc is a real distance.
- So **the answer is the shortest of the `n` arcs.** `n - 1` of them are gaps between sorted neighbours, and 1 more is the arc across the gate, `L - last + first`.

**A wrong turn first, and a tempting one.** On a straight road, the closest pair of points is always 2 neighbours in sorted order. So the hand writes: sort, then the smallest `p[i] - p[i - 1]`. Let's run it on the samples. Sample 1: gaps `3, 2, 4, 5`, it prints 2. **Correct.** Sample 2: 1 gap, `60 - 30 = 30`, it prints 30. **Correct.** Sample 3: gaps `7` and `499999993`, it prints 7. **Correct.**

Then the verdict is Wrong Answer. On Example 4, `L = 7` with marks 5 and 1, the code sorts to `1 5`, sees 1 gap of 4 and prints 4. **But the answer is 3!** The shorter way runs from 5 across the gate to 1. A straight road has 2 ends; a loop has none. The last lamp and the first lamp are neighbours too, through the gate, and the samples never needed that, because in all 3 of them the arc across the gate is long.

**Lesson: on a loop, the last and the first are neighbours. Every "look at the neighbours" idea needs 1 extra comparison for the joint.**

**A second wrong turn.** Someone remembers the joint but measures it as `(L - 1 - last) + first`: "the path ends at mark `L - 1`, so from the last lamp to the end is `L - 1 - last`, and from the start to the first lamp is `first`." On Example 4 that gives `(7 - 1 - 5) + 1 = 2`. **But the answer is 3!** The step from mark `L - 1` back to mark 0 is a metre of path too, and this formula drops it. On the samples the wrap arc is never the shortest, so the missing metre never shows. **Lesson: count the steps, not the marks. From `last` to `first` across the gate is `(L - last) + first` steps.**

**A third wrong turn.** "Sort the marks" in C++ is easy with a `std::set`: insert them all and read them back in order. But a set keeps each value once. On Example 5, the 2 lamps on mark 0 become 1 lamp, there is no gap at all, and the code prints the wrap arc, 3. **But the answer is 0!** **Lesson: a set answers "which values occur", not "which items exist". When the count of items matters, sort a list.**

### Brute force

The plain way is the hand run above: every pair of lamps, the shorter of the 2 ways.

```
ans = L
for i = 0 .. n - 1:
    for j = i + 1 .. n - 1:
        d = |p[i] - p[j]|
        ans = min(ans, d, L - d)
print ans
```

It is clearly correct: it looks at every pair of different lamps (index `i < j`, so repeated marks are 2 lamps), and for each pair it takes the shorter way, crossing the gate or not. It does not need sorting and has no special case for the gate, because `L - d` is the way across it. That is what makes it a good referee: it is hard to get wrong.

How slow is it? There are `n · (n - 1) / 2` pairs: about `5 · 10^9` for `10^5` lamps and `2 · 10^10` for `2 · 10^5`. Our C++ version takes 5 to 7 seconds on our `10^5`-lamp tests and about 20 seconds on the `2 · 10^5`-lamp test, against a 1 second limit. On 10 lamps it is instant.

### Optimal

Sort, then take the shortest of the `n` arcs.

```
sort p
ans = L
for i = 1 .. n - 1: ans = min(ans, p[i] - p[i - 1])
ans = min(ans, L - p[n - 1] + p[0])
print ans
```

Let's walk Example 1 after sorting:

| i | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| p[i] | 3 | 6 | 8 | 12 | 17 |
| p[i] - p[i - 1] | - | 3 | 2 | 4 | 5 |

- Start with `ans = 20`, the whole loop, which no answer can reach.
- `i = 1`: gap 3, `ans = 3`.
- `i = 2`: gap 2, `ans = 2`.
- `i = 3`: gap 4, `ans` stays 2.
- `i = 4`: gap 5, `ans` stays 2.
- The wrap arc: `20 - 17 + 3 = 6`, `ans` stays 2.

And Example 4, `L = 7`, sorted `1 5`: the gap is 4, then the wrap arc is `7 - 5 + 1 = 3`, so `ans = 3`. Example 5, `L = 3`, sorted `0 0`: the gap is `0 - 0 = 0`, so `ans = 0`, and the wrap arc `3 - 0 + 0 = 3` does not change it. **Repeated marks need no special code;** they just stay in the sorted list and give a gap of 0.

One more, where the gate decides everything: `L = 100`, marks `10 95 40 70`. Sorted, they are `10 40 70 95`, and the gaps are 30, 30 and 25. A straight-road scan stops here and says 25. The wrap arc is `100 - 95 + 10 = 15`: from 95 walk 5 metres to the gate and 10 more to the lamp on mark 10. So the answer is 15, and the lamps on marks 95 and 10, the largest and the smallest numbers in the list, are the closest pair. On a line they would be the farthest apart. That flip is the whole difference between a line and a loop.

Let's recap what we know so far:

1. Sorting puts every lamp next to the lamps that could be closest to it.
2. A loop of `n` lamps has `n` arcs, not `n - 1`; the extra one crosses the gate and is `L - last + first` long.
3. Repeated marks are 2 lamps, so they stay in the list and give a gap of 0.
4. The answer is the shortest arc, because every pair spans at least 1 arc and the shortest arc is a real distance.

What about `n = 2`? The 2 arcs are `d` and `L - d`, so the method gives `min(d, L - d)`, exactly the definition. What about `L = 1`? Every mark is 0, every gap is 0, and the answer is 0.

**Why is it correct?** We showed it in the observations, but let's say it in 1 line: the `n` arcs cover the loop, every pair is at least 1 arc apart, and the 2 ends of the shortest arc are exactly that far apart (the other way around is longer or equal). So the shortest arc is the answer.

> **Note:** Notice that we never compute `min(gap, L - gap)` for a neighbour gap. It is not needed: if a neighbour gap were longer than half the loop, the other arcs together would be shorter, and one of them would already be the minimum. Adding `L - gap` is harmless, but it does **not** replace the wrap arc. "I used `L - gap`, so the circle is handled" is a trap of its own.

**C++.**

```cpp
sort(p.begin(), p.end());
long long ans = L;
for (int i = 1; i < n; i++) {
    long long gap = p[i] - p[i - 1];
    ans = min(ans, gap);
}
long long wrap = L - p[n - 1] + p[0];
ans = min(ans, wrap);
```

**Java.**

```java
Arrays.sort(p);
long ans = L;
for (int i = 1; i < n; i++) {
    long gap = p[i] - p[i - 1];
    ans = Math.min(ans, gap);
}
long wrap = L - p[n - 1] + p[0];
ans = Math.min(ans, wrap);
```

`p` is a `long[]` in Java. `Arrays.sort` on a primitive array is a quicksort, which is fast on our tests; on an `Integer[]` it would be a merge sort with boxing, slower but also fine at this size.

**Complexity boxes.** The brute force is O(n^2). Sorting is O(n log n), and after it 1 pass of O(n) is enough. Could we skip sorting? Only if the marks were small: with `L` up to a few million, a counting array of marks would give O(n + L). With `L` up to 10^9 sorting is the natural tool, and about `2 · 10^5 · 18 ≈ 3.6 · 10^6` comparisons is far inside the limit.

### How a stress test finds it

Now let's pretend we did not think about the gate at all. We wrote "sort and look at neighbours", it passed the samples, and the judge said Wrong Answer. Here is how we find the failing input ourselves, with **3 parts**:

1. **A generator with a seed:** it makes small random tests, the same tests for the same seed.
2. **A brute force we trust:** the all-pairs loop with `min(d, L - d)`.
3. **A compare loop:** run both on each test, and stop at the first test where they disagree.

**Small and dense.** The loop starts with 2 lamps and grows to 9, 2500 tests of each size. The path length `L` is random from 1 to 12, and every mark is random in `0..L-1`. With such short paths, marks repeat often and lamps often sit near the gate. A generator with `L` up to 10^9 would almost never repeat a mark, and it would never catch the set bug.

**The seed.** The same tiny random generator in both languages: `state = state · 6364136223846793005 + 1442695040888963407`, wrapping in 64 bits, and the top 31 bits are the random number. C++ `unsigned long long` and Java `long` wrap the same way, so both programs make the same tests.

Here is the program. `fast` is the tempting "neighbours only" solution.

```cpp
#include <bits/stdc++.h>
using namespace std;

unsigned long long state = 1;   // the seed: change it to get other tests
long long rnd(long long lo, long long hi) {
    state = state * 6364136223846793005ULL + 1442695040888963407ULL;
    return lo + (long long)((state >> 33) % (unsigned long long)(hi - lo + 1));
}

long long brute(vector<long long> p, long long L) {
    long long ans = L;
    for (size_t i = 0; i < p.size(); i++)
        for (size_t j = i + 1; j < p.size(); j++) {
            long long d = llabs(p[i] - p[j]);
            ans = min({ans, d, L - d});
        }
    return ans;
}

long long fast(vector<long long> p, long long L) {   // the solution under test
    sort(p.begin(), p.end());
    long long ans = L;
    for (size_t i = 1; i < p.size(); i++) ans = min(ans, p[i] - p[i - 1]);
    return ans;
}

int main() {
    for (int t = 1; t <= 20000; t++) {
        int n = 2 + (t - 1) / 2500;   // 2500 tests of each size 2..9
        long long L = rnd(1, 12);
        vector<long long> p(n);
        for (auto& x : p) x = rnd(0, L - 1);
        long long b = brute(p, L), f = fast(p, L);
        if (b != f) {
            printf("test %d: n = %d, L = %lld\n", t, n, L);
            for (long long x : p) printf("%lld ", x);
            printf("\nbrute %lld, fast %lld\n", b, f);
            return 0;
        }
    }
    printf("all 20000 tests agree\n");
    return 0;
}
```

The same program in Java:

```java
import java.util.*;

public class Main {
    static long state = 1;   // the seed: change it to get other tests
    static long rnd(long lo, long hi) {
        state = state * 6364136223846793005L + 1442695040888963407L;
        return lo + (state >>> 33) % (hi - lo + 1);
    }

    static long brute(long[] p, long L) {
        long ans = L;
        for (int i = 0; i < p.length; i++)
            for (int j = i + 1; j < p.length; j++) {
                long d = Math.abs(p[i] - p[j]);
                ans = Math.min(ans, Math.min(d, L - d));
            }
        return ans;
    }

    static long fast(long[] q, long L) {   // the solution under test
        long[] p = q.clone();
        Arrays.sort(p);
        long ans = L;
        for (int i = 1; i < p.length; i++) ans = Math.min(ans, p[i] - p[i - 1]);
        return ans;
    }

    public static void main(String[] args) {
        for (int t = 1; t <= 20000; t++) {
            int n = 2 + (t - 1) / 2500;   // 2500 tests of each size 2..9
            long L = rnd(1, 12);
            long[] p = new long[n];
            for (int i = 0; i < n; i++) p[i] = rnd(0, L - 1);
            long b = brute(p, L), f = fast(p, L);
            if (b != f) {
                System.out.println("test " + t + ": n = " + n + ", L = " + L);
                StringBuilder sb = new StringBuilder();
                for (long x : p) sb.append(x).append(' ');
                System.out.println(sb);
                System.out.println("brute " + b + ", fast " + f);
                return;
            }
        }
        System.out.println("all 20000 tests agree");
    }
}
```

In Java, `fast` sorts a copy (`q.clone()`), so the test array keeps its order for printing. In C++ the vectors are passed by value, which copies them, for the same reason.

**What it finds for each tempting solution** (seed 1; C++ and Java print the same):

- **Neighbours only.** The loop stops at **test 2**: `n = 2`, `L = 7`, marks `5 1`. Brute 3, fast 4. This is our Example 4, found in 2 tries. With 2 lamps it is already as small as a test can be, so there is nothing to shrink.
- **The wrap arc 1 short,** with the line `ans = min(ans, (L - 1 - p.back()) + p[0]);` added to `fast`. It stops at the same **test 2**: brute 3, fast 2. Seeing 2 where the brute says 3, on 2 lamps at 5 and 1 of a 7-metre loop, points straight at the missing metre across the gate.
- **The `std::set`,** with the marks put through a set before the scan (and the correct wrap arc). It stops at **test 1**: `n = 2`, `L = 3`, marks `0 0`. Brute 0, fast 3. The very first random test is a repeated mark.
- **The correct solution,** sort, neighbours and `L - p.back() + p[0]`, prints `all 20000 tests agree`.

**Shrinking.** All 3 failing tests already have 2 lamps, the minimum. That is the reward for starting the loop at the smallest size: the first failure it finds is small without any extra work. If a stress run ever stops at a test with 9 lamps, shrink it by hand or in a loop: delete 1 lamp, run the 2 solutions again, and keep the smaller test if they still disagree. Then try smaller numbers the same way.

> **Note:** A random test with 2 lamps on a loop of 7 is something no one would write as a sample, because it looks too easy. That is exactly why random tests find bugs that samples miss: they do not know which cases look important.

## Writing The Solution

If the arcs are clear, the code is short. Sanity checks first:

- Are the marks sorted as numbers, and are repeated marks kept?
- Does the scan start at `i = 1` and compare with `i - 1`?
- Is the wrap arc `L - p[n - 1] + p[0]`, with no `- 1`?
- Does `ans` start at `L`, a value larger than any real answer?
- Is the answer printed for `n = 2`, where the loop has only 1 gap?

**About the input size.** The largest tests have 2 · 10^5 marks, or 8 · 10^4 marks with up to 9 digits. C++ uses `ios::sync_with_stdio(false)` and `cin.tie(nullptr)`, and Java reads with the small `In` class (a `BufferedReader` with a `StringTokenizer`).

[[code-tabs]]

The C++ and Java code match line by line: read, sort, 1 pass over the neighbours, then the wrap arc. The C version uses `qsort` with a comparison that returns `(a > b) - (a < b)`, which never overflows, unlike `a - b` on large values. The JavaScript version hides 1 more tempting bug: a plain array's `sort()` with no comparison sorts numbers as **text**, so `[10, 9, 100]` becomes `[10, 100, 9]`. We sort a `Float64Array` instead, which sorts by value.

## Testing / Reflection

Let's run the code on Sample 1. We watch the sorted marks, each neighbour gap, and the arc across the gate.

[[visual:lamp-gaps-dry-run]]

The gaps are 3, 2, 4 and 5, so the smallest drops to 2 at `i = 2`. The arc across the gate is `20 - 17 + 3 = 6`, so the answer stays 2.

**Time complexity:** O(n log n) for the sort and O(n) for the scan, so O(n log n) in all. For `n = 2 · 10^5` that is a few million steps, against `2 · 10^10` pairs for the brute force.

**Space complexity:** O(n) to hold the marks.

Interesting observations:

- **Sorting turns "closest pair" into "closest neighbours"**, in 1 dimension. On a line there are `n - 1` neighbour gaps; on a loop there are `n`, because the ends meet.
- **The arcs add up to `L`.** That gives a free sanity check, and it also proves that the shortest arc is at most `L / n`.
- **The joint is where loops break.** The forgotten wrap arc and the wrap arc 1 metre short are 2 different bugs at the same place.
- **Data structures change the data.** A set removes repeats, a text sort reorders numbers. Know what your container does to your input.
- **A tiny, dense generator finds loop bugs fast.** Short loops put lamps near the gate and on the same mark all the time.

How we tested it:

- The all-pairs brute force checked every small test.
- Tests where the arc across the gate is the unique shortest (from 1 to 5 metres), 2 lamps more than half the loop apart, and the ends of the longest path (`0` and `999999999`) catch the forgotten wrap arc.
- Evenly spaced lamps, where the wrap arc ties with every gap, and the 2-metre loop with marks 0 and 1 catch the wrap arc 1 short.
- Shared marks (in the middle, at both ends, all lamps on 1 mark, and 2 · 10^5 lamps on a 1000-metre loop) catch the set.
- 10^5 and 2 · 10^5 lamps catch the all-pairs brute force.
- 2 lamps exactly opposite each other, and an odd `L`, check the largest answers.

Common mistakes:

- Forgetting the arc across the gate.
- Measuring it as `L - 1 - last + first`.
- Sorting through a set, or removing duplicates "to be safe".
- Comparing neighbours in input order without sorting.
- Using `min(gap, L - gap)` on neighbour gaps and believing it handles the loop.
- Sorting numbers as text in JavaScript.

Related problems in this chapter: `longest-stretch-sum-at-most-s` (a sliding window that passes the samples and breaks on negative values) and `delete-one-strictly-increasing` (a one-pass check whose shortcuts break at the first and last positions, the same kind of edge as our gate).

Interview follow-ups:

- **What if you must also print which 2 lamps are closest?** Sort the indices by mark instead of the marks, and remember the pair when `ans` improves. Decide with the interviewer which pair to print on a tie.
- **Where should 1 new lamp go to be as far as possible from all others?** In the middle of the longest arc, the wrap arc included. The same arcs, but the maximum instead of the minimum.
- **What if lamps are added one at a time, and after each one you must print the answer?** Keep the marks in an ordered set with counts (or a multiset), and when a lamp is added, look only at its 2 neighbours, wrapping around at the ends. Each step is O(log n).
- **What if the positions are angles in degrees with decimals?** The same method with `L = 360`, but compare with care: with floating point, 2 equal angles may differ in the last digit.
- **How would you test the multiset version?** The same stress loop: the all-pairs brute after each added lamp, on short loops where marks repeat.

**Revision card:** sort the marks (keep repeats); the answer is the smallest of the neighbour gaps and the wrap arc `L - last + first`; O(n log n); traps: no wrap arc, the wrap arc 1 short, a set that hides 0, a text sort; check it against the all-pairs `min(d, L - d)` on short random loops.

**A loop is a line whose ends are joined: every idea that works on the line still works, as long as you remember that the last and the first are neighbours too, and a stress test with tiny loops will remind you if you forget.**
