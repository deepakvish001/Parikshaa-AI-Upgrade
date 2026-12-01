## Problem

**An exam hall has `r` rows of `c` seats (`r · c ≤ 30`), some broken. Count the ways to seat exactly `m` students so that no two sit side by side in a row and no two sit diagonally in neighbouring rows; straight behind is allowed. Write the row-by-row search `countRows(i, prev, left)` with a capacity prune, and `countSeatings(hall, m)` that prepares it.**

```text
Input      Output
1          2
2 3 2
#..
..#
```

Row 1 has good seats 2 and 3, row 2 has good seats 1 and 2. One student per row. Seat 2 with seat 2 straight behind it works, and seat 3 with seat 1 behind it works. So there are 2 placements.

## Understand The Problem

Let's not jump to code. Counting problems punish a careless search twice: it is slow, and if it counts one placement twice or misses one, the number is just wrong, with no error to warn you.

> **Note:** In this problem we want **all** placements, not one. The searches of this chapter that stop at the first answer cannot stop here: every branch that can still lead to a placement must be walked to the end. So the only way to be fast is to **never enter** a branch that cannot lead to a placement. That is what the capacity prune is for.

Let's break the statement into its **key parts**:

- A hall is a grid of `r` rows and `c` seats; `#` seats cannot be used.
- We place **exactly `m`** students, one per seat.
- **Side neighbours** are forbidden: seats `j` and `j + 1` of the same row.
- **Diagonal neighbours** are forbidden: row `i` seat `j` with row `i + 1` seat `j − 1` or `j + 1`.
- **Straight behind** (row `i + 1`, same seat `j`) is **allowed**.
- Students are not told apart: we count **sets of seats**.
- There are up to 10 halls per test, and we print one count per hall.

Here is the rule as a picture. `S` is a student; `x` marks a seat where nobody else may sit; `o` marks a seat that is fine.

```text
row i - 1:   o  x  o  x  o
row i:       o  x  S  x  o
row i + 1:   o  x  o  x  o
```

The seat straight in front of `S` and straight behind `S` are both `o`. The seats to its left and right are `x`, and so are the four diagonal seats.

Before any logic, let's write the shape of the functions we will fill in:

```cpp
long long countRows(int i, int prev, int left) {
    // base case: left == 0, everyone is seated: one placement
    // capacity prune: left > rest[i], return 0
    // for each good pattern of row i that fits with prev: add countRows(i + 1, pattern, left - its students)
}

long long countSeatings(const vector<string>& hall, int m) {
    // list the good patterns of every row
    // rest[i] = the most students rows i..r-1 could hold, each row on its own
    // return countRows(0, 0, m)
}
```

### Questions about the input

- How big is a hall? **At most 30 seats**, and at most 10 seats per row.
- How many students? **From 0 to `r · c`.** Often more than can fit; then the answer is 0.
- Can every seat be broken? **Yes.**
- How many halls in one test? **Up to 10.**
- How big can the answer be? **The answers of one test add up to at most `10^5`.** So the number fits in an `int`, but we count in 64 bits anyway, out of habit and for the follow-ups.

### Questions about the output

- One number per hall? **Yes**, on its own line.
- What if `m = 0`? **1**: the empty hall is one placement.
- What if the students cannot fit? **0.**

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
2 x 3 hall, rows #.. and ..#, m = 2   ->  2
```

**Why this example?** It is the first sample. It is tiny, but it has a broken seat in each row, a diagonal pair that is forbidden, a straight-behind pair that is allowed, and a branch that the capacity prune cuts. We will run it by hand below.

```text
2 x 2 hall, all good, m = 2   ->  2
```

**Why this example?** Two students in a 2 × 2 hall cannot share a row, so one sits in each row. Of the four pairs, two are straight behind (allowed) and two are diagonal (forbidden). A program that checks only **one** diagonal direction counts 3 here, and a program that also forbids straight behind counts 0. One small hall catches two different misreadings of the rule.

```text
10 x 3 hall, all good, m = 20   ->  1
```

**Why this example?** A row of 3 seats holds at most 2 students (seats 1 and 3), so 10 rows hold at most 20. With `m = 20` every row must be `S . S`, and that works, because straight behind is allowed. There is exactly one placement. A search that does not look ahead walks through almost two million partial seatings before it finds it. With the capacity prune the search makes 42 calls.

**One more look at the rule: a hall of one column.** With `c = 1` there are no side neighbours (a row has one seat) and no diagonals (there is no seat `j − 1` or `j + 1`). So every set of good seats is allowed, and the answer is simply "choose `m` of the good seats". For 30 good seats and `m = 4` that is 27405. This hall is the best friend of a sanity check, because we know the answer by formula. It is also the worst enemy of a search without a bound: with `m = 30` there is exactly one placement, but a search that does not look ahead still tries to leave each seat empty, and walks a tree with `2^30` leaves.

### Brute force

The simplest correct idea: list the good seats, try every set of `m` of them, and keep the sets where no two chosen seats are side or diagonal neighbours.

```python
for chosen in combinations(seats, m):
    taken = set(chosen)
    ok = True
    for (i, j) in chosen:
        if (i, j + 1) in taken or (i + 1, j - 1) in taken or (i + 1, j + 1) in taken:
            ok = False
            break
    if ok:
        count += 1
```

Each forbidden pair is found from its upper or left seat, so checking these three neighbours of every chosen seat is enough. This is correct, and our `brute.py` does exactly this on small halls. But the number of sets is `C(good seats, m)`. For 30 seats and `m = 15` that is `C(30, 15)`, about `1.6 · 10^8`, and most of those sets break the rule at their first two seats.

### Optimal

**First try: seat by seat.** The natural backtracking walks over the seats in reading order. At each seat it either leaves it empty or, if the seat is good and has no student on its left or diagonally in front, seats a student there. At the last seat it counts 1 if exactly `m` students were placed.

```python
def count_cells(pos, placed):
    if pos == r * c:
        return 1 if placed == m else 0
    total = count_cells(pos + 1, placed)            # leave the seat empty
    if placed < m and seat_is_free(pos):
        seat it; total += count_cells(pos + 1, placed + 1); unseat it
    return total
```

This is correct, and it checks the rule at every step, so it never builds a broken seating. But look at what it does on the third example, the full 10 × 3 hall with 20 students. It happily builds every valid partial seating: rows with one student, rows with none, and so on, and walks each of them to the last seat, only to find too few students there. That is 3885986 calls for an answer of 1. On a 30 × 1 hall (one seat per row, so the rule never bites) with `m = 30`, it walks every subset of the 30 seats: over `10^9` paths. Our wrong solution `wrong-cell-no-capacity.py` is this search, and it gets TLE.

To see where the time goes, follow the seat-by-seat search on a full 2 × 2 hall with 2 students. At seat (0, 0) it first leaves the seat empty, then at seat (0, 1) empty again, and so on: the "all empty" path alone walks all 4 seats to find 0 students, and returns 0. Then it backs up one seat and seats a student at (1, 1), walks to the end with 1 student, returns 0. Every partial seating, even those that can never reach 2 students, is walked to the very last seat before it is counted as 0. On this hall that is 18 calls for an answer of 2. On a 10 × 3 hall the same habit costs millions.

This is the wrong turn, and its lesson: **a rule check looks back, a bound looks ahead**. The seat-by-seat search only asks "is this seat allowed now?". It never asks "can the students I still have possibly fit in the seats I still have?". That second question is the capacity prune.

**Counting is not finding.** In the other problems of this chapter the search stops at the first full answer, so a good order of choices can make it lucky. A counting search has no luck: it returns only after it has walked every branch that can still hold a placement. That changes what a prune must do. A prune is useful here only if it removes branches that hold **no** placement, and it must never remove a branch that holds one, or the count is too small. "Cut when the students left cannot fit" is exactly such a prune: it is cheap, it is always safe, and it fires early in the hopeless branches.

**Step 1: one row is one choice.** Seat by seat, the search makes `r · c` small choices. It is easier and faster to choose a whole row at once. Write a row's students as a **bit pattern**: bit `j` is 1 when seat `j` is used. For example, in a row of 5 seats, students on seats 0 and 3 make the pattern `01001` in binary (read right to left), which is the number 9.

A pattern is good **on its own** when:

- no two students sit side by side: `row & (row >> 1) == 0` (shifting by one lines up every seat with its right neighbour);
- nobody sits on a broken seat: `row & broken == 0`, where `broken` has bit `j` set for every `#`.

We list the good patterns of every row **once**, before the search. A row of `c` seats has `2^c` patterns, at most 1024, but only a few have no two neighbours side by side:

```text
c:              1   2   3   4   5   6   7   8   9   10
good patterns:  2   3   5   8  13  21  34  55  89  144
```

(These are Fibonacci numbers: a row of `c` seats either leaves its last seat empty, giving a row of `c − 1`, or uses it and leaves the one before empty, giving a row of `c − 2`.) Broken seats only make the lists shorter. Take the row `#..#.` (seats 0 and 3 broken). Its `broken` value is `01001` in binary, which is 9. Of the 13 good patterns of a 5-seat row, only those with no bit at seat 0 or seat 3 survive: `00000`, `00010`, `00100`, `10000`, `10010`, `10100`. That is 6 patterns, and the most students this row can hold is 2.

**Step 2: does a row fit behind the row in front?** Let `prev` be the pattern of row `i − 1` and `row` the pattern of row `i`. A student at seat `j` of `row` clashes with a student at seat `j + 1` or `j − 1` of `prev`. Shifting does this test for all seats at once:

- `(row << 1) & prev` is not zero when some student has someone diagonally in front on the side of the higher seat number;
- `(row >> 1) & prev` is not zero when some student has someone diagonally in front on the side of the lower seat number.

We do **not** test `row & prev`: a student straight behind another is allowed. Here is one check worked out for a row of 5 seats.

```text
prev  = 0 1 0 1 0     (seats 1 and 3 in front)
row   = 0 0 1 0 1     (seats 0 and 2 here; bits are written from seat 4 down to seat 0)

row << 1 = 0 1 0 1 0  -> & prev = 0 1 0 1 0  (not zero: the student at seat 0 has a student diagonally in front, at seat 1)
```

So this pair of rows is rejected. If `row` were `0 1 0 1 0` (seats 1 and 3, straight behind), both shifted tests give 0 and the pair is fine.

**Step 3: the recursion.** `countRows(i, prev, left)` counts the ways to seat `left` more students in rows `i, i + 1, ..., r − 1`, when row `i − 1` uses `prev`. For the first row there is no row in front, so we start with `prev = 0`.

- **Base case:** if `left == 0`, every student has a seat. The remaining rows must stay empty, and there is exactly one way to do that, so return 1. Notice that this is true even when `i < r`: we do not need to walk down to the last row.
- **Otherwise**, for every good pattern `row` of row `i` with at most `left` students that fits behind `prev`, add `countRows(i + 1, row, left − students in row)`.

There is no explicit "choose, explore, unchoose" here, and no array to undo. The choice is a value, `row`, passed down as an argument, and the "unchoose" happens by itself when the call returns and the loop takes the next pattern. This is the cleanest kind of backtracking: when the state is small enough to pass along, nothing has to be undone.

Every placement is counted **exactly once**. A placement fixes the pattern of every row, so it matches exactly one path of choices down the tree: row 0 must take this pattern, row 1 that one, and so on. Different paths give different placements. So adding up the leaves counts each placement once, which is what we need.

**Step 4: the capacity prune.** Before the loop, compare `left` with `rest[i]`: the most students that rows `i` to `r − 1` could hold if each row were as full as it can be **on its own**. We compute it once per hall, from the bottom up:

```text
rest[r] = 0
rest[i] = rest[i + 1] + (the most students any good pattern of row i has)
```

If `left > rest[i]`, return 0 at once.

Why is this safe? `rest[i]` ignores the rule between rows, so it can only be **too big**, never too small: any real seating of rows `i..r − 1` puts at most "its own maximum" in each row, so at most `rest[i]` in total. If even that is less than `left`, no real seating exists in this branch, and cutting it loses nothing.

Why `>` and not `>=`? When `left == rest[i]`, a seating may still exist: every remaining row must then be as full as possible, and that can work, as in the 10 × 3 hall with 20 students. Our wrong solution `wrong-capacity-ge.java` uses `>=` and answers 0 for the full 3 × 3 hall with 6 students, whose answer is 1.

The prune also takes care of the end of the hall: when `i == r` and `left > 0`, `rest[r] = 0 < left`, so the call returns 0. We do not need a separate base case for "ran out of rows".

**Why the base case comes first.** The order of the two checks at the top of `countRows` matters. If we tested the prune first, a call with `left == 0` would pass it (0 is never more than `rest[i]`) and go on to the loop. There only the empty pattern has at most 0 students, so the search would walk down row after row with empty patterns, and at `i == r` it would look for `masks[r]`, which does not exist. Returning 1 as soon as `left == 0` avoids both the walk and the crash. It also counts correctly: with nobody left to seat, the only way to fill the remaining rows is to leave them all empty, and that is one way. And `prev = 0` for the first row simply says "there is nobody in front", so every good pattern of the front row fits.

**How much does the prune save?** Here are the call counts of three searches: our row-by-row search with the prune, the same search without it (it stops only at the last row), and the seat-by-seat search without it.

```text
hall               m    answer   rows + prune   rows, no prune   seat by seat
first sample       2         2              8               11             26
2 x 2              2         2              8               11             18
3 x 3, full        6         1             14              102            206
10 x 3, full      20         1             42          1924309        3885986
6 x 5, full       18         1             54           540015        1364609
3 x 10, full      15         6            529           330769         975939
30 x 1, full      30         1             61     over 6 * 10^7  over 6 * 10^7
30 x 1, full      27      4060          62929     over 6 * 10^7  over 6 * 10^7
10 x 3, full      14     40210         213520          1898077        3852393
```

Two things stand out. When `m` is near the most that can fit, the prune turns millions of calls into a few dozen, because almost every branch is hopeless and the bound sees it at once. When `m` is smaller and the answer is large, the prune still helps, but the search must visit every placement anyway, so the count of calls is a small multiple of the answer. That is why the statement limits the sum of the answers: a search that lists placements one by one can never be faster than the number of placements.

Let's see exactly where the 42 calls of the full 10 × 3 hall with 20 students come from. Each row of 3 seats has five good patterns: `000`, `001`, `010`, `100`, `101`, and only `101` holds 2 students. At row index `i` we still have `left = 2 · (10 − i)` students, which is exactly `rest[i]`. So any pattern with fewer than 2 students leaves more students than the rows below can hold, and the call for row `i + 1` is cut the moment it starts.

- Row index 0 has no row in front. The patterns `000`, `001`, `010` and `100` each make one call that is cut at once: 4 calls. Then `101` makes the call for row index 1.
- Rows 1 to 9 have `101` in front. The pattern `010` is skipped by the diagonal test without a call. `000`, `001` and `100` each make one call that is cut: 3 calls per row, 27 in all. Then `101` goes one row deeper.
- The ninth `101` reaches `countRows(10, 101, 0)`, the base case.

That is 1 (the first call) + 4 + 1 + 27 + 9 = 42 calls. The search never wanders: it pokes one step into each wrong pattern, the bound says "no", and it moves on.

**Hand run of the first sample.** The hall is:

```text
row index 0:   # . .     good patterns: 000, seat 1 (010), seat 2 (100)
row index 1:   . . #     good patterns: 000, seat 0 (001), seat 1 (010)
rest = [2, 1, 0]         each row holds at most 1 student on its own
m = 2
```

(Patterns are written from seat 2 down to seat 0, so `010` is seat 1, the second seat of the row. The statement counts seats from 1, the code from 0.) The good patterns of a row are tried in increasing order: 0, then 2 (`010`), then 4 (`100`) for row index 0.

```text
countRows(0, 0, 2)         left 2 <= rest[0] = 2
  row 000 -> countRows(1, 000, 2)     left 2 > rest[1] = 1: cut, 0
  row 010 -> countRows(1, 010, 1)     left 1 <= 1
      row 000 -> countRows(2, 000, 1)   left 1 > rest[2] = 0: cut, 0
      row 001: (001 << 1) & 010 = 010, diagonal: skipped
      row 010 -> countRows(2, 010, 0)   left == 0: 1          (straight behind)
    returns 1
  row 100 -> countRows(1, 100, 1)
      row 000 -> countRows(2, 000, 1)   cut, 0
      row 001 -> countRows(2, 001, 0)   left == 0: 1          (two seats apart)
      row 010: (010 << 1) & 100 = 100, diagonal: skipped
    returns 1
returns 2
```

That is 8 calls of `countRows`. Three of them are cut by the capacity prune, two pairs of rows are skipped by the diagonal test before any call, and two calls reach the base case. The answer is 2.

**A second run: the 2 × 2 hall, and what the two misreadings do.** The hall has two rows of `..`, so each row has the good patterns `00`, `01` (seat 0) and `10` (seat 1); `11` has two students side by side. `rest = [2, 1, 0]` and `m = 2`. The empty first row is cut (2 students cannot fit in one row). With `01` in row index 0, row index 1 tries `00` (cut), `01` (straight behind: a placement) and `10` (`(10 >> 1) & 01 = 01`, diagonal: skipped). With `10` in row index 0, row index 1 tries `00` (cut), `01` (`(01 << 1) & 10 = 10`, diagonal: skipped) and `10` (straight behind: a placement). The answer is 2.

Now the bugs. A program that tests only `(row << 1) & prev` misses the first diagonal skip, so `10` behind `01` is counted too: the answer becomes 3. A program that also tests `row & prev` throws away both straight-behind placements: the answer becomes 0. Neither bug changes anything on a hall with one column, so tests with one column alone would never find them.

**The recursion tree.** The same run as a tree; a leaf with `1` is a placement, `cut` is the capacity prune, `skip` is the diagonal test.

```text
countRows(0, 000, 2)
+-- 000 -> countRows(1, 000, 2)          cut
+-- 010 -> countRows(1, 010, 1)
|   +-- 000 -> countRows(2, 000, 1)      cut
|   +-- 001                              skip
|   +-- 010 -> countRows(2, 010, 0)      1
+-- 100 -> countRows(1, 100, 1)
    +-- 000 -> countRows(2, 000, 1)      cut
    +-- 001 -> countRows(2, 001, 0)      1
    +-- 010                              skip
```

**Does the order of the patterns matter?** For a search that stops at the first answer, trying the fullest rows first can find it sooner. Here we never stop early: every branch that survives the prune is walked to its end, and the total is the same in any order. So we simply try the patterns in increasing order, and spend our effort on the prune instead.

**How deep does the recursion go?** One frame per row, plus one for the call after the last row: at most `r + 1 ≤ 31`. Every language handles that without a bigger stack.

## Writing The Solution

`countSeatings` builds `masks[i]` (the good patterns of row `i`) and `rest`, and calls `countRows(0, 0, m)`. `countRows` is the recursion above. The main function reads `t` halls and prints one count per line.

[[code-tabs]]

A few details per language.

- Counting the students in a pattern: Python uses `bin(row).count("1")`, C++ `__builtin_popcount`, Java `Integer.bitCount`. C and JavaScript use a tiny loop, `bitsOf`, that adds up the low bit and shifts.
- The counter is `long long` (Java `long`). The answers in our tests fit in an `int`, but a counter that adds up many results is the classic place for an overflow, so we use 64 bits by habit.
- In C the patterns sit in a fixed array `masks[30][1 << 10]`: 30 rows, and room for all 1024 patterns of a row of 10 seats.
- Java reads the hall rows with `in.next()`, which returns the next word, so a row like `#..#` comes in as one string.
- In JavaScript `<<` and `>>` work on 32-bit integers, which is plenty for patterns of at most 10 bits.
- Each hall rebuilds `masks` and `rest` from scratch. The C++, Java and JavaScript versions keep them in globals that `countSeatings` overwrites; the C version overwrites its fixed arrays and resets `mask_count[i]` for every row. Forgetting to reset them would let the patterns of the previous hall leak into the next one.

The main loop reads `r`, `c` and `m`, then `r` words for the rows. Since a row never contains a space, reading word by word is safe, and it does not care whether the rows end with `\n` or `\r\n`.

> **Note:** The two shift tests, `(row << 1) & prev` and `(row >> 1) & prev`, are the whole diagonal rule. Writing only one of them is the most common bug in this problem, and it still passes many tests, because a hall where every student sits straight behind another never meets the missing direction. Our 2 × 2 edge test is there to catch it.

## Testing / Reflection

Let's watch the search on the first sample. The view shows `rest`, so you can see each cut happen.

[[visual:hall-seating-dry-run]]

**Sanity checks.** Some answers you can work out without the program:

- `m = 0` gives 1, and `m` larger than the number of good seats gives 0.
- A hall of one column (`c = 1`) has no side neighbours and no diagonals, so the answer is "choose `m` of the good seats": for 30 good seats and `m = 4`, `C(30, 4) = 27405`.
- A single row of `c` good seats with `m` students gives `C(c − m + 1, m)`: for `c = 10` and `m = 5` that is `C(6, 5) = 6`.
- A full hall of 3 seats per row with `m = 2r` gives 1: every row must be `S . S`.
- A full hall of 2 seats per row with `m = r` gives 2. Each row holds one student, on the left or on the right. Two neighbouring rows with students on different sides are diagonal neighbours, so all students must sit on the same side, straight behind each other: all left or all right. Our edge test with 5 rows of 2 seats checks this.

If the program agrees on these, the shifts and the prune are probably right.

### What is the time complexity?

Building the patterns costs `O(r · 2^c)`, at most `30 · 1024` steps per hall. The search itself is backtracking, so we measure it by its number of calls. Every call either reaches a placement, gets cut at once by the prune, or tries patterns that lead to placements or cuts further down. On our tests the number of calls stayed below about 16 times the answer, plus a few tens of thousands of calls for the cut branches; the ratio is highest when the answer is small, and closer to 5 when it is large. With the answers of a test adding up to at most `10^5`, that is around a million calls at the very most: a fraction of a second in Python. Without the prune, the time complexity depends on the number of **all** partial seatings, not on the answer, and that is what makes the seat-by-seat search time out.

### What is the space complexity?

`O(r · 2^c)` for the pattern lists in the worst case (a few thousand numbers), `O(r)` for `rest`, and `O(r)` for the recursion stack. Nothing else is stored: the current seating lives only in the arguments of the calls on the stack. Even the largest hall needs only a few kilobytes, so memory is never the problem here; time is.

### Interesting observations

- **Choosing a bigger unit made the rules cheap.** Seat by seat, the diagonal rule needs four seat lookups per student. Row by row, it is two shifts and two `&` for a whole row at once. The same idea made the bitmask queens of the lesson fast.
- **`row & (row >> 1)` reads like a sentence.** Shifting right by one moves every student one seat to the left, onto the seat of the neighbour. If any student lands on another student, the two were side by side, and the `&` is not zero. For the pattern `01101` the shift gives `00110`, and the `&` is `00100`: the students on seats 2 and 3 are neighbours. For `10101` the shift gives `01010`, the `&` is 0, and the pattern is good.
- **The state is passed, not stored.** Because `prev` and `left` are arguments, there is nothing to undo. Compare this with the parcel problem of this chapter, where a `used` array must be set and cleared around every call.
- **A bound does not need to be tight to be useful.** `rest[i]` ignores the rule between rows completely, and it is still enough to cut the full 10 × 3 hall from almost two million calls to 42. A loose bound is cheap to compute and already cuts most hopeless branches; a tight bound costs more to compute. Start loose. A tighter bound would look at two rows at a time: the most students two neighbouring rows can hold **together**, under the diagonal rule. On halls of 2 seats per row it would be much sharper, because two rows of `01` and `10` clash. But it costs a table per pair of rows, and on our limits the simple bound is already fast.
- **Counting searches are only as fast as their answer.** No pruning can make a search that visits placements one by one faster than the number of placements. That is the honest reason for the limit on the answers, and the reason the next chapters bring in memory.

### How we checked the prunes

We ran three versions on every test: the reference, the same search without the prune, and the seat-by-seat search, and compared their answers on all the small tests. The call counts in the table above come from those runs. The brute force, which knows nothing about rows or bit patterns, agreed with the reference on every test with at most 16 seats, including halls full of broken seats.

### How we chose the tests

The anti tests are built to separate the searches. Each one has halls where `m` is the most students that can fit: the answer is tiny, but every partial seating with fewer students looks fine to a search that only checks the rule. Ten full 10 × 3 halls in one test cost the seat-by-seat search almost 40 million calls, and the reference about 400. A single 30 × 1 hall with 30 students is even harsher. The large random tests go the other way: they pick `m` so that the answers are as large as the limit allows, which is the slowest case for the reference itself, and they still run in a fraction of a second.

### Common mistakes

- **Only one diagonal.** Testing `(row << 1) & prev` but not `(row >> 1) & prev` lets a student sit diagonally in front on one side. The 2 × 2 hall with 2 students gives 3. (`wrong-one-diagonal.py`)
- **Forbidding straight behind.** Adding `row & prev` to the test misreads the rule. The 2 × 1 hall with 2 students gives 0, and most full halls give 0. (`wrong-front-blocked.cpp`)
- **`>=` in the prune.** It cuts the branches where every remaining row must be full, which is often the only branch with placements. (`wrong-capacity-ge.java`)
- **No capacity prune.** Correct, but on full halls the search walks millions of partial seatings for an answer of 1. (`wrong-cell-no-capacity.py`, TLE)
- **Mixing up rows and columns** when building the patterns: bit `j` must be seat `j` of the row, and `broken` must be built from the same row.
- **Returning 0 for `m = 0`.** The empty seating is one placement; the base case `left == 0` must come before the prune.
- **Keeping the patterns of the last hall.** With up to 10 halls per test, lists that are not cleared between halls give wrong patterns for every hall after the first.

### Edge cases our tests check

- One seat with `m` = 0 and 1, good and broken.
- 30 rows of one seat with every seat used, and with only 4 used (a large answer).
- The widest rows (10 seats), single rows with forced seats, and rows where broken seats keep students apart.
- Halls where `m` is one more than can fit, and halls where every row must be full.
- All seats broken, with 0 and with 1 student.
- Ten full 10 × 3 halls in one test: the slowest input for the seat-by-seat search.
- Random halls with broken seats, small enough for the brute force, and large halls with the largest answers the limit allows.

### Interview follow-ups

- **"Remove the limit on the answer."** Then listing placements is hopeless; the answer for a 30 × 1 hall with 15 students is `C(30, 15)`. Notice that `countRows(i, prev, left)` returns the same number every time it is called with the same three arguments. Remember each result the first time (memoisation), and the search becomes a table of `r · 2^c · m` numbers. That is dynamic programming, the subject of a later module.
- **"What is the most students the hall can take?"** Search for the largest `m` with a nonzero count, or change the recursion to return the best number instead of a count.
- **"Answer for every `m` from 0 to `r · c` at once."** Run the search with no target and return, from each call, a small list: how many seatings of the rows below use 0 students, 1 student, and so on. Adding lists instead of numbers gives all the answers in one pass.
- **"Straight behind is forbidden too."** Add `row & prev` to the fit test. The prune stays the same, and the counts drop.
- **"Some students are friends and must sit apart by two rows."** Now a choice depends on more than the row in front, so `prev` must become the last two patterns. The search grows, but the shape of the code stays the same: pass what the rules need as arguments.
- **"Print the first placement in reading order."** Then order matters: try the patterns so that the earliest seats come first, and stop at the first full seating, like the other searches of this chapter.

**Reflection: when you must count everything, speed comes from never entering a hopeless branch. Choose a unit of choice that makes the rules cheap, and ask "can the rest still fit?" before every step.**
