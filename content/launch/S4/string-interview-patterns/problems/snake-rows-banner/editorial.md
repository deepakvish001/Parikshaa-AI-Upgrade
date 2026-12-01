## Problem

**Given `t` messages, each with a number of rows `k`, write each message in a snake over `k` rows (down from row 1 to row `k`, back up to row 1, down again, 1 character per column), then read the rows from top to bottom, each from left to right, and print what you read.**

```
Input:
1
3 MELAGATE

Output:
MGEAAELT
```

On 3 rows the characters of `MELAGATE` land on rows 1, 2, 3, 2, 1, 2, 3, 2:

```
M . . . G . . .
. E . A . A . E
. . L . . . T .
```

Row 1 reads `MG`, row 2 reads `EAAE`, row 3 reads `LT`. Together: `MGEAAELT`.

## Understand The Problem

The output is a **rearrangement** of the message: every character appears exactly once, only the order changes. So the whole task is to decide, for each character, which row it lands on, and then to list the rows in order.

Let's number the rows from 0 to `k - 1` in the code (the statement numbers the strings from 1; the shift does not change anything). Here is the row of each position for `k = 4` and a message of 13 characters:

| position | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| row | 0 | 1 | 2 | 3 | 2 | 1 | 0 | 1 | 2 | 3 | 2 | 1 | 0 |

The rows go down 0, 1, 2, 3, then up 2, 1, then down again from 0. The pattern repeats every **6** positions, which is `2k - 2`: `k` steps down to the bottom row, then `k - 2` steps up through the middle rows, and the next step is the top row again. The top row and the bottom row are visited **once** per cycle; every middle row is visited **twice**, once going down and once coming back up.

**The 2 edge cases.** The cycle `2k - 2` hides 2 traps:

- **`k = 1`:** the cycle is `0`. There is no turning at all; every character is on the only row, and the answer is the message itself. Any code that divides by the cycle or steps by it breaks here: a step of 0 loops forever, or raises an error.
- **`k ≥ n`:** the snake goes down 1 row per character and the message ends before it reaches the bottom (or exactly at it). No row gets more than 1 character, the rows are read in the order they were filled, and the answer is again the message itself.

> **Note:** A good habit for any "write it in a pattern, read it another way" task: first find the **period** of the pattern, then ask what happens when the period is 0 or larger than the input. Those 2 questions find most of the bugs before you write code.

The shape of the solution, before we know it:

```
read t -> for each (k, s): if k == 1 or k >= n print s; else put each character in its row -> join the rows -> print
```

### Questions about the input

- How are the messages given? **1 per line, as `k`, a space, and the message.** The message has no spaces (every character has a code from 33 to 126), so reading 2 tokens per line is safe.
- How big is `k`? **From 1 to `10^6`,** and it can be much larger than the message.
- How long is a message? **At least 1 character,** and all messages together have at most `8 · 10^5` characters.
- Can a message hold digits and marks? **Yes,** like `PATNA-JN-12`. They are characters like any other.

### Questions about the output

- How many lines? **`t`, 1 code per message.**
- How long is each code? **Exactly as long as its message,** since every character is printed once.
- Can a code be the message unchanged? **Yes:** when `k = 1`, when `k ≥ n`, and sometimes by chance, for example when all characters are the same.
- Which character comes first in a code? **Always the first character of the message,** because position 0 is on the top row and the top row is read first. That gives a quick check on any output.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work a few messages by hand.

**Example 1:** Sample 1, `k = 3`, `MELAGATE` → `MGEAAELT`.

**Why this example?** It has 2 full turns: at the bottom (after `L`) and at the top (after `G`). Row 1 (the middle row) gets 4 characters, twice as many as the outer rows, which shows that middle rows are visited twice per cycle.

**Example 2:** Sample 2, `HOLI` with `k = 1`, `RANG` with `k = 5`, `RANG` with `k = 4` → each code is the message itself.

**Why this example?** These are the 2 edge cases. With `k = 1` there is nothing to turn around; with `k ≥ n` the snake never turns. `k = 4` for 4 characters is the exact border: the last character lands on the bottom row, and the turn that would follow never happens.

**Example 3:** Sample 3, `k = 4`, `PATNA-JN-12` → `PJA-NTA-2N1`, and `k = 2`, `abcdef` → `acebdf`.

**Why this example?** On 4 rows there are 2 middle rows, and the message ends in the middle of a cycle, on the way up. With `k = 2` there are no middle rows at all: the cycle is `2`, and the snake just alternates between the 2 rows, so the code is the even positions followed by the odd ones.

**Example 4:** `k = 3`, `ABCDEFGHI` → `AEIBDFHCG`.

**Why this example?** 9 characters on 3 rows is exactly 2 full cycles of 4 plus 1, so the message ends on the top row. Rows: A, E, I on row 0; B, D, F, H on row 1; C, G on row 2.

Let's start from position 0 of Example 1 and hang the characters by hand. We keep the current row `r` and the direction `step` (+1 going down, -1 going up):

- `M` → row 0. Row 0 is the top, so the direction is down; `r` becomes 1.
- `E` → row 1. Not an edge; `r` becomes 2.
- `L` → row 2. Row 2 is the bottom (`k - 1`), so the direction turns to up; `r` becomes 1.
- `A` → row 1; `r` becomes 0.
- `G` → row 0. The top: the direction turns to down; `r` becomes 1.
- `A` → row 1; `r` becomes 2.
- `T` → row 2. The bottom: turn up; `r` becomes 1.
- `E` → row 1.

Rows: `M G`, `E A A E`, `L T`. Read from the top: `MGEAAELT`.

Observations:

- **The turn happens on the edge row, after placing the character there.** The bottom row gets 1 character per visit, not 2. Turning 1 step late puts 2 characters in a row on the edge.
- **Rows can be filled as we go.** Each character goes to the end of its row, so each row is already in left-to-right order. Joining the rows top to bottom is the answer.
- **Only `min(k, n)` rows can ever hold a character.** If `k` is `10^6` and the message has 5 characters, rows 5 and below stay empty. Making `10^6` empty rows for every message would waste time, so the edge case `k ≥ n` is handled before any row is made.
- **The pattern is periodic with period `2k - 2`,** so the row of a position can also be computed with arithmetic, without walking.

**A wrong turn first.** "Row `r` holds the positions `r`, `r + cycle`, `r + 2 · cycle`, ...", so someone reads each row by jumping with the cycle. On Example 1, `cycle = 4`: row 0 gets positions 0, 4 → `M`, `G`; row 1 gets 1, 5 → `E`, `A`; row 2 gets 2, 6 → `L`, `T`. The code is `MGEALT`, only 6 characters. **But this gives the wrong answer!** Positions 3 and 7 (`A` and `E`) are missing: they are the visits to row 1 on the way **up**. **Lesson: in a zigzag, the outer rows are visited once per cycle and the middle rows twice. A formula that jumps by the cycle must add the climbing-back position `j + cycle - 2r` for every middle row.**

**A second wrong turn.** Someone simulates the walk but turns around after leaving the row range: move first, and if `r` became `k`, set it back to `k - 1` and go up. On Example 1 the rows become 0, 1, 2, 2, 1, 0, 0, 1: the snake stays on the bottom row for 2 characters and on the top row for 2. Row 0 gets `M`, `A`, `T`, row 1 gets `E`, `G`, `E`, row 2 gets `L`, `A`, and the code is `MATEGELA`. **But this gives the wrong answer!** The statement says that after row `k` the snake goes to `k - 1`, never to `k` again. **Lesson: decide the turn while you are standing on the edge row, before you move. "Place, then turn if on an edge, then move" never visits an edge twice in a row.**

### Brute force

The most direct way follows the reading order instead of the writing order: for each row from top to bottom, walk the whole message and keep the characters that land on that row.

```
h = min(k, n); cycle = 2h - 2 (or 1 if h == 1)
for r = 0 .. h - 1:
    for i = 0 .. n - 1:
        p = i % cycle
        row = p if p < h else cycle - p
        if row == r: append s[i]
```

It is clearly correct: `p` is the position inside the cycle, the first `h` positions of a cycle go down rows `0..h - 1`, and the rest come back up, so `cycle - p` is the row on the way up. And each row is scanned from left to right, so its characters come out in order.

How slow is it? It walks the message once per row: `min(k, n) · n` steps. For a message of `8 · 10^5` characters on `4 · 10^5` rows that is `3.2 · 10^11` steps, far beyond 1 second; our C++ version runs for more than 30 seconds. Drawing the full grid of `k` rows and `n` columns is just as bad, and it also needs `k · n` cells of memory. For small messages either one is a fine checker.

Where is the waste? Each character is checked against every row, but it belongs to exactly 1 row, and we can compute that row while walking. So 1 walk over the message, putting each character straight into its row, is enough.

### Optimal

**Step 0: the edge cases.** If `k = 1` or `k ≥ n`, the answer is `s`. Print it and go to the next message. From here on, `2 ≤ k < n`.

**Step 1: the row buffers.** Make `k` empty buffers, 1 per row (`k < n` now, so this is at most `n` buffers).

**Step 2: the walk.** Start at row `r = 0` with `step = +1`. For each character of `s`:

- append it to buffer `r`;
- if `r == 0`, set `step = +1`; if `r == k - 1`, set `step = -1`;
- `r += step`.

**Step 3: the reading.** Join the buffers from row 0 to row `k - 1`. That string is the code.

Let's walk Example 3, `k = 4`, `PATNA-JN-12` (11 characters). The rows of the positions are 0, 1, 2, 3, 2, 1, 0, 1, 2, 3, 2:

| row | positions | characters |
|---|---|---|
| 0 | 0, 6 | P, J |
| 1 | 1, 5, 7 | A, -, N |
| 2 | 2, 4, 8, 10 | T, A, -, 2 |
| 3 | 3, 9 | N, 1 |

Joined: `PJ` + `A-N` + `TA-2` + `N1` = `PJA-NTA-2N1`. That matches the sample. Row 1 got only 3 characters, not 4, because the message ended at position 10, before the snake climbed back to row 1 a second time.

**C++.**

```cpp
string snake(long long k, const string& s) {
    int n = (int)s.size();
    if (k == 1 || k >= n) return s;
    vector<string> rows(k);
    int r = 0, step = 1;
    for (char ch : s) {
        rows[r] += ch;
        if (r == 0) step = 1;
        else if (r == k - 1) step = -1;
        r += step;
    }
    string out;
    out.reserve(n);
    for (const string& row : rows) {
        out += row;
    }
    return out;
}
```

The early `return s` comes **before** `vector<string> rows(k)`, so a `k` of `10^6` never makes `10^6` empty strings. `k` is read as `long long` only to compare it safely with `n`; after the edge case it is less than `n`, so it fits an `int`. `out.reserve(n)` makes room for the whole code at once, since its length is known.

**Java.**

```java
static String snake(int k, String s) {
    int n = s.length();
    if (k == 1 || k >= n) return s;
    StringBuilder[] rows = new StringBuilder[k];
    for (int i = 0; i < k; i++) rows[i] = new StringBuilder();
    int r = 0, step = 1;
    for (int i = 0; i < n; i++) {
        rows[r].append(s.charAt(i));
        if (r == 0) step = 1;
        else if (r == k - 1) step = -1;
        r += step;
    }
    StringBuilder out = new StringBuilder(n);
    for (StringBuilder row : rows) {
        out.append(row);
    }
    return out.toString();
}
```

Java's `String` is immutable, so each row is a `StringBuilder`; adding to a `String` with `+=` in the loop would copy the row every time. `new StringBuilder[k]` makes an array of `null`s, so each builder must be created before use; forgetting the small loop gives a `NullPointerException` on the first `append`.

**Why is it correct?** The walk gives position `i` the row the statement describes: it starts on the top row, moves 1 row per character, and turns exactly when it stands on the top or the bottom row, so it never leaves the range and never repeats an edge row. Each character is appended to its row in the order of the message, so each buffer holds that row's characters from left to right. Joining the buffers from the top gives exactly the order in which the printer reads.

**The formula way.** The walk is easy to get right, but the periodic pattern also gives a direct formula, which the C and JavaScript references use. With `cycle = 2k - 2`, row `r` holds the positions `j = r, r + cycle, r + 2 · cycle, ...` (the visits on the way down), and for a middle row (`0 < r < k - 1`) also `j + cycle - 2r` right after each of them (the visit on the way up, in the same cycle), as long as it is less than `n`. On Example 3, row 1 with `cycle = 6`: `j = 1` gives position 1 and then `1 + 6 - 2 = 5`; `j = 7` gives position 7 and then `11`, which is past the end. So row 1 reads positions 1, 5, 7: `A`, `-`, `N`. This writes the code directly without row buffers, but it is easier to slip on: the middle-row term is exactly the one the first wrong turn forgot.

**How many characters does each row get?** The period also answers this without a walk, which is handy for the decoding follow-up below. Let `c = n / cycle` (whole cycles) and `p = n % cycle` (positions left over). In every whole cycle the top and bottom rows get 1 character and each middle row gets 2. The leftover positions `0..p - 1` of the last, unfinished cycle go to rows `0, 1, ..., k - 1` and then back up through `k - 2, k - 3, ...`. So row `r` gets `c` (top or bottom) or `2c` (middle), plus 1 if position `r` is among the leftovers (`r < p`), plus 1 more if it is a middle row and its climbing-back position `cycle - r` is among them too (`cycle - r < p`). On Example 3, `n = 11` and `cycle = 6`: `c = 1`, `p = 5`. Row 0 gets 1 + 1 = 2, row 1 gets 2 + 1 = 3 (its climbing-back position 5 is not below 5), row 2 gets 2 + 1 + 1 = 4 (its climbing-back position 4 is below 5), and row 3 gets 1 + 1 = 2. That is 2 + 3 + 4 + 2 = 11, every character once, and it matches the table.

**Complexity boxes.** The brute force is O(min(k, n) · n). Could we sort the characters by (row, position)? Yes, that works in O(n log n), but there is no need: the row of each character is known as we walk, and the walk already visits positions from left to right, so appending gives the order for free. The walk is O(n), and we must at least read the message, so this is the best possible.

## Writing The Solution

If the turns are clear, the code is short. Sanity checks first:

- Is `k = 1` handled before anything uses the cycle or the direction?
- Is `k ≥ n` handled before any row buffer is made?
- Is the turn decided on the edge row, before the move?
- Do middle rows get both of their visits per cycle?
- Is each row a growing buffer (`string`, `StringBuilder`, list), not a `String` copied on every append?
- Does every code have the same length as its message?
- Is all output collected and printed once?

**About reading.** Each line is `k`, a space, and a message without spaces, so token reading is right here: `cin >> k >> s`, `StringTokenizer`, `split()`. A message can be `8 · 10^5` characters long in 1 token, which `cin >> s` and `StringTokenizer` handle without trouble. In C, `scanf("%800000s", s)` reads it into a buffer of that size; the width stops `scanf` from writing past the buffer.

**About the output.** The codes together are as long as the messages, up to `8 · 10^5` characters, over up to `10^4` lines. C++ collects them in 1 `string`, Java in 1 `StringBuilder`, Python and JavaScript in a list joined once.

**Test it against the brute force.** The grid brute force is easy to trust: draw the characters in a `min(k, n)` by `n` grid and read it row by row. Random tests with small `k` (2 to 5) and short messages made of `a, b, c, ...` in order make every mistake visible at a glance: a missing middle-row character, a double visit at an edge, or a wrong row order. Add tests with `k = 1`, `k = n`, `k = n + 1` and `k = 10^6`.

[[code-tabs]]

The C++, Java and Python versions use the walk with row buffers. The C and JavaScript versions use the formula with the cycle `2k - 2`, writing the code directly: for each row `r`, jump through `j = r, r + cycle, ...` and, for middle rows, add `j + cycle - 2r` when it is inside the message. Both ways give the same output on every test.

## Testing / Reflection

Let's run the code on Sample 1. We watch each character land on its row as the snake goes down and up, and then each row read from the top.

[[visual:snake-banner-dry-run]]

The rows fill as `M G`, `E A A E` and `L T`, and reading them from the top prints `MGEAAELT`.

**Time complexity:** O(n) per message: 1 append per character and 1 join, so O(total length) for all messages, at most `8 · 10^5` steps. The row-by-row scan needs up to `3.2 · 10^11` steps on the largest test.

**Space complexity:** O(n) for the row buffers, which hold each character once, and only `min(k, n)` buffers exist.

Interesting observations:

- **A zigzag is periodic with period `2k - 2`.** Down `k` rows, up `k - 2`. Knowing the period turns the walk into arithmetic when you need it.
- **Outer rows get 1 visit per period, middle rows get 2.** This one fact explains both the formula and its most common bug.
- **The edge cases come from the period.** `k = 1` makes the period 0, and `k ≥ n` means the first period never completes. Both give back the message unchanged.
- **Bucket by the reading key while walking in the writing order.** Here the key is the row; appending to buckets keeps the order inside each bucket for free. The same trick reads a matrix by diagonals or groups records by day.
- **Never allocate by a limit that can dwarf the data.** `k` can be `10^6` for a 5-character message; allocating `min(k, n)` keeps the work tied to the input.

How we tested it:

- The grid brute force checked every small test.
- Alphabet messages on 2 to 5 rows catch a missing climbing-back character and a double visit at an edge.
- `k = 1` with longer messages catches a cycle of 0: the Python wrong solution crashes with a step of 0.
- `k = n`, `k = n + 1` and `k = 10^6` check that the message comes back unchanged.
- `10^4` short messages with `k = 10^6` catch making `k` row buffers for every message: that wrong solution runs more than 30 times over the limit.
- A message of `8 · 10^5` characters on `4 · 10^5` rows catches the row-by-row scan.
- Messages of marks and digits (`!#$%&`, `PATNA-JN-12`) check that no character is treated as special.

Common mistakes:

- Forgetting `k = 1`, so the cycle is 0 or the direction never settles.
- Reading only `r, r + cycle, ...` and losing the middle rows' second visit.
- Turning 1 step late, so edge rows get 2 characters in a row.
- Making `k` buffers when `k` is huge.
- Building rows with `String +=` in Java, which copies the row each time.
- Reading the message with a line function and keeping the `k` in front of it as part of the message.

Related problems in this chapter: `longest-mirror-chant` (walking a string from many starting points, the centres), `pack-and-unpack-messages` (another way of rearranging and restoring a message) and `front-letters-to-mirror` (building a new string from the parts of an old one).

Interview follow-ups:

- **How do you decode: given the code and `k`, get the message back?** Count how many characters each row gets (walk the rows of positions 0 to `n - 1` and count), cut the code into rows of those lengths, then walk the snake again and take the next character from the current row each time.
- **What if you must not use extra memory for rows?** Use the formula: it writes the code directly from `s` with O(1) extra space besides the output.
- **What is the row of position `i` without a walk?** `p = i % (2k - 2)`, and the row is `p` if `p < k`, else `2k - 2 - p`.
- **What if the snake starts at the bottom and goes up first?** Mirror the rows: row `r` becomes `k - 1 - r`, so read the buffers from the bottom up, or start with `r = k - 1` and `step = -1`.
- **What if the rows are read right to left on alternate lines?** Reverse every second buffer before joining. The writing part does not change.

**Revision card:** `k = 1` or `k ≥ n` → `s`; else `k` buffers, `r = 0`, `step = +1`; append, turn on row 0 or `k - 1`, move; join top to bottom; formula: cycle `2k - 2`, row `r` takes `j` and, for middle rows, `j + cycle - 2r`; O(n).

**Find the period of a pattern first; its 2 extremes, a period of 0 and a period longer than the input, are where the bugs live.**
