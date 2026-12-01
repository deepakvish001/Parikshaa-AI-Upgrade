## Problem

**A gate book has `n` lines, each holding a visitor's name, and the lines are sorted in dictionary order, so a name that repeats fills a block of lines in a row. For each of `q` questions `(x, y)` with `x ≤ y`, print how many lines lie from the first line with `x` to the last line with `y`, both included, or 0 if `x` or `y` is not in the book.**

```
Input:
8 4
asha asha bina chetan chetan chetan dev meena
asha chetan
bina bina
chetan meena
bina farhan

Output:
6
1
5
0
```

The book has 8 lines. `asha` is on lines 1 and 2, `bina` on line 3, `chetan` on lines 4 to 6, `dev` on line 7 and `meena` on line 8. The first question runs from line 1 (the first `asha`) to line 6 (the last `chetan`): 6 lines. `bina bina` is just line 3. `chetan meena` runs from line 4 to line 8: 5 lines. `farhan` never visited, so the last question prints 0.

## Understand The Problem

Let's slow down and read the question again, because it hides 2 different searches.

- **The first finger** goes on the **first** line with the name `x`. If `x` fills lines 4 to 6, the finger goes on line 4.
- **The second finger** goes on the **last** line with the name `y`. If `y` fills lines 4 to 6, this finger goes on line 6.
- **The answer** counts the lines from the first finger to the second, both ends included. If the fingers are on lines `f` and `l` (1-based), that is `l - f + 1`.
- **A missing name** means a finger has nowhere to go. Then the answer is 0, even if there are lines "between" the 2 names in dictionary order.

So the book is sorted, every name forms 1 block, and each question asks for the start of one block and the end of another. When `x = y`, the start and the end belong to the same block, and the answer is the size of that block: how many times that visitor came.

What does "dictionary order" mean for names like `ram` and `rama`? Compare letter by letter. The first place where 2 names differ decides. If one name runs out first, the shorter name comes first. So `ra` < `ram` < `rama` < `ramesh` < `rani`. This is exactly how strings compare in C++ (`<` on `std::string`), in Java (`compareTo`), in Python and in JavaScript, so we never write the comparison ourselves.

> **Note:** "From the first `x` to the last `y`" is **not** the same as "names between `x` and `y`". In Sample 2 the book is `ram ram rama ramesh` and the question `ra ram` asks about `ra`, which is not in the book. The lines with names from `ra` to `ram` are lines 1 and 2, but the answer is 0, because the first finger has no `ra` to sit on. Read the statement twice when a problem says "first" or "last".

The shape of the solution, before we know it:

```
read n, q and the n names -> for each (x, y): find where x starts and where y ends -> check both -> print 1 number
```

### Questions about the input

- How many lines? **From 1 to 2 · 10^5.**
- How many questions? **From 1 to 10^5.**
- How long is a name? **1 to 10 lowercase letters.** No spaces, no capitals.
- Is the book sorted? **Yes, in dictionary order,** and a name may repeat any number of times.
- Is `x ≤ y` always? **Yes.** `x = y` is allowed. So when both are present, the first `x` is never after the last `y`.
- Are `x` and `y` always in the book? **No.** Either one, or both, may be missing.

### Questions about the output

- How many lines? **1 per question, `q` lines.**
- What is the smallest answer? **0,** when a name is missing. If both are present, the answer is at least 1.
- What is the largest answer? **`n`,** when `x` is the first name of the book and `y` is the last. That fits in an `int` easily.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's answer a few questions by hand.

**Example 1:** Sample 1, the book `asha asha bina chetan chetan chetan dev meena` with `(asha, chetan)`, `(bina, bina)`, `(chetan, meena)`, `(bina, farhan)` → `6`, `1`, `5`, `0`.

**Why this example?** It has a name that repeats at the start (`asha`), a name that appears once (`bina`), a block of 3 in the middle (`chetan`), and the last name of the book (`meena`). The first question starts at line 1, the third ends at line `n`, and the last question has a missing `y` that sits in dictionary order between 2 real names, `dev` and `meena`.

**Example 2:** Sample 2, the book `ram ram rama ramesh` with `(ram, rama)`, `(rama, ramesh)`, `(ra, ram)` → `3`, `2`, `0`.

**Why this example?** Every name is a prefix of the next one. It checks that we compare whole names in dictionary order and do not stop at the first letters. The last question has a missing `x` that is shorter than every name in the book.

**Example 3:** Sample 3, the book `kavya kavya kavya` with `(kavya, kavya)`, `(kavya, zoya)`, `(amit, kavya)` → `3`, `0`, `0`.

**Why this example?** It is the smallest book that still shows every trap. `x = y` gives the size of the block. A missing `y` after every name, and a missing `x` before every name, both give 0, even though the "lines between" them are all 3 lines of the book.

Let's start from line 1 and answer Example 1 by hand, the slow way.

- `(asha, chetan)`: read from line 1. Line 1 is `asha`: the first finger goes here, `f = 1`. Keep reading. Lines 4, 5 and 6 are `chetan`; line 7 is `dev`, so the last `chetan` is line 6: `l = 6`. The answer is `6 - 1 + 1 = 6`.
- `(bina, bina)`: the first `bina` is line 3, and the last `bina` is also line 3. `3 - 3 + 1 = 1`.
- `(chetan, meena)`: the first `chetan` is line 4, the last `meena` is line 8. `8 - 4 + 1 = 5`.
- `(bina, farhan)`: the first `bina` is line 3. We read the whole book and never see `farhan`. The answer is 0.

Observations:

- **Each name is 1 block.** The book is sorted, so all lines of a name sit together. The first line of the block is where the first finger goes, and the last line of the block is where the second goes.
- **The start of the block of `x` is a "first true".** Look at the test "the name on line `i` is `≥ x`". Along the sorted book it is false, false, ..., false, then true, true, ..., true. It never flips back, because the names only grow. The first line where it is true is the first line with `x`, **if `x` is in the book**.
- **The end of the block of `y` is a "last true".** The test "the name on line `i` is `≤ y`" is true, true, ..., true, then false, false, ... The last line where it is true is the last line with `y`, **if `y` is in the book**.
- **The 2 searches always return a line, or fall off the end.** If `x` is missing, the first name `≥ x` is some other name, or there is none. So after each search we must look at the line we found and check that it holds the name we wanted.

**A wrong turn first.** The previous chapter taught "count the values in a range with 2 bounds": the number of names from `x` to `y` is `upper_bound(y) - lower_bound(x)`. That looks like this very problem, so the hand writes it at once. On Example 1, question `(bina, farhan)`, `lower_bound(bina)` is index 2 and `upper_bound(farhan)` is index 7 (the first name after `farhan` is `meena` at index 7), so it prints `7 - 2 = 5`. **But this gives the wrong answer!** The answer is 0, because `farhan` is not in the book and the second finger has nowhere to sit. **Lesson: 2 bounds count the values that lie between `x` and `y`; this problem asks for the lines between 2 fingers, and a finger needs its name to be present. A bound tells you where a name would be, not that it is there.**

**A second wrong turn.** Once we know to check, it is easy to check only half. Someone checks that line `f` holds `x`, sees it is fine, and prints `l - f + 1`. On Example 3, question `(kavya, zoya)`, the first `kavya` is line 1, and the last name `≤ zoya` is the last `kavya` on line 3. The program prints 3. **But this gives the wrong answer!** `zoya` is not in the book. **Lesson: each finger has its own check. Write both checks, one per search, right after the searches, so you cannot forget one.**

### Brute force

The plain way follows the warden's fingers: for each question, read the whole book once, remember the first line with `x`, and keep updating the last line with `y`.

```
for each question (x, y):
    first = -1, last = -1
    for i = 0 .. n - 1:
        if first == -1 and a[i] == x: first = i
        if a[i] == y: last = i
    print (last - first + 1) if first != -1 and last != -1 else 0
```

It is clearly correct: `first` is set at the first line equal to `x` and never changed, `last` ends at the last line equal to `y`, and a missing name leaves its variable at -1. It does not even need the book to be sorted.

How slow is it? Each question reads all `n` lines and compares up to 2 names per line. With `n = 2 · 10^5` and `q = 10^5`, that is about `2 · 10^10` name comparisons. In our largest tests (about 1.4 · 10^5 lines and 3 · 10^4 questions, close to the 900 KB input cap) it is about `4 · 10^9` comparisons, and the C++ version takes more than 15 seconds against a 1 second limit. It is a fine checker for small tests, and that is how we use it.

Where is the waste? The brute force never uses the order of the book. A sorted list lets us jump: one look at the middle line tells us which half the block of `x` cannot be in.

### Optimal

Do 2 binary searches per question with the chapter's template, then 2 checks.

**Step 1: the start of the block of `x`.** "First true" on the test `a[mid] >= x`. Start with `f = n`, which means "no line is `≥ x`".

```
lo = 0, hi = n - 1, f = n
while lo <= hi:
    mid = lo + (hi - lo) / 2
    if a[mid] >= x: f = mid, hi = mid - 1     // mid could be the start; look left for an earlier one
    else: lo = mid + 1                         // mid and everything left of it is < x
```

**Step 2: the end of the block of `y`.** "Last true" on the test `a[mid] <= y`. Start with `l = -1`, which means "no line is `≤ y`".

```
lo = 0, hi = n - 1, l = -1
while lo <= hi:
    mid = lo + (hi - lo) / 2
    if a[mid] <= y: l = mid, lo = mid + 1     // mid could be the end; look right for a later one
    else: hi = mid - 1                         // mid and everything right of it is > y
```

**Step 3: the checks.** `x` is in the book exactly when `f < n` and `a[f] == x`. `y` is in the book exactly when `l >= 0` and `a[l] == y`. If both hold, print `l - f + 1` (with 0-based `f` and `l` this is the same count as with 1-based lines). Otherwise print 0.

Why is the check enough? If `x` is in the book, the first name `≥ x` is the first `x` itself, so `a[f] == x`. If `x` is not in the book, the first name `≥ x` is some name bigger than `x`, or there is none (`f = n`), so the check fails. The same reasoning, mirrored, works for `y`.

Let's walk Example 1 with 0-based indexes. The book is:

| index | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|---|
| name | asha | asha | bina | chetan | chetan | chetan | dev | meena |

Question `(asha, chetan)`. First true on `a[mid] >= asha`: `mid = 3` (`chetan`, true, `f = 3`, `hi = 2`), `mid = 1` (`asha`, true, `f = 1`, `hi = 0`), `mid = 0` (`asha`, true, `f = 0`, `hi = -1`). The loop ends with `f = 0`. Last true on `a[mid] <= chetan`: `mid = 3` (true, `l = 3`, `lo = 4`), `mid = 5` (true, `l = 5`, `lo = 6`), `mid = 6` (`dev`, false, `hi = 5`). The loop ends with `l = 5`. Checks: `a[0] = asha` and `a[5] = chetan`. The answer is `5 - 0 + 1 = 6`.

Question `(bina, bina)`. First true ends at `f = 2`; last true ends at `l = 2`. Both checks pass: `2 - 2 + 1 = 1`.

Question `(chetan, meena)`. `f = 3`, and `l = 7` because every name is `≤ meena`. Both checks pass: `7 - 3 + 1 = 5`.

Question `(bina, farhan)`. `f = 2` holds `bina`, fine. Last true on `a[mid] <= farhan` ends at `l = 6`, the line with `dev`. The check `a[6] == farhan` fails, so the answer is 0. This is the exact place where the range-count solution printed 5.

And Example 2, where names are prefixes of each other. For `(ra, ram)`: first true on `a[mid] >= ra` gives `f = 0`, because `ram > ra` (`ra` runs out first, so it is smaller). The check `a[0] == ra` fails: `ram` is not `ra`. The answer is 0. For `(ram, rama)`: `f = 0`, and last true on `a[mid] <= rama` gives `l = 2`, because `ramesh > rama` (at the 4th letter, `e` > `a`). Both checks pass: `2 - 0 + 1 = 3`.

**Why is each search correct?** Take step 1. The invariant is: every index left of `lo` has a name `< x`, every index right of `hi` has a name `≥ x`, and `f` is the smallest index seen so far with a name `≥ x` (or `n`). When `a[mid] >= x`, `mid` is a candidate, so we save it and keep only the left part, where an earlier candidate could be. When `a[mid] < x`, `mid` and everything left of it is too small, so we drop them. The loop stops when `lo > hi`, and then nothing is left unknown: `f` is the first index whose name is `≥ x`. Step 2 is the mirror: save `mid` when it passes and keep only the right part.

> **Note:** You may also meet the half-open form, `lo = 0, hi = n` and `while (lo < hi)`, which returns `lo` as the answer. It gives the same results, but we keep the closed form of this chapter, `lo = 0, hi = n - 1, while (lo <= hi)` with an answer variable, so that "first true" and "last true" look the same and the default answer (`n` or `-1`) is written in plain sight.

**C++.**

```cpp
int lo = 0, hi = n - 1, f = n;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (a[mid] >= x) { f = mid; hi = mid - 1; }
    else lo = mid + 1;
}
lo = 0, hi = n - 1;
int l = -1;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (a[mid] <= y) { l = mid; lo = mid + 1; }
    else hi = mid - 1;
}
bool hasX = f < n && a[f] == x;
bool hasY = l >= 0 && a[l] == y;
int ans = (hasX && hasY) ? l - f + 1 : 0;
```

`a` is a `vector<string>`, and `>=`, `<=` and `==` on `std::string` compare in dictionary order. The order of the 2 conditions in `f < n && a[f] == x` matters: when `f = n` the `&&` stops before it reads `a[n]`, which does not exist.

**Java.**

```java
int lo = 0, hi = n - 1, f = n;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (a[mid].compareTo(x) >= 0) { f = mid; hi = mid - 1; }
    else lo = mid + 1;
}
lo = 0;
hi = n - 1;
int l = -1;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (a[mid].compareTo(y) <= 0) { l = mid; lo = mid + 1; }
    else hi = mid - 1;
}
boolean hasX = f < n && a[f].equals(x);
boolean hasY = l >= 0 && a[l].equals(y);
int ans = (hasX && hasY) ? l - f + 1 : 0;
```

In Java, `a[mid] >= x` does not compile for strings. Use `compareTo`, which returns a negative number, 0 or a positive number. And use `equals` for the check: `==` on 2 `String` objects asks "are these the same object?", not "do they hold the same letters?", and the names we read are always new objects, so `==` would say `false` even for equal names.

**Complexity boxes.** The brute force is O(n · q) comparisons. Each binary search is O(log n) comparisons, and `log2(2 · 10^5)` is about 18, so each question costs about 36 comparisons plus 2 checks. Could we do better than O(log n) per question? Only by preparing something per name, like a hash map from each name to its first and last line. That also works, in O(n) to build and O(1) per question. But the book is already sorted, and the binary search needs no extra memory and teaches the boundary idea that this chapter is about.

## Writing The Solution

If the 2 searches and the 2 checks are clear, the code is short. Sanity checks first:

- Does the first search start with `f = n` and the second with `l = -1`, so that "not found" has a clear value?
- Does the first search use `>= x` and move `hi = mid - 1` on success, and the second use `<= y` and move `lo = mid + 1` on success?
- Is each check guarded: `f < n` before reading `a[f]`, and `l >= 0` before reading `a[l]`?
- Are both checks there, one for `x` and one for `y`?
- Is the count `l - f + 1`, with the `+ 1` for the 2 ends?
- In Java, is the comparison `compareTo` and the check `equals`?
- Is the input read fast, and are the `q` answers collected in 1 output string?

**About the input size.** The largest tests have up to 2 · 10^5 names and up to 10^5 questions, close to 900 KB of input. So C++ uses `ios::sync_with_stdio(false)` and `cin.tie(nullptr)`, Java uses the small `In` class (a `BufferedReader` with a `StringTokenizer`; its `next()` returns each name as a `String`), and both build the whole output in 1 string before printing.

**About string comparisons.** One comparison of 2 names costs up to 10 letter steps, not 1. That does not change the plan, because 36 comparisons per question are still tiny. But it does make the brute force even slower than its operation count suggests, and it is why the C version stores the names in a fixed array `char a[200000][11]` and compares with `strcmp`, which returns a negative number, 0 or a positive number, like Java's `compareTo`.

**Test it against the brute force.** A short stress loop helps here: make random books with names from only the letters `a`, `b` and `c` (so that names are often prefixes of each other), random questions where each name is in the book about half the time, and compare the fast program with the brute force. It catches the missing check at once, and it catches a swapped `<=` / `<` within a few tries.

[[code-tabs]]

All 5 programs do the same 2 searches and the same 2 checks. Python and JavaScript compare strings with `>=` and `<=` directly. C uses `strcmp`. The C++ and Java code above is the core of their full programs, which add the fast input and the output string.

## Testing / Reflection

Let's run the code on Sample 1. For each question we watch where the 2 searches stop, and then the checks decide the answer.

[[visual:register-span-dry-run]]

The first 3 questions find both names and print `6`, `1` and `5`. The last one stops on line 7, which holds `dev`, not `farhan`, so it prints `0`.

**Time complexity:** O(n · L) to read the book, where `L ≤ 10` is the length of a name, and O(L · log n) per question for the 2 searches and 2 checks. In all, O((n + q · log n) · L). For `n = 2 · 10^5` and `q = 10^5` that is about 3.6 · 10^6 name comparisons, against about 2 · 10^10 for the brute force.

**Space complexity:** O(n · L) for the book. The searches use only a few variables.

Interesting observations:

- **A boundary search returns a place, not a promise.** "The first name `≥ x`" exists for almost any `x`. Only the check tells you whether that place holds `x`.
- **First true and last true are mirrors.** The test flips from `>=` to `<=`, the saved default flips from `n` to `-1`, and the move on success flips from `hi = mid - 1` to `lo = mid + 1`.
- **`x ≤ y` keeps the answer safe.** When both are present, the first `x` is at or before the last `y`, so `l - f + 1 ≥ 1` and we never print a negative count.
- **The same idea works for any sorted keys.** Names, roll numbers or dates: the code changes only in how 2 keys compare.

How we tested it:

- The brute force, which reads the whole book for each question, checked every small test.
- Books where every name is a prefix of others (only the letters `a`, `b`, `c`) check that whole names are compared.
- Questions with a missing `x`, a missing `y` and both missing catch the range count and the half check.
- Questions with `x = y`, and books made of 1 name repeated 2 · 10^5 times, check the size of a block and the largest answer.
- Questions that start at the first line or end at the last line check the edges of both searches.
- About 1.4 · 10^5 lines with 3 · 10^4 questions catch the O(n · q) scan.

Common mistakes:

- Printing `upper_bound(y) - lower_bound(x)` without checking that the 2 names are present.
- Checking `x` but forgetting to check `y`, or the other way round.
- Using the first line `> y` as if it were the last line of `y`, which counts 1 line too many.
- Reading `a[f]` when `f = n`, or `a[l]` when `l = -1`, before the guard.
- In Java, comparing names with `==` instead of `equals`.

Related problems in this chapter: `first-and-last-roll-call` (the first and last line of one value, the 2 searches of this problem with `x = y`), `last-affordable-day` (a "last true" on its own) and `names-starting-with` (2 bounds on sorted words, where this time the count between them is exactly the answer).

Interview follow-ups:

- **What if the book changes between questions?** A sorted array is slow to update. Keep the names in a balanced search tree with counts (a `std::map<string, int>` with an order-statistics tree, or a Fenwick tree over all names known in advance), so that each update and each question stay O(log n).
- **What if the questions also ask for the names on the 2 finger lines?** They are just `a[f]` and `a[l]`; the work is the same.
- **What if `x > y` is allowed?** Then the first `x` is after the last `y`. Decide with the interviewer: print 0, or swap the fingers. The checks stay the same.
- **What if there are 10^7 questions?** Build a hash map from each name to its first and last line once, in O(n · L), and answer each question in O(L).

**Revision card:** first true on `a[i] >= x` (default `n`) gives the start of the block of `x`; last true on `a[i] <= y` (default `-1`) gives the end of the block of `y`; check `a[f] == x` and `a[l] == y`; print `l - f + 1` or 0; O(L · log n) per question.

**A binary search on a sorted list tells you where a value would be; before you use the place, look at it and make sure the value is really there.**
