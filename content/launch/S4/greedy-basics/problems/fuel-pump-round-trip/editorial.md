## Problem

**`n` stations stand on a circle. Station `i` gives `g[i]` kg of gas, and the road from station `i` to the next one uses `c[i]` kg. Starting with an empty tank, find the smallest station from which the full circle can be driven without the tank ever going below 0, or print `-1`.**

```
Input:
6
6 1 3 2 4 2
2 6 1 3 3 2

Output:
3
```

From station 3 the tank after each road is 2, 1, 2, 2, 6 and 1 kg: never below 0, and Salim is back at station 3. Starting at station 1 or 2 fails, so the answer is 3.

## Understand The Problem

Let's not jump to code. First let's make the rules exact, because one word decides a whole test group.

Salim starts at a station `s` with an **empty tank**. He fills `g[s]`, drives the road after `s`, which uses `c[s]`, arrives at `s + 1`, fills `g[s + 1]`, and so on. After station `n` comes station 1. He must drive all `n` roads and arrive back at `s`.

The only rule: **on a road, the tank may not go below 0.** So when he arrives at a station, the tank must be at least 0. Arriving with **exactly 0 is allowed**; he fills up and goes on.

It helps to merge the 2 numbers of a station into 1: `d[i] = g[i] - c[i]`, the change in the tank from arriving at `i` to arriving at the next station. For the example:

```
station:  1   2   3   4   5   6
d[i]:     4  -5   2  -1   1   0
```

From a start `s`, the tank on arrival after each road is a running sum of `d`, starting at `d[s]` and going round the circle. The start works when **every running sum is at least 0**.

The shape of the solution, before we know it:

```
read g, c -> d[i] = g[i] - c[i] -> find the smallest s whose running sums round the circle are all >= 0 -> s or -1
```

### Questions about the input

- How many stations? **From 1 to 2 · 10^5.** With 1 station, the road goes from station 1 back to itself.
- How big are the numbers? **From 0 to 10^9.** A station can give 0, and a road can use 0.
- How big can the tank get? **Up to `n · 10^9 = 2 · 10^14`.** That needs `long long` in C++ and `long` in Java. Even 3 stations of 10^9 spare gas make 3 · 10^9, past a 32-bit `int`.

### Questions about the output

- Can there be no answer? **Yes.** Then print `-1`.
- Can several stations work? **Yes,** for example when every station gives more than its road uses. The statement asks for the **smallest** station number, so the output is unique.
- Is the answer 1-based? **Yes,** stations are numbered from 1.

> **Note:** "May arrive with an empty tank" is the difference between `< 0` and `<= 0` in the code. When a statement says what happens at exactly 0, write it down next to the comparison you will use.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** `g = 6 1 3 2 4 2`, `c = 2 6 1 3 3 2` → `3`.

**Why this example?** Station 1 looks the most attractive, with 4 kg to spare, but it fails. The answer is in the middle, after a failure.

**Example 2:** `g = 1 2 3`, `c = 2 3 2` → `-1`.

**Why this example?** The stations give 6 kg in total and the roads use 7. No order of driving can create gas, so no start works. A solution that forgets this check prints a station here.

**Example 3:** `g = 2 2 2`, `c = 2 2 2` → `1`.

**Why this example?** The tank is exactly 0 at every station. That is allowed, so station 1 works. A solution that treats an empty tank as a failure skips every station.

Let's start from station 1 on Example 1 and try each start by hand, with `d = 4 -5 2 -1 1 0`:

- Start 1: tank 4, then 4 + (-5) = -1. **Fails** on the road after station 2.
- Start 2: tank -5 at once. **Fails** on its first road.
- Start 3: tank 2, 1, 2, 2, then round the circle 2 + 4 = 6, 6 + (-5) = 1. All at least 0. **Works.**

So the answer is 3. That is the brute force in words: try each start, drive round, keep the first that works.

Observations:

- **If the total of all `d` is negative, nothing works.** Driving the full circle adds every `d[i]` exactly once, so the final tank is the total, whatever the start.
- **A failure teaches us about more than 1 start.** Start 1 failed after station 2, and start 2 failed too. Was that a coincidence?
- **A station with a negative `d` can never be a start.** Its first road already empties the tank below 0.

### The tempting wrong greedy

The lesson said: before you trust a greedy, try to break it with a small case. The most natural greedy here is **"start at the richest station"**, the one with the most spare gas `g[i] - c[i]`, so the trip begins with a full cushion. In Example 1 that is station 1, with 4 kg to spare.

**But station 1 fails!** The road after station 2 needs 6 kg, and the tank holds only 4 + 1 = 5. The richest station sits right before the worst road, so its cushion is spent at once. The true answer is station 3, which has only 2 kg to spare.

So the counter-example is Example 1 itself, and a smaller one is `g = 4 1 0 3`, `c = 1 3 2 1`: the spare gas is `3 -2 -2 2`, the richest station is 1, but from 1 the tank goes 3, 1, -1. Only station 4 works: 2, 5, 3, 1. The lesson: what matters is not how much a station gives, but **what comes after it**. A greedy that looks only at one station's own numbers misses that.

Picking "the station with the most gas `g[i]`" fails the same way, and so does "the station before the longest road". Each looks at 1 or 2 stations; the answer depends on the whole circle.

### Brute force

The plain way tries each start in order and drives the full circle:

```
for s = 1 to n:
    tank = 0, ok = true
    for k = 0 to n - 1:
        p = station number s + k, wrapping after n
        tank = tank + g[p] - c[p]
        if tank < 0: ok = false, stop
    if ok: print s, finish
print -1
```

It is clearly correct, and trying starts from 1 upward gives the smallest working one. This is our `brute.py`.

How slow is it? Each start may drive up to `n` roads before failing, so up to `n · n` steps. For `n = 2 · 10^5` that is **4 · 10^10 steps**. Even C++ cannot do that in 1 second. And it is easy to make it slow: if the only good start is near the end and the failures come late, almost every start drives most of the circle.

> **Note:** When a brute force tries many starts and each one fails somewhere, ask what a failure proves about the starts you have not tried yet. Often 1 failure rules out a whole block of starts, and that turns `O(n^2)` into `O(n)`.

### Optimal

Let's look again at the failure in Example 1. From start 1, the tank was 4 on arrival at station 2, and the road after station 2 took it to -1. Start 2 is the same trip **without** the first road. On that first road the tank went from 0 to 4, so dropping it only takes away gas. Start 2 arrives at the bad road with 4 kg less, and fails even harder.

This is the key fact, the **skip rule**:

**If the tank first goes below 0 on the road after station `i` when we start at `s`, then every start `k` with `s < k ≤ i` also fails by that road.**

Why? Starting at `s`, the tank was at least 0 on arrival at every station from `s + 1` to `i`, because `i` was the first failure. In particular it was at least 0 on arrival at `k`: the stations from `s` to `k - 1` added up to something `≥ 0`. Starting at `k` instead throws that part away and drives `k, ..., i` with an empty tank. Its tank after station `i` is the old tank minus that non-negative part, so it is at most the old tank, which was below 0. So start `k` fails too.

So after a failure at `i`, we do not try `s + 1`, `s + 2`, and so on. We jump straight to **`i + 1` with an empty tank**. This is the greedy: keep the current start, never go back to an earlier one, and move it forward only when it is proved to fail.

```
start = 1, tank = 0, total = 0
for i = 1 to n:
    tank = tank + d[i], total = total + d[i]
    if tank < 0: start = i + 1, tank = 0
answer = start if total >= 0, else -1
```

Let's walk Example 1, `d = 4 -5 2 -1 1 0`:

- `i = 1`: tank 4. total 4.
- `i = 2`: tank -1 < 0. Start moves to 3, tank 0. total -1.
- `i = 3`: tank 2. total 1.
- `i = 4`: tank 1. total 0.
- `i = 5`: tank 2. total 1.
- `i = 6`: tank 2. total 1.

The total is 1 ≥ 0, so we print `start = 3`. That matches the hand run.

Example 3, `d = 0 0 0`: the tank is 0, 0, 0. It is never **below** 0, so the start stays 1, and the total is 0. We print 1. If the code reset on `tank <= 0`, the start would move to 2, 3 and then 4, a station that does not exist.

**Why does the last start really work?** The loop only checked the stations from `start` to `n`. What about driving on from `n` round to `start - 1`? Here is a "stays ahead" style argument. Let `P(j)` be the running total `d[1] + ... + d[j]`, with `P(0) = 0`. Each time the start moved, it was because the running total dropped below where that start had begun; so the start always sits right after the **lowest point so far** of `P`. After the last move, the tank never went below 0 again, so `P` never went lower. So `P(start - 1)` is the lowest value of `P` over the whole circle.

Now drive from `start`. On arrival after any station `j ≥ start`, the tank is `P(j) - P(start - 1) ≥ 0`, because `P(start - 1)` is the lowest. After wrapping, at a station `j < start`, the tank is `total + P(j) - P(start - 1)`, and `P(j) - P(start - 1) ≥ 0` again, so the tank is at least `total ≥ 0`. Every arrival is fine. **The start after the lowest point of the running total stays ahead of every other start.**

**Why is it the smallest?** Every start before it was ruled out by the skip rule: each block from an old start to its failure point fails completely. So the greedy's start is the first station that was never ruled out.

**C++: 1 pass with a 64-bit tank.**

```cpp
int start = 1;
long long tank = 0, total = 0;
for (int i = 1; i <= n; i++) {
    long long d = g[i] - c[i];
    total += d;
    tank += d;
    if (tank < 0) {
        start = i + 1;
        tank = 0;
    }
}
cout << (total >= 0 ? start : -1) << "\n";
```

If the reset happens at `i = n`, then `start = n + 1`. That only happens when the total is negative, so we print `-1` and the impossible station is never printed.

**Java: the same with `long`.**

```java
int start = 1;
long tank = 0, total = 0;
for (int i = 1; i <= n; i++) {
    long d = g[i] - c[i];
    total += d;
    tank += d;
    if (tank < 0) {
        start = i + 1;
        tank = 0;
    }
}
System.out.println(total >= 0 ? start : -1);
```

Store `g` and `c` as `long[]`, or at least compute `g[i] - c[i]` in `long`, so that no step happens in 32 bits.

## Writing The Solution

If the skip rule is clear, the code is a few lines. Sanity checks first:

- Are `tank` and `total` 64-bit?
- Is the reset on `tank < 0`, not `tank <= 0`?
- After a reset, is the new start `i + 1` and the tank 0?
- Is the total checked before printing, with `-1` when it is negative?
- Is the printed station 1-based?

[[code-tabs]]

All 5 programs make 1 pass, keeping the tank from the current start and the total over the circle. They move the start only when the tank goes below 0, and print `-1` when the total is negative. C, C++ and Java use 64-bit integers; JavaScript numbers are exact up to 2^53, far above 2 · 10^14. Java reads with the `In` reader because 4 · 10^5 numbers through `Scanner` would be slow.

## Testing / Reflection

Let's run the code on Example 1 and watch the start jump.

[[visual:cng-dry-run]]

The tank goes 4, then -1 after station 2, so the start jumps from 1 straight to 3. From there the tank stays at 2, 1, 2 and 2, and the total ends at 1. Station 3 is printed.

**Time complexity:** O(n). 1 pass, 2 additions and 1 comparison per station. For `n = 2 · 10^5` that is about 2 · 10^5 steps, against up to 4 · 10^10 for the brute force.

**Space complexity:** O(n) to store `g` and `c`. You could even read them pair by pair and keep only `tank`, `total` and `start`, but `g` and `c` come on separate lines, so storing them is simpler.

Interesting observations:

- **The total decides "possible or not".** The start decides only where.
- **1 failure rules out a whole block of starts.** That is why the start only moves forward.
- **The answer is the station right after the lowest point of the running total.** That is the same as the greedy's last start.
- **0 is fine, below 0 is not.** The comparison is `<`, exactly as the statement says.

How we tested it:

- The brute force, trying every start, checked every small test.
- Example 1 and tests like `4 1 0 3` / `1 3 2 1` make the richest station fail.
- Tests where the stations give exactly what the roads use, or where the tank is 0 at many stations, catch a reset on `<= 0`.
- Tests that are 1 kg short in total catch a missing total check.
- Tests where the tank climbs to 5 · 10^9 or more catch a 32-bit tank.
- Tests whose answer is the last station, or near it, check the end of the loop.

Common mistakes:

- Starting at the station with the most spare gas.
- Keeping the tank in an `int`.
- Resetting when the tank is exactly 0.
- Printing the start without checking the total.
- Driving only from `start` to `n` and worrying that the wrap is unchecked. It is safe, by the lowest-point argument.

Related problems in this chapter: `stepping-stones-reach-end` (one running number that tells you when you are stuck), `most-balanced-slices` (a running balance whose zeros are the answer), and `chai-stall-change` (another walk where you must keep a running stock and notice the first failure).

Interview follow-ups:

- **What if the tank has a capacity limit?** Then the skip rule can break, because gas above the limit is lost on filling, so a later start may do better than the proof allows. You must simulate the candidates more carefully.
- **What if Salim may drive in either direction?** Run the same pass on the reversed circle too, with the roads shifted by 1, and take the smaller answer.
- **What if you need every working start, not only the smallest?** They are exactly the stations `s` where `P(s - 1)` equals the lowest value of `P`, when the total is at least 0. Find the minimum and list them.
- **What if he starts with `t` kg already in the tank?** Then a start works when every running sum is at least `-t`. Track the minimum running sum from each candidate the same way.
- **What if you must answer many questions "can I start at station `s`?"** Precompute `P` and a prefix minimum and suffix minimum, then each answer is O(1).

**Revision card:** `tank += g[i] - c[i]`; if `tank < 0`: `start = i + 1`, `tank = 0`; print `start` if the total is at least 0, else `-1`. O(n), 64-bit. Proof: a failure at `i` rules out every start up to `i`, and the last start sits after the lowest point of the running total.

**A greedy that only ever moves forward is safe when each failure proves that every skipped choice would fail too: here 1 empty road rules out a whole block of starts, and the richest station is just a tempting trap.**
