## Problem

**A machine turns a `w`-digit number `x` into the middle `w` digits of `x · x` (written with `2w` digits). For each start number, print the first step `s` at which the machine shows a number it has shown before, and the length `L` of the loop it is then stuck in.**

```
Input:
4 1
1713

Output:
6 4
```

From 1713 the machine shows 1713, 9343, 2916, 5030, 3009, 540 at steps 0 to 5, and 2916 again at step 6. 2916 was first shown at step 2, so the answer is `s = 6` and `L = 6 - 2 = 4`.

## Understand The Problem

There are 2 separate jobs here: making 1 step of the machine correctly, and noticing the first repeat. Let's take them one at a time.

**1 step of the machine.** With `w = 4`, take `x = 3009`:

- the square is `3009 · 3009 = 9054081`, only 7 digits;
- written with `2w = 8` digits it is `09054081`;
- drop the first 2 and the last 2 digits: `0540`, which is the number 540.

The same rule with `w = 8` and `x = 12345678`: the square is `152415765279684`, 15 digits, written with 16 as `0152415765279684`. Dropping 4 digits at each end leaves `41576527`. With `w = 2` and `x = 7`: `49` is written `0049`, and the middle 2 digits are `04`, the number 4.

The zeros in front matter. Without them, the "middle 4 digits" of `9054081` would be something like `0540` or `5408` depending on how you round, and the machine would go somewhere else.

**The path of the machine.** Each number decides the next one. So the moment a number comes back, the machine will repeat everything it did after the first time. The path looks like the letter ρ (rho): a **tail** that is walked once, then a **loop** walked for ever.

Sample 1 as a table:

| step | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|---|
| number | 1713 | 9343 | 2916 | 5030 | 3009 | 540 | 2916 |

The tail is `1713, 9343` (2 numbers), the loop is `2916, 5030, 3009, 540` (4 numbers). The first repeat is at step `s = 6`, and it repeats the number of step `r = 2`. So:

- `s` = the first step whose number was already shown = tail length + loop length = `2 + 4 = 6`;
- `r` = the step where the loop starts = tail length = `2`;
- `L` = `s - r` = loop length = `4`.

> **Note:** For any process where the next state depends only on the current one, "the first repeat" and "the loop" are the same event seen from 2 sides. Record **when** you first saw each state, and the first repeat tells you both the tail and the loop in 1 subtraction.

The shape of the solution, before we know it:

```
read w and q -> for each start: walk the machine, remembering the step of every number seen -> at the first number already remembered at step r, print "s s-r"
```

### Questions about the input

- What is `w`? **2, 4, 6 or 8,** always even, so "the middle `w` digits" of a `2w`-digit square is well defined: drop `w / 2` digits at each end.
- How many starts? **From 1 to 100.**
- How big is a start? **From 0 to `10^w - 1`.** It may have fewer than `w` digits, like 540 for `w = 4`; it is treated as if it had zeros in front.
- Can 2 starts be the same? **Yes.** Each is answered on its own.

### Questions about the output

- How many lines? **1 per start, `q` lines,** each with `s` and `L`.
- Can `s` be 1? **Yes,** for a number that maps to itself, like 0 or 3792 with `w = 4`. Then `L = 1` too.
- How big can `s` get? At most `10^w`, because there are only `10^w` different numbers. In practice it is much smaller: with `w = 8` the longest path we found has 16828 steps.
- What type do we need? The numbers themselves are below `10^8`, but the square `x · x` reaches almost `10^16`. **The square needs 64 bits:** `long long` in C++, `long` in Java. In an `int` it wraps around for any `x` above 46340.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work some examples by hand first.

**Example 1:** Sample 1, `w = 4`, start 1713 → `6 4`.

**Why this example?** It has a tail of 2 steps before the loop, so `s` and `L` are different. It also passes through 540, whose square `291600` needs 2 zeros in front, and through 3009, whose square needs 1.

**Example 2:** `w = 4`, start 3792 → `1 1`.

**Why this example?** `3792 · 3792 = 14379264`, and the middle 4 digits are 3792 again. The machine is stuck at once: the smallest possible answer. It checks that step 0 is remembered before the first move.

**Example 3:** `w = 4`, start 2100 → `4 4`.

**Why this example?** 2100 goes to 4100, 8100, 6100 and back to 2100. The start is already on its loop, so there is no tail: `r = 0` and `s = L = 4`. A program that only waits for "the start to come back" works here, which is exactly why it is dangerous.

**Example 4:** `w = 2`, start 42 → `15 1`.

**Why this example?** It has a long tail, 14 numbers, and then falls into 0, which maps to itself. A program that waits for 42 to come back runs for ever, because 42 never comes back.

Let's run Example 1 from step 0, writing every square with 8 digits.

- Step 0: the start, **1713**.
- `1713 · 1713 = 2934369` → `02934369` → middle `9343`. Step 1: **9343**.
- `9343 · 9343 = 87291649` → middle `2916`. Step 2: **2916**.
- `2916 · 2916 = 8503056` → `08503056` → middle `5030`. Step 3: **5030**.
- `5030 · 5030 = 25300900` → middle `3009`. Step 4: **3009**.
- `3009 · 3009 = 9054081` → `09054081` → middle `0540`. Step 5: **540**.
- `540 · 540 = 291600` → `00291600` → middle `2916`. Step 6: **2916**, which we saw at step 2.

Answer: `s = 6`, `L = 6 - 2 = 4`.

Observations:

- **The machine has no memory and no randomness.** The next number depends only on the current one, so a repeated number means a repeated future.
- **The first repeat must be a loop number.** The tail numbers are never seen twice; the first number seen twice is where the tail meets the loop, at step `r`.
- **To get `L` we need `r`, not just "seen before".** A set answers "have I seen this?", but `L` needs "when did I see it?". So we store a step with each number: a map.
- **Middle digits are arithmetic, not text.** Dropping the last `w / 2` digits is integer division by `10^(w / 2)`. Keeping the last `w` of what is left is `% 10^w`. The zeros in front take care of themselves: a short square simply has a smaller quotient.

Check the formula on `540` with `w = 4`: `291600 / 100 = 2916`, and `2916 % 10000 = 2916`. Right. On `1713`: `2934369 / 100 = 29343`, and `29343 % 10000 = 9343`. Right.

**A wrong turn first.** The machine loops, so a natural first idea is "run it until the start number comes back, and count the steps". On Example 3 that works: 2100 comes back after 4 steps. On Example 1 it never stops: 1713 is on the tail, and the machine never shows it again. **But this never finishes!** The program runs until the time limit. **Lesson: a loop does not have to pass through the start. Wait for *any* number to come back, not for the start.**

**A second wrong turn.** Someone fixes that with a set: stop at the first number already in the set, print the step count `s`, and print `s` again as the loop length. On Example 1 that prints `6 6`. **But this gives the wrong answer!** The loop is 2916, 5030, 3009, 540, only 4 numbers; the other 2 steps were the tail. **Lesson: steps until the repeat = tail + loop. To split them you must know when the repeated number was first seen.**

**A third wrong turn.** Treat the square as text: `str(x * x)`, then cut out the middle `w` characters. For `x = 540` the string is `"291600"`, 6 characters, and its "middle 4" is `"9160"`. **But this gives the wrong answer!** The rule writes the square with `2w = 8` digits, `"00291600"`, whose middle is `"2916"`. **Lesson: when a rule talks about digit positions, either pad to the full width first, or use division and remainder, which never lose the zeros.**

### Brute force

Keep the numbers shown so far in a list, in order. After each step, search the list.

```
for each start x:
    shown = empty list
    while x is not in shown:
        append x to shown
        x = x * x / 10^(w/2) % 10^w
    r = position of x in shown
    print len(shown), len(shown) - r
```

It is clearly correct: the list holds exactly the numbers of steps `0..s-1`, the loop stops at the first number already among them, and its position is `r`.

How slow is it? Searching a list of length `i` costs up to `i` comparisons, so a start with `s` steps costs about `s^2 / 2`. With `w = 8` a path can be about 16000 steps long: about `1.3 · 10^8` comparisons for 1 start. Our largest tests have 100 such starts, about `10^10` comparisons, and the C++ version runs for more than 5 seconds against a 1 second limit. For `w = 2` or `w = 4` the paths are short (at most about 111 steps for `w = 4`), and the brute force is fine.

Where is the waste? Every search walks over numbers we already know are different from each other. We only need "is this number in the collection, and at which step?", which a hash map answers in O(1).

### Optimal

**Remember the first step of every number in a hash map.**

```
for each start x:
    first = empty map          # number -> step at which it was first shown
    step = 0
    while x is not a key of first:
        first[x] = step
        x = x * x / 10^(w/2) % 10^w
        step += 1
    print step, step - first[x]
```

When the loop ends, `x` is the number shown at step `step`, and `first[x]` is the earlier step `r` that showed it. So `s = step` and `L = step - first[x]`.

Let's walk Example 1 with the map:

| step | number shown | in `first` already? | `first` after the step |
|---|---|---|---|
| 0 | 1713 | no | {1713: 0} |
| 1 | 9343 | no | + {9343: 1} |
| 2 | 2916 | no | + {2916: 2} |
| 3 | 5030 | no | + {5030: 3} |
| 4 | 3009 | no | + {3009: 4} |
| 5 | 540 | no | + {540: 5} |
| 6 | 2916 | **yes, at step 2** | stop: print `6 4` |

And Example 3, start 2100: `first` gets 2100 at step 0, 4100 at 1, 8100 at 2, 6100 at 3, and at step 4 the machine shows 2100, already at step 0. Print `4 4`: `r = 0`, no tail.

Example 2, start 3792: `first` gets 3792 at step 0; the next number is 3792, already in the map at step 0. Print `1 1`.

Example 4, start 42 with `w = 2`, where the step is `x * x / 10 % 100`: the path is 42, 76, 77, 92, 46, 11, 12, 14, 19, 36, 29, 84, 5, 2, 0, and then 0 again. 0 was first shown at step 14 and comes back at step 15. Print `15 1`. Note how `5 · 5 = 25` becomes `25 / 10 % 100 = 2`: the square `0025` has middle `02`.

**2 starts, 1 loop.** Start 1226 with `w = 4`: the machine shows 1226, 5030, 3009, 540, 2916, and then 5030 again. So `s = 5`, `r = 1` and `L = 4`. It is the same loop as in Example 1, entered at a different number: from 1713 the machine joins the loop at 2916, from 1226 it joins at 5030. The loop length is the same, but `s` and `r` belong to the start. That is why the map must start empty for every start: the step numbers stored for 1713 mean nothing for 1226.

**How small can loops be?** For `w = 2`, every loop has length 1 or 2: the fixed points like 0, 10, 50 and 60, and the pair 24, 57 (`24 · 24 = 576`, written `0576`, middle `57`; `57 · 57 = 3249`, middle `24`). For `w = 4` there are fixed points like 3792 and loops of 4 like 2100, 4100, 8100, 6100. For `w = 6` and `w = 8` loops of 20, 100 and more appear, and the tails get long. Our tests cover each kind.

**C++.**

```cpp
long long half = 1;
for (int d = 0; d < w / 2; d++) half *= 10;
long long size = half * half;               // 10^w
// for each start x:
unordered_map<long long, int> first;        // number -> step at which it was first shown
int step = 0;
while (!first.count(x)) {
    first[x] = step;
    x = x * x / half % size;                // x * x < 10^16 fits in long long
    step++;
}
int loop = step - first[x];                 // print step and loop
```

We compute `10^(w/2)` with a small loop of multiplications rather than `pow`, because `pow` works with floating point numbers, and its result may be a hair below the true power and turn into the wrong integer.

**Java.**

```java
long half = 1;
for (int d = 0; d < w / 2; d++) half *= 10;
long size = half * half;                    // 10^w
// for each start x:
HashMap<Long, Integer> first = new HashMap<>();   // number -> step at which it was first shown
int step = 0;
while (!first.containsKey(x)) {
    first.put(x, step);
    x = x * x / half % size;                // x * x < 10^16 fits in long
    step++;
}
int loop = step - first.get(x);             // print step and loop
```

`x` is a `long` here, read with `nextLong()`. If it were an `int`, `x * x` would be computed in 32 bits and wrap around for `w = 6` and `w = 8`, and nothing would warn you.

**Why is it correct?** At the top of the `while` loop, the map holds exactly the numbers of steps `0` to `step - 1`, each with its first step, and none of them twice (we stop at the first repeat). The loop stops at the first `step` whose number is already in the map, which is the definition of `s`. The map gives the earlier step `r`, and there is only 1 because no number was stored twice. From step `r` on the machine repeats the steps `r..s-1` for ever, so the loop length is `s - r`.

**Could a set be enough?** A set finds `s`, but not `r`. You could then walk the machine again from the start until you meet the repeated number, counting steps: that gives `r` in another O(s). It works, but the map does it in 1 pass. This is the "first-seen map" pattern from the lesson: a set says *whether*, a map says *when*.

**What about Floyd's tortoise and hare?** Run 2 copies of the machine, 1 step and 2 steps at a time, until they meet; then 2 more walks find `r` and `L`. It uses O(1) memory instead of O(s). It is a fine follow-up, but harder to get right, and with `s` at most a few tens of thousands, the memory of a map is no problem.

**Complexity boxes.** The list search is O(s^2) per start. Sorting cannot help, because we must stop at the first repeat in time order. The map makes each step O(1), so a start costs O(s), and the whole input O(q · s), about `1.7 · 10^6` map operations at most. We cannot do better than O(s) per start while simulating, since we must at least make the `s` steps.

## Writing The Solution

Checks before you trust the code:

- Is step 0, the start itself, stored before the first move?
- Is the next number `x * x / 10^(w/2) % 10^w`, and is `x * x` computed in 64 bits?
- Is `10^(w/2)` computed with integers, not with `pow`?
- Do you stop at the first number already in the map, any number, not just the start?
- Is `L = s - first[x]`, not `s`?
- Is the map emptied (or made new) for every start?

**About the input size.** At most 100 starts of up to 8 digits: under 1 KB. Input speed does not matter here; the work is in the up to `1.7 · 10^6` steps. Building the output in 1 string and printing once is still a good habit.

**About the time limit.** The worst input is 100 starts that all have very long paths. Each step does 1 multiplication, 1 division, 1 remainder, 1 lookup and 1 insert, so 100 starts of about 16800 steps cost under `2 · 10^6` such steps. That is a few milliseconds in C++ and well under a second even in Python.

**About the map size.** With `w = 8` a single start can store about 16800 numbers. A new `unordered_map` or `HashMap` per start is fine. In C++, `first.reserve(1 << 15)` would avoid some rehashing, but it is not needed for the time limit.

**Check the step function on its own first.** Most bugs in this problem are in 1 line, the step. Before you write the loop, print the next number for a few starts and compare with a hand calculation: `1713 → 9343`, `540 → 2916` and `3009 → 540` for `w = 4`, `7 → 4` for `w = 2`, and `12345678 → 41576527` for `w = 8`. These 5 checks cover a long square, a square that needs 2 zeros in front, a result that itself has a zero in front, the smallest width and the largest width. If all 5 agree, the rest of the program is a plain map loop.

**Stress test it.** Compare with the list brute force on random starts for `w = 2`, `4` and `6`, where paths are short. Include starts that are already on their loop (no tail) and starts 1 step before the loop, because those are where `s` and `L` differ by the least. Then run 1 test with `w = 8` and large starts to make sure the square does not overflow.

[[code-tabs]]

The C++ and Java programs follow the same steps. The C version has no built-in map, so it keeps a fixed open-addressing table of `2^17` slots. Instead of clearing it for every start, each slot also stores the number of the start that wrote it; a slot written by an older start counts as empty. The JavaScript version keeps the numbers as plain `Number`s, which hold every value below `10^8` exactly, but `x * x` can pass `2^53`, so it squares with `BigInt` and converts back.

## Testing / Reflection

Let's run the code on Sample 1 and watch the map fill until a number comes back.

[[visual:middle-square-dry-run]]

The map gets 1713, 9343, 2916, 5030, 3009 and 540 at steps 0 to 5. At step 6 the machine shows 2916, stored at step 2, so the answer is `6 4`.

**Time complexity:** O(s) per start with a hash map, so O(q · s) in all: at most about `1.7 · 10^6` map operations for 100 starts of the longest kind, against about `10^10` comparisons for the list search.

**Space complexity:** O(s) for the map of 1 start; it is thrown away before the next start.

Interesting observations:

- **Any process with a finite number of states and a fixed rule ends in a loop.** The pigeonhole principle promises a repeat within (number of states + 1) steps.
- **The path is a ρ: tail, then loop.** The first repeated state is where they meet.
- **A set answers "seen?", a map answers "seen when?".** The second question is what turns "there is a loop" into "the loop has length `L`".
- **Digit surgery is cheaper with arithmetic.** `/ 10^k` drops the last `k` digits and `% 10^k` keeps them; zeros in front are automatic.
- **The answer for a start depends on the start, the loop does not.** Different starts share loops but have their own tails, so `s` and `r` are per start while `L` is a property of the loop.
- **The middle-square idea is a famous early random number generator.** Our tests show why it was dropped: many starts fall into 0 or into short loops quickly.

How we tested it:

- The list brute force checked every small test.
- Starts with a tail of 1 to 3 steps, and Sample 1, catch printing `s` as the loop length.
- Sample 1 (through 540 and 3009) and many random starts catch a square cut as text without zeros in front.
- Tests with `w = 6` and `w = 8` and large starts catch `x * x` in 32 bits.
- Fixed points (0, 3792), a loop of 2 (24 and 57 for `w = 2`) and starts on a loop of 100 for `w = 8` check the case without a tail.
- The same start 3 times checks that the map is fresh for every start.
- 100 starts with paths of about 14000 to 16800 steps make the O(s^2) list search run for seconds.

Common mistakes:

- Waiting for the start to come back.
- Printing `s` as the loop length.
- Cutting the square as a string without padding to `2w` digits.
- Squaring in `int`, or computing `10^(w/2)` with `pow`.
- Reusing the map from the previous start.
- Searching a list instead of a hash map.

Related problems in this chapter: `first-revisit-on-walk` (the first time a walker stands on a cell already visited, the same "first repeat" idea with a 2D state), `distinct-cells-on-walk` (count the different states) and `longest-consecutive-roll-numbers` (a set of numbers answering "is it there?").

Interview follow-ups:

- **What if memory is very tight?** Use Floyd's tortoise and hare: O(1) memory, still O(s) time.
- **What if there are `10^5` starts with the same `w`?** Paths merge: once a start reaches a number whose answer is known, you can stop. Store for each number its tail length and loop length, and fill them along each new path, which makes the total work about the number of different numbers ever visited.
- **What if you must print the loop itself, not just its length?** Walk the machine from the repeated number until it comes back, printing as you go: `L` more steps.
- **What if the rule is "sum of the squares of the digits"?** The same map works for any rule. That rule makes short paths, because the value quickly drops below a few hundred.
- **What if `w` could be odd?** Then "the middle `w` digits" of a `2w`-digit square is still well defined (drop `w / 2` rounded down from 1 end and rounded up from the other), but you must agree which end loses the extra digit. The formula changes to `x * x / 10^(drop at the end) % 10^w`, and the rest is the same.
- **How many starts fall into 0?** Count them by marking, for each number, where its path ends, and reusing those marks across starts.

**Revision card:** next = `x * x / 10^(w/2) % 10^w` in 64 bits; `first[number] = step`; stop at the first number already in the map; `s = step`, `L = step - first[x]`; O(s) per start; never wait for the start, never print `s` as `L`.

**When a process repeats, a map from state to the step you first saw it turns the first repeat into both answers at once: how long until it repeats, and how long the loop is.**
