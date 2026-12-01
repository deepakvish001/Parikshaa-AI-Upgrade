## Problem

**The seats of an `n × m` hall are numbered 1 to `n · m` in a clockwise spiral starting at the top-left corner. With `n` and `m` up to `10^9`, answer `q` questions: `P r c` (the number of seat `(r, c)`) and `S k` (the row and column of seat `k`).**

```
Input:
4 5 6
P 1 1
P 2 5
P 3 3
S 20
S 14
P 4 1

Output:
1
6
19
3 2
2 1
12
```

The 4 × 5 hall is numbered like this:

```
 1  2  3  4  5
14 15 16 17  6
13 20 19 18  7
12 11 10  9  8
```

## Understand The Problem

This problem starts as a simulation and ends as a formula. The statement describes a walk: go right, turn, go down, turn, and so on. For a small hall we could do exactly that. But the hall can have `10^18` seats, so the walk itself is far too long. This chapter's rule for that case: when the simulation is too long, look at its structure and find a formula. We still begin with the checklist, because the formula must match the walk exactly.

In our own words: exam halls are numbered in a spiral, and invigilators need to go both ways, from a seat to its number and from a number to its seat.

**Checklist from the statement.**

1. **Start.** Seat 1 is at row 1, column 1.
2. **Direction order.** Right along the top, down the right side, left along the bottom, up the left side.
3. **Turning.** Turn clockwise when the next seat is outside the hall or already has a number.
4. **Rings.** After 1 full lap, the walk continues the same way on the ring inside.
5. **End.** Every seat gets 1 number, from 1 to `n · m`.
6. **2 kinds of question.** `P r c` wants a number; `S k` wants a seat.

**State.** For the brute force, the state is the walker: position, direction, and which seats are numbered. For the fast solution there is no walk at all; each question is answered from `n`, `m` and the question alone. What we must find is the right **summary** of a seat: which ring it is on, and how far along that ring.

The limits decide everything:

- `n` and `m` up to `10^9`: we cannot store the hall or walk it. We need `O(1)` or `O(log)` work per question.
- `n · m` up to `10^18`: every seat number needs a 64-bit integer. `10^18` is below the `long long` limit of about `9.2·10^18`, so 64 bits are enough.
- `q` up to 30000: `O(log)` per question is instant.

> **Note:** "Up to `10^9` rows" next to "simulate a walk" is the signal: the walk is the definition, not the algorithm. Use it on small cases to find and check the formula.

The shape of the solution:

```
P r c: ring d -> seats before ring d -> steps along ring d -> number
S k:   ring d (binary search) -> steps along ring d -> side -> row, column
```

## Coming Up With The Solution

Let's study the 4 × 5 hall above.

**Example 1:** the outer ring of the 4 × 5 hall.

**Why this example?** It shows that 1 lap is 4 straight runs, and that each corner belongs to exactly 1 run. Row 1 has seats 1 to 5. The right column continues with 6, 7, 8 (rows 2 to 4). The bottom row goes back with 9, 10, 11, 12 (columns 4 to 1). The left column goes up with 13, 14 (rows 3 and 2). That is 5 + 3 + 4 + 2 = 14 seats, which is `2 · (4 + 5) − 4`: all 4 sides, with the 4 corners counted once each.

**Example 2:** the inner ring, rows 2 and 3, columns 2 to 4.

**Why this example?** It shows that the inner ring is just a smaller hall of `2 × 3`, numbered the same way but starting at 15. Its top row is 15, 16, 17, its right column has only 18, its bottom row goes back 19, 20, and its left column has no seats left (the corners took them). So the inner ring has 6 seats, again `2 · (2 + 3) − 4`.

**Example 3:** a hall with 1 column, `6 × 1` (sample 2), and the `5 × 3` hall (sample 3).

**Why this example?** Thin rings. In the `6 × 1` hall the whole ring is 1 column: the walk goes down from seat 1 to seat 6 and that is all. The formula `2 · (h + w) − 4` would say `2 · 7 − 4 = 10`, which is wrong: there are only 6 seats. In the `5 × 3` hall the outer ring has 12 seats, and the inner ring is column 2, rows 2 to 4: a single column of 3 seats, numbered 13, 14, 15 going down. Any formula must work on these too.

**Corner cases**, written down before coding:

- A hall of 1 row or 1 column.
- An inner ring that is 1 row (like `3 × 5`) or 1 column (like `5 × 3`).
- A centre ring of 1 seat (odd squares, like `3 × 3`).
- An even square, whose centre is `2 × 2`.
- Seat numbers near `10^18`.

### Brute force

Do exactly what the statement says. Keep a grid of numbers, all 0 at first. Stand at (1, 1) facing right. For `k` from 1 to `n · m`: write `k`, look at the next seat in the current direction, and if it is outside the hall or already numbered, turn clockwise. Then answer every question by reading the grid, or a list of where each number went.

```
r, c, dir = 1, 1, right
for k = 1 .. n*m:
    num[r][c] = k; where[k] = (r, c)
    if next seat in dir is outside or numbered: turn clockwise
    step
```

It is clearly correct, and it is the tool we use to check the fast formulas on small halls. But a `10^9 × 10^9` hall has `10^18` seats: neither the grid nor the walk is possible. Even walking from seat 1 to the asked seat, without storing anything, takes up to `10^18` steps for 1 question.

### Optimal

**Step 1: which ring?** Number the rings from the outside: ring 0 is the outer ring, ring 1 the next one, and so on. Seat `(r, c)` is on ring `d` where

```
d = min(r − 1, c − 1, n − r, m − c)
```

That is its distance to the nearest wall. In the 4 × 5 hall, seat (3, 3) has distances 2, 2, 1, 2, so `d = 1`: the inner ring. The walls of ring `d` are row `top = d + 1`, row `bottom = n − d`, column `left = d + 1` and column `right = m − d`, and the ring is a hall of `h = n − 2d` rows and `w = m − 2d` columns.

**Step 2: how many seats come before ring `d`?** The walk finishes each ring before starting the next. The outer `d` rings cover everything except the inner `(n − 2d) × (m − 2d)` block. So

```
before(d) = n · m − (n − 2d) · (m − 2d)
```

No sum over rings, no thin-ring special case: we count what is left inside and subtract. For ring 1 of the 4 × 5 hall: `20 − 2 · 3 = 14`. Seat numbers on ring 1 start at 15, as we saw.

**Step 3: how far along its ring?** The ring's first seat is its top-left corner. Check the 4 sides in the order the walk visits them, and stop at the first that matches:

```
if r == top:     off = c − left                          (top row, going right)
elif c == right: off = (w − 1) + (r − top)               (right column, going down)
elif r == bottom: off = (w − 1) + (h − 1) + (right − c)  (bottom row, going left)
else:            off = 2(w − 1) + (h − 1) + (bottom − r) (left column, going up)
```

The answer is `before(d) + off + 1`. For (3, 3): `d = 1`, `top = 2`, `bottom = 3`, `left = 2`, `right = 4`, `w = 3`, `h = 2`. Row 3 is not `top`, column 3 is not `right`, row 3 is `bottom`: `off = 2 + 1 + (4 − 3) = 4`. So the seat is `14 + 4 + 1 = 19`. That matches the picture.

Why does this order handle thin rings without a special case? A 1-row ring has `top == bottom`, and every seat on it is caught by the first check, `r == top`: the walk only goes right. A 1-column ring has `left == right`, and every seat below the top is caught by the second check, `c == right`: the walk only goes down. Since we test the sides in walk order, a thin ring simply never reaches the later checks.

**Wrong turn: check the rows first.** It is tempting to group the checks as "the 2 rows, then the 2 columns": `top`, `bottom`, `left`, `right`. For every ring at least 2 seats wide this gives the same answers, because the 4 corners are still assigned to the right sides. **But this gives the wrong answer!** On a 1-column ring, `left` and `right` are the same column, so the `left` check catches the seats that the walk visits while going down the right side. In the `6 × 1` hall of sample 2, seat (4, 1) gets `off = 0 + 5 + (6 − 4) = 7` and the number 8, in a hall of only 6 seats. The correct answer is 4. The mirror mistake, checking the columns first, breaks 1-row rings in the same way.

**Step 4: the other direction, `S k`.** First the ring: we want the last ring that starts at or before seat `k`, that is, the largest `d` with `before(d) < k`. As `d` grows by 1, `before(d)` grows by a whole ring, so it is increasing, and we can binary search `d` from 0 to `(min(n, m) − 1) / 2`, the innermost ring. Then `o = k − 1 − before(d)` is the number of steps along the ring, and we walk the sides by arithmetic, in the same order:

```
if o <= w − 1:                 (top,  left + o)
elif o <= (w − 1) + (h − 1):   (top + o − (w − 1),  right)
elif o <= 2(w − 1) + (h − 1):  (bottom,  right − (o − (w − 1) − (h − 1)))
else:                          (bottom − (o − 2(w − 1) − (h − 1)),  left)
```

For `S 20`: `before(1) = 14 < 20`, and ring 2 does not exist (`(4 − 1) / 2 = 1`), so `d = 1`. `o = 5`, `w = 3`, `h = 2`. `5 > 2`, `5 > 3`, `5 <= 5`: bottom row, column `4 − (5 − 2 − 1) = 2`. Seat 20 is at (3, 2). Thin rings again need nothing special: on a 1-row ring `o` is at most `w − 1`, and on a 1-column ring at most `h − 1`, so the later branches are never reached.

> **Note:** "Count what is left inside and subtract" is often the easiest way to get a closed form. The sum of ring sizes `2(h + w) − 4` breaks on thin rings; `n · m − (n − 2d)(m − 2d)` never does.

**Wrong turn: walk the spiral per question.** A program that walks from seat 1 to the asked seat, without storing the hall, uses almost no memory and is correct. On a `10^9 × 10^9` hall, a seat near the centre is about `10^18` steps away. That is centuries, not seconds.

**Wrong turn: `int` for the sizes.** `n`, `m`, `r`, `c` and `d` each fit in an `int`, so it feels safe to keep them there and make only the answer `long`. But `before(d)` multiplies them: `n + m` is already up to `2·10^9`, more than 2147483647, and `d · (n + m)` reaches `10^18`. In Java, `2 * d * (n + m)` with `int` operands is computed in `int` and wraps, before any conversion to `long`. Every seat away from the outer rings comes out wrong.

**C++ details.** Read `n`, `m`, `r`, `c` and `k` into `long long` from the start, and write `before` as a lambda that captures `n` and `m`. Then every product is 64-bit. `min` of 4 values is `min(min(a, b), min(c, d))`.

**Java details.** `static long n, m` and `static long before(long d)`. Every literal multiplied with them is promoted to `long` because 1 side is `long`. A `static` helper `seatOf(r, c)` keeps the main loop short.

**JavaScript details.** `10^18` is far above `2^53`, so the JavaScript reference uses `BigInt` for every value; plain numbers would round the seat numbers.

## Writing The Solution

Before typing, check the code against the checklist and the steps:

- Is `d` the minimum of the 4 distances, with 1-based rows and columns?
- Is `before(d) = n · m − (n − 2d)(m − 2d)` computed in 64 bits?
- Are the 4 sides checked in walk order: top, right, bottom, left?
- Does the binary search look for the **largest** `d` with `before(d) < k`, with `hi = (min(n, m) − 1) / 2`?
- Is the final answer `before(d) + off + 1` (the `+ 1` because seats start at 1)?

[[code-tabs]]

The C++ code answers `P` questions with the 4-way `if` chain and `S` questions with the binary search and the mirrored chain, all in `long long`. The Java code puts the `P` part in a helper `seatOf`. The Python code has helpers `before`, `where` and `ring_of`, so the main loop reads like the 2 recipes above.

## Testing / Reflection

Let's run sample 1.

[[visual:spiral-dry-run]]

(1, 1) is on ring 0, 0 seats before it, 0 steps along: seat 1. (2, 5) is on ring 0 and caught by the `right` check: `off = 4 + 1 = 5`, seat 6. (3, 3) is on ring 1 with 14 seats before it and 4 steps along: seat 19. `S 20` finds ring 1, 5 steps along, on the bottom row: (3, 2). `S 14` stays on ring 0, since `before(1) = 14` is not less than 14: 13 steps along, which is on the left column at row `4 − (13 − 8 − 3) = 2`, so (2, 1). (4, 1) is on ring 0, on the bottom row: `off = 4 + 3 + 4 = 11`, seat 12.

Run all 3 samples. Then check the thin cases by hand:

- `1 × 6`: every seat is on ring 0, `top == bottom`, and the first check gives `off = c − 1`. Seat (1, 6) is 6.
- `3 × 3`, centre (2, 2): `d = 1`, `before(1) = 9 − 1 = 8`, `h = w = 1`, first check: `off = 0`, seat 9.
- `4 × 4`, seat 16: `before(1) = 16 − 4 = 12 < 16`, ring 1 is `2 × 2`, `o = 3`, which is the bottom row at column `3 − (3 − 1 − 1) = 2`: (3, 2).

Then the stress test against the walking brute force, on random halls up to `12 × 12`:

```
for i in $(seq 1 400); do
  echo "$i 0 0 20 mixed" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  ./ref < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; cat t.in; break; }
done
```

With `n` and `m` both 0, the generator picks each from 1 to 12, so about 1 hall in 6 has a single row or column, and many have thin inner rings. Our code agreed on all 400 seeds, and on extra runs that ask only about the innermost rings and the first and last seat of each ring.

> **Note:** A formula is only as good as the cases you checked it on. Compare it with the plain simulation on every small hall shape, including 1 row, 1 column and odd and even squares, before you trust it on `10^9`.

**Time complexity:** `O(1)` per `P` question and `O(log min(n, m))` per `S` question, about 30 steps.

**Space complexity:** `O(1)` beyond the output.

Interesting observations:

- **Simulate small, then generalise.** The 4 × 5 picture showed the rings, the corners and the formula `before(d)`.
- **The ring index is the distance to the nearest wall.** It turns a spiral into nested rectangles.
- **Check sides in walk order.** Then thin rings need no special code.
- **Count by subtraction.** `n · m − (n − 2d)(m − 2d)` is exact for every hall; summing ring sizes is not.
- **Inverse by binary search.** When a formula is easy one way, binary search often gives the other way.

How we tested it:

- The walking brute force checked every small hall.
- 1-row and 1-column halls, and halls with 1-row and 1-column inner rings, catch the rows-first order.
- `10^9 × 10^9` halls with questions near the centre stop the per-question walk and the `int` sizes.
- Questions at the first and last seat of each ring check the binary search bounds.

Common mistakes:

- Walking the spiral.
- Checking the sides out of walk order.
- `int` for `n + m` or for `before(d)`.
- Forgetting `+ 1` (seats start at 1) or using `<=` in the binary search.

Related problems in this chapter: `robot-loop-far-steps` (another walk too long to simulate, handled by its structure) and `tile-pattern-check` (another grid task where every position must be checked inside its bounds).

Interview follow-ups:

- **What if the spiral goes counter-clockwise?** Swap the roles of rows and columns: the same formulas with `n` and `m` exchanged and `r` and `c` exchanged.
- **What if the spiral starts from the centre and goes outwards?** Then seat `k` from the outside is seat `n · m + 1 − k` from the inside, with the direction reversed: answer with the same functions.
- **What if we must print the whole numbered hall for small `n`, `m`?** Then the walk is the best answer: `O(n · m)` is the size of the output anyway.
- **What if the questions are "how many seats on ring `d` are in rows 1 to `x`"?** Use the side lengths: the top row, then part of each column. The same ring summary answers it.

**Revision card:** ring `d = min(r − 1, c − 1, n − r, m − c)`, `before(d) = n · m − (n − 2d)(m − 2d)`, offset from the side in walk order (top, right, bottom, left). For `S k`, binary search the largest `d` with `before(d) < k`. 64-bit.

**When the walk is too long, use it on small cases to find the shape, then replace it with a formula that you check against the walk on every small shape.**
