## Problem

**A tank holds at most `C` litres and starts with `L0`. A shuffled log lists `n` events, each "at time `t`, `v` litres IN" or "at time `t`, `v` litres OUT". Apply them in order of time (equal times in log order), never letting the level pass `C` (the extra spills) or go below 0. Print the level after each event and the total spilled.**

```
Input:
5 100 30
40 OUT 120
10 IN 60
25 IN 35
10 OUT 15
60 IN 50

Output:
90
75
100
0
50
10
```

In time order the level goes 90, 75, 100 (10 litres spill), 0 and 50. The last line is the total spilled: 10.

## Understand The Problem

This is a simulation problem. There is no clever idea to find. The whole job is to do exactly what the statement says, in the right order, without skipping a single rule. So we start the way this chapter teaches: we turn the long statement into a short checklist, and we decide what state we must keep.

In our own words: Meena runs the panchayat water tank in Khejarli. Tankers pour water in, supply lines take water out, and she writes each event down. Her log book pages got mixed up, so the lines are not in time order. We must replay the day correctly and report the level after every event, plus how much water was wasted over the top.

**Checklist from the statement.** Read the statement slowly and write every rule as a numbered step:

1. **Order.** Apply the events by increasing time `t`. If 2 events have the same time, the 1 whose line comes first in the input goes first.
2. **Inflow.** For `IN v`, the level becomes `level + v`. If that is more than `C`, the extra `level + v - C` spills: add it to the spilled total and set the level to `C`.
3. **Outflow.** For `OUT v`, the level becomes `level - v`. If that is below 0, the tank just runs dry: set the level to 0. Nothing is added anywhere.
4. **Output.** After each event, print the level. At the end, print the spilled total.

That is the entire problem. 4 lines. Each wrong solution later in this editorial skips exactly 1 of them.

**State.** What must we remember while we replay the day? Only 2 numbers:

- `level`: the litres in the tank right now.
- `spilled`: the litres lost over the top so far.

Plus the list of events, which we sort once. Nothing else changes over time.

Now read the limits, because they decide the types:

- `n` is at most 30000. Sorting 30000 events is instant.
- `C` and each `v` are at most 2·10^9. Each 1 fits in a 32-bit `int` (up to 2147483647). But `level + v` can be 2·10^9 + 2·10^9 = 4·10^9 before we cut it back to `C`. That sum does **not** fit in an `int`. The check `level + v > C` itself would go wrong.
- The spilled total can reach 30000 · 2·10^9 = 6·10^13. That needs 64 bits too.

So `level`, `spilled` and every `v` are `long long` in C++ and `long` in Java.

> **Note:** In a simulation, the checklist is the plan. If your code has a line for every rule and a rule for every line, most bugs have nowhere to hide. Write the checklist before you write any code.

The shape of the solution:

```
read events -> sort by (time, line) -> for each: pour in or draw out -> print level -> print spilled
```

## Coming Up With The Solution

We work the samples by hand first. In a simulation, a hand trace is not optional: it is how you check that you read each rule the same way the problem setter did.

**Example 1:** sample 1, with `C = 100` and `L0 = 30`.

**Why this example?** It has all 3 kinds of trouble at once: the log is out of order, 2 events share the time 10, 1 inflow overflows, and 1 outflow asks for more than the tank has.

First, rule 1. Sort the 5 lines by time. The 2 events at time 10 are line 2 (`IN 60`) and line 4 (`OUT 15`). Line 2 is earlier in the log, so it goes first.

```
time 10  IN  60   (line 2)
time 10  OUT 15   (line 4)
time 25  IN  35   (line 3)
time 40  OUT 120  (line 1)
time 60  IN  50   (line 5)
```

Now replay, with `level = 30` and `spilled = 0`:

```
IN 60:   30 + 60 = 90                      level 90
OUT 15:  90 - 15 = 75                      level 75
IN 35:   75 + 35 = 110 > 100, spill 10     level 100, spilled 10
OUT 120: 100 - 120 = -20 < 0, run dry      level 0
IN 50:   0 + 50 = 50                       level 50
```

The output is 90, 75, 100, 0, 50, and then 10. It matches.

**Example 2:** `C = 5`, `L0 = 5`, and 3 events all at time 0: `IN 3`, `OUT 5`, `IN 7`.

**Why this example?** Every event has the same time, so only the tie rule decides the order. It also starts with a full tank. The first inflow spills all 3 litres and the level stays 5. Then `OUT 5` empties the tank to exactly 0. Then `IN 7` keeps 5 and spills 2. Levels 5, 0, 5, and spilled 3 + 2 = 5. If a program changed the order of these 3 lines, for example by putting `OUT 5` first, it would print 0, 3, 5 instead. Same final level, different lines: the output checks every step, not only the end.

**Example 3:** `C = 2000000000`, a full tank, then `IN 2000000000` at time 7 and `IN 1999999999` at time 3.

**Why this example?** It is the type trap. Time 3 comes first. `level + v = 2000000000 + 1999999999 = 3999999999`. That is more than 2147483647, so in an `int` it wraps to a negative number. A negative number is not greater than `C`, so an `int` program thinks nothing spilled and stores a negative level. With 64 bits: the level stays 2000000000, and the spilled total is 1999999999 + 2000000000 = 3999999999.

**Corner cases**, written down before any code:

- A draw from an empty tank: the level stays 0.
- An inflow that fills the tank exactly to `C`: nothing spills. The check is `level > C`, not `level >= C`. (With `>=`, nothing changes here, since the extra would be 0. But writing `>` makes the meaning clear.)
- A draw that empties the tank exactly: level 0, which is fine.
- Many events with the same time: the log order decides.
- The log written in reverse time order: sorting is not optional.
- Several inflows into a full tank: the spills add up.
- Times 0 and 10^9: just numbers, but check that you sort them as numbers, not as text. As text, "1000000000" comes before "25".

### Brute force

The most direct reading of rule 1 is: "at each step, apply the earliest event that is left". So the brute force never sorts. It repeats `n` times: scan the whole log for the unused event with the smallest time, taking the earliest line on a tie, apply it, and mark it used.

```
used = all false
repeat n times:
    pick = the unused event with the smallest t (smallest line on a tie)
    apply pick with rules 2 and 3
    print level
print spilled
```

To apply an event, the brute force uses `min` and `max`, which say rules 2 and 3 in 1 line each:

```
IN v:  spilled += max(0, level + v - C);  level = min(C, level + v)
OUT v: level = max(0, level - v)
```

It is clearly correct: it is the statement, word for word. The scan uses a strict `<` on time, so on a tie the earlier line wins. But each of the `n` steps scans all `n` lines, so it does about `n · n` = 9·10^8 comparisons at `n = 30000`. That is many seconds in Python. We keep it as the checker for our stress test.

### Optimal

Look at what the brute force repeats. Each scan finds "the next earliest event". But the order of the events never changes during the day: applying an event changes the level, not the times. So we can find the whole order once, at the start. Finding the whole order of `n` items by a key is exactly what sorting does, in `O(n log n)`.

The key is the pair `(t, line number)`. Sorting by that pair gives exactly the order the brute force picks: smallest time first, and on equal times, the smaller line number first. Since line numbers are all different, no 2 keys are equal, and the order is fully decided.

After sorting, 1 pass does rules 2, 3 and 4. We give rules 2 and 3 each a small helper with a clear name. In C++ they are lambdas that capture `level`, `spilled` and `cap`:

```
pourIn(v):  level += v; if level > cap: spilled += level - cap; level = cap
drawOut(v): level -= v; if level < 0: level = 0
```

Then the main loop reads like the checklist:

```
sort events by (t, line)
for each event e:
    if e is IN: pourIn(e.v) else: drawOut(e.v)
    print level
print spilled
```

Why is it correct? The sorted order is the same order the brute force builds step by step. And each helper does the same thing as the `min`/`max` lines: if `level + v > C`, both store `C` and add `level + v - C`; otherwise both store `level + v` and add 0. The draw is the same with 0 in place of `C`. So both programs print the same lines.

**Wrong turn 1: apply the events as they come.** This is the most natural first program. Read a line, apply it, print the level. It looks like a simulation, and it passes any test where the log is already sorted. **But this gives the wrong answer!** On sample 1 it starts with `OUT 120` at time 40: the tank runs dry from 30 to 0. Then `IN 60` gives 60, `IN 35` gives 95, `OUT 15` gives 80, and `IN 50` gives 130, cut to 100 with 30 spilled. It prints 0, 60, 95, 80, 100 and 30, while the real answer is 90, 75, 100, 0, 50 and 10. The statement said "the pages got shuffled" for a reason. It skipped checklist item 1.

**Wrong turn 2: forget the floor at 0.** A program that writes the overflow rule with care but treats an outflow as a plain `level -= v`. On sample 1, the `OUT 120` from a level of 100 leaves -20, and the next inflow gives 30 instead of 50. A tank cannot hold negative water. It skipped checklist item 3.

**Wrong turn 3: `int` for the level.** Each input value fits in an `int`, so `int level` feels safe. In Java, `level += v` with `level = 2000000000` and `v = 1999999999` gives -294967297. That is not greater than `C`, so nothing spills, and the program prints -294967297. On sample 3 it fails on the first line. Even if you used `long` for the level and `int` for the total, the total would pass 2^31 after 2 big spills. Both need 64 bits.

**Wrong turn 4: break ties some other way.** For example, "on equal times, apply outflows first" or "inflows first". Those sound reasonable, but they are not what the statement says. On sample 2, outflow first gives 0, 3, 5. The rule in the statement is the log order, so that is what we code.

> **Note:** C++ `std::sort` is not stable: 2 events with equal times may come out in either order. Either use `std::stable_sort` by time, or, as our code does, compare the line number when the times are equal. Java's `Arrays.sort` on objects (like `Integer[]`) is stable, but saying the tie rule in the comparator costs nothing and makes it obvious.

**C++ details.** Store each event as a small `struct` with `t`, the line number `idx`, a flag `in` and `v`. Read the word with `cin >> kind` into a `string` and compare it with `"IN"`. Keep `cap`, `level` and `spilled` as `long long`.

**Java details.** Read with `BufferedReader` and `StringTokenizer`. Use `long` for `cap`, `level`, `spilled`, and the amounts. Make the 2 helpers `static` methods that change `static` fields, so the main loop stays short. Compare words with `.equals("IN")`, never with `==`, which compares references.

**Python and JavaScript.** Python integers never overflow. In JavaScript every value here stays below 2^53 (the largest is about 6·10^13), so plain numbers are exact. Python sorts tuples `(t, i, kind, v)`; since `i` is different for every event, the comparison never even reaches `kind`.

## Writing The Solution

Before typing, check the code against the checklist:

- Rule 1: is the sort key `(t, line number)`, and are times compared as numbers?
- Rule 2: is the extra `level + v - C` added to `spilled` before the level is set to `C`? (If you set the level first, the extra becomes `C - C = 0`.)
- Rule 3: does the outflow stop at 0?
- Rule 4: is the level printed after every event, and the total printed once, last?
- Types: are `level`, `v` and `spilled` 64-bit?

Notice the order inside the inflow helper. `spilled += level - cap` must run while `level` still holds the too-big value. This is a common small slip in simulations: 2 updates that depend on each other, done in the wrong order.

[[code-tabs]]

The C++ code reads the events into a `vector<Event>`, sorts it with a lambda that compares the time and then the line number, and runs the 2 helper lambdas in 1 loop. All output goes into 1 `string` and is printed once. The Java code sorts an `Integer[]` of line numbers by time, with the same tie rule, and builds the output in a `StringBuilder`. The Python code sorts tuples and appends each level to a list `out`, joined at the end.

## Testing / Reflection

Let's watch the Python code on sample 1.

[[visual:tank-dry-run]]

After sorting, the first event is `IN 60` at time 10, and the level goes from 30 to 90. Next is `OUT 15`, also at time 10, and the level is 75. Then `IN 35` at time 25: 110 is more than 100, so 10 litres spill and the level is 100. Then `OUT 120` at time 40: the tank runs dry and the level is 0. Last, `IN 50` at time 60 gives 50. The total spilled is 10.

First run all 3 samples and compare every line. Then check the corner cases by hand:

- `C = 10`, `L0 = 0`, `OUT 5` then `IN 3`: levels 0 and 3, spilled 0.
- `C = 10`, `L0 = 4`, `IN 6` then `IN 1`: levels 10 and 10, spilled 1. The first inflow fills exactly and spills nothing.
- `C = 5`, `L0 = 0`, then 3 times `IN 9`: levels 5, 5, 5, spilled 4 + 9 + 9 = 22.

Then the stress test: many tiny random logs, brute force against the fast code.

```
for i in $(seq 1 500); do
  echo "$i 8 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  ./ref < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; cat t.in; break; }
done
```

The small mode uses a capacity up to 20, amounts up to 15 and times from 0 to 8. With only 9 possible times and 8 events, ties happen in almost every test, and the tank overflows and runs dry often. Our code agreed with the brute force on all 500 seeds. The version that applies the log order failed on the first seed.

> **Note:** For simulations, make the stress test's numbers small on purpose. A small tank and small amounts make the edge rules (overflow, running dry, ties) fire all the time. Random large numbers would almost never hit a tie in time.

**Time complexity:** `O(n log n)` for the sort, then `O(n)` for the pass. At `n = 30000` this is instant in every language.

**Space complexity:** `O(n)` for the events and the output.

Interesting observations:

- **Sort once, then simulate.** When the statement says "in order of time" and the input is not in that order, sort first. The brute force's repeated "find the next one" is a slow sort in disguise.
- **Clamp in both directions.** A bounded quantity (water, battery, money in a wallet with no loans) needs a check at the top and at the bottom. Writing only 1 is the classic simulation bug.
- **The order of updates matters.** Add the spill before you cut the level.
- **Small values can make big sums.** Every input fits in an `int`, yet the sum of 2 of them does not.

How we tested it:

- The brute force checked every small test.
- Logs written newest first catch a program that skips the sort.
- Logs where most events share 3 times check the tie rule.
- Mostly-outflow logs from a small tank hit the floor at 0 again and again.
- Logs of big inflows into a tank of 2·10^9 push `level + v` and the total past `int`.

Common mistakes:

- Applying the log order instead of the time order.
- No floor at 0, or no cap at `C`.
- Setting the level to `C` before adding the spill.
- `int` for the level or the total.
- Sorting times as strings.

Related problems in this chapter: `parking-gate-log` (replaying a log of entries and exits) and `bus-route-load` (a count that rises and falls at stops, with a limit).

Interview follow-ups:

- **What if the tank also leaks 1 litre per unit of time?** Before each event, subtract `t - last_t` from the level (not below 0). The sort is now even more important, because the gaps between times matter.
- **What if we also want the total demand that could not be met?** In the outflow helper, when `level - v < 0`, add `v - level` to a second total before setting 0. Same pattern as the spill.
- **What if events keep arriving live, already in time order?** Then skip the sort and apply each event as it comes: `O(1)` per event.
- **What if the question is "the level at time `T`" for many `T`?** Sort the events once, store the level after each, and answer each question with a binary search for the last event with time at most `T`.

**Revision card:** sort by `(time, line)`, then 1 pass with 2 helpers. Pour in: add, spill the extra, cut at `C`. Draw out: subtract, stop at 0. 64-bit level and total.

**In a simulation, write the statement's rules as a checklist, give each rule its own small helper, and check that no rule is missing from your code.**
