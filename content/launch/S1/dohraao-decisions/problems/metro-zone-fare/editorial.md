## Problem

**A metro line has stations 1 to `n`. Stations 1 to `k` are zone 1, `k` + 1 to 2`k` zone 2, and so on. A trip from `s` to `e` costs 0 if `s` = `e`, else 10 plus 15 for every zone boundary crossed. Print the fare (1 ≤ n, k ≤ 10^9).**

```text
Input:  20 5 3 12
Output: 40
```

This problem looks like simple arithmetic, and it is, once each piece is right. But every piece hides one small trap. The zone of a station needs integer division with a careful `− 1`. The number of boundaries needs `abs`, because a trip can go either way. The empty trip needs its own rule. And on a very long line the fare passes the `int` limit. It is a good revision of the whole decisions chapter, with one piece of number sense on top.

## Understand The Problem

Let us ask the usual questions before we write code.

**Input.** One line with 4 whole numbers `n`, `k`, `s` and `e`. The starter has already read them into 64-bit variables.

- What is `n` for? It tells us how long the line is and keeps `s` and `e` in range. The fare itself does not use `n` at all. That is worth noticing: not every input is needed in the formula.
- Can `k` be 1? **Yes.** Then every station is its own zone, and every step crosses a boundary.
- Can `k` be bigger than `n`? **Yes.** Then all stations are in zone 1, and every real trip costs 10.
- Can `s` be bigger than `e`? **Yes.** The train runs both ways. A trip from 12 to 3 crosses the same boundaries as a trip from 3 to 12.
- Can `s` equal `e`? **Yes.** Then nobody travels, and the fare is 0.

**Output.** One whole number: the fare in rupees.

**Process.** Find the zone of `s` and the zone of `e`. The number of boundaries crossed is how far apart the 2 zone numbers are. Then apply the fare rule, with the special case `s = e` first.

> **Note:** The fare is 10 even for a trip inside one zone. The 15 rupees are added only for each boundary crossed. So a trip from station 6 to station 10 with `k` = 5 costs 10, and the base 10 is not "for zone 1": it is for taking the train at all.

## Coming Up With The Solution

**First, the zone of a station.** Let us take `k` = 5 and write the zones of the first stations by hand, straight from the statement: stations 1 to 5 are zone 1, 6 to 10 zone 2, 11 to 15 zone 3.

| Station x | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| zone | 1 | 1 | 1 | 1 | 1 | 2 | 2 | 2 | 2 | 2 | 3 | 3 |
| x / 5 | 0 | 0 | 0 | 0 | 1 | 1 | 1 | 1 | 1 | 2 | 2 | 2 |
| (x − 1) / 5 | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 1 | 1 | 1 | 2 | 2 |

The 3rd row tries the first idea most people have: divide by `k`. It is almost right, but it changes one station too early. Station 5 gets `5 / 5 = 1`, the same as stations 6 to 9, even though station 5 belongs with stations 1 to 4. The same happens at 10. So `x / k + 1` puts every station that is a multiple of `k`, the **last** station of its zone, into the next zone.

The 4th row fixes this. If we first take 1 away, station 5 becomes 4, and `4 / 5 = 0`. Station 6 becomes 5, and `5 / 5 = 1`. Now the value changes exactly between 5 and 6, and between 10 and 11, just like the zones. So:

`zone(x) = (x − 1) / k + 1`

**Why does the `− 1` work?** Count the stations from 0 instead of from 1: station 1 is number 0, station 2 is number 1, and so on. In this counting, zone 1 holds numbers 0 to `k` − 1, zone 2 holds `k` to 2`k` − 1, and each zone starts at a multiple of `k`. Integer division by `k` then gives exactly 0 for the first zone, 1 for the second, and so on. Adding 1 brings it back to zones numbered from 1.

> **Note:** Whenever you group things that are numbered from 1 into blocks of size `k`, use `(x − 1) / k`. It is the same trick as working out which page an item is on, or which bench a roll number sits on. Plain `x / k` is only right when the numbering starts at 0.

**Next, the boundaries crossed.** The zones are in order along the track. A train going from zone 1 to zone 3 must pass the boundary between 1 and 2, and then the one between 2 and 3: that is 3 − 1 = 2 boundaries. In general it is the difference of the 2 zone numbers. But a trip can go towards station 1, and then the difference is negative. Going from zone 3 back to zone 1 still crosses 2 boundaries. So:

`crossed = abs(zone(s) − zone(e))`

**Last, the fare rule.** If `s` equals `e`, there is no trip, and the fare is 0. Otherwise it is `10 + 15 × crossed`. Notice the order: we must test `s == e` first. If we only looked at `crossed`, a trip of 0 boundaries would cost 10, and the "no trip" case would cost 10 as well. They are different cases with the same `crossed`, so only the station numbers can tell them apart.

Now let us test the whole plan on examples.

**Example 1:** `20 5 3 12` → `40`

Why this example? It is the first sample, a normal forward trip. `zone(3) = 2 / 5 + 1 = 1`, `zone(12) = 11 / 5 + 1 = 3`. `crossed = |1 − 3| = 2`. The fare is 10 + 2 × 15 = 40.

**Example 2:** `20 5 10 6` → `10`

Why this example? It is the second sample, and it tests 2 traps at once. Station 10 is a multiple of `k`, the last station of zone 2: `zone(10) = 9 / 5 + 1 = 2`. Station 6 is the first station of zone 2: `zone(6) = 5 / 5 + 1 = 2`. Same zone, so `crossed = 0` and the fare is 10. With the wrong formula `x / k + 1`, station 10 would be in zone 3, and the fare would wrongly be 25. The trip also goes backwards, from 10 down to 6.

**Example 3:** `100 10 95 5` → `145`

Why this example? It is a long trip backwards. `zone(95) = 94 / 10 + 1 = 10`, `zone(5) = 4 / 10 + 1 = 1`. The difference `zone(e) − zone(s)` is 1 − 10 = −9. Without `abs`, the fare would be 10 + 15 × (−9) = −125, a fare that pays the passenger. With `abs`, `crossed = 9` and the fare is 10 + 135 = 145.

**Example 4:** `7 7 3 3` → `0`

Why this example? The start and the end are the same station. The zones are equal, so `crossed = 0`. Without the special rule the program prints 10. The rule says 0, because there is no trip.

**Example 5:** `1000000000 1 1 1000000000` → `14999999995`

Why this example? It is the largest fare. With `k` = 1 every station is a zone, so station 1 is zone 1 and station 10^9 is zone 10^9. `crossed = 10^9 − 1 = 999999999`. The fare is 10 + 15 × 999999999 = 14999999995. That is about 1.5 × 10^10, far above the `int` limit of about 2.1 × 10^9.

Here are the 5 examples in one table:

| n k s e | zone(s) | zone(e) | crossed | s = e? | Fare |
|---|---|---|---|---|---|
| 20 5 3 12 | 1 | 3 | 2 | no | 40 |
| 20 5 10 6 | 2 | 2 | 0 | no | 10 |
| 100 10 95 5 | 10 | 1 | 9 | no | 145 |
| 7 7 3 3 | 1 | 1 | 0 | yes | 0 |
| 1000000000 1 1 1000000000 | 1 | 1000000000 | 999999999 | no | 14999999995 |

**How big can the numbers get?** Each input is at most 10^9, which fits in an `int`. Each zone number is at most 10^9 as well. The only big value is `15 × crossed`, up to 15 × (10^9 − 1). So the inputs are safe in `int`, but the fare is not. In C and C++ we keep everything in `long long`; in Java, `long`. In JavaScript a `Number` holds whole numbers exactly up to about 9 × 10^15, so 1.5 × 10^10 is fine without `BigInt`. Python never overflows.

> **Note:** A good habit is to ask "what is the biggest value this line can make?" for every line with a multiplication. Here the inputs and the zones are small enough for `int`, and only the last line, `10 + 15 × crossed`, needs 64 bits. If you keep everything 64-bit from the start, you do not have to find that line.

**Observations.**

- `n` never appears in the formula. It only bounds `s` and `e`.
- The fare depends only on the zones and on whether `s = e`, not on how many stations are passed. A trip of 1 station can cost 25, and a trip of `k` − 1 stations can cost 10.
- A trip and its return trip cost the same, because `abs` does not care about direction.
- The special case `s = e` must be tested on the stations, not on the zones.

### Brute force

The most literal method rides the train. Start at the smaller of the 2 stations and move one station at a time to the larger one. Between station `x` and station `x` + 1 there is a zone boundary exactly when `x` is the last station of its zone, that is when `x` is a multiple of `k`. Count those:

```text
lo ← min(s, e), hi ← max(s, e)
boundaries ← 0
FOR x FROM lo TO hi − 1:
    IF x % k = 0 THEN boundaries ← boundaries + 1
IF s = e THEN PRINT 0
ELSE PRINT 10 + 15 × boundaries
```

It never uses the zone formula, and it handles direction by always riding from the smaller station, so it is a good independent check. But it takes `|s − e|` steps, up to 10^9, which is far too slow for the big tests. It also needs a loop, from the next chapter. We keep it only as a checker on small lines.

### Optimal

```text
READ n, k, s, e
zs      ← (s − 1) / k + 1
ze      ← (e − 1) / k + 1
crossed ← |zs − ze|
IF s = e THEN fare ← 0
ELSE fare ← 10 + 15 × crossed
PRINT fare
```

The `IF` fits neatly in a ternary: `fare = (s == e) ? 0 : 10 + 15 * crossed`. Use integer division: in C, C++ and Java, `/` on whole numbers already drops the fraction; in Python write `//`; in JavaScript use `Math.floor`.

**A wrong turn: `zone = x / k + 1`.** It is the first formula that comes to mind, and it is right for most stations. It fails only at multiples of `k`, which makes it easy to miss when you test by hand. In the second sample it puts station 10 into zone 3 and prints 25 instead of 10.

**Another wrong turn: forgetting `s = e`.** The formula `10 + 15 × crossed` gives 10 when `s = e`, since the zones match. It looks reasonable, but the statement says a trip that goes nowhere costs 0.

**A third wrong turn: no `abs`.** Writing `crossed = ze − zs` works for every forward trip, so both samples could pass. But for any trip towards station 1 across a boundary, the count is negative and the fare is wrong, even negative. `100 10 95 5` prints −125.

**A fourth wrong turn: an `int` fare.** Every input fits in `int`, so it is natural to use `int` everywhere. But `15 × crossed` can reach about 1.5 × 10^10. In C and C++ the `int` overflows, and the printed fare is a meaningless number. Make the fare 64-bit before the multiplication happens.

## Writing The Solution

Check these before you submit:

- Is the zone `(x − 1) / k + 1`, with the `− 1`, and integer division?
- Is the count of boundaries `abs(zs − ze)`?
- Do you test `s == e` on the stations, and print 0 then?
- Is the fare `10 + 15 × crossed` otherwise?
- Is the fare stored in `long long` (C, C++) or `long` (Java)?
- Does `20 5 10 6` print `10`, `100 10 95 5` print `145`, and `7 7 3 3` print `0`?
- Does `1000000000 1 1 1000000000` print `14999999995`?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the first sample, `20 5 3 12`.

[[visual:metro-fare-dry-run]]

| Step | k | s | e | zs | ze | crossed | fare |
|---|---|---|---|---|---|---|---|
| read | 5 | 3 | 12 | – | – | – | – |
| zs | 5 | 3 | 12 | 1 | – | – | – |
| ze | 5 | 3 | 12 | 1 | 3 | – | – |
| crossed | 5 | 3 | 12 | 1 | 3 | 2 | – |
| fare | 5 | 3 | 12 | 1 | 3 | 2 | 40 |

`zs = 2 / 5 + 1 = 1` and `ze = 11 / 5 + 1 = 3`. Then `crossed = |1 − 3| = 2`. Since 3 is not 12, the fare is 10 + 2 × 15 = 40, and `40` is printed.

Now try the second sample, `20 5 10 6`, in the same table by hand: `zs = 9 / 5 + 1 = 2`, `ze = 5 / 5 + 1 = 2`, `crossed = 0`, `fare = 10`.

**How the tests are built.** The hidden tests aim at each trap in turn. Trips that start or end at a multiple of `k` catch `x / k + 1`. Trips with `s = e` catch a missing special case. Trips towards station 1 catch a missing `abs`. Very long lines with `k` = 1 make fares near 1.5 × 10^10 and catch an `int` fare. Other tests use `k` larger than `n`, a last zone with fewer than `k` stations, and many random small lines.

**What is the time complexity?** O(1): 2 divisions, one `abs`, one comparison and one multiplication, however long the line is. The brute force is O(|s − e|).

**What is the space complexity?** O(1): a few 64-bit boxes.

**Interesting observations.**

- The same `(x − 1) / k + 1` gives the page number of the `x`-th item when each page shows `k` items, or the floor of flat number `x` when each floor has `k` flats. It is one of the most reused small formulas in programming.
- Its partner is the position inside the block: `(x − 1) % k + 1` is 1 for the first station of each zone and `k` for the last. Together they turn one number into "zone and seat".
- Since only zones matter, a trip of 1 station across a boundary costs more than a trip of many stations inside one zone. Real fare systems have the same quirk.

**Common mistakes.**

- `x / k + 1` instead of `(x − 1) / k + 1`.
- Forgetting the rule for `s = e`.
- Leaving out `abs`, so backward trips go wrong.
- Using `int` for the fare.
- Using normal division in Python (`/` gives a decimal), or no `Math.floor` in JavaScript.

> **Note:** For any "group into blocks" formula, test the first and the last item of a block, and the first item of the next block. Here that is stations `k`, `k` + 1 and 2`k`. An off-by-one mistake always shows up on one of them.

**Related problems.** `rooms-overlap-area` also needs a 64-bit product of values that each fit in `int`. `cheapest-data-plan` builds a price from a fixed part and a per-unit part, like the 10 and the 15 here.

**Interview follow-up.** What if zones had different sizes, given as a list, like 4 stations in zone 1, 7 in zone 2, and so on? Then one division is not enough: you would add up the zone sizes until you pass station `x`, or, with many questions, keep running totals of the sizes and search them. Another follow-up: what if the line is a loop, so that after station `n` the train comes back to station 1? Then there are 2 ways round, and the fare would use the smaller number of boundaries of the 2 ways, the same "smaller way round" idea as on a clock.

**Find each zone with `(x − 1) / k + 1`, count boundaries with `abs`, test `s == e` first, and keep the fare in 64-bit: `s == e ? 0 : 10 + 15 × crossed`.**
