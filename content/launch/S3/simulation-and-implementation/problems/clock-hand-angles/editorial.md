## Problem

**A clock's minute hand turns 6 degrees per minute and its hour hand half a degree per minute. For each question `T hh:mm` (24-hour time), print the smaller angle between the hands exactly, like `90` or `7.5`. For each question `C a`, print how many of the 1440 whole-minute times of a day have the smaller angle exactly `a`.**

```
Input:
7
T 03:00
T 15:15
T 09:45
T 00:00
C 7.5
T 18:30
C 90

Output:
90
7.5
22.5
0
4
15
4
```

At 15:15 the minute hand points at 90 degrees, but the hour hand has moved a quarter of the way from 3 to 4, to 97.5 degrees. The angle is 7.5.

## Understand The Problem

Clock angles look like a maths puzzle, but in this chapter we treat them as a simulation: we model each hand exactly as the statement describes, and we let the program do the counting. The danger is in 3 small facts that are easy to skip. So we start with the checklist.

In our own words: Ira sits under the Howrah station clock. Someone calls out times in 24-hour form. For a time, she wants the angle between the hands. For an angle, she wants to know how often it happens in a day.

**Checklist from the statement.**

1. **Minute hand.** It turns 6 degrees per minute. At `mm` minutes it is at `6 · mm` degrees from 12.
2. **Hour hand.** It turns 30 degrees per hour **and** half a degree per minute. At `hh:mm` it is at `30 · hour + 0.5 · mm` degrees, where `hour` is the hour on the dial.
3. **24-hour input.** The dial only has 12 hours. 15:15 and 03:15 look the same, so `hour = hh % 12`.
4. **Smaller angle.** The 2 hands make 2 angles that add up to 360. We want the smaller one, from 0 to 180.
5. **Exact output.** Print a whole number with no decimal point, or a whole number and `.5`. Never `90.0`, never a rounded `8` for 7.5.
6. **Count question.** Look at the 1440 times `00:00`, `00:01`, ..., `23:59`, and count those whose smaller angle is exactly `a`.

Each wrong solution later skips 1 of these: rule 2 (a hour hand that jumps), rule 3 (no `% 12`), rule 5 (rounding), or the speed of rule 6.

**State.** For a time question there is almost no state: 2 numbers in, 1 number out. For count questions we will keep 1 table of counts, built once. That is the only memory the program needs.

Limits:

- `q` is up to 100000. Each question must be cheap.
- A day has only 24 · 60 = 1440 minute marks. That is tiny. Any work that touches each mark once is free.
- Every angle is at most 360 degrees. No overflow anywhere: `int` is fine.

> **Note:** "Exact" in the output rule is a hint to avoid `double` in the answer. When the only fractions in a problem are halves, measure in half-units and every value becomes a whole number.

The shape of the solution:

```
build count table from all 1440 times -> for each question: T -> angle text; C -> table lookup
```

## Coming Up With The Solution

Let's compute the samples by hand with rules 1 to 4, in degrees first.

**Example 1:** `T 15:15`.

**Why this example?** It checks 2 rules at once. The hour is 15, more than 12, so rule 3 turns it into 3. And the minute is not 0, so rule 2 moves the hour hand off the 3.

- Minute hand: 6 · 15 = 90 degrees.
- Hour hand: 30 · 3 + 0.5 · 15 = 90 + 7.5 = 97.5 degrees.
- Difference: 7.5. The other angle is 352.5. The smaller one is 7.5.

**Example 2:** `T 09:45`.

**Why this example?** Here the hour hand is far from 12 and the difference is large, which tests rule 4 from the other side. Hour hand: 30 · 9 + 0.5 · 45 = 270 + 22.5 = 292.5. Minute hand: 6 · 45 = 270. Difference 22.5, other angle 337.5, answer 22.5. Now try `T 20:20` from sample 3: the dial hour is 8, the hour hand is at 240 + 10 = 250, the minute hand at 120. The difference is 130, the other angle 230, so the answer is 130. And at 00:59, the hour hand is at 29.5 and the minute hand at 354: the difference is 324.5, and the smaller angle is 360 - 324.5 = 35.5. Rule 4 matters.

**Example 3:** `C 0` and `C 180`.

**Why this example?** It asks "how often" instead of "what". The hands are on top of each other at 00:00 and 12:00. Are there other whole-minute times? At 01:05 the minute hand is at 30 but the hour hand is at 32.5, so not quite. In fact, among whole minutes, only 00:00 and 12:00 work, and for 180 only 06:00 and 18:00. So both counts are 2. We will prove this below, but first notice: answering by hand needs us to check every minute of the day.

**Corner cases** to keep in mind:

- 00:00 and 12:00: angle 0, printed as `0`.
- 06:00 and 18:00: angle 180, exactly the border of rule 4.
- 12:xx: the dial hour is 0, not 12.
- An odd minute always gives an angle ending in `.5`, because the hour hand moves half a degree per minute and the minute hand a whole number.
- Count questions for 0, 0.5, 179.5 and 180.

### Brute force

Follow the statement literally, with exact fractions so that no float can lie to us. For a time question, put each hand where rules 1 to 3 say, take the difference, and apply rule 4:

```
hour   = 30 * (hh % 12) + mm / 2      (as an exact fraction)
minute = 6 * mm
d = |hour - minute|
angle = min(d, 360 - d)
```

Print the angle as a whole number, or as `x.5`. For a count question, run this for every one of the 1440 times of the day and count the matches.

It is plainly correct. A time question is cheap, but a count question costs 1440 angle computations. With 100000 count questions that is 1.44·10^8 computations. In C++ that may squeeze through; in Python it is far too slow. And the work is silly: every count question walks the same 1440 times again.

### Optimal

2 changes make this clean and fast.

**Change 1: measure in half-degrees.** Every position in the brute force is a multiple of 0.5. Multiply everything by 2:

- minute hand: `2 · 6 · mm = 12 · mm`
- hour hand: `2 · (30 · (hh % 12) + 0.5 · mm) = 60 · (hh % 12) + mm`
- a full turn: `2 · 360 = 720`

Now `d = |60 · (hh % 12) + mm - 12 · mm|` is a whole number, the smaller angle is `min(d, 720 - d)`, and printing is exact: if the value `x` is even, print `x / 2`; if odd, print `x / 2` followed by `.5` (with integer division). No `double` anywhere, so no rounding question at all. A small helper `show(x)` does this, and another, `halfAngle(hh, mm)`, does rules 1 to 4.

**Change 2: build the count table once.** There are only 1440 times in a day, and their angles never change. So before reading any question, compute `halfAngle(h, m)` for all of them and add 1 to `count[angle]`. The angle in half-degrees is from 0 to 360, so the table has 361 slots. A count question `C a` turns `a` into half-degrees (`2 · whole`, plus 1 if there is `.5`) and reads `count` at that index.

```
count = 361 zeros
for h in 0..23, m in 0..59: count[halfAngle(h, m)] += 1
for each question:
    T hh:mm -> print show(halfAngle(hh, mm))
    C a     -> print count[2 * whole(a) + (1 if a has .5)]
```

Why is it correct? `halfAngle` is the brute force's angle times 2, step by step: every term was multiplied by 2, and `min(d, 360 - d)` became `min(2d, 720 - 2d)`. The table holds, for each angle, exactly the number of times the brute force would count. So every answer matches the brute force.

**Wrong turn 1: the hour hand that jumps.** The most common slip is to put the hour hand at `30 · hour` and forget rule 2. It feels right, because a clock "shows 3" at 3:15. **But this gives the wrong answer!** At 15:15 this program puts both hands at 90 degrees and prints `0`. The real hour hand has moved 7.5 degrees towards the 4, so the answer is `7.5`. On sample 1, 09:45 also prints `0` instead of `22.5`. Every time with a minute that is not 0 is wrong.

**Wrong turn 2: forget `% 12`.** With 24-hour input, `30 · hh` for `hh = 15` is 450 degrees, more than a full turn. In half-degrees the difference at 15:15 is `|900 + 15 - 180| = 735`, and then `min(735, 720 - 735)` is `-15`. The program prints `-8.5`. Some times still come out right by luck: at 12:01 the difference is `|720 + 1 - 12| = 709`, and `min(709, 11) = 11` is correct, because 720 is exactly 1 turn. That luck hides the bug on small tests. Rule 3 says: reduce first.

**Wrong turn 3: round the angle.** A program that computes in `double` degrees is fine up to the last line, since 0.5 is stored exactly. But if it prints `Math.round(angle)` (Java) or `printf("%.0f")` (C), then 7.5 becomes 8, and if it prints `printf("%.1f")`, then 90 becomes `90.0`. Both break rule 5. The half-degree integer makes this question disappear.

**Wrong turn 4: recount for every question.** As in the brute force: correct, but 1440 steps per count question. The table turns each 1 into a single array read.

> **Note:** "The same small set of inputs, asked about many times" is the signal for a precomputed table. Here the whole day has only 1440 states, so we simulate all of them once and answer every question by lookup.

**A surprise in the table.** If you print the table, you see a pattern: `count[0] = 2`, `count[360] = 2`, and every other slot from 1 to 359 holds exactly 4. Why? Let `t = 60 · (hh % 12) + mm` be the minutes since the last 12 o'clock, from 0 to 719. In half-degrees the hour hand is at exactly `t`. The minute hand is at `12 · mm`, and since `12 · 60 = 720` is a full turn, that is the same direction as `12 · t`. So the hands differ by `t - 12t = -11t`, taken modulo 720. Because 11 and 720 share no common factor, `-11t` modulo 720 takes every value from 0 to 719 exactly once as `t` runs over 0 to 719. The smaller angle folds `r` and `720 - r` together, so the values 1 to 359 each appear 2 times in 12 hours, and 0 and 360 appear once. A day has 2 of these 12-hour halves: 4, and 2 at the ends. The table gives the same numbers without any proof, which is the point of simulating: the computer checks the claim for us.

**C++ details.** Write `halfAngle`, `show` and `parseAngle` as lambdas. Read each question as 2 strings. Take the hour with `stoi(s.substr(0, 2))` and the minute with `stoi(s.substr(3, 2))`. Build the whole output in 1 `string`.

**Java details.** `static` helpers with the same names. Read the lines with `BufferedReader`; use `substring(0, 2)` and `substring(3, 5)` for the hour and the minute. Compare the kind with `.equals("T")`.

**Parsing `a`.** Do not parse `a` as a float either. Split at the dot: the whole part times 2, plus 1 if there was a `.5`. That keeps the whole program in integers.

## Writing The Solution

Check the code against the checklist before you type:

- Rule 2: does the hour hand include `+ mm` (in half-degrees)?
- Rule 3: is it `hh % 12`?
- Rule 4: is the answer `min(d, 720 - d)`, with `d` taken as an absolute value first?
- Rule 5: is the printing done by `show`, with no `double` anywhere?
- Rule 6: is the table built once, before the questions, with 361 slots?

The helpers do the thinking; the main loop only reads a question, calls 1 helper, and appends 1 line. That is the shape every simulation in this chapter aims for.

[[code-tabs]]

The C++ code has 3 lambdas and a `vector<int>` of 361 counts, filled by 2 nested loops over the day. The Java code has the same 3 helpers as `static` methods. The Python code computes `hour` and `minute` as separate variables in the time branch, which the dry run below shows; the helper `half_angle` repeats the same arithmetic.

## Testing / Reflection

Let's run sample 1 through the code.

[[visual:clock-dry-run]]

At 03:00 the hour hand is at 180 half-degrees and the minute hand at 0: the angle is 180 half-degrees, which is printed as `90`. At 15:15 the hour hand is at 180 + 15 = 195 and the minute hand at 180: the difference is 15 half-degrees, printed as `7.5`. At 09:45, 585 against 540: 45, printed as `22.5`. At 00:00 both are at 0. The question `C 7.5` reads `count[15]`, which is 4. At 18:30, 390 against 360: 30, printed as `15`. The question `C 90` reads `count[180]`: 4.

Run all 3 samples first. Then a few hand checks:

- `T 06:00` and `T 18:00`: `d = 360`, `min(360, 360) = 360`, printed `180`.
- `T 12:30`: dial hour 0, hour hand 30, minute hand 360, `d = 330`, `min(330, 390) = 330`, printed `165`.
- `T 02:11`: hour hand 131, minute hand 132, `d = 1`, printed `0.5`.

Then the stress test, brute force with fractions against the integer code:

```
for i in $(seq 1 300); do
  echo "$i 20 mixed" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  ./ref < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; cat t.in; break; }
done
```

With 20 random questions per test, half of them times and half counts, our code agreed on all 300 seeds. In fact you can go further here: there are only 1440 possible time questions and 361 possible count questions, so 1 test can ask every one of them, and 1 comparison checks the whole input space.

> **Note:** When the input space is small (here 1440 times), test all of it. An exhaustive test is stronger than any number of random ones, and it costs 1 run.

**Time complexity:** `O(1440 + q)`: the table once, then `O(1)` per question.

**Space complexity:** `O(1)` beyond the output: a table of 361 numbers.

Interesting observations:

- **Half-units remove floats.** Whenever all values are multiples of 1/2 (or 1/10, or 1/100 for money), scale them up and work in integers.
- **Reduce before you compute.** `hh % 12` belongs at the start, not as a repair at the end.
- **A tiny state space invites a table.** 1440 states, 100000 questions: simulate the states once.
- **The table hides a theorem.** Each angle except 0 and 180 happens exactly 4 times a day, because 11 and 720 have no common factor.

How we tested it:

- The brute force with exact fractions checked every small test.
- Times with an odd minute catch rounding.
- Times from 12:00 to 23:59 catch the missing `% 12`.
- Times with a minute that is not 0 catch the hour hand that jumps.
- 100000 count questions catch the recount.

Common mistakes:

- The hour hand that ignores the minutes.
- `hh` used without `% 12`.
- Printing a `double` with the wrong format, or rounding it.
- Forgetting that the smaller angle is `360 - d` when `d` is more than 180.

Related problems in this chapter: `date-after-days` (another "reduce modulo the cycle first" problem) and `signal-cycle-wait` (a repeating cycle of fixed length, answered by arithmetic instead of step-by-step simulation).

Interview follow-ups:

- **What if the clock has a seconds hand and times are `hh:mm:ss`?** Measure in 1/120 of a degree: the hour hand moves 1/120 of a degree per second. Every value is again a whole number.
- **At what exact moments (not whole minutes) do the hands overlap?** Solve `t ≡ 12t (mod 720)` in half-degrees with `t` real: `11t` is a multiple of 720, so `t = 720k / 11` minutes after 12, 11 times in 12 hours.
- **What if the count is for a range of times, say 09:00 to 17:00?** Build prefix counts per angle over the 1440 times, and answer with 1 subtraction.
- **What if the dial had 24 hours, like some railway clocks?** Then the hour hand turns 15 degrees per hour; rule 2 and rule 3 change, and the checklist tells you exactly where.

**Revision card:** half-degrees make every angle whole. `d = |60 · (hh % 12) + mm − 12 · mm|`, angle `min(d, 720 − d)`, print `d / 2` and `.5` if odd. Build the 361-slot count table once from the 1440 times.

**When every number in a problem is a multiple of a half, count in halves, and when a day has only 1440 states, simulate them all once and look the answers up.**
