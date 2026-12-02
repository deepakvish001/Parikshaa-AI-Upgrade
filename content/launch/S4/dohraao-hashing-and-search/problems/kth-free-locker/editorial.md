## Problem

**Given `n` taken locker numbers (in any order, with repeats) and `q` questions `k`, print for each question the `k`-th smallest positive locker number that is not taken.**

```
Input:
5 4
2 5 3 9 5
1
2
3
6

Output:
1
4
6
10
```

The taken lockers are 2, 3, 5 and 9 (5 is written twice). The free numbers, from the smallest, are 1, 4, 6, 7, 8, 10, 11, ... So the 1st free locker is 1, the 2nd is 4, the 3rd is 6 and the 6th is 10.

## Understand The Problem

Let's not jump to code. This is a review problem, so the statement does not name the tool. We read it slowly and write down every fact.

- **The lockers are numbered 1, 2, 3, ... with no end.** So there is always a `k`-th free locker, however big `k` is.
- **The register lists `n` taken numbers, unsorted, and a number can appear more than once.** A locker written twice is still 1 taken locker.
- **Each question gives `k` and asks for the `k`-th smallest free number.** "Free" means "not in the register".
- **There are many questions,** up to `2 · 10^5`, and they do not change the register.

The shape of the solution, before we know it:

```
read n, q and the register -> prepare the taken numbers once -> answer each k fast -> print q lines
```

> **Note:** When a problem gives a list and then many questions about it, ask at once what you can prepare before the first question. The preparation is paid once; every question then gets cheaper.

### Questions about the input

- How many taken entries? **From 1 to 2 · 10^5.**
- How many questions? **From 1 to 2 · 10^5.**
- How big is a locker number? **From 1 to 10^18.** That is far over `int`; even `2^31` is only about `2.1 · 10^9`.
- How big is `k`? **From 1 to 10^18.**
- Are the taken numbers sorted? **No.**
- Can they repeat? **Yes,** and a repeat must not count twice.

### Questions about the output

- How many lines? **1 per question.**
- How big can an answer be? At most `k + n`, because at most `n` taken lockers can lie below it. With `k = 10^18` that is about `10^18 + 2 · 10^5`, which still fits in a signed 64-bit number (up to about `9.2 · 10^18`).
- Is the answer always defined? **Yes,** the lockers never run out.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

**Example 1:** Sample 1, taken `2 5 3 9 5`, questions `1 2 3 6` → `1 4 6 10`.

**Why this example?** The register is unsorted and has a repeat. The answers fall in different places: before every taken number (1), in gaps between taken numbers (4 and 6), and after the last taken number (10).

**Example 2:** Sample 2, taken `4 1 3 2 2`, questions `1 3` → `5 7`.

**Why this example?** The taken lockers are exactly 1 to 4, so there is no gap at all. Every answer is after the last taken number: `k + 4`.

**Example 3:** Sample 3, taken `1000000000000000000`, questions `1` and `1000000000000000000` → `1` and `1000000000000000001`.

**Why this example?** The numbers are as large as allowed. Below the taken locker `10^18` there are `10^18 - 1` free numbers, so the `10^18`-th free number is the one right after it. An `int` cannot even read these numbers.

**Example 4:** taken `1`, question `1` → `2`.

**Why this example?** The smallest case where the answer is not `k`. A solution that is off by 1 in the free count prints 1, a taken locker.

Let's start from locker 1 and answer Example 1 by walking: 1 is free (1st), 2 taken, 3 taken, 4 free (2nd), 5 taken, 6 free (3rd), 7 free (4th), 8 free (5th), 9 taken, 10 free (6th). That gives `1, 4, 6, 10`. It is the slowest correct way, and it is fine for tiny numbers.

A smarter walk works on the taken numbers instead. Start with the guess `x = k`, the answer if nothing were taken. Then go through the taken lockers in increasing order, each once. Every taken locker that is at or below `x` pushes the answer 1 further: `x += 1`. Stop at the first taken locker above `x`. For `k = 3`: `x = 3`; taken 2 ≤ 3, so `x = 4`; taken 3 ≤ 4, so `x = 5`; taken 5 ≤ 5, so `x = 6`; taken 9 > 6, stop. The answer is 6.

**A picture with gaps.** Draw the sorted taken lockers on a line: `2 3 5 9`. The free lockers come in gaps: before 2 there is a gap of 1 (locker 1), between 3 and 5 a gap of 1 (locker 4), between 5 and 9 a gap of 3 (lockers 6, 7, 8), and after 9 an endless gap. To find the 6th free locker, use up the gaps from the left: 1 free, then 1 more makes 2, then 3 more makes 5. The 6th is the 1st locker of the endless gap, which is 10. The question "in which gap is the `k`-th free locker?" is the heart of the problem. The running totals of the gaps, `1, 1, 2, 5`, will appear again below, under the name `free`.

### Reading the clues

This is a review chapter, so let's say which words point to which tool.

- **"in any order"** and **"k-th smallest"**: order matters for the answer, but the input has none. That is the "sort it first" clue. Once the taken numbers are sorted, the free numbers between them are easy to count.
- **"a number can appear more than once"**: repeats must be removed, or they count twice. After sorting, repeats sit next to each other, so removing them is 1 pass. (A hash set would also work, but we are going to sort anyway.)
- **"many questions about the same list"**: prepare once, answer each question in O(log n). That is the job of **binary search on a sorted array**.
- **"up to `10^18`"**: walking the numbers is hopeless, and every value is 64-bit.
- **What about a hash set alone?** A set answers "is locker `x` taken?" in O(1), which is exactly what the slow walk over 1, 2, 3, ... asks. But it cannot answer "how many free lockers are below `x`?", because a set has no order. Counting below a value needs sorted data. So the set is the right tool for the slowest idea and the wrong tool for the fast one.

What exactly do we binary search? Let `d[0] < d[1] < ... < d[m - 1]` be the taken lockers, sorted and each once (0-based). Below `d[i]` there are `d[i] - 1` positive numbers, and exactly `i` of them are taken (`d[0]` to `d[i - 1]`). So

```
free(i) = d[i] - 1 - i    (the number of free lockers below d[i])
```

For Sample 1, `d = 2 3 5 9`, so `free = 1 1 2 5`. Read it: below locker 2 there is 1 free locker (1); below 3 still 1; below 5 there are 2 (1 and 4); below 9 there are 5 (1, 4, 6, 7, 8).

Observations:

- **`free(i)` never goes down.** From `d[i]` to `d[i + 1]` the gap `d[i + 1] - d[i] - 1` is at least 0, and that gap is exactly how much `free` grows. So `free` is sorted, and we can binary search on it.
- **The answer for `k` lies after exactly `p` taken lockers, where `p` is the first index with `free(p) ≥ k`.** The taken lockers `d[0..p-1]` have fewer than `k` free numbers below them, so they are all below the answer; `d[p]` has at least `k` free numbers below it, so it is above the answer.
- **Then the answer is `k + p`.** Among the numbers `1..answer`, `k` are free and `p` are taken.
- **If no index has `free(p) ≥ k`, then `p = m`**: every taken locker is below the answer, and the answer is `k + m`.

Sample 3 shows the same rule with huge numbers. `d = 1000000000000000000`, so `free(0) = 10^18 - 1`. For `k = 1`, `free(0) ≥ 1`, so `p = 0` and the answer is `1 + 0 = 1`. For `k = 10^18`, `free(0) = 10^18 - 1` is not enough, so `p = 1` and the answer is `10^18 + 1`. Nothing about the size of the numbers changes the method; only the type must be wide enough.

Check on Sample 1: for `k = 3`, `free = 1 1 2 5`, the first index with `free ≥ 3` is 3, so the answer is `3 + 3 = 6`. For `k = 6`, no index has `free ≥ 6`, so `p = 4` and the answer is `6 + 4 = 10`. For `k = 1`, the first index is 0: answer 1.

**A wrong turn first.** It is easy to write the free count as `d[i] - i`, thinking "the number minus how many are taken before it". On Example 4, `d = 1`, that gives `free(0) = 1`, so for `k = 1` the first index with `free ≥ 1` is 0, and the answer is `1 + 0 = 1`. **But this gives the wrong answer!** Locker 1 is taken. `d[i] - i` counts `d[i]` itself as free. **Lesson: count "numbers below `d[i]`" as `d[i] - 1`, then subtract the taken ones, `i`. Check the formula on the smallest case before trusting it.**

**A second wrong turn.** Someone sorts but forgets to remove repeats. On Sample 1, the sorted list is `2 3 5 5 9`, and the second 5 has index 3, so `free(3) = 5 - 1 - 3 = 1`, and the 9 at index 4 gets `free = 4`. For `k = 6`, no index reaches 6, so `p = 5` and the answer is `11`. **But this gives the wrong answer!** The answer is 10: locker 5 was counted as 2 taken lockers. **Lesson: when the input says "can repeat", decide right away whether a repeat means anything. Here it does not, so remove repeats before you count.**

**A third wrong turn.** A tempting shortcut: "count the taken lockers that are at most `k`, and add that count to `k`". On taken `1 2` with `k = 1`, 1 taken locker is at most 1, so it prints `1 + 1 = 2`. **But this gives the wrong answer!** Locker 2 is taken too; the answer is 3. Moving the guess from `k` to `k + 1` can land on another taken locker, which pushes it again, and that one can push it again. A single count of "taken lockers at most `k`" sees only the first push. **Lesson: when an answer moves because of the things below it, the count of those things must be taken at the answer, not at the first guess. The free count `d[i] - 1 - i` does exactly that.**

### Brute force

For every question, walk the sorted, repeat-free taken lockers and push the guess, as in the smarter walk above.

```
sort the taken numbers and remove repeats -> d[0..m-1]
for each k:
    x = k
    for each t in d:
        if t <= x: x += 1
        else: break
    print x
```

It is correct: when we reach `t`, `x` is the `k`-th free number among those up to the taken lockers seen so far, and a taken locker at or below `x` hides 1 of those free numbers, so the answer moves 1 further. A taken locker above `x` cannot matter, and neither can any later one.

How slow is it? Up to `m` steps per question. With `m = 2 · 10^5` and `q = 2 · 10^5`, that is `4 · 10^10` steps in the worst case. The plain walk over the numbers 1, 2, 3, ... is far worse: a question with `k = 10^9` walks `10^9` numbers by itself. Our C++ version of that walk ran out of time on every large test.

Where is the waste? Every question walks the same sorted list from the start, and the place where it stops (the first `t` above `x`) is exactly the first index with `free(i) ≥ k`. That "first index where a sorted condition becomes true" is what binary search finds in O(log m).

### Optimal

**Step 1: prepare.** Sort the taken numbers and remove repeats: `d[0..m-1]`. O(n log n).

**Step 2: each question.** Binary search the first index `p` with `d[p] - 1 - p ≥ k`, using the closed template with an answer variable that starts at `m`:

```
lo = 0, hi = m - 1, pos = m
while lo <= hi:
    mid = lo + (hi - lo) / 2
    if d[mid] - 1 - mid >= k: pos = mid, hi = mid - 1   # true here: look left for an earlier one
    else:                     lo = mid + 1              # false here: the first true is to the right
print k + pos
```

When the condition is true at `mid`, `mid` is a candidate for the first true, so we save it and search left. When it is false, everything up to `mid` is false (the condition is sorted), so we search right. Starting `pos` at `m` handles "never true" with no extra `if`.

Let's walk Sample 1 with `d = 2 3 5 9`, `free = 1 1 2 5`:

| `k` | `lo..hi` | `mid` | `free(mid)` | `≥ k`? | `pos` |
|---|---|---|---|---|---|
| 1 | 0..3 | 1 | 1 | yes | 1 |
| 1 | 0..0 | 0 | 1 | yes | 0 |
| 2 | 0..3 | 1 | 1 | no | 4 |
| 2 | 2..3 | 2 | 2 | yes | 2 |
| 3 | 0..3 | 1 | 1 | no | 4 |
| 3 | 2..3 | 2 | 2 | no | 4 |
| 3 | 3..3 | 3 | 5 | yes | 3 |
| 6 | 0..3 | 1 | 1 | no | 4 |
| 6 | 2..3 | 2 | 2 | no | 4 |
| 6 | 3..3 | 3 | 5 | no | 4 |

The answers are `1 + 0 = 1`, `2 + 2 = 4`, `3 + 3 = 6` and `6 + 4 = 10`. All match the walk.

Sample 2: `d = 1 2 3 4`, so `free = 0 0 0 0`. No index ever has `free ≥ 1`, so `pos = 4` for every question: `1 + 4 = 5` and `3 + 4 = 7`. The repeat of 2 in the register was removed, otherwise the answers would be 1 too large.

> **Note:** The half-open form (`lo = 0`, `hi = m`, `while (lo < hi)`, `hi = mid`) also finds the first true and gives `pos = m` for free. It is a fine tool, but use one template everywhere in a timed round. Mixing their updates is how infinite loops are born.

**C++.**

```cpp
sort(d.begin(), d.end());
d.erase(unique(d.begin(), d.end()), d.end());
long long m = d.size();
// for each question k:
long long lo = 0, hi = m - 1, pos = m;
while (lo <= hi) {
    long long mid = lo + (hi - lo) / 2;
    if (d[mid] - 1 - mid >= k) {
        pos = mid;
        hi = mid - 1;
    } else {
        lo = mid + 1;
    }
}
long long ans = k + pos;
```

`unique` moves the repeats to the back and returns where the repeat-free part ends; `erase` cuts them off. It only works on a sorted range, which is why the sort comes first. `lo`, `hi` and `mid` are `long long` here, so `d[mid] - 1 - mid` is a 64-bit subtraction with no mixing of types.

**Java.**

```java
Arrays.sort(t);
int m = 0;
long[] d = new long[n];
for (int i = 0; i < n; i++)
    if (m == 0 || t[i] != d[m - 1]) d[m++] = t[i];
// for each question k:
int lo = 0, hi = m - 1, pos = m;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (d[mid] - 1 - mid >= k) {
        pos = mid;
        hi = mid - 1;
    } else {
        lo = mid + 1;
    }
}
long ans = k + pos;
```

Indexes stay `int` (at most `2 · 10^5`), but `d[mid] - 1 - mid` is computed as `long`, because `d` is a `long[]`. `Arrays.sort` on a `long[]` sorts primitive numbers, which is fast; sorting a `Long[]` would box every value and be much slower.

**Why is it correct?** `free(i)` is non-decreasing, so the condition `free(i) ≥ k` is false for a prefix of the indexes and true for the rest. The closed binary search returns the first true index, or `m`. All taken lockers before that index have fewer than `k` free numbers below them, so they are below the `k`-th free number; all from that index on have at least `k` free numbers below them, so they are above it. With `p` taken lockers below the answer and `k` free ones up to and including it, the answer is `k + p`.

**Complexity boxes.** The walk over the numbers is O(k) per question, hopeless for `k = 10^18`. The walk over the sorted list is O(m) per question, `4 · 10^10` in all. Sorting costs O(n log n) once, and then each question is O(log m), about 18 steps. That is the best we can hope for with unsorted input: we must sort or do something as costly to know the order at all.

## Writing The Solution

Sanity checks first:

- Are the taken numbers sorted, and are the repeats removed?
- Is the free count `d[i] - 1 - i`, with the `- 1`?
- Does `pos` start at `m`, so "after every taken locker" works?
- Is the search the closed template: `while (lo <= hi)`, `hi = mid - 1` when true, `lo = mid + 1` when false?
- Are the numbers, `k` and the answer all 64-bit, and read as 64-bit?

**About reading.** In Java, `Integer.parseInt` on `1000000000000000000` throws `NumberFormatException`. Read every number with `nextLong()`. In C++, reading into an `int` fails silently and leaves the stream broken, so every later answer is garbage. Choose the type from the constraints before the first line of code.

**A cheap self-check.** Every answer `x` must satisfy 2 facts: `x` is not taken, and exactly `k - 1` free lockers lie below it. The second fact is `x - 1 - (taken lockers below x) = k - 1`. While debugging, you can assert both for each answer with 1 more binary search. On Sample 1, `x = 6` for `k = 3`: 6 is not taken, and the taken lockers below 6 are 2, 3 and 5, so `6 - 1 - 3 = 2 = k - 1`. Such a check is slow to write in a contest, but in practice it catches the off-by-one mistakes at once.

**About output.** Up to `2 · 10^5` answer lines: build them in 1 string (C++) or a `StringBuilder` (Java) and print once.

**Test it against the brute force.** A stress test with up to 8 taken numbers from 1 to 12 and `k` from 1 to 15 finds both wrong turns in a few tries: small ranges make repeats and a taken locker 1 common. It does not find the `int` problem, which is why the hidden tests include numbers above `2^31` on purpose.

[[code-tabs]]

The 5 programs do the same thing. C++ uses `sort` and `unique`, Java and C sort and then copy each new value once, and Python uses `sorted(set(...))`. JavaScript must use `BigInt`, because numbers up to `10^18` are not exact as plain numbers (only whole numbers up to about `9 · 10^15` are); it stores `free(i)` for every `i` and searches that array.

## Testing / Reflection

Let's run the code on Sample 1. We watch the binary search of each question: the range, `mid`, the free count at `mid`, and where the first true index ends up.

[[visual:free-locker-dry-run]]

The 4 questions need 2, 2, 3 and 3 checks. Their first true indexes are 0, 2, 3 and "none" (4), so the answers are 1, 4, 6 and 10.

**Time complexity:** O(n log n) to sort and remove repeats, then O(log m) per question: O(n log n + q log n) in all. For `n = q = 2 · 10^5` that is a few million steps.

**Space complexity:** O(n) for the sorted list.

Interesting observations:

- **"k-th missing" becomes "first index where a sorted count reaches k".** The count `d[i] - 1 - i` turns a question about missing numbers into a binary search on numbers we have.
- **Sorting brings repeats together.** Removing them after a sort is 1 pass, with no hash set needed.
- **The answer variable can start outside the array.** `pos = m` stands for "after the last taken locker", and the same formula `k + pos` covers it.
- **The answer is never far from `k`.** It is `k` plus a number between 0 and `m`. That bound is also a quick sanity check on any output.

How we tested it:

- The brute force checked every small test, walking the sorted list for each question.
- A register with locker 1 taken, and questions whose answer sits right after a taken locker, catch `d[i] - i`.
- Registers where most lockers are written 2 or 3 times catch a missing repeat removal.
- Lockers 1 to `n` all taken, so every answer is `k + n`, check `pos = m`.
- Numbers near `10^18`, and a question with `k = 10^18`, check 64-bit reading and arithmetic.
- `2 · 10^5` register entries with only 9 different numbers, and `2 · 10^5` questions, check the sizes.
- Large tests with `k` up to `10^9` make walking the numbers far too slow.

Common mistakes:

- Forgetting to remove repeats.
- Writing the free count as `d[i] - i`.
- Starting the answer index at `-1` or `m - 1` instead of `m`, so "after every taken locker" breaks.
- Reading the numbers into `int`.
- Walking the numbers 1, 2, 3, ... for every question.

Edge cases tested: 1 taken locker; locker 1 taken; every locker from 1 to `n` taken; a register of only repeats; answers before, between and after the taken lockers; and the largest numbers.

Related problems in this chapter: `streak-with-k-sick-leaves` (sorted distinct days again, with gaps measured the same way), `one-swap-to-sorted-shelf` (comparing with a sorted copy) and `name-boards-from-letter-stock` (binary search on the answer instead of on an array).

Interview follow-ups:

- **What if the questions come sorted by `k`?** Then 1 pointer moving forward through `d` answers all of them in O(n + q) after sorting.
- **What if a locker can be freed or taken between questions?** The sorted array goes stale. Use an order-statistics structure, such as a Fenwick tree over compressed numbers, or a balanced tree, and search it in O(log^2 n) or O(log n).
- **What if you need the `k`-th free locker at or after locker `s`?** Add the free lockers below `s` to `k`: that is `s - 1` minus the taken lockers below `s`, found with 1 more binary search. Then answer as before.
- **What if the lockers are numbered from 0 instead of 1?** Below `d[i]` there are now `d[i]` numbers, so the free count is `d[i] - i`, and the answer is `k - 1 + pos`, because the 1st free locker can be 0. The formula that was a bug here becomes right there, which is why it pays to derive it from the numbering, not to remember it.
- **What if there were only 1 question?** Sorting is still the simplest. A selection-style method could avoid the full sort, but the gain is small and the code is much longer.

**Revision card:** sort, remove repeats; `free(i) = d[i] - 1 - i` never decreases; for each `k`, closed binary search for the first `i` with `free(i) ≥ k`, starting `pos = m`; the answer is `k + pos`; all 64-bit.

**When the input is an unsorted list and the questions are about order, sort it once, clean it, and turn each question into "the first index where a sorted value reaches a target".**
