## Problem

**For each of `t` heats, remove every runner whose time equals the smallest time of the heat. Print the largest time minus the smallest time among the runners who are left, or -1 if nobody is left.**

```
Input:
3
5
52 48 61 48 55
4
70 66 70 74
3
90 80 85

Output:
9
4
5
```

In heat 1 the best time is 48, and 2 runners have it, so both leave. The times 52, 61 and 55 stay, and `61 - 52 = 9`. In heat 2 the runner with 66 leaves, and 70, 70 and 74 stay: `74 - 70 = 4`. In heat 3 the runner with 80 leaves, and `90 - 85 = 5`.

## Understand The Problem

In our own words: in every heat, the gold medal goes to everyone who shares the best time, and they all leave the track. We look at the runners who are still there. Among them, we want the slowest time minus the fastest time. If nobody is still there, we print -1.

The phrases that matter:

- **"Every runner with the smallest time"** and **"if 2 runners share the best time, both leave"**. We remove a value, not a position. If the best time appears 3 times, all 3 runners go.
- **"If exactly 1 runner stayed, the chasing gap is 0."** 1 time minus itself is 0. This is not a special case at all, but the statement spells it out so that we do not invent one.
- **"If nobody stayed, the gap does not exist"** and **"or -1 if no such runner exists"**. This happens in 2 ways: a heat with 1 runner, and a heat where every runner has the same time. The second way is easy to forget.
- **"`1 ≤ a_i ≤ 10^9`"**. A gap is at most `10^9 - 1`, which fits in a 32-bit `int`. There is no overflow here; the danger is somewhere else.
- **"the sum of `n` is at most `2 · 10^5`"**. We may pass over each heat a few times, but we may not compare every pair of runners.

Notice what the statement does **not** ask. It does not ask for the gap between the winner and the second runner, and it does not ask for the gap of the whole heat. Both are tempting misreadings, and each one gives a different number on sample 1: the whole heat gives `61 - 48 = 13`, the winner-to-second gap gives `52 - 48 = 4`. The answer is 9.

### The clue in the statement

There is no topic tag, but 2 words tell us what to compute: **"largest"** and **"smallest"**. A question about the largest and the smallest value of a group, where the order of the runners does not matter, is a min/max scan. We do not need to sort, and we do not need to store anything except a few numbers.

The other clue is a sentence about nothing: **"If nobody stayed"**. When a statement describes what to print for an empty group, it is telling you that empty groups appear in the tests. And when the empty group comes from a filter, like "remove every runner with the best time", the filter can remove everybody. That sentence is the warning for this problem's trap.

> **Note:** When a statement says what to print if a set is empty, find every way the set can become empty: not just `n = 1`, but also "all values equal" and any other filter that can remove everything.

## Coming Up With The Solution

We work out small heats by hand. Each one is chosen to show 1 rule.

**Example 1:** `52 48 61 48 55`.

**Why this example?** The best time appears twice. If we only remove 1 runner with 48, the other 48 stays, and the gap becomes `61 - 48 = 13`. The statement says both leave, so the stayers are 52, 61 and 55, and the answer is 9. This example fixes the rule: **remove the value, every copy of it**.

**Example 2:** `40 45`.

**Why this example?** It is the smallest heat with an answer. 40 leaves, 45 stays alone, and the gap of 1 runner is `45 - 45 = 0`. A correct min/max scan gives 0 here with no extra code: the smallest and the largest stayer are the same runner.

**Example 3:** `7`, a heat with 1 runner.

**Why this example?** This is the lone runner of the title. The runner has the best time, because there is nobody else. The runner leaves, and nobody stays. The answer is -1.

**Example 4:** `50 50 50 50`.

**Why this example?** It has 4 runners, so a check like "if `n == 1` print -1" does not fire. But every runner shares the best time, so every runner leaves, and nobody stays again. The answer is -1. This is the case that the "lone runner" thinking misses: an empty group with `n = 4`.

**Example 5:** `9 9 9 9 10`.

**Why this example?** It is the opposite corner: 4 runners leave and exactly 1 stays. The answer is 0, not -1. A program that says "-1 when most times are equal" or "-1 when fewer than 2 stay" fails here.

**Example 6:** `12 7 7 20 7 15`, walked step by step.

**Why this example?** The best time 7 sits in the middle, 3 times, between stayers. We want to see the scan keep `lo`, `hi` and `left` correct while it jumps over runners who leave. Pass 1 finds `best = 7`. Pass 2 starts with `left = 0`.

- `12`: not 7, and `left` is 0, so `lo = 12`, `hi = 12`, `left = 1`.
- `7`: equal to `best`, skipped.
- `7`: skipped.
- `20`: larger than `hi`, so `hi = 20`, `left = 2`.
- `7`: skipped.
- `15`: neither smaller than 12 nor larger than 20, so only `left = 3`.

The answer is `20 - 12 = 8`. The 3 runners with 7 never touched `lo` or `hi`, wherever they stood in the line.

So the plan is:

```
best = smallest time of the heat
stayers = every time that is not equal to best
if stayers is empty: print -1
else: print max(stayers) - min(stayers)
```

### Brute force

The simplest correct way is to sort. After sorting, all copies of the best time stand at the front, side by side. We skip that whole first group, and what remains is the stayers, still sorted. Their largest time is the last one, and their smallest time is the first one after the skipped group.

```
sort a
k = 0
while k < n and a[k] == a[0]: k = k + 1
if k == n: print -1
else: print a[n - 1] - a[k]
```

The loop on `k` is the important line: it skips the whole group of equal best times, not just `a[0]`. Sorting costs `O(n log n)`. That is fast enough for these limits, so the "brute force" here is not slow at all. It is simply a second method that is easy to trust, and we use it to check the main solution.

### Optimal

We do not need the full order of the stayers. We need only 3 facts about them: how many there are, the smallest one and the largest one. So 2 passes are enough.

1. Pass 1: find `best`, the smallest time.
2. Pass 2: for every time `x` with `x != best`, add 1 to `left`, and update `lo` and `hi`.
3. If `left == 0`, print -1. Otherwise print `hi - lo`.

Why is this correct? Pass 2 visits exactly the stayers, because a runner stays exactly when the time is not `best`. Over the stayers, `lo` and `hi` are the smallest and the largest value seen, so they are the minimum and the maximum of the stayers. And `left == 0` happens exactly when every time equals `best`, which covers `n = 1` and the all-equal heat in 1 test.

**How do we start `lo` and `hi`?** There are 2 common ways.

- Start them with **sentinels**: `lo = 2 · 10^9`, larger than any time, and `hi = 0`, smaller than any time. Then the first stayer is always smaller than `lo` and larger than `hi`, and both get replaced.
- Start them with **the first stayer**: as in our code, update when `left == 0` or when the new value is better. Then `lo` and `hi` never hold a made-up value once a stayer exists.

Both work, as long as we check `left` before printing. The trouble starts when we forget the check.

**The tempting wrong turn.** In C++ you write the sentinel version and print `hi - lo` directly, since "there is always somebody left". You run both samples. Every heat in the samples has at least 1 stayer, so both pass. **But this gives the wrong answer!** On the heat `7` nobody stays, so `lo` is still `2000000000` and `hi` is still 0, and the program prints `0 - 2000000000 = -2000000000`. On `50 50 50 50` it prints the same number. The correct answer for both is -1.

A slightly better attempt adds `if (n == 1) print -1`. That fixes Example 3 and still fails Example 4: 4 equal times are not caught by `n == 1`, the sentinels leak out again, and in Java with `lo = Integer.MAX_VALUE` the program prints `-2147483647`. The question to ask is not "is `n` small?" but "**is anybody left?**". Counting the stayers answers it directly, for every way the group can become empty.

> **Note:** A sentinel is a promise that it will be replaced. Before you print anything built from a sentinel, check that the promise was kept: count the values you used.

A third wrong turn is about the word "every". Sort and drop `a[0]` only: on `52 48 61 48 55` the second 48 stays, and the program prints 13. This one fails sample 1 at once, which is lucky. The 2 sentinel bugs are worse, because they pass every sample.

## Writing The Solution

A checklist from the statement, before typing:

- Do we remove **every** runner with the best time?
- Do we count how many runners stay?
- Do we print -1 when that count is 0, for `n = 1` and for all-equal heats alike?
- Do we print 0 when exactly 1 runner stays, without a special case?
- Is the output 1 line per heat?

C++ reads with `cin` after `ios::sync_with_stdio(false)` and finds `best` with `min_element`. Java reads with a small byte reader, since there can be `2 · 10^5` numbers, and finds `best` with `Arrays.stream(a).min()`. All versions build the output in 1 string and print it once.

[[code-tabs]]

**C++ and Java details.** The times fit in `int`, and so does every gap. But look at what happens with sentinels at the extremes of `int`. If you start `lo = INT_MAX` and `hi = INT_MIN` and print `hi - lo` for an empty group, the subtraction itself overflows in C++, which is undefined behaviour, and in Java it wraps around to a small positive number like 1. So the bug does not even print a clearly wrong negative number; it can print something that looks like a real answer. That is 1 more reason to check `left` first and never compute with a sentinel that was not replaced.

In every version, `lo` and `hi` start at 0, but they are only read after `left > 0` is checked, and the first stayer always overwrites both. So the start value can never reach the output, whatever it is.

## Testing / Reflection

Let us watch the code on sample 1.

[[visual:lone-runner-dry-run]]

In heat 1 the best time is 48, and the 3 stayers 52, 61 and 55 move `lo` and `hi` to 52 and 61: the answer is 9. In heat 2 the best time is 66, the stayers are 70, 70 and 74, and the answer is 4. In heat 3 the stayers are 90 and 85, and the answer is 5.

Both samples have at least 1 stayer in every heat, so they cannot catch the trap. We add our own heats:

- `7`: a lone runner. Expected -1. The sentinel program prints `-2000000000`.
- `5 5`: 2 runners, both with the best time. Expected -1. A check for `n == 1` does not see this.
- `50 50 50 50`: the same with 4 runners.
- `9 9 9 9 10`: 1 stayer. Expected 0.
- `8 3 8 8`: 3 stayers, all equal. Expected 0.
- `1 1000000000 2`: the extreme times. Expected `999999998`.
- `10^4` heats of 1 runner each: every line must be -1.

Then a stress test: the brute force against our solution, on many small heats with times from 1 to 6. With only 6 different times, equal times are everywhere, and heats where everybody leaves appear in almost every file.

```
for i in $(seq 1 300); do
  echo "$i 50 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  ./sol < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; break; }
done
```

All 300 rounds matched. With the sentinel program as `./sol`, the loop stopped on the first seed, on the heat `4 4`: 2 runners, both with the best time.

**Time complexity:** O(n) per heat, O(sum of `n`) in total. Reading the input is most of the cost.

**Space complexity:** O(n) for the times of 1 heat. It could even be O(1) with 2 readings of the input, but storing 1 heat is simpler and cheap.

Interesting observations:

- **"Remove the best" removes a value, not a position.** That 1 word, "every", is the difference between 9 and 13 in sample 1.
- **Counting is the honest check for an empty group.** "`n == 1`", "first and last equal after sorting" and "`hi < lo`" all try to guess emptiness from something else. `left == 0` asks the question directly.
- **1 stayer needs no special case.** If the scan is right, `hi - lo` is 0 by itself.
- **The answer -1 is part of the output, not an error.** Many beginners treat "nobody is left" as a situation that cannot really happen. In contest tests it is often the most common hidden case, because it is cheap to generate and catches many programs.

Common mistakes:

- Removing only 1 runner with the best time.
- Printing `hi - lo` when nobody stayed, so the sentinels reach the output.
- Checking `n == 1` and forgetting heats where all times are equal.
- Answering the gap of the whole heat, or the gap between the winner and the second runner.

The trap this problem trains: **the `n = 1` / all-equal / empty edge case.** A filter like "remove every runner with the best time" can leave an empty group, both when `n = 1` and when every value is the same. Code that assumes "there is always somebody left" prints numbers built from sentinels, like -2000000000, and passes samples that happen to have a stayer in every heat. Before every submit, ask: can the group I compute over be empty? Try `n = 1` and "all values equal" by hand, and make the code count the values it uses.

> **Note:** For every min/max problem, test 3 tiny inputs before submitting: 1 value, 2 equal values, and 2 different values. They take 1 minute and catch most edge-case bugs.

Related problems: `matching-sock-pairs` in this chapter (another one-pass count over a list, where the trap is a total past the `int` range instead) and `min-max-gap-fix` in the chapter on Codeforces 800 families (a min/max gap where `n` small is also a trap).

Interview follow-ups:

- **What if the 3 best distinct times all get medals (gold, silver, bronze) and leave?** Find the 3 smallest distinct values, remove every runner with any of them, and run the same scan. Now the group is empty whenever there are at most 3 distinct times.
- **What if we must print the chasing gap after each runner finishes, in order?** Keep the best time and the `lo`, `hi` and `left` of the others as the runners arrive. A time equal to the best changes nothing. A larger time joins the stayers. A new, smaller best time sends the old best runners back to the track: the old best becomes the new `lo`, because it is smaller than every stayer, and `hi` only changes if the stayers were empty before.
- **What if times can be equal and the coach wants the number of stayers who have the smallest stayer time?** Keep a count next to `lo`: reset it to 1 when `lo` gets smaller, add 1 when `x == lo`.

- **What if the slowest runners must also leave, so only the middle of the heat stays?** Remove every copy of the smallest and of the largest time. Now the group is empty whenever the heat has at most 2 different times, so `5 9 5 9` gives -1 as well. The same counter `left` catches all of these cases.

**Before you print a gap, ask "is anybody left?": count the values you kept, and let `n = 1` and the all-equal case answer -1 through that 1 check.**
