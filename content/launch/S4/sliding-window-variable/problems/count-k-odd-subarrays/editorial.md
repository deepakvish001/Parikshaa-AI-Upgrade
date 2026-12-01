## Problem

**Given the house numbers `a[1..n]` of a postman's deliveries in order (numbers can be negative) and a number `k`, count the stretches (1 or more deliveries in a row) in which exactly `k` house numbers are odd.**

```
Input:
6 2
3 -5 4 -2 7 10

Output:
5
```

The odd houses are 3, -5 and 7. The 5 stretches with exactly 2 of them are `3 -5`, `3 -5 4`, `3 -5 4 -2`, `-5 4 -2 7` and `-5 4 -2 7 10`. House -5 is west of the chowk, so its number is negative, but it is still odd.

## Understand The Problem

Let's not jump to code. This problem looks like plain counting, but it hides 3 traps: a negative odd number, the case `k = 0`, and a count that does not fit in an `int`. A calm look at the statement finds all 3.

Break the statement into its parts:

- **The log** is a list of `n` house numbers in the order of delivery. The order matters: a stretch is a run of deliveries **in a row**.
- **A stretch** is fixed by its first and its last delivery, `l ≤ r`. There are `n · (n + 1) / 2` stretches in all.
- **What we count inside a stretch** is the number of deliveries to **odd** house numbers. The value of the number does not matter, only whether it is odd. So `7`, `-3` and `999999` all count as 1, while `4`, `-2` and `0` count as 0.
- **Visiting the same odd house 2 times counts 2 times.** We count deliveries, not different houses. That is the difference from counting different visitors.
- **Exactly `k`**: a stretch with fewer odd deliveries does not count, and one with more does not count either.

> **Note:** In an interview, ask "can the numbers be negative, and is 0 allowed?" and "can `k` be 0?". Here the answers are yes, yes and yes. Each answer adds a case your code must handle.

The shape of the program:

```
read n, k and a[1..n] -> count the stretches with exactly k odd numbers -> print 1 number
```

### Questions about the input

- How many deliveries? **From 1 to 2 · 10^5.**
- What range are the house numbers in? **From -10^6 to 10^6,** and 0 (the post office) is allowed.
- Can a house number be negative and odd? **Yes,** like -5. This is the trap of this problem.
- Is 0 odd? **No.** 0 is even, so the post office is on the flat side.
- Can `k` be 0? **Yes.** Then we count the stretches with no odd house at all.
- Can `k` be more than the number of odd houses in the log? **Yes.** Then the answer is 0.

### Questions about the output

- What do we print? **1 number, the count of stretches.**
- Can it be 0? **Yes.**
- How big can it be? At most `n · (n + 1) / 2`. When every house number is even and `k = 0`, every stretch counts: for `n = 2 · 10^5` that is `200000 · 200001 / 2 = 20000100000`, about `2 · 10^10`. That is far above the `int` limit `2,147,483,647`, so **the count needs 64 bits:** `long long` in C++, `long` in Java.

### Odd numbers and the sign of the remainder

How do we test "odd"? The first idea is `x % 2 == 1`. Let's check it on -5. In C, C++, Java and JavaScript, the remainder `%` takes the **sign of the left number**: `-5 % 2` is `-1`, not `1`. So `-5 % 2 == 1` is false, and -5 would be taken as even. Python is different: there `-5 % 2` is `1`, because Python's `%` takes the sign of the right number.

The safe test in every language is **`x % 2 != 0`**: the remainder of an odd number is `1` or `-1`, never `0`. Another safe test is `x & 1`, which looks at the last bit; for negative numbers stored in two's complement, the last bit of an odd number is also 1.

Now we know the task and its traps. Let's find the method.

## Coming Up With The Solution

First, a small change of view. Replace every house number by **1 if it is odd and 0 if it is even**. Sample 1 becomes:

```
a:    3  -5   4  -2   7  10
odd:  1   1   0   0   1   0
```

Now a stretch fits when the sum of its 1s and 0s is exactly `k`. The house numbers themselves are gone; only the pattern of odd and even is left. All examples below use this 0/1 row.

**Example 1:** Sample 1, `a = 3 -5 4 -2 7 10`, `k = 2` → `5`.

**Why this example?** It has a negative odd number, even numbers between the odd ones, and stretches that start and end at many places. Its answer is small enough to list by hand.

**Example 2:** `a = 2 -4 1 6 8`, `k = 0` → `6`.

**Why this example?** `k = 0` asks for stretches with no odd house. Those are the stretches inside the even runs `2 -4` and `6 8`, 3 each. This is where an `atMost(k - 1)` with `k - 1 = -1` shows up, as we will see.

**Example 3:** `a = -1 -3 -7 -9`, `k = 1` → `4`.

**Why this example?** Every number is negative and odd. A stretch with exactly 1 odd house is a single delivery, so the answer is 4. A program with `x % 2 == 1` (in C++, Java, C or JavaScript) sees 0 odd houses and prints 0.

**Example 4:** `a = 0 -3 0 0 5 0 0`, `k = 2` → `6`.

**Why this example?** It has only 2 odd houses, at deliveries 2 and 5, with even houses around them. A fitting stretch must hold both: it starts at delivery 1 or 2 (2 choices) and ends at delivery 5, 6 or 7 (3 choices), so `2 · 3 = 6`. It shows that the even houses next to the odd ones are what multiply the count.

Let's start from delivery 1 and count Example 1 by hand. Fix the **last** delivery of the stretch and look at every first delivery. Using the 0/1 row `1 1 0 0 1 0`:

- Ending at delivery 1: the only sum, for first delivery 1, is `1`. Nothing has 2.
- Ending at delivery 2: sums `2, 1` for first deliveries 1, 2. **1 stretch** (from 1).
- Ending at delivery 3: sums `2, 1, 0`. **1 stretch** (from 1).
- Ending at delivery 4: sums `2, 1, 0, 0`. **1 stretch** (from 1).
- Ending at delivery 5: sums `3, 2, 1, 1, 1`. **1 stretch** (from 2).
- Ending at delivery 6: sums `3, 2, 1, 1, 1, 0`. **1 stretch** (from 2).

Total: `0 + 1 + 1 + 1 + 1 + 1 = 5`. It matches.

Observations:

- **For a fixed last delivery, the sum only goes down (or stays) as the first delivery moves right.** We drop a 1 or a 0 each time. So the first deliveries with sum exactly `k` form 1 unbroken range, and the ones with sum at most `k` form a range that reaches the last delivery.
- **All the values in the 0/1 row are 0 or 1, never negative.** That is what makes a window work. The lesson warned that a sum window fails with negative numbers; here the house numbers are negative, but the row we sum is not.
- **When the last delivery moves right, the start of the "at most `k`" range never moves back.** Adding a delivery can only raise the sum.
- **Even houses around the odd ones multiply the count,** as Example 4 shows.

**A wrong turn first.** Let's use the window straight on "exactly `k`": grow `right`, shrink `left` while the window has more than `k` odd houses, and when it has exactly `k`, add 1. On Example 1 that adds 1 at each of deliveries 2 to 6: total 5. It works! Let's try Example 4: the window first has 2 odd houses at delivery 5, and adds 1 at deliveries 5, 6, 7: total 3. **But this gives the wrong answer!** The answer is 6. The window `0 -3 0 0 5` has exactly 2 odd houses, and so does `-3 0 0 5`, which starts 1 later. Adding 1 per last delivery counts only the longest of them. Adding `right - left + 1` instead counts too many: it would also add `0 0 5`, `0 5` and `5`, which have 1 odd house. **Lesson: a window can tell "at most `k`" in 1 number, `right - left + 1`, but "exactly `k`" is a range of first deliveries that does not reach `right`. Example 1 hid the bug because it has no even house in front of its first odd house.**

### Brute force

The plain way: every first delivery, walk right, count the odd houses.

```
ans = 0
for l = 1 .. n:
    odd = 0
    for r = l .. n:
        if a[r] % 2 != 0: odd += 1
        if odd > k: stop this l
        if odd == k: ans += 1
print ans
```

It is correct: every stretch is looked at once, and `odd` is its number of odd houses. The early stop is safe because a longer stretch never has fewer odd houses.

How slow is it? The early stop saves nothing when `k` is at least the number of odd houses after `l`: for example `k = 0` with all even houses, or `k` equal to the number of odd houses in the whole log. Then every walk reaches the end, which is `n · (n + 1) / 2 ≈ 2 · 10^10` steps for `n = 2 · 10^5`. Our C++ version runs for more than 10 seconds on such tests, against a limit of 1 second.

Where is the waste? Each new `l` throws away the count it just built, though the next walk shares all but 1 delivery with it.

### Optimal

"At most `k`" fits a window. "Exactly `k`" is the difference of 2 "at most" counts:

```
exactly(k) = atMost(k) - atMost(k - 1)
```

A stretch with exactly `k` odd houses is counted in `atMost(k)` but not in `atMost(k - 1)`. A stretch with fewer is counted in both and cancels. A stretch with more is counted in neither.

**`atMost(lim)` with a window.** Keep `odd`, the number of odd houses in `a[left..right]`. For each `right`, add `a[right]`; while `odd > lim`, take `a[left]` out and move `left`. Then every first delivery from `left` to `right` is good: add `right - left + 1`.

```
atMost(lim):
    if lim < 0: return 0
    odd = 0, left = 0, total = 0
    for right = 0 .. n - 1:
        if a[right] % 2 != 0: odd += 1
        while odd > lim:
            if a[left] % 2 != 0: odd -= 1
            left += 1
        total += right - left + 1
    return total
```

Let's run Example 1 (positions from 0, as in the code):

| right | a[right] | odd? | `atMost(2)` window | adds | total | `atMost(1)` window | adds | total |
|---|---|---|---|---|---|---|---|---|
| 0 | 3 | 1 | 0..0 | 1 | 1 | 0..0 | 1 | 1 |
| 1 | -5 | 1 | 0..1 | 2 | 3 | 1..1 | 1 | 2 |
| 2 | 4 | 0 | 0..2 | 3 | 6 | 1..2 | 2 | 4 |
| 3 | -2 | 0 | 0..3 | 4 | 10 | 1..3 | 3 | 7 |
| 4 | 7 | 1 | 1..4 | 4 | 14 | 2..4 | 3 | 10 |
| 5 | 10 | 0 | 1..5 | 5 | 19 | 2..5 | 4 | 14 |

`atMost(2) = 19`, `atMost(1) = 14`, and `19 - 14 = 5`. At `right = 4` in `atMost(1)`, the 7 makes 2 odd houses, so the window drops `a[1] = -5` (odd, so `odd` goes back to 1) and `left` becomes 2. Notice that -5 was counted as odd both times, because the test is `% 2 != 0`.

Example 4, `0 -3 0 0 5 0 0` with `k = 2`: `atMost(2)` is every stretch, `7 · 8 / 2 = 28`. `atMost(1)` is 22 (every stretch that does not hold both deliveries 2 and 5). `28 - 22 = 6`.

**The case `k = 0`.** Then we need `atMost(-1)`: stretches with at most -1 odd houses. No stretch has a negative count, so the answer is 0. But look at the loop: `while odd > -1` is true even when `odd = 0`, so `left` would run past `right` and `odd` would become wrong. That is why `atMost` starts with **`if lim < 0: return 0`**. With that line, `exactly(0) = atMost(0) - 0`. On Example 2, `atMost(0)` adds 1, 2, 0, 1, 2 for the 5 deliveries: total 6. The 0 comes at delivery 3, house 1: the loop `while odd > 0` empties the window and `left = right + 1`.

**A picture that checks the answer.** Mark the odd houses on the route. For `k ≥ 1`, a fitting stretch holds `k` neighbouring odd houses and no other. It may start anywhere after the odd house before the group and end anywhere before the odd house after it. So each group of `k` neighbouring odd houses gives (even houses just before it + 1) · (even houses just after it + 1) stretches. In Example 1 the odd houses are deliveries 1, 2 and 5. The group {1, 2} has 0 even houses before it and 2 after it (deliveries 3 and 4): `1 · 3 = 3`. The group {2, 5} must start at delivery 2, because delivery 1 is odd, and has 1 even house after it (delivery 6): `1 · 2 = 2`. Total `3 + 2 = 5`, the same as the window. The window does this counting for us without ever listing the groups.

> **Note:** Test odd with `x % 2 != 0` (or `x & 1`), never with `x % 2 == 1`. In C++, Java, C and JavaScript, `-5 % 2` is `-1`. The program with `== 1` passes every test with only positive numbers, which is why it is easy to miss.

**Why is it fast?** `right` moves `n` times and `left` moves at most `n` times, and each move does `O(1)` work. 2 calls give `O(n)` in all: about `8 · 10^5` simple steps for `n = 2 · 10^5`.

**Why is it correct?** For a fixed `right`, the loop stops at the smallest `left` with at most `lim` odd houses, and every larger `left` gives a shorter stretch with no more odd houses. So exactly `right - left + 1` stretches ending at `right` are counted, and every stretch is counted at its own last delivery.

**C++.**

```cpp
long long atMost(const vector<int>& a, int lim) {
    if (lim < 0) return 0;
    long long total = 0;
    int odd = 0, left = 0;
    for (int right = 0; right < (int)a.size(); right++) {
        if (a[right] % 2 != 0) odd++;
        while (odd > lim) {
            if (a[left] % 2 != 0) odd--;
            left++;
        }
        total += right - left + 1;
    }
    return total;
}
// answer: atMost(a, k) - atMost(a, k - 1)
```

**Java.**

```java
static long atMost(int[] a, int lim) {
    if (lim < 0) return 0;
    long total = 0;
    int odd = 0, left = 0;
    for (int right = 0; right < a.length; right++) {
        if (a[right] % 2 != 0) odd++;
        while (odd > lim) {
            if (a[left] % 2 != 0) odd--;
            left++;
        }
        total += right - left + 1;
    }
    return total;
}
// answer: atMost(a, k) - atMost(a, k - 1)
```

Both use `% 2 != 0`. In both languages the `%` of a negative number is negative or 0, so this is the test that works for every sign.

**Another way: prefix counts.** Let `P[i]` be the number of odd houses among the first `i` deliveries, with `P[0] = 0`. A stretch from `l + 1` to `r` has `P[r] - P[l]` odd houses. So we need the pairs `l < r` with `P[l] = P[r] - k`. Walk `r` from 1 to `n`, keep `seen[v]` = how many earlier prefixes had the value `v` (start with `seen[0] = 1`), and add `seen[P[r] - k]` each time. This is also `O(n)`, and it handles `k = 0` with no special case. It is the prefix-sum chapter's idea; the window is this chapter's. Both are good to know, and the prefix version also works when the row has values other than 0 and 1, as long as we count an exact sum.

**Complexity boxes.** The brute force is `O(n^2)`. Sorting cannot help, because the order of deliveries is the whole point. Binary search could find each range end in `O(log n)` on the prefix counts (they never go down), giving `O(n log n)`. The window or the prefix counts give `O(n)`, and we cannot do better, because we must read all `n` numbers.

## Writing The Solution

Sanity checks before the code:

- Is the odd test `% 2 != 0` (or `& 1`) everywhere, in the add step and in the remove step?
- Does `atMost` return 0 for a negative `lim`?
- Is the shrinking a `while`?
- Is `right - left + 1` added for every `right`, even when the window is empty?
- Is the answer `atMost(k) - atMost(k - 1)`, both 64-bit?

**Keep the 2 calls apart.** `atMost` starts with its own `odd = 0`, `left = 0` and `total = 0`. If these were shared variables outside the function, the second call would start from where the first one stopped, with `left` near the end of the log, and it would count almost nothing. A function with local variables makes that mistake impossible, which is a good reason to write `atMost` as a function even in a short program.

**About the input size.** `2 · 10^5` numbers need fast input: `ios::sync_with_stdio(false)` and `cin.tie(nullptr)` in C++, the `In` class in Java. The output is 1 number.

**What the overflow looks like.** In the test with `2 · 10^5` even house numbers and `k = 0`, the answer is `20000100000`. A Java program with an `int` count prints `-1474736480`: no crash, no warning, just a wrong number.

**Test it against the brute force.** A short loop that makes random logs of up to 10 numbers from -9 to 9, runs both programs and stops at the first difference, finds the `== 1` bug in a few tries, because half the odd numbers it makes are negative. It finds "add 1 per window" and "print `atMost(k)` alone" just as fast. It cannot find the overflow; that needs the large test on purpose.

[[code-tabs]]

The 5 programs are the same steps: read, call `atMost` 2 times, print the difference. Python's `%` gives `1` for `-5 % 2`, so `x % 2 == 1` would happen to work there, but we write `!= 0` in Python too, so the code reads the same in every language. JavaScript numbers hold whole numbers exactly up to about `9 · 10^15`, far above our counts.

## Testing / Reflection

Let's run the code on Sample 1 and watch both calls: first at most 2 odd houses, then at most 1.

[[visual:k-odd-stretches-dry-run]]

The first call adds 1, 2, 3, 4, 4, 5 (total 19), the second adds 1, 1, 2, 3, 3, 4 (total 14), and `19 - 14 = 5` is printed.

**Time complexity:** `O(n)`: each call moves `right` and `left` at most `n` times each with `O(1)` work, and there are 2 calls. For `n = 2 · 10^5` that is under `10^6` steps, against about `2 · 10^10` for the brute force.

**Space complexity:** `O(n)` for the house numbers; the window itself needs only 3 integers.

Interesting observations:

- **Only the parity matters.** Turning the numbers into a 0/1 row makes the problem "count the subarrays with sum exactly `k`" on a row with no negative values, where a window works.
- **Negative inputs do not always break a window.** What matters is the sign of the values we add up, here 0 and 1, not the sign of the original numbers.
- **`atMost(-1)` must be 0, not a loop that runs away.** A guard of 1 line fixes it.
- **`%` is not the same in every language.** C, C++, Java and JavaScript keep the sign of the left number; Python keeps the sign of the right number.
- **Even houses multiply, odd houses limit.** Each group of `k` odd houses gives a product of 2 gap sizes, so long even runs make the count grow fast while the odd houses decide where stretches may start and end.
- **The count is quadratic in `n`.** With `2 · 10^5` deliveries it reaches `2 · 10^10`.

How we tested it:

- The brute force checked every small test, with numbers of both signs.
- Logs where every odd number is negative catch `x % 2 == 1`; Sample 3 already does.
- `k = 0` tests (Sample 2, all-odd logs, all-even logs) check `atMost(-1) = 0`.
- Logs with even houses in front of the first odd house catch adding 1 per window.
- Every sample catches `atMost(k)` alone.
- `2 · 10^5` even numbers with `k = 0`, and a log with very few odd houses with `k` equal to their number, push the count past `2^31 - 1` and catch an `int` count.
- Logs of `2 · 10^5` deliveries where `k` is at least the number of odd houses make every walk of the brute force reach the end and catch the `O(n^2)` solution.

Common mistakes:

- `x % 2 == 1` as the odd test.
- Forgetting the `lim < 0` guard, so `k = 0` breaks.
- Printing `atMost(k)` alone.
- Adding 1, or adding `right - left + 1`, whenever 1 window has exactly `k`.
- Keeping the count in `int`.
- Sharing `left`, `odd` or `total` between the 2 calls, so the second call starts in the wrong place.

Related problems in this chapter: `exact-k-distinct-subarrays` (the same "at most minus at most" with different values instead of odd numbers), `count-subarrays-sum-at-most` (an "at most" count on a sum with no negative values, the half of this problem that a window does alone) and `shortest-k-ones-window` (a window over a 0/1 row that looks for the shortest stretch with `k` ones).

Interview follow-ups:

- **What if we count stretches with exactly `k` numbers divisible by 3?** The same: turn each number into 1 if `x % 3 == 0` (that test is safe for negative numbers, since the remainder is 0 either way) and 0 otherwise.
- **What if we want at least `k` odd houses?** That is all stretches minus `atMost(k - 1)`.
- **What if the log keeps growing and we must answer after each new delivery?** The prefix-count version answers that: each new delivery adds `seen[P - k]` in `O(1)`.
- **What if we want the sum of the house numbers, not the odd count, to be exactly `k`?** Then the values can be negative, the window breaks, and the prefix-count version with a hash map is the tool.
- **What if `k` changes from question to question?** Store the positions of the odd houses; for each `k`, the answer is a sum over groups of `k` neighbouring odd houses of (even houses before + 1) · (even houses after + 1), which is `O(n)` per question.
- **What if the route is a loop and a stretch may wrap from the last delivery back to the first?** Count the stretches that do not wrap as before. A wrapping stretch is a suffix plus a prefix, so it is the whole loop minus 1 non-empty stretch that touches neither the first nor the last delivery. So count the stretches inside deliveries 2 to `n - 1` with exactly `(total odd) - k` odd houses, with the same 2 calls of `atMost` on that shorter row.

**Revision card:** turn odd/even into 1/0; `exactly(k) = atMost(k) - atMost(k - 1)`; `atMost(-1) = 0`; odd test `x % 2 != 0`; `O(n)`; 64-bit count.

**Before you test a number for odd, ask what `%` does with a minus sign: `x % 2 != 0` is right for every sign, `x % 2 == 1` is right only for half of them.**
