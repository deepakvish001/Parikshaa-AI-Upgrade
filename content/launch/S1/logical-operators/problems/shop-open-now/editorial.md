## Problem

**An opening hour `o`, a closing hour `c` and an hour `t`, each from 0 to 23, with `o ≠ c`. The shop is open from `o` up to, but not including, `c`, and it may stay open across midnight. Print `OPEN` or `CLOSED`.**

```text
Input:  22 6 3
Output: OPEN
```

For a shop that opens at 9 and closes at 21, "open" is a plain range: `9 <= t && t < 21`. The twist is the night shop. A shop open from 22 to 6 is open late at night **or** early in the morning, which is 2 pieces of the clock, not 1. So the full rule has 2 shapes, joined by `||`, and inside the night shape there is another `||`. Getting the brackets right is the whole lesson of this problem.

## Understand The Problem

**Input.** One line with 3 whole numbers `o c t`. The starter has already read them into `int` variables.

- Is hour `c` open? **No.** The shop closes at the start of hour `c`, so `t == c` is always `CLOSED`.
- Is hour `o` open? **Yes.** The shop opens at the start of hour `o`, so `t == o` is always `OPEN`.
- Can `o` be greater than `c`? **Yes.** That is a night shop. For `o = 22` and `c = 6`, the open hours are 22, 23, 0, 1, 2, 3, 4 and 5.
- Can `o` equal `c`? **No**, the statement rules it out, so we never have to guess "open all day" or "closed all day".

**Output.** One word: `OPEN` or `CLOSED`, in capital letters.

**Process.** Decide which shape the shop has, then check `t` against that shape.

> **Note:** "From `o` up to, but not including, `c`" is a half-open range: `o <= t && t < c`. One end has `<=` and the other has `<`. Read the statement 2 times to see which end is which.

## Coming Up With The Solution

Let us check some shops by hand. Draw a clock face, or just a line from 0 to 23, and shade the open hours.

**Example 1:** `9 21 21` → `CLOSED`

Why this example? It is the first sample. The hour is exactly the closing hour. The shop closes at the start of hour 21, so it is closed. Code with `t <= c` prints `OPEN` here.

**Example 2:** `22 6 3` → `OPEN`

Why this example? It is the second sample. The shop opens at 22 and closes at 6 the next morning. At 3 at night it is open. Code that only knows the daytime range asks `22 <= 3`, gets false, and wrongly says `CLOSED`.

**Example 3:** `22 6 12` → `CLOSED`

Why this example? The same night shop at 12 noon. Now `t` is neither late (`t >= 22` is false) nor early (`t < 6` is false). Both parts of the night rule fail, so the shop is closed.

**Example 4:** `6 22 5` → `CLOSED`

Why this example? A daytime shop, 1 hour before it opens. This is the case that catches missing brackets, as the second wrong turn below shows.

**Observations.**

- Daytime shop (`o < c`): open exactly when `o <= t && t < c`.
- Night shop (`o > c`): open from `o` to 23, **or** from 0 to `c - 1`. So `t >= o || t < c`.
- A shop is one shape or the other, never both. So the full rule is (daytime shape and its range) `||` (night shape and its 2 pieces).
- Each shape needs its own `o < c` or `o > c` part. Without it, the night rule would also fire for daytime shops.

### Brute force

Walk the clock like a watchman. Start at hour `o`, step 1 hour at a time, and wrap from 23 back to 0, until you reach `c`. Collect every hour you pass. The shop is open at `t` if `t` was collected:

```text
h ← o
open_hours ← empty
WHILE h ≠ c:
    add h to open_hours
    h ← (h + 1) % 24
IF t in open_hours: PRINT "OPEN"
ELSE: PRINT "CLOSED"
```

This is the statement acted out, so it is a great checker. But it needs a loop, which comes later in the course. For now the 1-line rule is the one to write.

### Optimal

```text
READ o, c, t
day_open   ← o < c AND o <= t AND t < c
night_open ← o > c AND (t >= o OR t < c)
IF day_open OR night_open:
    PRINT "OPEN"
ELSE:
    PRINT "CLOSED"
```

**A wrong turn: forgetting midnight.** Writing only `o <= t && t < c` works for every daytime shop. It fails for every night shop, since `o <= t && t < c` is never true when `o > c`. Sample 2 prints `CLOSED`.

**Another wrong turn: dropping the brackets.** Writing `... || o > c && t >= o || t < c` looks almost the same. But `&&` is done before `||`, so the computer reads `... || (o > c && t >= o) || t < c`. Now `t < c` stands on its own. For `6 22 5`, `5 < 22` is true, and the daytime shop is wrongly `OPEN` before it opens.

**A third wrong turn: `&&` inside the night rule.** Writing `o > c && t >= o && t < c` asks for an hour that is at least 22 **and** less than 6 at the same time. No hour is like that, so night shops are never open.

> **Note:** When you mix `&&` and `||`, put brackets around every group, even when you know the order. The brackets cost nothing, and they show the reader, and you, exactly what you meant.

## Writing The Solution

Check these before you submit:

- Does the daytime part use `o <= t` and `t < c`, with `<` at the closing end?
- Does the night part have brackets around `t >= o || t < c`?
- Does each part start with its own `o < c` or `o > c`?
- Are the 2 parts joined with `||`?
- Do you print `OPEN` and `CLOSED` in capital letters?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the first sample, `9 21 21`.

[[visual:shop-dry-run]]

| Step | o | c | t | day_open | night_open | ans |
|---|---|---|---|---|---|---|
| read | 9 | 21 | 21 | – | – | – |
| day | 9 | 21 | 21 | false | – | – |
| night | 9 | 21 | 21 | false | false | – |
| check | 9 | 21 | 21 | false | false | CLOSED |

`day_open` is false because `t < c` asks 21 < 21. `night_open` is false at once, because `o > c` is false and short-circuit skips the bracket. Then `CLOSED` is printed.

**What is the time complexity?** O(1): a few comparisons, whatever the input. The brute force walks at most 23 hours, which is also O(1), but it does much more work.

**What is the space complexity?** O(1): 3 numbers and 2 `bool` boxes. The brute force keeps a set of up to 23 hours.

**Interesting observations.**

- The night rule is the NOT of a daytime range. For a night shop, closed means `c <= t && t < o`, and its NOT by De Morgan's law is `t < c || t >= o`.
- The same idea fits any wrap-around: a night shift at a hospital, a train that leaves at 23 and arrives at 5, or a weekly market that runs from Saturday to Monday.
- Short-circuit makes the rule cheap. For a daytime shop, the night part stops at `o > c`.

**Common mistakes.**

- Forgetting the night shape.
- Counting the closing hour as open (`t <= c`).
- Dropping the brackets around the night pieces.
- Writing `&&` between the 2 night pieces.
- Leaving out `o < c` or `o > c`, so one rule fires for the wrong kind of shop.

> **Note:** Test both shapes at all the sharp spots: `t` equal to `o`, `t` equal to `c`, 1 hour before `o`, and for the night shop, hours 23 and 0 on both sides of midnight.

**Related problems.** `point-in-rectangle` builds its answer from ranges joined with `&&` and `||`. `valid-date-check` mixes many `||` parts with an `&&`, again with brackets that matter.

**Interview follow-up.** Can you write it without the 2 shapes? Yes, with `%`. Count how many hours after opening `t` is: `(t - o + 24) % 24`. The shop is open for `(c - o + 24) % 24` hours. It is open now when the first number is less than the second. The `+ 24` keeps the numbers from going negative.

**For a range that can wrap past midnight, write one rule for each shape, guard each with `o < c` or `o > c`, join them with `||`, and bracket every group.**
