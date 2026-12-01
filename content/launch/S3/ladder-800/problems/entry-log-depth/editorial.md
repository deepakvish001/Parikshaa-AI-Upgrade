## Problem

**There are `t` registers. A register is a string of `n` signs: `+` when a reader walks into the reading room, `-` when a reader walks out. Some readers may already be inside when the register starts, and nobody can walk out of an empty room. For each register, print the fewest readers at the start, and, with that start, the largest number of readers inside at any moment.**

```
Input:
3
4
++-+
2
--
5
+-+--

Output:
0 2
2 2
1 2
```

In `++-+` readers arrive before anyone leaves, so 0 readers at the start is enough, and the crowd reaches 2. In `--` 2 readers leave, so at least 2 were inside at the start; the largest crowd is those 2, at the start. In `+-+--` the 5th sign takes the room 1 below where it started, so 1 reader must have been inside at the start, and the crowd is at most 2.

## Understand The Problem

The story: Selvi runs the desk of a reading room in a Chennai library. She writes `+` for every reader who walks in and `-` for every reader who walks out. She did not count the readers who were already there when her shift began. Without the story: a string of `+1` and `-1` steps, an unknown starting value that must keep the running total at 0 or more, the smallest such starting value, and the largest running total it then reaches.

This chapter has no topic tags, so the clue must come from the statement.

**The clue in the statement.** 3 parts of the statement point to the tool.

- **"`+` when a reader walks in and `-` when a reader walks out".** Each sign changes 1 number, the crowd, by exactly 1. A string of 2 opposite symbols that move a counter up and down is the same shape as a string of brackets `(` and `)`: the crowd is the "depth".
- **"Nobody can walk out of an empty room".** This is a rule about *every moment*, not only about the end of the shift. The crowd must be 0 or more after every single sign.
- **"At any moment of the shift, the start included".** Again every moment. The largest crowd can be at the very start, before any sign, for example in `--`.

> **Note:** When a statement says "at any moment" or "never", it is about every prefix of the input, not about the total. Read such words as "check after every step".

What the 2 numbers are not:

- The first number is not "the number of `-` signs". In `+-` a reader arrives first and the same reader can leave, so 0 readers at the start is enough.
- The first number is not "minus minus plus" either, as we will see; that is only the final total.
- The second number is not "the number of `+` signs". In `+-+-` there are 2 arrivals, but never more than 1 reader inside at the same time.

The size: the sum of `n` is up to `2 · 10^5`, so 1 walk over each register is the plan.

The shape of the solution:

```
read t -> for each register: walk the signs, keep the change, its lowest and highest values -> print -low and -low + high
```

## Coming Up With The Solution

Let `start` be the number of readers at the start. After the first `i` signs, the crowd is `start + change_i`, where `change_i` is (number of `+`) minus (number of `-`) among those `i` signs. Also let `change_0 = 0`, the moment before any sign.

**Step 1: what must `start` satisfy?** The crowd may never be negative: `start + change_i ≥ 0` for every `i` from 0 to `n`. So `start ≥ -change_i` for every `i`. The tightest of these is at the lowest point. Call `low` the smallest value among `change_0, change_1, ..., change_n`. Because `change_0 = 0`, `low` is never positive. The rule becomes `start ≥ -low`, and the fewest readers is exactly:

```
start = -low
```

It is enough: with `start = -low`, every crowd is `start + change_i ≥ -low + low = 0`.

**Step 2: the largest crowd.** With that start, the crowd after `i` signs is `start + change_i`. It is largest where `change_i` is largest. Call `high` the largest value among `change_0, ..., change_n`; it is at least 0. Then:

```
largest = start + high = -low + high
```

**Example 1:** `++-+`.

**Why this example?** It never dips. The change goes 0, 1, 2, 1, 2. So `low = 0` and `high = 2`. The answer is `0 2`. Nobody had to be inside at the start.

**Example 2:** `--`.

**Why this example?** It shows that the largest crowd can be at the start. The change goes 0, -1, -2. So `low = -2`, `start = 2`, and `high = 0` (the moment before any sign). The answer is `2 2`. If you forget to include `change_0 = 0` in `high`, you would take `high = -1` and print `2 1`, which is wrong: there were 2 readers at noon.

**Example 3:** `-+`.

**Why this example?** It is the smallest register whose lowest point is not at the end. The change goes 0, -1, 0. The final change is 0, so "more readers left than arrived" is false at the end. But after the 1st sign the change is -1: a reader walked out before anyone walked in. So 1 reader was there at the start, and the answer is `1 1`.

**Example 4:** `++---++++`.

**Why this example?** The change goes 0, 1, 2, 1, 0, -1, 0, 1, 2, 3. The lowest point, -1, is in the middle, and the highest, 3, is at the end. So `start = 1` and the largest crowd is `1 + 3 = 4`. Check by replaying with 1 reader at the start: 1, 2, 3, 2, 1, 0, 1, 2, 3, 4. Never below 0, and the top is 4.

| Register | Changes | `low` | `high` | Answer |
|---|---|---|---|---|
| `++-+` | 0 1 2 1 2 | 0 | 2 | `0 2` |
| `--` | 0 -1 -2 | -2 | 0 | `2 2` |
| `+-+--` | 0 1 0 1 0 -1 | -1 | 1 | `1 2` |
| `-+` | 0 -1 0 | -1 | 0 | `1 1` |
| `++---++++` | 0 1 2 1 0 -1 0 1 2 3 | -1 | 3 | `1 4` |

**Checking an answer by replay.** Any answer can be checked by hand: put `start` readers in the room and replay the signs. Take sample register `+-+--` with `start = 0`: the crowd goes 0, 1, 0, 1, 0, and then the 5th sign would make it -1. Impossible, so 0 is too small. With `start = 1`: 1, 2, 1, 2, 1, 0. Never negative, so 1 works, and the largest value seen is 2. This replay is exactly the brute force below. The formula `-low` just tells us, without trying, which start is the first to survive: the replay with start `s` fails exactly when some `change_i` is below `-s`.

**A tempting wrong turn: use only the final total.** "If more readers left than arrived, the difference must have been there at the start. So `start = max(0, minus - plus)`." This checks only the end of the shift. It passes all samples: in each sample register, the lowest point is either 0 or the very end. **But this gives the wrong answer!** On `-+` it says `start = 0`, but then the 1st reader walks out of an empty room. On `--++` it says 0 again, while the true answer is 2. The final total tells you where the walk ends, not how deep it went on the way.

This is exactly the classic mistake with brackets. A string like `)(` has as many `(` as `)`, so a check of the final count says "balanced", but the first `)` closes nothing. A correct bracket check must look at the depth after every character, and so must we.

**A second wrong turn: the largest crowd without the start.** Someone computes `start` correctly and then prints `high` alone as the largest crowd. On `--` that prints `2 0`, as if the room were empty all shift. The crowd is `start + change`, so the largest crowd is `start + high`.

### Brute force

Try every possible start, smallest first, and replay the register:

```
for start = 0, 1, 2, ...:
    people = start, most = start, ok = true
    for each sign: people = people + 1 or - 1; if people < 0: ok = false, stop; most = max(most, people)
    if ok: print start, most; stop
```

This follows the rules literally, so it is clearly correct. The answer `start` is at most `n` (all signs `-`), so it tries up to `n + 1` starts, each costing up to `n` steps: about `n^2` steps, `4 · 10^10` for `n = 2 · 10^5`. Fine for checking small registers, far too slow for big ones.

### Optimal

1 walk, 3 numbers:

```
cur = 0, low = 0, high = 0
for each sign:
    cur = cur + 1 (for '+') or cur - 1 (for '-')
    if cur < low: low = cur
    if cur > high: high = cur
print -low, -low + high
```

`low` and `high` start at 0, which counts the moment before the first sign. That one detail handles both the `--` case (largest crowd at the start) and the "never dips" case (`start = 0`). The walk is O(`n`) per register and O(sum of `n`) in total.

**An equivalent walk.** Keep `people` and `start`, both 0. On `+`, add 1 to `people`. On `-`, if `people` is 0, someone left an empty room, so add 1 to `start` (that person must have been there from the beginning); otherwise subtract 1 from `people`. At the end `start` is the same `-low`. It is a nice second check, and our `brute.py` uses it on long registers.

Trace it on `--++`. The 1st `-` finds the room empty: `start = 1`. The 2nd `-` also finds it empty: `start = 2`. Then 2 readers arrive: `people = 2`. The answer for the start is 2, the same as `-low` with the changes 0, -1, -2, -1, 0. The largest crowd is then `2 + high = 2 + 0 = 2`, at noon.

**Do we need a stack?** For brackets of several kinds, like `(`, `[` and `{`, yes: we must remember which kind each open bracket was, so that `([)]` is rejected. Here there is only 1 kind of event, and every reader is the same as every other reader for the count. So a single counter carries all the information a stack would hold: its size. Reach for a stack only when the items inside differ.

**C++.** `int cur = 0, low = 0, high = 0;` declared inside the loop over registers. The values stay within `±2 · 10^5`, so `int` is plenty. Read with `cin >> n >> s;` and build the output in 1 `string`.

**Java.** Read the 2 lines with `BufferedReader`. Declare `cur`, `low` and `high` as local variables inside the loop over registers. If you make them `static` fields to share between methods, you must reset them for every register, and that reset is easy to forget.

**Python.** `for ch in s:` over the string. `low = min(low, cur)` and `high = max(high, cur)` are fine; the explicit `if` is a little faster.

**JavaScript.** Read all tokens; the register is 1 token without spaces. Plain numbers are enough here.

## Writing The Solution

Before typing, check:

- Do `low` and `high` start at 0, the moment before the first sign?
- Is `low` updated after every sign, not only checked at the end?
- Is the first number `-low` and the second `-low + high`?
- Are `cur`, `low` and `high` reset for every register?
- Is there exactly 1 line with 2 numbers per register?

[[code-tabs]]

All 5 versions walk each register once, keeping the running change and its lowest and highest values, all starting at 0 for every register. Each register prints `-low` and `-low + high` on 1 line, and the output is printed once.

## Testing / Reflection

Let's watch the Python version on sample 1.

[[visual:low-dry-run]]

In `++-+` the walk records new highs at 1 and 2 and never a new low: `0 2`. In `--` it records new lows at -1 and -2 and no new high above 0: `2 2`. In `+-+--` it records a new high at 1 and then, at the last sign, a new low at -1: `1 2`.

The edge cases by hand:

- `n = 1`, `+`: `0 1`. `n = 1`, `-`: `1 1`.
- Only `-` signs: `n n`, with the largest crowd at the start.
- Only `+` signs: `0 n`.
- A register that ends at 0 or above but dips in the middle, like `-+` or `--++`: the final-total version fails here.
- A deep register followed by a shallow one: checks the reset.

2 handmade tests catch the 2 most common bugs. The first is the register `-+`: a final-total check prints `0 0` and the right answer is `1 1`. The second is sample 1 itself, run as 1 input with all 3 registers: a version that keeps `low` and `high` from the previous register prints `2 4` for `--`, because the `high = 2` of `++-+` is still there. Run both before you submit.

Then a stress test against the brute force:

```
for i in $(seq 1 300); do
  echo "$i 0 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  ./ref < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; cat t.in; break; }
done
```

The small tests have registers of up to 10 signs with all kinds of mixes. Our walk matched the brute force on every seed. The final-total version passed both samples and failed 20 of our 33 tests; the hidden tests include registers that go down first and come back up.

**Time complexity:** O(`n`) per register, O(sum of `n`) in total.

**Space complexity:** O(1) besides the input string.

Interesting observations:

- **The minimum of the prefix sums decides feasibility.** Any "never below 0" rule on a running total becomes "the lowest prefix plus the start is at least 0".
- **The empty prefix counts.** Including `change_0 = 0` makes `low ≤ 0` and `high ≥ 0` automatically, which handles "no dip" and "the start is the peak" with no special cases.
- **2 answers from 1 walk.** The lowest and the highest point come from the same pass. Many "find the minimum start" problems, like the fuel you need before a road trip or the money you need before a list of payments, have exactly this shape, and the answer is always minus the lowest prefix.
- **This is bracket depth in disguise.** Read `+` as `(` and `-` as `)`. A string is a balanced bracket string exactly when `low = 0` and the final change is 0, and its depth is `high`.

Common mistakes:

- Using only the final total to decide the start.
- Forgetting to add the start to the largest crowd.
- Starting `high` at a very small number instead of 0, which loses the moment before the first sign.
- Not resetting `low` and `high` between registers, for example by keeping them in `static` fields.
- Printing the 2 numbers on separate lines.

**The trap this problem trains: the running total going below 0 in the middle.** "Nobody walks out of an empty room" is a rule for every moment. Checking only the final total misses a register like `-+`, which ends at 0 but dips to -1 after the first sign. Such a solution passes every sample here, because the samples dip only at their end, and fails on the hidden tests. Before every submit, when a statement says "never" or "at any moment", make sure your code checks the condition after every step, and test it on an input that goes down first and comes back, like `-+` or `)(`.

Related problems: `early-exit-reader` in this chapter, and `bracket-depth-check` from the stacks chapter, which checks balance and depth for 3 kinds of brackets with a stack.

Interview follow-ups:

- **What if the room has a capacity `c`, and you must say whether some start keeps the crowd between 0 and `c` at every moment?** The start must be at least `-low` and at most `c - high`. A valid start exists exactly when `-low ≤ c - high`, that is when `high - low ≤ c`.
- **What if Selvi also knows the crowd at the end of the shift, `e`?** Then `start = e - change_n` is fixed, and the register is possible only if `start ≥ -low`.
- **What if some signs are unreadable, written `?`, and each can be `+` or `-`?** To keep the start small, read every `?` as `+` for the lowest point; but if the end count is also fixed, you need a greedy choice of which `?` become `-`, the same idea as fixing a bracket string with wildcards.
- **What if the question is the first moment where the room would be empty with the minimum start?** Walk again with `start = -low` and stop at the first sign where the crowd becomes 0.

**Revision card:** crowd = start + running change. Keep the lowest and highest change, both starting at 0: `start = -low`, `largest = -low + high`. "Never below 0" is a rule for every prefix, so the final total is not enough: `-+` needs 1 reader at the start. Reset per register.

**When a rule says "never" or "at any moment", check it after every step: a total that ends fine can still have gone below 0 in the middle.**
