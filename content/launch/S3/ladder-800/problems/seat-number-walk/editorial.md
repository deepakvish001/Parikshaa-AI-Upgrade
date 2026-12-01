## Problem

**Seats are numbered 1, 2, 3, ... row by row, `w` seats per row, each row from left to right. For each of `t` orders, print the fewest steps from seat `a` to seat `b`, where 1 step goes to a neighbouring seat in the same row or to the seat directly in front or behind.**

```
Input:
3
4 2 11
5 6 4
1 3 7

Output:
3
4
4
```

With 4 seats per row, seat 2 is in row 1, place 2, and seat 11 is in row 3, place 3. Vinod walks 2 rows back and 1 place across: 3 steps. With 5 seats per row, seat 6 is the first seat of row 2 and seat 4 is place 4 of row 1: 1 row and 3 places, 4 steps. With 1 seat per row, every seat is its own row, so seats 3 and 7 are 4 rows apart.

## Understand The Problem

In our own words: the seat numbers are just labels written on a grid. The grid has `w` columns and as many rows as needed. We must turn both labels into grid positions, and then count the steps of a walk on the grid.

Let us draw the hall for `w = 4`. Row 1 is nearest the screen.

```
row 1:   1   2   3   4
row 2:   5   6   7   8
row 3:   9  10  11  12
```

The phrases that matter:

- **"numbered 1, 2, 3, ..."**. The first seat is 1, not 0. This is the line that hides the trap.
- **"row 1 ... gets the numbers 1 to `w`, row 2 gets the next `w` numbers"**. So seat `w` is the last seat of row 1, and seat `w + 1` is the first seat of row 2. In the drawing, 4 is at the right end of row 1 and 5 starts row 2.
- **"1 step ... a neighbouring seat in the same row, or the seat directly in front of or behind"**. Steps go left, right, forward or back, 1 seat at a time. There are no diagonal steps, and there is no jump from the end of 1 row to the start of the next. Seat 4 and seat 5 have neighbouring numbers, but they are not neighbours in the hall: seat 4 is at the far right of row 1, and seat 5 is at the far left of row 2.
- **"`1 ≤ w, a, b ≤ 10^9`"**. We cannot draw this hall in memory. We need a formula for the row and the place of a seat.

### The clue in the statement

The clue is the pair of words **"numbered 1"** next to **"row by row, `w` seats per row"**. A number that runs through a grid row by row is a flattened grid. The tool to unflatten it is integer division and remainder by `w`. And whenever such a numbering starts at 1 instead of 0, the formula needs a shift by 1. That shift is what an 800 problem like this one tests.

The second clue is the movement rule: **"neighbouring seat in the same row, or directly in front or behind"**. Moves in 4 directions on an empty grid point to a simple distance formula: rows apart plus places apart.

> **Note:** "numbered from 1" plus "row by row" means: subtract 1, divide by `w`, add 1 back. Say this sentence to yourself each time you see a 1-based grid numbering.

## Coming Up With The Solution

The solution has 2 parts: find the row and the place of a seat, then measure the walk. We do both by hand first.

**Example 1:** `w = 4`, seat 11.

**Why this example?** It is a seat in the middle of a row, the easy case. In the drawing, 11 is in row 3, place 3. Can we get that by division? If we number from 0, seat 11 becomes number 10. Then `10 / 4 = 2` with remainder 2. Row index 2 from 0 is row 3 from 1, and place index 2 from 0 is place 3 from 1. So row = `(11 - 1) / 4 + 1 = 3` and place = `(11 - 1) % 4 + 1 = 3`. It matches.

**Example 2:** `w = 4`, seat 4.

**Why this example?** It is the last seat of a row, where the trouble lives. The drawing says row 1, place 4. Our formula: `(4 - 1) / 4 + 1 = 0 + 1 = 1`, and `(4 - 1) % 4 + 1 = 3 + 1 = 4`. Correct. Now try the formula without the shift: `4 / 4 = 1` and `4 % 4 = 0`. If we read that as "row 1 from 0", it is row 2, place 0: a place that does not exist. If we read it as "row 1", the place is still 0. Either way it is wrong. Every seat at the right end of a row, with a number that is a multiple of `w`, breaks the unshifted formula.

**Example 3:** `w = 4`, from seat 4 to seat 5.

**Why this example?** The numbers differ by 1, but the seats are far apart. Seat 4 is row 1, place 4. Seat 5 is row 2, place 1. Vinod goes 1 row back and 3 places to the left: 4 steps. A program that counts on the seat numbers, or that reads the numbers from 0, gets this wrong.

**Example 4:** `w = 5`, from seat 6 to seat 4.

**Why this example?** It is order 2 of sample 1. Seat 6 is row `(6 - 1) / 5 + 1 = 2`, place `(6 - 1) % 5 + 1 = 1`. Seat 4 is row 1, place 4. The walk: 1 row and 3 places, 4 steps. The number gap is only 2, which shows that the walk cannot be read off `|a - b|`.

**Example 5:** `w = 1`.

**Why this example?** Every row has 1 seat, so every seat number is a multiple of `w`. Seat `s` is row `s`, place 1. The answer is `|a - b|`. The unshifted formula gives row `s` and place 0 for every seat, and the errors cancel. That is worth noticing: a wrong formula can give right answers when every seat is "wrong in the same way".

### Brute force

The brute force follows the numbering word by word. Start at row 1, place 1, with number 1. Move to the next place for each next number, and after place `w` jump to place 1 of the next row. Stop when we reach the number we want.

```
place(s):
    row = 1, col = 1
    repeat s - 1 times:
        col = col + 1
        if col > w: row = row + 1, col = 1
    return row, col
answer = |row(a) - row(b)| + |col(a) - col(b)|
```

This is plainly the statement's numbering, with no division at all. It costs `s` steps per seat, so with seat numbers up to `10^9` and `10^4` orders it is far too slow. We use it on small seat numbers to check the formula.

### Optimal

**Part 1: row and place.** Shift to 0, divide, shift back:

```
row(s)   = (s - 1) / w + 1
place(s) = (s - 1) % w + 1
```

Why is it right? Number the seats from 0 instead: seat `s` gets the number `s - 1`. With 0-based numbers, row index `r` holds exactly the numbers `r · w` to `r · w + w - 1`. So the 0-based row index of the number `x` is `x / w`, rounded down, and the 0-based place is `x % w`. Adding 1 to both turns them back into the 1-based row and place of the statement. The shift and the unshift are what make the right end of a row work: the last seat of row 1 is seat `w`, its 0-based number is `w - 1`, and `(w - 1) / w = 0`, so it stays in row 1.

**Part 2: the walk.** Let the rows be `ra`, `rb` and the places `ca`, `cb`. Each step changes the row by 1 or the place by 1, never both. So we need at least `|ra - rb|` steps that change the row and at least `|ca - cb|` steps that change the place: at least `|ra - rb| + |ca - cb|` steps in total. And that many is enough: first walk along the row to place `cb`, then walk straight forward or back to row `rb`. Every seat on that path exists, because each row has all `w` places and there are always enough rows. So the answer is exactly:

```
|ra - rb| + |ca - cb|
```

**The tempting wrong turn.** Many people learn grid formulas with 0-based arrays: `row = s / w`, `col = s % w`. Reused here, the C++ code is `ra = a / w; ca = a % w;` and the same for `b`. You run both samples, and both pass. **But this gives the wrong answer!** Check Example 3: `w = 4`, seats 4 and 5. The code gives seat 4 row 1, place 0, and seat 5 row 1, place 1. It prints 1 step. The true answer is 4.

Why did the samples pass? Look closely at what the 0-based reading does. For a seat that is not at a row end, it gives the true row minus 1 and the true place. If **both** seats are like that, both rows are off by the same 1, and the difference of the rows is still right. For a seat at a row end it gives the true row and the place 0. If **both** seats are at row ends, both places are 0 instead of `w`, and the difference of the places is still right. So the errors cancel unless exactly 1 of the 2 seats is at a row end. In sample 1, seats 2, 11, 6 and 4 are not at row ends for their `w`, and with `w = 1` both seats always are. In sample 2, seat 37 is not a multiple of 10, and seats 9 and 26 are not multiples of 6. The samples simply never mix the 2 kinds.

A half fix is just as bad. Some people see the place 0, fix only the place to `(s - 1) % w + 1`, and keep the row as `s / w + 1`. Then a seat at a row end gets the right place but lands 1 row too far back: for seat 4 with `w = 4` the row comes out as 2. On seats 4 and 5 it prints 3 instead of 4. Both lines need the shift.

> **Note:** The shift must be applied to the number **before** you divide. `(s - 1) / w + 1` and `s / w` agree on most seats, and differ exactly on the seats you forget to test: the last seat of each row.

There is also a counting wrong turn: take `d = |a - b|` and say "`d / w` rows and `d % w` places". On sample 1 order 2 that gives `0 + 2 = 2` instead of 4, because it ignores that the walk from the start of 1 row to the end of the previous row crosses the whole width. Seat numbers do not measure distance in a grid; positions do.

## Writing The Solution

A checklist from the statement, before typing:

- Do we subtract 1 from the seat number before dividing and before taking the remainder?
- Do we add 1 back to both the row and the place, or to neither? The difference does not change if we add 1 to both or to none, but we must not mix.
- Do we take absolute values of both differences?
- Are the types wide enough? Here every value is at most `10^9`, and the answer is at most about `10^9`, so `int` would fit. We still use `long long` in C++ and `long` in Java, so that `a - 1`, `w` and the differences are never a worry.
- Is the output 1 line per order?

In C++ the absolute value of a `long long` is `llabs`, not `abs` from C, which takes an `int`. In Java `Math.abs` has a `long` version, chosen by the type of its argument. In JavaScript, `/` gives a fraction, so the row needs `Math.floor`; the seat numbers are positive, so `Math.floor` and dropping the fraction agree.

[[code-tabs]]

All 5 versions use the same 2 lines for the row and the place. The comment above them says why the `- 1` and `+ 1` are there, so that a later reader does not "simplify" them away.

## Testing / Reflection

Let us watch the code on sample 1.

[[visual:seat-walk-dry-run]]

For order 1 the code finds row 1, place 2 for seat 2 and row 3, place 3 for seat 11, and prints `2 + 1 = 3`. For order 2 it finds row 2, place 1 and row 1, place 4, and prints `1 + 3 = 4`. For order 3, with `w = 1`, it finds rows 3 and 7, both at place 1, and prints 4.

Now the tests the samples miss. Each one puts exactly 1 seat at a row end:

- `w = 4`, seats 4 and 5: expected 4. The 0-based program prints 1, the half-fixed program prints 3.
- `w = 3`, seats 3 and 1: the right end and the left end of row 1, expected 2.
- `w = 7`, seats 14 and 1: the right end of row 2 to the first seat, expected `1 + 6 = 7`.
- `w = 10`, seats 100 and 91: the right end and the left end of row 10, expected 9.
- `w = 5`, seats 10 and 15: both at row ends, expected 1. Every program gets this one, which is exactly why it is not enough.
- `w = 10^9`, seats 1 and `10^9`: 1 row, `999999999` places.

Then the stress test: the brute force, which numbers the seats 1 by 1, against our formula, on many small orders with `w` from 1 to 6 and seat numbers up to 40. With such small `w`, about 1 seat in 4 is at a row end.

```
for i in $(seq 1 300); do
  echo "$i 100 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  ./sol < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; break; }
done
```

All 300 rounds matched. With the 0-based program as `./sol`, the loop stopped on the first seed.

**Time complexity:** O(1) per order, O(t) in total.

**Space complexity:** O(1) besides the output.

Interesting observations:

- **A 1-based numbering is a 0-based numbering in disguise.** Shift by 1, use the 0-based formula, shift back. That 1 idea solves rows and columns, days of the week starting at 1, pages, floors and many more.
- **Wrong formulas can cancel.** The 0-based reading is wrong for both seats, but the walk only depends on differences, so the errors cancel unless the 2 seats are of different kinds. That is why a quick check on a few samples is not enough.
- **Distance on a grid is not distance on the labels.** Seats 4 and 5 are 1 number apart and 4 steps apart.

Common mistakes:

- Using `s / w` and `s % w` on 1-based numbers.
- Fixing only the place, or only the row.
- Measuring the walk with `|a - b|` or with `|a - b| / w + |a - b| % w`.
- In C, using `abs` instead of `llabs` on a `long long`: `abs` takes an `int` and cuts the value.

The trap this problem trains: **an off-by-one from reading a 1-based numbering as 0-based.** The statement numbers seats from 1, but the familiar grid formula `s / w`, `s % w` assumes 0. It breaks exactly on the seats at the right end of a row, and when only 1 of the 2 seats is such a seat. Samples that do not mix the 2 kinds pass, and the hidden tests fail with WA. Before every submit, find the word "numbered" or "indexed" in the statement, check where the count starts, and test the boundary item by hand: here the last seat of a row, like `s = w`.

> **Note:** For any formula that turns a number into a position, test 3 values by hand before you trust it: the first item (`s = 1`), the last item of the first group (`s = w`), and the first item of the second group (`s = w + 1`).

Related problems: `garden-grid-neighbours` in this chapter (another grid, where the trap is reading past its edge) and `inclusive-range-count` in the chapter on reading CP statements (another off-by-one from where a count starts and ends).

Interview follow-ups:

- **What if the rows are numbered like a snake: row 1 left to right, row 2 right to left, and so on?** Compute the row and the 0-based place as before. If the row is even, the place becomes `w - 1 - place` before adding 1 back. The walk formula stays the same.
- **What if a central aisle splits every row, so moving across it costs 1 extra step?** The aisle lies between place `w / 2` and place `w / 2 + 1`. Add 1 to the answer when the 2 places are on different sides of it.
- **What if we get a row and a place and must print the seat number?** Reverse the formula: `s = (row - 1) · w + place`. Here `(row - 1) · w` can reach `10^18`, so it needs 64-bit integers even if the inputs fit in `int`.

**Turn a 1-based number into a position with `(s - 1) / w + 1` and `(s - 1) % w + 1`, and always test the last seat of a row by hand: that is where the 0-based formula quietly breaks.**
