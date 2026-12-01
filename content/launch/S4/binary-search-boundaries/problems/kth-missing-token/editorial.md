## Problem

**Given the numbers in use `a[1] < a[2] < ... < a[n]`, answer `q` questions: what is the `k`-th smallest positive number that is not in the list?**

```
Input:
4 3
2 3 7 10
1
3
7

Output:
1
5
11
```

The free numbers are 1, 4, 5, 6, 8, 9, 11, 12, and so on. The 1st free number is 1, the 3rd is 5, and the 7th is 11, which is already past the last number in use.

## Understand The Problem

Let's not jump to code. Let's draw the number line for Sample 1 and mark what is used and what is free.

| number | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| state | free | used | used | free | free | free | used | free | free | used | free | free |
| free so far | 1 | 1 | 1 | 2 | 3 | 4 | 4 | 5 | 6 | 6 | 7 | 8 |

The question "the `k`-th free number" means: walk the number line from 1 and stop at the number where "free so far" first becomes `k` on a free number. For `k = 3` that is 5. For `k = 7` it is 11.

The list is short (up to 10^5 numbers), but the number line is long: numbers in use go up to 10^12, and so does `k`. **We cannot walk the number line.** We can only work with the list.

So let's look at the list itself and ask, for each number in use, "how many free numbers are below it?" Take `a[i]` with a 0-based index `i`:

- There are `a[i] - 1` positive numbers below `a[i]`: `1, 2, ..., a[i] - 1`.
- Of those, exactly `i` are in use: `a[0], ..., a[i - 1]`, because the list is strictly increasing.
- So **`miss(i) = a[i] - i - 1` free numbers lie below `a[i]`.**

For Sample 1:

| i | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| a[i] | 2 | 3 | 7 | 10 |
| miss(i) = a[i] - i - 1 | 1 | 1 | 4 | 6 |

Check with the number line: below 7 the free numbers are 1, 4, 5, 6, that is 4. Below 10 they are 1, 4, 5, 6, 8, 9, that is 6. The formula works without looking at the number line at all.

> **Note:** When a problem talks about things that are **not** in a list, try to count them using the things that **are** in the list. "How many are missing before index `i`" is a number you can compute from `a[i]` and `i` alone, and that turns a question about an infinite line into a question about a short array.

The shape of the solution, before we know it:

```
read n, q and a[0..n-1] -> for each k, find where the k-th free number falls among the used numbers -> print it
```

### Questions about the input

- How many numbers in use? **From 1 to 10^5.**
- How many questions? **From 1 to 10^5.**
- How big are the numbers and `k`? **Up to 10^12.** That is far above `2,147,483,647`, so **64-bit everywhere**: `long long` in C++, `long` in Java.
- Is the list sorted? **Yes, strictly increasing,** so no number repeats.
- Can the list start above 1? **Yes.** Then 1 is free, and many free numbers can come before `a[0]`.
- Can `k` be larger than the free count below the last number? **Yes.** Then the answer is past the whole list.

### Questions about the output

- How many lines? **1 per question, `q` lines.**
- How big can an answer be? At most `k + n`, so up to `10^12 + 10^5`. **64 bits again.**
- Can the answer be a number in use? **Never.** It is free by definition. That gives a quick check on any program: if it ever prints a number from the list, it is wrong.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's answer a few questions by hand.

**Example 1:** Sample 1, `a = 2 3 7 10`, `k = 1, 3, 7` → `1`, `5`, `11`.

**Why this example?** The 3 answers fall in 3 different places: before the first number in use, in a gap in the middle, and after the last number in use. Every solution must handle all 3.

**Example 2:** Sample 2, `a = 1 2 3 4 5`, `k = 1, 4` → `6`, `9`.

**Why this example?** Nothing is free inside the list: `miss(i) = 0` for every `i`. Every answer is past the end, so it checks the "never true" case of the search.

**Example 3:** Sample 3, `a = 999999999999 1000000000000`, `k = 999999999998, 999999999999, 1000000000000` → `999999999998`, `1000000000001`, `1000000000002`.

**Why this example?** Every number is above 2^31, so a 32-bit program fails on reading. It also has `k` exactly equal to `miss(0)`, where the answer is the number just below `a[0]`.

**Example 4:** `a = 3 5 9`, `k = 2, 3, 5` → `2`, `4`, `7`.

**Why this example?** Here `miss = 2, 3, 6`, and the asked `k` values equal `miss(0)` and `miss(1)`, and fall inside the gap before `a[2]`. It is the test for `>=` against `>` in the search, and for off-by-one slips in `miss`.

Let's start from index 0 and answer Example 1 by hand, but this time using the list, not the number line.

- `k = 1`: `miss(0) = 1 >= 1`. So already below `a[0] = 2` there is at least 1 free number. The answer is below 2, and no number in use is below it: the answer is the 1st free number with 0 used numbers before it, `1 + 0 = 1`.
- `k = 3`: `miss(0) = 1 < 3`, `miss(1) = 1 < 3`, `miss(2) = 4 >= 3`. So the 3rd free number is below `a[2] = 7` but above `a[1] = 3`. Below it are 2 used numbers (2 and 3), so the answer is `3 + 2 = 5`. Check: free numbers 1, 4, 5. Yes.
- `k = 7`: `miss(0..3) = 1, 1, 4, 6`, all below 7. So the 7th free number is above the last number in use, with all 4 used numbers below it: `7 + 4 = 11`.

Observations:

- **`miss(i)` never goes down.** The next number in use is at least 1 larger: `a[i + 1] >= a[i] + 1`, so `miss(i + 1) = a[i + 1] - i - 2 >= a[i] - i - 1 = miss(i)`. More precisely, it grows by exactly the size of the gap between `a[i]` and `a[i + 1]`.
- **So "`miss(i) >= k`" is false, false, ..., true, true.** That is a first-true question, the pattern of this whole chapter.
- **The first true index `i` tells how many used numbers are below the answer.** Exactly `i` of them: `a[0], ..., a[i - 1]`.
- **Once we know `i`, the answer is `k + i`.** Among the numbers `1..v`, `k` are free and `i` are used, so `v = k + i`.
- **If no index is true, `i = n`.** All `n` used numbers are below the answer, and it is `k + n`.

**Why is `k + i` really the `k`-th free number?** Let `i` be the first index with `miss(i) >= k`, and let `v = k + i`. Since `miss(i - 1) < k` (or `i = 0`), we get `a[i - 1] - i < k`, so `a[i - 1] < k + i = v`. Since `miss(i) >= k`, we get `a[i] - i - 1 >= k`, so `a[i] >= v + 1 > v`. So `v` sits strictly between `a[i - 1]` and `a[i]`: it is free, and exactly `i` numbers in use are below it. Then the free numbers up to `v` are `v - i = k` of them, with `v` itself the last: `v` is the `k`-th free number. When `i = n`, only the first part is needed, and it holds the same way.

**A wrong turn first.** It is easy to think "below `a[i]` there are `a[i] - i` free numbers": the count of numbers minus the count of used ones. Let's try Example 4, `a = 3 5 9`, `k = 3`. That formula gives `3, 4, 7`; the first index with at least 3 is `i = 0`, so the answer is `3 + 0 = 3`. **But this gives the wrong answer!** 3 is in use; the 3rd free number is 4. The numbers below `a[i]` are `a[i] - 1`, not `a[i]`: `a[i]` itself is not below itself. **Lesson: when a formula counts "how many before", test it on the smallest case by hand. For `a = 3` at index 0, the numbers below are 1 and 2, so 2 free numbers, `3 - 0 - 1`.**

**A second wrong turn.** We copy the first-true template from an earlier problem where the answer was an index of the array, so we start `ans = n - 1`, "the last index". On Example 1, `k = 7`, nothing is true, `ans` stays 3, and we print `7 + 3 = 10`. **But this gives the wrong answer!** 10 is in use; the answer is 11. The default of a first-true search must be what the answer is when the test is never true. Here "never true" means all `n` numbers are below the answer, so the default is `n`. **Lesson: the default of first true is not a habit, it is part of the meaning. Ask "what if no index passes?" and answer it from the story.**

**A third wrong turn.** We write everything in `int`. In Java, `Integer.parseInt("999999999999")` throws, and the program crashes on Sample 3. In C++, reading 10^12 into an `int` fails and leaves garbage. Even when the inputs fit, `k + i` can overflow: `k = 2147483647` with 5 used numbers below gives `2147483652`, past the `int` range. **Lesson: look at the limits before choosing types. 10^12 means 64 bits for the numbers, for `k`, for `miss` and for the answer.**

### Brute force

The plain way follows the story: count up the numbers 1, 2, 3, ... and skip the ones in use, until `k` free numbers have been seen.

```
for each k:
    v = 0, seen = 0, i = 0
    while seen < k:
        v = v + 1
        if i < n and a[i] == v: i = i + 1     (v is in use)
        else: seen = seen + 1                  (v is free)
    print v
```

It is clearly correct, but its cost is the answer itself: about `k + n` steps per question. With `k = 10^12`, a single question takes `10^12` steps, which is many minutes. Sample 3 alone is too slow for it.

A smarter brute force walks the list instead of the number line: for `i = 0, 1, 2, ...`, stop at the first `i` with `a[i] - i - 1 >= k`, and print `k + i` (or `k + n`). That is O(n) per question, and it is what we use to check the small tests. But with `n = q = 10^5` it is `10^10` steps, still far too slow.

Where is the waste? The smarter brute force tests "`miss(i) >= k`" at every `i` from the left, but that test is false, false, ..., true, true. A test with that shape needs only about 17 looks on 10^5 indexes, not 10^5.

### Optimal

For each `k`, find the first `i` with `a[i] - i - 1 >= k` by the first-true template, with the default `n`, and print `k + i`.

```
lo = 0, hi = n - 1, ans = n
while lo <= hi:
    mid = lo + (hi - lo) / 2
    if a[mid] - mid - 1 >= k: ans = mid, hi = mid - 1
    else: lo = mid + 1
print k + ans
```

We never build an array `miss`. The value `a[mid] - mid - 1` is computed when the search looks at `mid`, which is O(1).

Let's walk Example 4, `a = 3 5 9` (`miss = 2, 3, 6`):

- `k = 2`: `lo = 0, hi = 2`. `mid = 1`: `5 - 1 - 1 = 3 >= 2`, so `ans = 1, hi = 0`. `mid = 0`: `3 - 0 - 1 = 2 >= 2`, so `ans = 0, hi = -1`. Print `2 + 0 = 2`.
- `k = 3`: `mid = 1`: `3 >= 3`, so `ans = 1, hi = 0`. `mid = 0`: `2 >= 3`? No, `lo = 1`. Print `3 + 1 = 4`.
- `k = 5`: `mid = 1`: `3 >= 5`? No, `lo = 2`. `mid = 2`: `9 - 2 - 1 = 6 >= 5`, so `ans = 2, hi = 1`. Print `5 + 2 = 7`.

Check with the number line: the free numbers are 1, 2, 4, 6, 7, 8, 10, ... The 2nd is 2, the 3rd is 4, the 5th is 7. All 3 match.

And Example 2, `a = 1 2 3 4 5`: every `miss(i)` is 0, so for any `k >= 1` the test is never true, `ans` stays 5, and the answers are `1 + 5 = 6` and `4 + 5 = 9`.

Example 3 shows the same steps with big numbers. `a = 999999999999 1000000000000`, so `miss(0) = 999999999999 - 0 - 1 = 999999999998` and `miss(1) = 1000000000000 - 1 - 1 = 999999999998`: the 2 numbers in use are next to each other, so no free number lies between them. For `k = 999999999998`: `mid = 0`, `miss(0) >= k`, so `ans = 0`, and the answer is `999999999998 + 0 = 999999999998`, the number just below `a[0]`. For `k = 999999999999`: `mid = 0` fails, `lo = 1`; `mid = 1` fails too, `lo = 2`; the loop ends with `ans = 2`, and the answer is `999999999999 + 2 = 1000000000001`, the first number after the list. Nothing in the search depends on the size of the numbers; only the types do.

**A picture that helps.** Think of the used numbers as fence posts on the number line and the free numbers as the gaps between them. The gap before `a[0]` holds `a[0] - 1` free numbers. The gap between `a[i - 1]` and `a[i]` holds `a[i] - a[i - 1] - 1` free numbers. Then `miss(i)` is just the total size of all the gaps up to the post `a[i]`: a **prefix sum of the gap sizes**, which is why it never goes down. The question "where is the `k`-th free number?" becomes "in which gap does the running total of gap sizes first reach `k`?", and the first-true search answers it without adding up the gaps one by one, because `a[i] - i - 1` gives each running total directly. After the last post the gap never ends, which is the default `n`.

> **Note:** The test uses `>=`, not `>`. With `>`, Example 4 with `k = 2` would skip index 0 (its `miss` is exactly 2) and print `2 + 1 = 3`, a number in use. "The `k`-th free number is below `a[i]`" means "at least `k` free numbers are below `a[i]`".

**C++.**

```cpp
// a is vector<long long>, k is long long
int lo = 0, hi = n - 1, ans = n;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (a[mid] - mid - 1 >= k) {
        ans = mid;
        hi = mid - 1;
    } else {
        lo = mid + 1;
    }
}
long long result = k + ans;
```

`a[mid] - mid - 1` mixes a `long long` and an `int`; C++ turns `mid` into `long long` first, so the subtraction is done in 64 bits. `k + ans` is also 64-bit, because `k` is.

**Java.**

```java
// a is long[], k is long
int lo = 0, hi = n - 1, ans = n;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (a[mid] - mid - 1 >= k) {
        ans = mid;
        hi = mid - 1;
    } else {
        lo = mid + 1;
    }
}
long result = k + ans;
```

The same program. The indexes stay `int`, because there are at most 10^5 of them; only the values are `long`. Java widens `mid` and `ans` to `long` in these expressions, so nothing wraps.

**Another way that also passes.** Binary search on the answer value `v` instead of the index: the count of free numbers up to `v` is `v` minus the count of `a[i] <= v`, which never goes down as `v` grows, so the answer is the first `v` with that count `>= k`. Each step of that search needs an inner binary search (an upper bound) on the list, so it costs O(log(10^12) · log n) per question, about 40 · 17 looks. It works, but it is slower and has 2 searches to get right. Searching on the index with `miss(i)` is the cleaner idea, because the list already holds the information.

> **Note:** You may have seen binary search written as `while (lo < hi)` with `hi = mid`. That half-open form can find the same first true, but in this chapter we keep the 1 closed template, `while (lo <= hi)` with `ans = mid; hi = mid - 1` and `lo = mid + 1`, so the default `ans = n` stays visible in the code.

**Complexity boxes.** Counting up is O(k + n) per question. Walking the list is O(n) per question. The first-true search is O(log n) per question. Reading the input is O(n + q). So the total is O(n + q log n). We cannot do much better with the list as given, because each question has its own `k`.

## Writing The Solution

If `miss(i) = a[i] - i - 1` and the default `n` are clear, the code is a few lines. Sanity checks first:

- Are the numbers, `k` and the answer all 64-bit?
- Is the free count `a[mid] - mid - 1`, with the `- 1`?
- Is the test `>= k`, not `> k`?
- Does `ans` start at `n`, not `n - 1` or `-1`?
- Is the printed value `k + ans`, not `a[ans]` or `k + ans + 1`?
- Is the input read fast, and are all `q` answers collected in 1 output string?

**About the input size.** The largest tests have up to 10^5 numbers in use and tens of thousands of questions with 13-digit values, close to 900 KB of input. So C++ uses `ios::sync_with_stdio(false)` and `cin.tie(nullptr)`, Java uses the small `In` class (a `BufferedReader` with a `StringTokenizer`, with `nextLong` for the values), and both build the whole output in 1 string before printing.

**Test it against the brute force.** A small script with numbers up to 30, `k` up to 30, and the count-up brute force finds every bug in this section, because on small numbers the count-up is instant. Add 1 hand-made test with values above 2^31; small random tests never reach them, and they are where the type mistakes live.

[[code-tabs]]

The C++ and Java code match step by step: read the input, and for each `k` run the first-true search on `a[mid] - mid - 1 >= k` with the default `n`, then print `k + ans`. The C version is the same program with `scanf` and `%lld`. In JavaScript every number here is below `2^53`, so plain numbers hold all values and answers exactly.

## Testing / Reflection

Let's run the code on Sample 1. We watch the first-true search move left each time it finds enough free numbers, and then the answer `k + ans`.

[[visual:free-number-dry-run]]

For `k = 1` the search ends at index 0, so the answer is `1 + 0 = 1`. For `k = 3` it ends at index 2, so the answer is `3 + 2 = 5`. For `k = 7` no index has enough free numbers below it, `ans` stays at `n = 4`, and the answer is `7 + 4 = 11`.

**Time complexity:** O(log n) per question for the search, so O(n + q log n) in all, counting the input. For `n = q = 10^5` that is about `10^5 · 17`, under `2 · 10^6` steps, against up to `10^10` for the list walk and up to `10^17` for counting up.

**Space complexity:** O(n) for the list. `miss` is never stored.

Interesting observations:

- **What is missing can be counted from what is present.** `a[i] - i - 1` turns an infinite number line into an array of `n` counts.
- **Strictly increasing input gives a non-decreasing count.** Each gap adds its size to `miss`, and the gap is never negative.
- **The first-true index has a meaning, not just a position.** It is the number of used numbers below the answer, which is why the answer is `k + i`.
- **The default matters as much as the loop.** "Past the end" is a real answer here, and `n` is its index.
- **The answer is never in the list.** That simple fact catches 2 of the wrong turns at once.
- **A derived array does not have to be stored.** The search only reads `miss(mid)` at about 17 places per question, so computing it on the spot is cheaper than building it.

How we tested it:

- The brute force (the list walk) checked every small test.
- `k` equal to `miss(i)`, and 1 more or less, for many `i`, catches `a[i] - i` and `>` instead of `>=`.
- Lists with nothing free inside them (1 to `n`), and questions whose answer is past the end, catch the default `n - 1`.
- Lists starting near 10^12, `k` up to 10^12, and `k = 2147483647` with a few numbers in use catch 32-bit types.
- Lists made of runs of numbers in a row with huge jumps between them check gaps of every size.
- Large `k` in many tests catches counting up 1, 2, 3, ...

**What overflow looks like.** Take the edge test `a = 1 2 3 4 5` with `k = 2147483647`. The true answer is `2147483647 + 5 = 2147483652`. A Java program that reads with `nextInt` happens to survive the reading, because `2147483647` is exactly the largest `int`, but `k + ans` in `int` wraps around to `-2147483644`, a negative account number. On Sample 3 the same program does not even get that far: `Integer.parseInt` throws on `999999999999` and the program stops with an error. Nothing about the search is wrong in either case; only the types are.

Common mistakes:

- `a[i] - i` instead of `a[i] - i - 1`.
- Starting `ans` at `n - 1` or `-1`.
- `>` instead of `>=` in the test.
- `int` for the numbers, for `k`, or for `k + i`.
- Printing `a[ans] - 1` or some other value from the list instead of `k + ans`.
- Counting up the number line, which is linear in the answer, not in the list.

Related problems in this chapter: `first-and-last-roll-call` (first true and last true on a sorted list), `last-affordable-day` (last true on a sorted list of prices) and `first-tall-enough-pole` (first true on a derived array, the running maximum of the heights).

Interview follow-ups:

- **What if the free numbers start at 0, not 1?** Then `miss(i) = a[i] - i`, and the answer is `k - 1 + i`. Redo the smallest case by hand to see it.
- **What if the question is "the `k`-th free number above `L`"?** Count the free numbers up to `L - 1` with the same idea (an upper bound on `L - 1` gives the used count), add that to `k`, and ask the usual question.
- **What if the list is not sorted?** Sort it once in O(n log n); if it can have repeats, remove them first, or `miss` will be wrong.
- **What if numbers are added to the list between questions?** Then `a` changes and the indexes shift. A balanced tree or a Fenwick tree over compressed values can count "used numbers up to `v`", and a binary search on `v` then answers each question in O(log^2).
- **What if all questions are known in advance?** Sort them by `k` and move 1 pointer along the list as `k` grows: O(n + q log q) with no binary search at all, a 2-pointer version of the same idea.

**Revision card:** `miss(i) = a[i] - i - 1` free numbers lie below `a[i]`, never decreasing; first true of `miss(i) >= k` with default `n`; answer `k + i`; O(n + q log n); 64-bit everywhere; traps: `a[i] - i`, default `n - 1`, `int`, counting up.

**When you search for something that is not there, count it through what is there, and let the index you find tell you how far to shift.**
