## Problem

**A signal repeats green for `g` seconds, yellow for `y` seconds and red for `r` seconds, starting with green at second 0. A car may cross only on green. For each of `q` cars, given the second `t` when it arrives, print how many seconds it waits.**

```
Input:
5 2 3 9
0 4 5 6 7 9 10 23 1000000000000000000

Output:
0
0
5
4
3
1
0
0
0
```

The cycle is 10 seconds: green 0 to 4, yellow 5 and 6, red 7 to 9. A car on green waits 0. A car on yellow or red waits until the next cycle begins: the car at second 5 waits until second 10.

## Understand The Problem

The story: the busy signal at Palasia square in Indore. Constable Rekha knows when each car reaches the signal and wants to know how long it stood there. The light follows a fixed pattern that never changes. So the colour at any second is fully decided by the 3 numbers `g`, `y` and `r`.

It is a simulation with 2 traps. The first trap is the border between 2 colours: which colour is second 5 in the sample, green or yellow? The second trap is size: a car can arrive at second 10^18, and the cycle can be as short as 1 second or as long as 3·10^9 seconds.

**Checklist from the statement.**

1. At second 0 a cycle starts, with green.
2. Inside 1 cycle: `g` seconds green, then `y` seconds yellow, then `r` seconds red.
3. Then the next cycle starts at once, again with green. The cycle length is `g + y + r`.
4. A car that arrives on a green second crosses at once: wait 0.
5. Yellow means stop, exactly like red.
6. A stopped car crosses at the first green second after it arrives. Since every cycle starts green, that is the start of the next cycle.
7. At the border second the new colour already holds: second `g` is yellow, and the first second of a cycle is green.
8. Cars do not block each other, so every car is answered on its own.

**The border rule as intervals.** The cleanest way to write rule 7 is with half-open intervals. Inside 1 cycle, number the seconds `0, 1, ..., cycle - 1`. Then:

- green is `[0, g)`: the seconds `0` to `g - 1`,
- yellow is `[g, g + y)`,
- red is `[g + y, cycle)`.

A half-open interval `[a, b)` holds `a` but not `b`. So the 3 colours touch without overlap and without gaps, and every second of the cycle has exactly 1 colour. If `y = 0` the yellow interval is empty, and red follows green directly. If `r = 0` the red interval is empty, and the cycle ends with yellow.

> **Note:** Whenever a statement splits time into phases, write each phase as a half-open interval `[start, end)`. Then the question "which phase holds second `t`?" has 1 answer, borders included, and empty phases (length 0) need no special case.

**The limits.** `t` goes up to 10^18. That fits in a signed 64-bit integer (the limit is about 9.2·10^18) but not in 32 bits. The cycle `g + y + r` can be up to 3·10^9, which also does not fit in a 32-bit `int`, even though `g`, `y` and `r` each do. The longest wait is `y + r`, at most 2·10^9. That just fits in an `int`, but it is computed as `cycle - p` from 64-bit values, so it is simplest to keep it 64-bit too.

The shape of the solution:

```
read g, y, r, q -> cycle = g + y + r -> for each t: p = t mod cycle -> 0 if p < g else cycle - p
```

## Coming Up With The Solution

**State.** Almost nothing! The light has no memory beyond the clock. The state is `g` and `cycle`, which never change, and for each car its own `t` and `p`, the position inside the cycle. Cars do not affect each other (rule 8), so there is no state between cars at all. That is unusual for a simulation, and it is a hint that a formula is waiting.

**Example 1:** `g = 5, y = 2, r = 3`, times `0 4 5 6 7 9 10 23 10^18`.

**Why this example?** It walks across every border of 1 cycle. The cycle is 10. Second 4 is the last green second: wait 0. Second 5 is the first yellow second; by rule 7 the light is no longer green, so the car waits until second 10: 5 seconds. Second 6 waits 4. Second 7 is the first red second and waits 3. Second 9 is the last red second and waits 1. Second 10 starts a new cycle: green, wait 0. Second 23 is 3 seconds into its cycle: green. Finally 10^18: it is a multiple of 10, so it is a cycle start: green.

**Example 2:** `g = y = r = 10^9`, times `999999999`, `1000000000`, `2999999999`, `3000000000`, `10^18`.

**Why this example?** It tests 64-bit arithmetic and the borders at a huge scale. The cycle is 3·10^9 seconds. Second 999999999 is the last green second: wait 0. Second 1000000000 is the first yellow second: wait until second 3·10^9, so 2000000000 seconds. That number still fits in an `int`, but only just, and the cycle 3·10^9 itself does not. Second 2999999999 is the last red second: wait 1. Second 3000000000 starts cycle 2: green. And 10^18 = 333333333 · 3·10^9 + 10^9, so it is the first yellow second again: wait 2000000000.

**Example 3:** `g = 4, y = 1, r = 0`, times `3 4 5 9`.

**Why this example?** There is no red at all. The cycle is 5: green 0 to 3 and yellow 4. The car at second 4 must still stop (yellow means stop), and waits 1 second for the next cycle. The car at 9 is in the same place of the next cycle, and also waits 1.

**Corner cases**, listed before any code:

- `y = 0` and `r = 0`: the light is always green, every wait is 0.
- `y = 0`: red comes right after green.
- `r = 0`: yellow runs straight into the next green.
- `t = 0`: the first second of the first cycle, green.
- `t` exactly at a border: use the half-open intervals.
- `g = 1` with huge `y` and `r`: a wait of almost 2·10^9.

### Brute force

The most literal program follows the light from second 0. It does not need to step 1 second at a time; it can jump 1 whole cycle at a time until it reaches the cycle that holds `t`:

```
start = 0
while start + cycle <= t: start += cycle      # the cycle [start, start + cycle) holds t
p = t - start
wait = 0 if p < g else cycle - p
```

This is correct. But how many times does the loop run? About `t / cycle` times. With a 10-second cycle and `t = 10^18`, that is 10^17 jumps for 1 car. At 10^9 jumps per second, that is more than 3 years. The first sample already contains such a car, so this program never finishes it.

For checking our solution on small inputs we use a different plain program: for each car it finds the cycle start `(t // cycle) · cycle`, writes the 3 colours of that cycle as explicit ranges of seconds, and looks up which range holds `t`. It is slow to write but very hard to get wrong, and it agrees with a second-by-second walk on tiny tests.

### Optimal

The loop above computes `start` as the largest multiple of `cycle` that is at most `t`. We do not need a loop for that: it is exactly `t - (t mod cycle)`. So the position of `t` inside its cycle is simply:

```
p = t mod cycle
```

Why is this allowed? Because the light is **periodic**: by rules 1 to 3, every cycle looks the same. So the colour at second `t` is the colour at second `p` of the first cycle. Formally, `t = k · cycle + p` with `0 ≤ p < cycle`, and the `k` full cycles before `t` change nothing.

Now the answer comes straight from the intervals:

- If `p < g`, the light is green: wait 0.
- Otherwise the car is on yellow or red. The next green second is the start of the next cycle, which is `cycle - p` seconds away.

So the whole solution is:

```
cycle = g + y + r
for each t:
    p = t mod cycle
    print 0 if p < g else cycle - p
```

Each car costs 1 division. That is the "when the simulation is too long, find a cycle" idea of this chapter, in its simplest form: the cycle is given to us by the statement.

Why is `cycle - p` right, and not, say, "until the end of red"? Because the end of red **is** the start of the next cycle. If `r = 0`, yellow ends at the cycle end, and the formula still gives the right wait. We never have to ask "yellow or red?", because both mean "wait for the next cycle".

**Another way to write it.** Some people prefer to compute the moment the car crosses: the next cycle start is `next = (t / cycle + 1) · cycle`, and the wait is `next - t`. On red or yellow this gives the same number as `cycle - p`. Here `next` is at most 10^18 + 3·10^9, which still fits in a signed 64-bit integer. But the remainder form is safer as a habit: it never multiplies, so it cannot overflow even when the times are closer to the 64-bit limit.

**Wrong turn 1: walk the cycles.** The loop from the brute force feels safe, because it looks like the light itself. **But this gives the wrong answer!** It never gives any answer: with `t` near 10^18 and a cycle of a few seconds, it runs for years, and the judge reports Time Limit Exceeded. Our sample 1 already has `t = 10^18` with a 10-second cycle.

**Wrong turn 2: `p <= g` for green.** It is easy to write "green lasts `g` seconds, so `p` from 0 to `g` is green". That counts `g + 1` seconds. At second `g` the light is already yellow (rule 7). In sample 1, the car at second 5 would get 0 instead of 5. Write the interval `[0, g)` on paper and the comparison `p < g` follows.

**Wrong turn 3: yellow means go.** Many drivers treat yellow as "hurry". The statement says yellow means stop. A program that uses `p < g + y` for "can cross" prints 0 for the cars at seconds 5 and 6 of sample 1, instead of 5 and 4. Rule 5 in the checklist is there to stop this.

**Wrong turn 4: the cycle in an `int`.** `g`, `y` and `r` are each at most 10^9, so they fit in `int`, and it is natural to write `int cycle = g + y + r;`. But 3·10^9 does not fit. In Java the sum wraps round to -1294967296, and every answer is wrong; in sample 2 one wait comes out as -2294967296. In C++ signed overflow is undefined behaviour, which is even worse. Declare `g`, `y`, `r` and `cycle` as `long long` / `long` from the start.

> **Note:** "Each value fits in an `int`" does not mean "their sum fits". 2 values up to 10^9 add up to at most 2·10^9, which still fits (the limit is 2147483647). 3 such values can reach 3·10^9, which does not. Count how many terms you add before you choose the type.

**C++.** Use `long long` for `g`, `y`, `r`, `cycle`, `t` and `p`. `t % cycle` is safe because `t ≥ 0`, so the remainder is never negative. Read with `cin` after `ios::sync_with_stdio(false)`; a small lambda `isGreen(p)` keeps the border rule in 1 place. Build all answers in 1 `string`.

**Java.** Use `long` everywhere, and read the times with `Long.parseLong` or a byte reader. A `static boolean isGreen(long p)` helper documents the half-open interval. Do not read `g`, `y`, `r` with `Integer.parseInt` and then add them: that is exactly wrong turn 4.

**JavaScript.** A `Number` is exact only up to 2^53, about 9·10^15. Times up to 10^18 lose their last digits, so `t % cycle` is wrong. Our reference uses `BigInt` for every value.

## Writing The Solution

Before typing, check:

- Are `cycle`, `t` and `p` all 64-bit?
- Is the green test `p < g`, strictly less?
- Does yellow count as stop?
- Is there no loop over cycles or seconds?

[[code-tabs]]

All 5 versions do the same 3 steps per car: compute `p = t mod cycle`, compare it with `g`, and print either 0 or `cycle - p`. The C++ and Java versions keep the colour test in a small helper. The output is built in 1 buffer and printed once.

## Testing / Reflection

Let's watch the Python version on sample 3: `g = 4, y = 1, r = 0`, cars at seconds 3, 4, 5 and 9.

[[visual:signal-dry-run]]

The cycle is 5 seconds. The car at second 3 has `p = 3`, which is less than `g = 4`: green, wait 0. The car at second 4 has `p = 4`: not green, so it waits `5 - 4 = 1` second. The car at second 5 starts the next cycle with `p = 0`: green. The car at second 9 has `p = 4` again: wait 1. The output is `0 1 0 1`.

The corner cases by hand:

- `g = 1, y = 0, r = 0`: the cycle is 1, every `p` is 0, every wait is 0.
- `g = 3, y = 0, r = 2` and `t = 3`: `p = 3`, not green, wait `5 - 3 = 2`. Red came right after green.
- `g = 1, y = r = 10^9` and `t = 1`: `p = 1`, wait `2000000001 - 1 = 2000000000`.

Then a stress test against the range checker, and the range checker against a second-by-second walk on tiny times:

```
for i in $(seq 1 300); do
  echo "$i 0 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  ./ref < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; cat t.in; break; }
done
```

The small tests use `g` from 1 to 4, `y` and `r` from 0 to 3, and times up to 40, so borders and empty phases come up all the time. Our solution agreed on all 300. The `p <= g` version differed on 168 of them, and the "yellow means go" version on 176. The `int` cycle version agrees on all small tests; only the tests with `g + y + r` above 2^31 catch it.

> **Note:** Put border values into your tests on purpose: for every phase, the first second, the last second, and 1 second after. Random times almost never land exactly on a border when the cycle is long, so a generator must aim for them.

**Time complexity:** O(`q`): 1 remainder and 1 comparison per car.

**Space complexity:** O(`q`) for the output.

Interesting observations:

- **Periodic means modulo.** When a pattern repeats with period `c`, second `t` behaves exactly like second `t mod c`. That one line replaces a loop of up to 10^17 steps.
- **Half-open intervals end border fights.** `[0, g)`, `[g, g + y)`, `[g + y, cycle)` give every second exactly 1 colour, even when a phase has length 0.
- **Yellow and red merge.** Both end at the same moment, the next cycle start, so the program never needs to tell them apart.

How we tested it:

- The range checker and a second-by-second walk checked small cases.
- Times exactly at `g`, `g + y` and cycle starts catch `p <= g`.
- Times on yellow seconds catch "yellow means go".
- Cycles above 2^31 catch the `int` cycle.
- Times near 10^18 with tiny cycles catch the cycle-by-cycle walk.

Common mistakes:

- Walking from second 0 to `t`.
- Writing `p <= g` for green.
- Letting yellow pass.
- Adding `g + y + r` in 32 bits.
- Using a JavaScript `Number` for times up to 10^18.

Related problems in this chapter: `clock-hand-angles` (another repeating cycle, where time is reduced modulo 12 hours) and `date-after-days` (a far date found by jumping whole 400-year cycles of 146097 days).

Interview follow-ups:

- **What if a car needs 2 green seconds to cross?** Then green really ends 1 second earlier for an arriving car: it may start only when `p < g - 1`, and if `g = 1` no car can ever cross, so the statement would have to rule that out. Write the new interval and keep the same modulo.
- **What if cars queue and only 1 car crosses per green second?** Then cars do affect each other; sort them by arrival and simulate the queue, but still jump over cycles with modulo arithmetic instead of walking.
- **What if the signal has an offset, starting green at second `s` instead of 0?** Use `p = (t - s) mod cycle`, taking care that the result is not negative for `t < s` (add `cycle` before taking the remainder).
- **What if there are 2 signals in a row?** Compute the wait at the first, add the travel time to the second, and apply the formula again with the second signal's numbers.

**Revision card:** `cycle = g + y + r` in 64 bits; `p = t mod cycle`; green is `[0, g)`; wait 0 if `p < g`, else `cycle - p`. Traps: walking cycle by cycle (TLE), `p <= g`, yellow as go, the cycle in an `int`.

**When the world repeats, reduce time modulo the cycle, write each phase as a half-open interval, and let the next cycle start be the end of every wait.**
