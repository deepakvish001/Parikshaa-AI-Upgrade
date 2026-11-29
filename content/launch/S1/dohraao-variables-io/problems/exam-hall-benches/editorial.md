## Problem

**`n` students (1 ≤ n ≤ 10^6) sit 3 to a bench, and a room holds 20 benches. Print the benches needed, then the rooms needed.**

```text
Input:  100
Output: 34
        2
```

Plain whole-number division cuts. Here we need the opposite: a part-full bench is still a bench, so we must round **up**. With no `if` yet, the tool is the ceil trick `(a + b − 1) / b`. We use it twice, once for benches and once for rooms.

## Understand The Problem

**Input.** One whole number `n`. The starter has already read it into an `int`.

- Can `n` be 1? **Yes.** 1 student still needs 1 bench and 1 room.
- Can `n` be a multiple of 3? **Yes.** Then every bench is full, and there is no extra bench.
- How big can the answers be? At most 333334 benches and 16667 rooms. `n + 2` is at most 1000002. All of it fits in `int`.

**Output.** 2 lines: the benches, then the rooms. For `100` that is `34` and `2`.

**Process.** First turn students into benches, rounding up. Then turn those benches into rooms, rounding up again.

> **Note:** For whole numbers `a ≥ 0` and `b ≥ 1`, `(a + b − 1) / b` is `a / b` rounded up. Adding `b − 1` pushes any leftover past the next multiple of `b`, but it is too small to push an exact multiple any further.

## Coming Up With The Solution

Let us seat some students by hand.

**Example 1:** `100` → `34` and `2`

Why this example? It is the first sample. 33 benches seat 99 students, and the 100th student needs a 34th bench. With the trick: (100 + 2) / 3 = 102 / 3 = 34. Then 34 benches make 1 full room and 14 more, so (34 + 19) / 20 = 53 / 20 = 2 rooms.

**Example 2:** `60` → `20` and `1`

Why this example? It is the second sample, and nothing is part-full. (60 + 2) / 3 = 62 / 3 = 20, because 62 is still less than 63. Then (20 + 19) / 20 = 39 / 20 = 1. This is the case where a careless "+1" goes wrong.

**Example 3:** `61` → `21` and `2`

Why this example? 1 more student than Example 2. The 61st student needs a 21st bench, and that 1 bench opens a whole new room. A small change in `n` can change both answers.

**Example 4:** `1` → `1` and `1`

Why this example? The smallest input. (1 + 2) / 3 = 1 and (1 + 19) / 20 = 1. Whole-number division without the trick would give 0 benches, and nobody would get a seat.

**Observations.**

- The rooms depend on the benches, not directly on the students. So we compute the benches first and reuse them.
- Both steps are the same pattern with a different `b`: 3, then 20.
- Writing `+ 3 − 1` and `+ 20 − 1` in the code, instead of `+ 2` and `+ 19`, shows where the numbers come from. Both forms give the same answer.

> **Note:** Rounding up with `n / 3 + 1` looks right on `100`, but it adds a bench even when the last bench is already full. Always test an exact multiple, like `60`, when you round up.

### Brute force

The maths library has a decimal ceil. We can use it as a checker:

```text
benches <- ceil(n / 3.0)
rooms   <- ceil(benches / 20.0)
PRINT benches
PRINT rooms
```

For `100`: 100 / 3.0 = 33.33…, so the ceil is 34. Then 34 / 20.0 = 1.7, so the ceil is 2. This works here because `n` is small. But it needs a cast in C, C++ and Java, and for very big numbers a `double` can be a tiny bit off. So it stays the checker, not the main way.

### Optimal

```text
READ n
benches <- (n + 3 - 1) / 3
rooms   <- (benches + 20 - 1) / 20
PRINT benches
PRINT rooms
```

2 whole-number divisions. No `if`, no decimals.

**A wrong turn.** `benches = n / 3 + 1`. For `100` it gives 34, which looks fine. But for `60` it gives 21, one bench too many, and for `1200` it gives 401 benches and 21 rooms instead of 400 and 20. The "+1" is only right when something is left over.

**Another wrong turn.** `rooms = benches / 20`. That is a cut, not a ceil. For `100` it gives 1 room, and the 14 extra benches have no room at all. For `57` there are 19 benches and it gives 0 rooms. A part-full room is still a room.

## Writing The Solution

Check these before you submit:

- Are the benches `(n + 3 − 1) / 3`, not `n / 3` and not `n / 3 + 1`?
- Are the rooms worked out from the benches, with `(benches + 20 − 1) / 20`?
- Is the order benches first, then rooms, on 2 lines?
- Does `60` print `20` and `1`?
- Does `1` print `1` and `1`?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the sample `100`.

[[visual:exam-benches-dry-run]]

| Step | n | n + 2 | benches | benches + 19 | rooms |
|---|---|---|---|---|---|
| read | 100 | – | – | – | – |
| benches | 100 | 102 | 34 | – | – |
| rooms | 100 | 102 | 34 | 53 | 2 |

Then `34` and `2` are printed. Check by hand: 34 benches seat 102 students, enough for 100, and 33 would seat only 99. 2 rooms hold 40 benches, enough for 34, and 1 room holds only 20.

**What is the time complexity?** O(1). 2 additions and 2 divisions, however large `n` is. The space is O(1): 3 `int` boxes.

**Interesting observations.**

- Cut or ceil is decided by the story. "How many full bags?" is a cut, as in `rice-bags-and-loose`. "How many benches so that everyone sits?" is a ceil.
- The trick needs `b ≥ 1` and `a ≥ 0`. With negative numbers, C, C++ and Java cut toward 0, and the trick stops working. Our `n` is never negative.
- `+ b − 1` can overflow when `a` is near the top of its type. Here `n + 2` is tiny, but in a 64-bit problem keep an eye on it.

**Common mistakes.**

- `n / 3 + 1`, wrong for every multiple of 3.
- `benches / 20`, which loses the last room.
- `ceil(n / 3)` in C++ or Java with int `n`. The int division cuts first, and the ceil gets a number that is already whole.
- Working out the rooms from `n` with a wrong size, like `n / 20`, which counts students per room instead of benches.

> **Note:** A good habit for any ceil: check one exact multiple and the number just after it. Here that is `60` (20 and 1) and `61` (21 and 2).

**Related problems.** `cricket-run-rate` splits balls into overs with a cut and `%`. `rice-bags-and-loose` counts full bags with a cut, which is the other half of this idea.

**Interview follow-up.** Could we skip the benches and write `rooms = (n + 60 − 1) / 60` directly, since a room seats 60 students? Yes. For whole numbers, rounding up twice by 3 and then by 20 gives the same as rounding up once by 60. Try `100`: (100 + 59) / 60 = 2. But we still need the benches for line 1, and the 2-step form follows the story, so it is easier to check.

**When a part-full group still counts, round up with `(a + b − 1) / b`, and test an exact multiple and the number after it.**
