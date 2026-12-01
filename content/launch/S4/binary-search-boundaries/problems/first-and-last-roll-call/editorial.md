## Problem

**Given a sorted list of `n` room numbers in which a room can repeat, answer `q` questions: for room `x`, print the first and the last 1-based line that has `x`, or `-1 -1` if `x` is not on the list.**

```
Input:
8 3
101 101 104 104 104 107 110 110
104 105 101

Output:
3 5
-1 -1
1 2
```

Room 104 fills lines 3, 4 and 5, so its block is `3 5`. Room 105 is not on the sheet, so we print `-1 -1`. Room 101 fills lines 1 and 2.

## Understand The Problem

Let's not jump to code. Let's first pin down what the sheet looks like and what a "block" is.

The room numbers are in **non-decreasing order**. That one fact decides the whole problem: **all the lines of one room sit next to each other**. If room 104 were on line 3 and again on line 5, then line 4 must hold a number between 104 and 104, which is 104 again. So a room never appears in 2 separate places. It is 1 block of lines, or nothing.

So for each asked room we need 2 numbers, the **first line** of its block and the **last line** of its block. A room with 1 student has a block of 1 line, and then both numbers are the same, like `6 6` for room 12 in the third sample.

The details that decide the output:

- **Lines are numbered from 1.** Our arrays are 0-based, so we add 1 before printing.
- **A missing room prints `-1 -1`.** Not 1 number, not an empty line: 2 numbers, both -1.
- **The same room can be asked many times.** Each question is answered on its own line, in the order asked.
- **An asked room can be below every room, above every room, or fall in a gap between 2 rooms.** All 3 are "missing".

The shape of the solution, before we know it:

```
read the sheet -> for every asked x: first line of x, last line of x (or -1 -1) -> print
```

> **Note:** Before coding a search, say in 1 sentence what the answer is in terms of the sorted order. Here: "the first line is the first line whose room is at least `x`, if that line holds `x`". A sentence like that turns straight into a condition for binary search.

### Questions about the input

- How long is the sheet? **From 1 to 5 · 10^4 lines.**
- How many questions? **From 1 to 5 · 10^4.**
- Is the sheet sorted? **Yes, non-decreasing.** Equal neighbours are allowed.
- How big is a room number? **From 1 to 10^6.** An `int` holds it easily.
- Can an asked room be smaller than every room? **Yes,** and larger than every room too.

### Questions about the output

- How many lines? **Exactly `q`,** 1 per question.
- What is printed for a missing room? **`-1 -1`.**
- Can 2 different outputs be right? **No.** The first and last line of a block are fixed.

Short questions, but each one changes the code: the `+ 1` when printing, the check for a missing room, and the fact that we may not stop at the first line that equals `x`.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** the sheet `101 101 104 104 104 107 110 110`, rooms `104 105 101` → `3 5`, `-1 -1`, `1 2`.

**Why this example?** It has blocks of length 2 and 3, a block at the very start of the sheet, and a missing room that falls in a gap. It is small enough to keep in your head and still shows both searches doing real work.

**Example 2:** the sheet `7 7 7 7 7`, rooms `7 6 8` → `1 5`, `-1 -1`, `-1 -1`.

**Why this example?** One block is the whole sheet, so the first line is line 1 and the last is line `n`. The other 2 rooms are just below and just above every room, the 2 ends where a search runs off the list.

**Example 3:** the sheet `2 4 6 8 10 12`, rooms `12 2 7` → `6 6`, `1 1`, `-1 -1`.

**Why this example?** Every block has 1 line, so the first and the last line are equal. Room 12 sits on the last line and room 2 on the first, the 2 places where an off-by-one hides.

Let's start from index 0 on Example 1 for room 104 and just walk:

- index 0: 101, below 104.
- index 1: 101, below 104.
- index 2: 104. **First line found: line 3.**
- index 3: 104, still 104.
- index 4: 104, still 104.
- index 5: 107, above 104. **The block ended at index 4, line 5.**

That walk is the brute force. For room 105 the walk passes 104 at index 4 and meets 107 at index 5 without ever seeing 105, so it prints `-1 -1`.

Observations:

- **Every line before the block holds a room below `x`.** Every line from the block onwards holds a room at least `x`. So "room at least `x`" is false, false, ..., then true, true, ... along the sheet. That is a **monotone predicate**, and the first line of the block is its **first true**.
- **Every line up to the end of the block holds a room at most `x`,** and every line after it holds a room above `x`. So "room at most `x`" is true, ..., true, then false, .... The last line of the block is its **last true**.
- **The first true of "at least `x`" exists even when `x` is missing,** as long as some room is at least `x`. Then it points at the next larger room. So after finding it we must **check that it holds `x`**.
- **Finding 1 line with `x` is not enough.** The plain search stops at whatever line it hits first, which can be anywhere inside the block.

### Brute force

The plain way walks the whole sheet for each question.

```
for each asked x:
    first = -1, last = -1
    for i = 1 to n:
        if r[i] == x:
            if first == -1: first = i
            last = i
    print first, last
```

This is clearly correct: it looks at every line, keeps the first one it sees and keeps moving `last` to the newest one.

How slow is it? Each question costs `n` checks, so all questions cost `n · q`. At the limits that is `5 · 10^4 · 5 · 10^4 = 2.5 · 10^9` checks. Even C++ needs a few seconds for that, and the limit is 1 second. It is a fine checker for small tests, and it is our `brute.py`.

### Optimal

The lesson gave us the tool: on a monotone predicate, binary search finds the boundary in about `log2 n` looks. For `n = 5 · 10^4` that is about 16 looks per search, 32 for both. We keep the **one template** from the lesson.

**Search 1, the first line.** The condition is `a[mid] >= x`. When it is true, `mid` might be the first line, so we remember it and look further left. When it is false, the first line is to the right.

```
first = n                      // n means "no room is at least x"
lo = 0, hi = n - 1
while lo <= hi:
    mid = lo + (hi - lo) / 2
    if a[mid] >= x: first = mid, hi = mid - 1
    else:           lo = mid + 1
```

After the loop, `first` is the first index whose room is at least `x`, or `n` if there is none. Now the check: **if `first == n` or `a[first] != x`, room `x` is missing**. The order of the 2 tests matters: when `first == n`, `a[first]` is outside the array, so we test `first == n` first and stop.

**Search 2, the last line.** The condition is `a[mid] <= x`. When it is true, `mid` might be the last line, so we remember it and look further right.

```
last = -1
lo = 0, hi = n - 1
while lo <= hi:
    mid = lo + (hi - lo) / 2
    if a[mid] <= x: last = mid, lo = mid + 1
    else:           hi = mid - 1
```

We only run it when `x` is present, so `last` is always set. Then we print `first + 1` and `last + 1`.

Let's walk Example 1 for room 104. The sheet in 0-based indexes:

```
index: 0   1   2   3   4   5   6   7
room:  101 101 104 104 104 107 110 110
```

Search 1:

- `lo = 0, hi = 7`, `mid = 3`, room 104 `>= 104`: true. `first = 3`, `hi = 2`.
- `lo = 0, hi = 2`, `mid = 1`, room 101 `>= 104`: false. `lo = 2`.
- `lo = 2, hi = 2`, `mid = 2`, room 104: true. `first = 2`, `hi = 1`.
- `lo = 2 > hi = 1`: stop. `first = 2`, and `a[2] = 104`, so the room is present.

Search 2:

- `lo = 0, hi = 7`, `mid = 3`, room 104 `<= 104`: true. `last = 3`, `lo = 4`.
- `lo = 4, hi = 7`, `mid = 5`, room 107: false. `hi = 4`.
- `lo = 4, hi = 4`, `mid = 4`, room 104: true. `last = 4`, `lo = 5`.
- `lo = 5 > hi = 4`: stop. `last = 4`.

We print `3 5`. Notice that both searches hit index 3 first, a line in the middle of the block. **The plain search would have stopped right there and printed `4 4`.** The boundary searches do not stop on a match; they record it and keep squeezing.

Room 105: search 1 ends at `first = 5`, because index 5 (107) is the first room at least 105. But `a[5] = 107`, not 105, so we print `-1 -1` and skip search 2.

Room 101: search 1 moves left past index 3 and index 1 to `first = 0`. Search 2 moves right from index 0 and stops at `last = 1`. We print `1 2`.

**Why is it correct?** Because the sheet is sorted, `a[i] >= x` is false on a prefix of the indexes and true on the rest. The first-true loop keeps this promise: every index left of `lo` is false, every index right of `hi` is true, and `first` is the leftmost true index seen so far. When `lo > hi` the 2 sides meet, so `first` is the leftmost true index. If it holds `x`, it is the first line of the block, because every earlier line is below `x`. The last-true loop is the mirror image with `a[i] <= x`. Its answer holds a room at most `x` and every later line is above `x`; since `x` is present, that line holds exactly `x` and is the end of the block.

Now the tempting wrong turns.

The first is to reuse the plain search: stop when `a[mid] == x`. On Example 2 with room 7, the first look is `mid = 2`, which holds 7, and the search stops. It prints `3 3`. **But this gives the wrong answer!** The block is lines 1 to 5. The lesson: **a boundary search never stops on equality.** It writes the candidate down and keeps going in the direction of the boundary it wants.

The second wrong turn is to forget the check. Library code makes it easy: `lower_bound` gives `first`, `upper_bound` gives the index just after the last copy. If `x` is missing, both return the same index, the next larger room. A program that checks only "is `lower_bound` the end?" prints `6 5` for room 105 in Example 1, a block whose end is before its start. When `x` can be missing, **always check that the found line holds `x`**.

The third wrong turn is the fix that is "almost binary search": find 1 copy of `x` with the plain search, then walk left and right while the neighbours are still `x`. It is correct, and it is fast when blocks are short. But when 1 room fills the whole sheet, each walk is `n` steps again, and `q` such questions cost `2.5 · 10^9` steps, the same as the brute force. Our tests have exactly that sheet.

> **Note:** The C++ library has these 2 searches built in: `lower_bound(a.begin(), a.end(), x)` is the first index with `a[i] >= x`, and `upper_bound(...)` is the first index with `a[i] > x`, which is `last + 1`. Python has `bisect_left` and `bisect_right`. They give the same answers. Many library versions keep the range as half-open, `lo < hi` with `hi = mid`; in this course we write the closed `lo <= hi` template by hand, so one loop shape covers every problem.

**C++: the 2 searches for 1 asked room.**

```cpp
int first = n;
int lo = 0, hi = n - 1;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (a[mid] >= x) { first = mid; hi = mid - 1; }
    else lo = mid + 1;
}
if (first == n || a[first] != x) {
    out += "-1 -1\n";
} else {
    int last = -1;
    lo = 0; hi = n - 1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (a[mid] <= x) { last = mid; lo = mid + 1; }
        else hi = mid - 1;
    }
    out += to_string(first + 1) + " " + to_string(last + 1) + "\n";
}
```

**Java: the same 2 searches.**

```java
int first = n;
int lo = 0, hi = n - 1;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (a[mid] >= x) { first = mid; hi = mid - 1; }
    else lo = mid + 1;
}
if (first == n || a[first] != x) {
    out.append("-1 -1\n");
} else {
    int last = -1;
    lo = 0; hi = n - 1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (a[mid] <= x) { last = mid; lo = mid + 1; }
        else hi = mid - 1;
    }
    out.append(first + 1).append(' ').append(last + 1).append('\n');
}
```

`mid = lo + (hi - lo) / 2` is the lesson's safe middle. Here `lo + hi` would also fit in an `int`, but writing it the safe way every time means you never have to think about it.

## Writing The Solution

This is a blank-file problem, so you write the reading and printing too. If the 2 loops above are clear, the rest is short. Sanity checks first:

- Does search 1 use `>=` and move `hi = mid - 1` on true?
- Does search 2 use `<=` and move `lo = mid + 1` on true?
- Does `first` start at `n`, and is `first == n` tested before `a[first]`?
- Is a missing room printed as `-1 -1`, on its own line?
- Are both answers printed plus 1?
- With `5 · 10^4` lines of output, is the output collected in 1 buffer (a string, a `StringBuilder`, a list joined once)?

[[code-tabs]]

All 5 programs read the sheet once, then for every asked room run the first-true search on `a[mid] >= x`, check the result, and run the last-true search on `a[mid] <= x`. C++ uses `ios::sync_with_stdio(false)`, Java uses a `BufferedReader` with a `StringTokenizer` and a `StringBuilder` for the output, and Python reads all of the input at once with `sys.stdin.buffer.read()`.

## Testing / Reflection

Let's run the code on Example 1 and watch each search squeeze towards its boundary.

[[visual:roll-call-dry-run]]

For room 104 the first search hits index 3, then index 2, and stops with `first` on line 3. The second search hits index 3, then index 4, and stops with `last` on line 5. Room 105 stops at line 6, which holds 107, so the check prints `-1 -1`. Room 101 slides left to line 1 and right to line 2.

**Time complexity:** O((n + q) · log n). Reading is O(n + q), and each question costs 2 binary searches of about `log2 n` looks. For `n = q = 5 · 10^4` that is about `5 · 10^4 · 32 = 1.6 · 10^6` looks, against `2.5 · 10^9` for the brute force.

**Space complexity:** O(n) for the sheet. The searches use only a few variables.

Interesting observations:

- **A sorted list turns "where does `x` start?" into a monotone predicate.** `a[i] >= x` is false, then true.
- **First true and last true are the same loop.** Only the condition and the direction you move on true change.
- **Never stop on equality in a boundary search.** Record and keep squeezing.
- **First true can point at a different value.** Check that it holds `x` before you trust it.
- **The block length comes for free:** `last - first + 1` students live in room `x`.

How we tested it:

- The brute force, walking the whole sheet, checked every small test.
- Sheets where 1 room fills everything catch the "stop on a match" mistake and make the walk-the-block idea slow.
- Rooms below every room, above every room and in gaps catch a missing or wrong check.
- Rooms on the first and the last line catch 0-based output and loop bounds that miss an end.
- The largest tests have `5 · 10^4` lines and `5 · 10^4` questions.

Common mistakes:

- Stopping when `a[mid] == x`.
- Testing `a[first] != x` without first testing `first == n`.
- Using `>` instead of `>=` in search 1, which finds the line after the block.
- Printing 0-based lines.
- Walking left and right from 1 copy, which is O(n) per question on a big block.
- Printing with `endl` or `System.out.println` once per line, which is slow for `5 · 10^4` lines.

Related problems in this chapter: `last-affordable-day` (only the last true, on prices against a budget), `register-span-between-names` (the first line of 1 name and the last line of another), and `rotation-count-of-roster` (a first true on a list that was turned around).

Interview follow-ups:

- **How many students live in room `x`?** `last - first + 1`, or 0 when it is missing. With the library, `upper_bound - lower_bound`.
- **What if the sheet were sorted in decreasing order?** Flip the conditions: the first line of `x` is the first index with `a[i] <= x`.
- **What if rooms were added during the roll call?** A sorted list no longer works cheaply; a balanced search tree or a `multiset` keeps the order with O(log n) inserts.
- **Can you do it with 1 search instead of 2?** Search 2 is the first true of `a[i] > x`, minus 1. Some people write 1 helper `firstAtLeast(v)` and call it with `x` and `x + 1`, which works because the rooms are integers.
- **What if the sheet were not sorted?** Sort a copy of (room, line) pairs once, or count with a hash map if you only need the counts.

**Revision card:** first true of `a[mid] >= x` (`ans = mid`, `hi = mid - 1`, default `n`); check `ans < n` and `a[ans] == x`; last true of `a[mid] <= x` (`ans = mid`, `lo = mid + 1`); print both plus 1.

**A boundary search writes down every match and keeps squeezing: the template does not change, only the condition and the side you move to.**
