## Problem

**Given `n` rack labels `s` in alphabetical order (repeats allowed) and `q` slip letters, print for each slip `c` the first label that comes strictly after `c`. If no label does, wrap round and print the first rack's label.**

```
Input:
5 2
bddgk
dk

Output:
gb
```

For the slip `d`, the 2 racks labelled `d` do not count, because `d` is not **after** `d`. The first label after `d` is `g`. For the slip `k`, nothing comes after `k`, so the book wraps round to the first rack, labelled `b`.

## Understand The Problem

Let's not jump to code. Let's first say exactly which rack a slip goes to, because 2 small words in the statement decide everything: "strictly" and "wraps".

The labels `s` are in **alphabetical order**, and the same letter can appear on many racks in a row. For a slip letter `c`, we look for the **first** rack whose label is **strictly greater** than `c`. Equal is not enough. If there is such a rack, we print its label. If there is not, we print the label of the **first rack**, `s[0]` in a 0-based string.

The details that decide the output:

- **Strictly after.** A rack with the label `c` itself is skipped, and so are all the racks before it.
- **Repeats do not change the answer.** If 3 racks are labelled `g`, the first of them is where the book goes, and its label is `g` either way. We print a letter, not a rack number.
- **The wrap goes to the first rack's label, not to the letter `a`.** If the first rack is `b`, a wrapped slip prints `b`.
- **A slip letter need not be on any rack.** `a` with labels `bddgk` goes to `b`.
- **All answers go on 1 line,** with no spaces.

The shape of the solution, before we know it:

```
read s and t -> for each slip c: first label > c, or s[0] if none -> print all answers on 1 line
```

### Questions about the input

- How many racks? **From 1 to 2 · 10^5.**
- How many slips? **From 1 to 2 · 10^5.**
- Which letters? **Only `a` to `z`,** in both strings.
- Are the labels sorted? **Yes, in alphabetical order, with repeats.**

### Questions about the output

- Is there always an answer? **Yes.** If nothing comes after `c`, the wrap gives `s[0]`.
- Can the answer equal `c`? **Only through the wrap,** when every label is `c` or smaller and the first label is `c`. Sample 3 shows it.
- How is the output laid out? **1 line of `q` letters.**

Those answers shape the code: a strict comparison, an "is there nothing after `c`?" check, and a string built letter by letter.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** labels `bddgk`, slips `dk` → `gb`.

**Why this example?** The slip `d` is on 2 racks, so it tests "strictly after": the answer is `g`, not `d`. The slip `k` is the last label, so it tests the wrap. It is also our dry run below.

**Example 2:** labels `acx`, slips `abwxz` → `ccxaa`.

**Why this example?** `b` is not on any rack, and goes to `c`. `x` and `z` both wrap. The first rack here is `a`, so a solution that wraps to the letter `a` passes this example by luck.

**Example 3:** labels `mmmm`, slips `alm` → `mmm`.

**Why this example?** Every rack has the same label. `a` and `l` go to `m` the normal way, and `m` gets `m` through the wrap. A solution that wraps to `a` prints `mma`. A solution that accepts equal labels prints `m` for `m` too, but for the wrong reason; Example 1 catches that one.

Let's start from index 0 and do the slip `d` of Example 1 the slow way, rack by rack:

- Index 0: `b`. Not after `d`.
- Index 1: `d`. Equal, not after `d`.
- Index 2: `d`. Equal, not after `d`.
- Index 3: `g`. **After `d`. Stop: the answer is `g`.**

For the slip `k`: `b`, `d`, `d`, `g` are not after `k`, and `k` at index 4 is equal. We reach the end of the row with no answer, so we wrap: `s[0] = b`.

Now let's write, under each rack, whether its label comes after the slip letter. For the slip `d`:

```
index i:        0    1    2    3    4
label s[i]:     b    d    d    g    k
s[i] > 'd' ?:   no   no   no  yes  yes
```

Because the labels are sorted, the answers are **2 blocks**: first only "no", then only "yes". Once a label is after `d`, every later label is at least as big, so it is after `d` too. The answer is the label at the **first "yes"**. If there is no "yes" at all, we wrap.

Observations:

- **"`s[i] > c`" is false, ..., false, true, ..., true** for any slip letter `c`. That is the shape binary search needs.
- **The first true index is what the library calls the upper bound of `c`.** It is the place where `c` would go if you inserted it after all the equal letters.
- **"No true index" is the wrap.** The search finds no rack, its answer stays at "none", and that is our signal to print `s[0]`.
- **Repeats cost nothing.** A run of 1000 racks labelled `d` is 1000 "no"s in a row, and the search jumps over them in a few looks.
- **There are only 26 different slip letters.** Many slips repeat. We will come back to this at the end.

> **Note:** "First element greater than `x`" and "first element at least `x`" are different searches. The first is the upper bound, the second the lower bound. The only difference in the code is `>` against `>=` in the test, and with repeated values they give different answers.

### Brute force

The plain way does what we did by hand, for every slip.

```
for each slip c:
    answer = s[0]
    for i = 0 to n - 1:
        if s[i] > c: answer = s[i], stop
    print answer
```

It is clearly correct: it checks the racks in order, so the first label after `c` that it finds is the first one there is, and if it finds none, `s[0]` is already set as the wrap.

How slow is it? 1 slip can walk all `n` racks: whenever the answer is near the end, or the slip wraps. With `n = 2 · 10^5` racks and `q = 2 · 10^5` slips, that is up to `4 · 10^10` comparisons. Even fast C++ does about `10^9` simple steps per second, so that would take around 40 seconds. On small tests it is a fine checker, and it is our `brute.py`.

### Optimal

For each slip, we search for the **first index `i` with `s[i] > c`**, with the chapter's closed template and an answer variable.

Here the string is 0-based, so the racks are `0..n - 1`. The **loop invariant**: the racks in `[lo, hi]` are not decided yet; every rack left of `lo` has a label `≤ c`, and every rack right of `hi` has a label `> c`. `idx` is the leftmost rack seen so far with a label after `c`, and `idx = -1` stands for "no label comes after `c`".

We start with `lo = 0`, `hi = n - 1` and `idx = -1`. Each round looks at `mid = lo + (hi - lo) / 2`:

- If `s[mid] > c`, rack `mid` is in the "yes" block. The first "yes" is `mid` or to its left. We save `idx = mid` and look further left with `hi = mid - 1`.
- Otherwise `s[mid] ≤ c`: rack `mid` and every rack before it are in the "no" block. We set `lo = mid + 1`.

The loop runs while `lo ≤ hi`. When it stops, `idx` is the first "yes", or -1 if there is none. Then:

- If `idx ≠ -1`, print `s[idx]`.
- If `idx = -1`, wrap: print `s[0]`.

`mid` is always between `lo` and `hi`, so `s[mid]` is always a real rack. Only the final step can meet `idx = -1`, and there we print `s[0]` instead of reading `s[-1]`.

Let's walk Example 1, labels `bddgk`, `n = 5`.

Slip `d`:

- `lo = 0`, `hi = 4`, `idx = -1`. `mid = 0 + 4 / 2 = 2`. `s[2] = d`, not after `d`. `lo = 3`.
- `lo = 3`, `hi = 4`. `mid = 3 + 1 / 2 = 3`. `s[3] = g`, after `d`. `idx = 3`, `hi = 2`.
- `lo = 3 > hi = 2`. The loop stops. `idx = 3`, so the answer is `s[3] = g`.

Slip `k`:

- `lo = 0`, `hi = 4`, `mid = 2`. `s[2] = d`, not after `k`. `lo = 3`.
- `lo = 3`, `hi = 4`, `mid = 3`. `s[3] = g`, not after `k`. `lo = 4`.
- `lo = 4`, `hi = 4`, `mid = 4`. `s[4] = k`, equal, not after `k`. `lo = 5`.
- `lo = 5 > hi = 4`. `idx` is still -1: nothing comes after `k`, so we wrap: `s[0] = b`.

We print `gb`. Notice that the first look for the slip `d` landed on a rack labelled `d` itself. A search for "the letter `d`" would stop there. Our search treats an equal label as "no" and keeps going right.

Example 3 shows the wrap when every label is the same. For the slip `m` on `mmmm`, every look sees `m`, which is not after `m`, so `lo` keeps moving right until the range is empty and `idx` is still -1. We wrap to `s[0] = m`.

**Why is it correct?** For a fixed slip `c`, "`s[i] > c`" is false for a first block of racks and true for the rest, because the labels are sorted. When `mid` is true, every rack to its right is true too, so `hi = mid - 1` drops nothing that could be the first true rack, and `mid` is saved in `idx`. When `mid` is false, every rack to its left is false too, so `lo = mid + 1` drops only false racks. Each round removes at least 1 rack, so the loop ends. At the end `idx` is the last `mid` that moved `hi`, which is the first rack whose label is after `c`, so `s[idx]` is the smallest such label; if `hi` never moved, no such label exists, `idx = -1`, and that is exactly when the rule says to wrap.

Now the tempting wrong turns.

The first is **`>=` instead of `>`**. It is the search we write most often, the lower bound, and it feels like "the first label from `c` on". On Example 3 it prints `mmm`, the right line, because there every answer is `m` anyway. **But this gives the wrong answer!** On Example 1 it prints `d` for the slip `d`, and on Example 2 it prints `a` for the slip `a`, because `a` is on the first rack. The statement says "strictly after", and a label equal to `c` is not after `c`. The lesson: read the comparison word in the statement, "after" or "at least", and put exactly that operator in the test.

The second wrong turn is **forgetting the wrap** and printing `s[idx]` straight away. Most slips have an answer, so the code looks fine on many tests. But when no label comes after `c`, `idx = -1`, and `s[-1]` is 1 before the start. In Java that throws `ArrayIndexOutOfBoundsException` and the program crashes; in C++ it is undefined behaviour and prints whatever byte lies there. The lesson: when `ans` can stay at its "none" value, the code after the loop needs a line for it.

The third wrong turn is **wrapping to the letter `a`**. The phrase "wrap round to the first letter" sounds like the alphabet, but the statement means the **first rack**. On Example 2 the first rack is `a`, so the bug is invisible. On Example 3 the first rack is `m`, and the wrapped slip prints `a`, a label that is on no rack at all. The lesson: the wrap goes to `s[0]`, the smallest label on the board, not to a fixed letter.

> **Note:** For every search that can end with "none", write the 3 tests before you code: a query smaller than everything, a query equal to the last value, and a query larger than everything. The last 2 must take the "none" path.

> **Note:** You may also meet the half-open form: `lo = 0`, `hi = n`, `while (lo < hi)`, `hi = mid` when `s[mid] > c`, `lo = mid + 1` otherwise; the answer index is `lo`, and `lo = n` means "none". It is what `upper_bound` computes. Do not mix its `hi = mid` into the closed `lo ≤ hi` loop, where it never ends.

**Using the library.** In C++, `upper_bound(s.begin(), s.end(), c)` returns an **iterator** to the first element greater than `c`. Subtract `s.begin()` to get the index, and compare it with `n` for the wrap. In Python, `bisect.bisect_right(s, c)` returns the index directly. In Java, `Arrays.binarySearch` is not the right tool here: on repeated values it returns **any** matching index, and for a missing value it returns `-(insertion point) - 1`, so you would have to decode it and still fix up the repeats. Writing the search yourself, as below, is shorter and safer.

**C++: the first label after `c`, with the wrap.**

```cpp
for (char c : t) {
    int lo = 0, hi = n - 1, idx = -1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (s[mid] > c) { idx = mid; hi = mid - 1; }
        else lo = mid + 1;
    }
    ans += (idx != -1 ? s[idx] : s[0]);
}
cout << ans << "\n";
```

The answers are collected in 1 `string` and printed once at the end. Printing `q` separate letters with `cout` would also work with fast I/O, but 1 write is simpler.

**Java: the same search on a `char[]`.**

```java
for (char c : t) {
    int lo = 0, hi = n - 1, idx = -1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (s[mid] > c) { idx = mid; hi = mid - 1; }
        else lo = mid + 1;
    }
    ans.append(idx != -1 ? s[idx] : s[0]);
}
System.out.println(ans);
```

In Java, `char` values compare by their codes, and `a` to `z` have increasing codes, so `s[mid] > c` is exactly "comes later in the alphabet". The `StringBuilder` collects the answers, because adding to a `String` in a loop of 2 · 10^5 steps copies it every time.

## Writing The Solution

The search itself is the chapter's template. The work is in the 3 details around it. Sanity checks first:

- Is the test `s[mid] > c`, strict, and not `>=`?
- Do `lo`, `hi` and `idx` start at 0, `n - 1` and -1, so "nothing after `c`" leaves `idx = -1`?
- On true, is it `idx = mid` and `hi = mid - 1`; on false, `lo = mid + 1`?
- When `idx = -1`, do we print `s[0]`, the first rack's label?
- Do we never read `s[-1]`?
- Are the answers collected and printed as 1 line with no spaces?

[[code-tabs]]

All 5 programs run the same search for every slip and wrap to `s[0]` when it ends with `idx = -1`. They read the 2 strings as single tokens, collect the answers in 1 buffer and print it once. Java reads the input with the `In` reader and builds the output in a `StringBuilder`. The Python version does about 18 loop rounds per slip, about 3.6 · 10^6 in all, which runs in well under a second.

## Testing / Reflection

Let's run the code on Example 1 and watch both searches.

[[visual:rack-label-dry-run]]

For the slip `d`, the first look lands on a `d` and moves right, then the look at `g` saves `idx = 3` and pulls `hi` below it. For the slip `k`, all 3 looks move right, `idx` stays -1, and the answer wraps to `b`.

**Time complexity:** O(log n) per slip, so O(q log n) for all slips, plus O(n + q) to read the input. With `n = q = 2 · 10^5` that is about 3.6 · 10^6 steps, against up to 4 · 10^10 for the brute force.

**Space complexity:** O(n + q) for the 2 strings and the answer line.

Interesting observations:

- **"First greater than" is the upper bound.** It is the same template as every search in this chapter, with `>` in the test.
- **The search's "none" result is information.** Here `idx = -1` means "wrap round".
- **Repeats are free.** Equal labels are all "no" for their own letter, and the search jumps over a run in a few looks.
- **The wrap target is data, not a constant.** It is `s[0]`, whatever letter that is.
- **The answer depends only on the slip letter.** 2 slips with the same letter always get the same rack.

How we tested it:

- The brute force, walking the racks for every slip, checked every small test.
- Tests where slips are taken from the labels themselves, including boards with 1, 2 or 3 different letters and long runs, catch `>=`.
- Tests where slips are the last label or later, including a mode where every slip wraps, crash the version that reads `s[-1]`.
- Tests whose first rack is not `a`, with wrapping slips, catch the wrap to `a`.
- Tests with 1 rack, 1 letter on every rack, and the whole alphabet check the ends of the range.
- Large tests with `n = q = 2 · 10^5` check the limits and the speed of the reference.

Common mistakes:

- Using `>=` and printing the slip letter itself when it is on a rack.
- Reading `s[idx]` with `idx = -1` when nothing comes after `c`.
- Wrapping to the letter `a` instead of `s[0]`.
- Using `Arrays.binarySearch` in Java and getting a random index among repeated labels.
- Forgetting to subtract `s.begin()` from the iterator that `upper_bound` returns.
- Printing the answers with spaces or on separate lines.

Related problems in this chapter: `best-bid-under-budget` (the mirror search: the largest value at most `x`), `nearest-bus-stop` (an upper or lower bound, then a look at both neighbours), `roll-number-lookup` (the plain search for a value) and `roll-matches-seat` (the same "first true" search on a computed quantity).

Interview follow-ups:

- **Only 26 different slip letters exist. Can you do better?** Precompute the answer for each of the 26 letters once, with 26 searches or 1 walk over the labels, and then answer every slip with a table lookup: O(n + q) in all.
- **What if the labels are not sorted?** Then binary search is out. For each slip you would scan, or you could first sort a copy, or count which letters appear and walk the 26 letters.
- **What if you need the rack number, not the label?** Print `lo + 1`, or 1 on a wrap. With repeats, "the first rack" now matters, and the upper bound gives exactly that.
- **What if the order wraps too, so after `z` comes `a`?** It already does: the wrap rule is that circular order. For "the largest label strictly before `c`, wrapping to the last rack", flip the test and search for the last "yes".
- **What about the smallest label at least `c`?** Change `>` to `>=`. That is the lower bound, the search the first wrong solution wrote by accident.

**Revision card:** first index with `s[i] > c`: `lo = 0`, `hi = n - 1`, `idx = -1`; `idx = mid; hi = mid - 1` when `s[mid] > c`, else `lo = mid + 1` (the upper bound); if `idx = -1` print `s[0]`, else `s[idx]`; strict `>`, never read `s[-1]`, wrap to `s[0]` not `a`; O(log n) per slip.

**Read the 2 small words in every search statement, "strictly" and "if none": the first picks the operator, the second picks what happens at `n`.**
