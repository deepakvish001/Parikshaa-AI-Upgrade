## Problem

**Given the loads `w[1..n]` of a train of wagons, all positive, detach wagons only from the 2 ends so that the detached loads add up to exactly `x`. Print the fewest wagons to detach, or `-1` if no choice works.**

```
Input:
7 6
2 1 5 1 1 3 2

Output:
3
```

Detach the last 3 wagons: `2 + 3 + 1 = 6`. The 4 wagons left in the middle, `2 1 5 1`, are never touched. No choice of 1 or 2 end wagons adds up to 6, so 3 is the fewest.

## Understand The Problem

Let's not jump to code. The moves look like a game with choices at every step (front or back?), and that makes it feel hard. Let's first see what the moves really decide.

- **The train:** `n` wagons in a row, each with a positive load `w[i]`.
- **A move:** detach the current first wagon or the current last wagon. Its load comes off `x`.
- **The goal:** `x` must become **exactly 0**. Going below 0 is a failure, not a success.
- **The answer:** the fewest moves, or `-1` when it cannot be done.

Here is the key fact, and it is worth saying slowly. **The order of the moves does not matter.** If you detach 2 wagons from the front and 3 from the back, it makes no difference whether you take front, back, back, front, back or any other order: the same 5 wagons leave. So a plan is just 2 numbers, `a` wagons from the front and `b` from the back, with `a + b ≤ n`. The cost is `a + b`.

> **Note:** When a problem describes moves 1 at a time, ask: "Does the order of the moves change the result?" Here it does not, and that turns a game into a choice of 2 numbers. In an interview, saying this out loud early shows that you have understood the structure, not just the story.

The shape of the solution, before we know it:

```
read n, x and w[1..n] -> find the best pair (a, b) without trying them all -> print a + b or -1
```

### Questions about the input

- How many wagons? **From 1 to 2 · 10^5.**
- How heavy is a wagon? **From 1 to 10^9 tonnes.** Never 0, never negative. This will matter a lot.
- How big is `x`? **From 1 to 10^15.** It can be bigger than the whole train.
- Is the train sorted by load? **No.** Loads come in any order.

### Questions about the output

- What is printed? **1 integer: a number of moves, or `-1`.**
- Can the answer be 0? **No.** `x ≥ 1`, so at least 1 wagon must go.
- Can the answer be `n`? **Yes,** when `x` is exactly the whole train.
- How big are the sums? The whole train holds up to `2 · 10^5 · 10^9 = 2 · 10^14` tonnes, and `x` goes up to `10^15`. **Both need 64 bits:** `long long` in C++, `long` in Java. A single load fits in an `int`, which is exactly what tempts people to use `int` for the sums too.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's answer a few trains by hand.

**Example 1:** `w = 2 1 5 1 1 3 2`, `x = 6` → `3`.

**Why this example?** It has an answer, it needs wagons from only 1 end, and the obvious greedy idea fails on it. It is small enough to try every plan by hand.

**Example 2:** `w = 4 4 4`, `x = 12` → `3`.

**Why this example?** `x` is the whole train. Every wagon goes, and nothing is left in the middle. Many solutions handle "keep something" and forget "keep nothing".

**Example 3:** `w = 5 6 7 8`, `x = 9` → `-1`.

**Why this example?** There is no answer. Sums from the ends jump past 9 without landing on it, so the output must be `-1`, not the closest plan.

**Example 4:** `w = 9 1 1 1 1 9`, `x = 10` → `2`.

**Why this example?** Both ends are heavy and equal. Taking 1 heavy wagon leaves 1 tonne, and the next end wagon, 1 tonne from the same side, finishes it. The plan uses 2 wagons from 1 end.

Let's start from 0 front wagons and try every plan for Example 1. It helps to write the totals from each end first.

| wagons taken | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|---|
| from the front | 0 | 2 | 3 | 8 | 9 | 10 | 13 | 15 |
| from the back | 0 | 2 | 5 | 6 | 7 | 12 | 13 | 15 |

Now each plan `(a, b)` is "front total for `a`" plus "back total for `b`":

- `a = 0`: we need 6 from the back. The back totals are 0, 2, 5, 6, ... and 6 appears at `b = 3`. Plan `(0, 3)`, cost 3.
- `a = 1`: the front gives 2, so we need 4 from the back. The back totals jump from 2 to 5: no 4.
- `a = 2`: the front gives 3, we need 3 from the back: 2, then 5. No 3.
- `a = 3`: the front already gives 8, more than 6. More front wagons only add more. Stop.

The only plan is `(0, 3)`, so the answer is 3.

**A wrong turn first.** "Take the heavier end wagon each time, so we finish in fewer moves." On Example 1: both ends weigh 2, take the front one, `x = 4`. Now the ends are 1 and 2: take the back 2, `x = 2`. Now the ends are 1 and 3: take the 3, and `x = -1`. **But this gives the wrong answer!** Greedy prints `-1`, and the answer is 3. Heavier wagons get you close to `x` fast, but "exactly `x`" needs the right mix, and a heavy wagon can jump over the target. **Lesson: when the goal is an exact total, a greedy that grabs the biggest piece is not safe. You need a way to look at all plans.**

**A second look at the plans.** Every plan detaches some wagons from the front and some from the back. What stays on the train? A single block of wagons in the middle: wagons `a + 1` to `n - b`. And what does that block hold? Everything that was not unloaded: `total - x` tonnes. So:

- **A plan works exactly when the middle block it leaves holds `total - x`.**
- **The cost is `n` minus the length of that block.**
- **So the fewest moves come from the longest middle block whose sum is `total - x`.**

That is the flip that solves the problem. Instead of choosing what to remove from 2 ends, choose **what to keep**: 1 contiguous block, which is exactly what a sliding window walks over.

Let's check it on Example 1. `total = 15`, so the kept block must hold `15 - 6 = 9`. Which blocks hold 9? `2 1 5 1` (wagons 1 to 4) holds 9. Is there a longer one? Wagons 1 to 5 hold 10, wagons 2 to 6 hold 11, wagons 3 to 7 hold 12... none longer holds 9. So we keep 4 wagons and detach `7 - 4 = 3`. It matches.

On Example 2, `total - x = 0`. The kept block holds 0 tonnes. Since every wagon weighs at least 1, the only block with sum 0 is the **empty block**, of length 0. So we detach `3 - 0 = 3` wagons. The empty block is a real, allowed choice here, and the solution must not skip it.

On Example 3, `total - x = 26 - 9 = 17`. Blocks: `5 6` = 11, `6 7` = 13, `7 8` = 15, `5 6 7` = 18, `6 7 8` = 21, `5`, `6`, `7`, `8`... none is 17. So `-1`.

And if `x` is bigger than the whole train, `total - x` is negative. No block has a negative sum, so the answer is `-1` at once.

Observations:

- **The order of moves does not matter; a plan is a pair `(a, b)`.**
- **What stays is 1 middle block with sum `total - x`.** Removing from 2 ends is the same as keeping 1 window.
- **Fewest moves = longest kept block.** The cost is `n - length`.
- **The loads are positive.** A longer block always weighs more than a block inside it. This is what lets a window find exact sums.
- **2 special values of the target:** below 0 means `-1`; exactly 0 means the empty block and the answer `n`.

### Brute force

Try every count `a` of front wagons. For each one, add back wagons 1 at a time until the load reaches `x`.

```cpp
int best = -1;
long long front = 0;
for (int a = 0; a <= n; a++) {
    if (a > 0) front += w[a - 1];
    if (front > x) break;                 // more front wagons only add more
    long long s = front;
    for (int b = 0; a + b <= n; b++) {
        if (b > 0) s += w[n - b];
        if (s >= x) {
            if (s == x && (best < 0 || a + b < best)) best = a + b;
            break;
        }
    }
}
```

```java
int best = -1;
long front = 0;
for (int a = 0; a <= n; a++) {
    if (a > 0) front += w[a - 1];
    if (front > x) break;                 // more front wagons only add more
    long s = front;
    for (int b = 0; a + b <= n; b++) {
        if (b > 0) s += w[n - b];
        if (s >= x) {
            if (s == x && (best < 0 || a + b < best)) best = a + b;
            break;
        }
    }
}
```

It is correct: for each `a` there is at most 1 `b` that can hit `x` exactly (the back totals strictly grow), and the inner loop finds it or proves there is none. It even uses positivity to stop early.

How slow is it? When `x` is small, both loops stop early. But when `x` is close to the whole train, almost every `a` is allowed, and for each one the inner loop walks almost to the other end. That is about `n^2 / 2` steps: `2 · 10^10` for `n = 2 · 10^5`. In C++ our largest tests take 12 to 15 seconds this way, against a 1 second limit.

Where is the waste? For `a` and for `a + 1`, the inner loops walk over almost the same back wagons. When `a` grows by 1, the front total grows, so the `b` we need can only shrink. The 2 counts move in opposite directions, never back. That is the same "pointers never go back" that a window uses, and the middle-block view makes it a plain window.

### Optimal

Let `target = total - x`.

1. If `target < 0`, print `-1`. No block weighs less than nothing.
2. Slide a window `w[left..right]` with sum `cur`:
   - Move `right` 1 wagon at a time and add `w[right]` to `cur`.
   - **While** `cur > target`, remove `w[left]` from `cur` and move `left` right.
   - If now `cur == target`, the block `w[left..right]` is a valid kept block. Remember the longest length, `right - left + 1`.
3. If some block matched, print `n - keep`. Otherwise print `-1`.

Why can the window shrink while `cur > target` and never look back? Because every load is positive. If `w[left..right]` already weighs more than `target`, then every block that starts at `left` and ends at `right` or later weighs even more. So no valid block starts at `left` any more, and `left` can move on for good. This is the exact-sum version of the "shortest/longest window" template from the lesson, and it works only because the sums are **monotone**: adding a wagon always adds weight.

Let's walk Example 1: `w = 2 1 5 1 1 3 2`, `total = 15`, `x = 6`, so `target = 9`. Positions are 0-based; wagon = position + 1.

| right | w[right] | cur after adding | shrink | window | cur | match? | keep |
|---|---|---|---|---|---|---|---|
| 0 | 2 | 2 | no | 0..0 | 2 | no | -1 |
| 1 | 1 | 3 | no | 0..1 | 3 | no | -1 |
| 2 | 5 | 8 | no | 0..2 | 8 | no | -1 |
| 3 | 1 | 9 | no | 0..3 | 9 | yes | 4 |
| 4 | 1 | 10 | drop 2 | 1..4 | 8 | no | 4 |
| 5 | 3 | 11 | drop 1, drop 5 | 3..5 | 5 | no | 4 |
| 6 | 2 | 7 | no | 3..6 | 7 | no | 4 |

The longest kept block has 4 wagons, so the answer is `7 - 4 = 3`.

Now Example 2: `w = 4 4 4`, `x = 12`, `target = 0`. At `right = 0`, `cur = 4 > 0`, so the `while` removes wagon 1: `cur = 0`, `left = 1`. The window is now empty (`left = right + 1`), and `cur == target`, so `keep = max(-1, 0 - 1 + 1) = 0`. The same happens at every `right`. The answer is `3 - 0 = 3`. The empty block came out of the normal loop, with no special `if`.

> **Note:** The empty window is the subtle part. Its length is `right - left + 1 = 0` when `left = right + 1`, and its sum is 0. If your code adds a condition like `left <= right` before it accepts a match, it throws away the plan "detach every wagon" and prints `-1` on Example 2. One of our wrong solutions does exactly that.

And Example 3: `w = 5 6 7 8`, `x = 9`, `target = 17`. The window sums are 5, 11, 18 → shrink to 13, 21 → shrink to 15. None equals 17, `keep` stays `-1`, and we print `-1`.

Example 4 shows 2 plans of the same cost. `w = 9 1 1 1 1 9`, `x = 10`, `total = 22`, so `target = 12`. The window sums are 9, 10, 11, then 12 at `right = 3`: the block `9 1 1 1` matches and `keep = 4`. At `right = 4` the sum is 13, the 9 at the front leaves, and the block `1 1 1 1` holds 4. At `right = 5` the sum is 13 again, 1 more wagon leaves, and the block `1 1 1 9` holds exactly 12: another block of length 4. Both blocks mean 2 moves: detach `1` and `9` from the back, or `9` and `1` from the front. The answer is `6 - 4 = 2` either way, and the window does not care which one it keeps.

**Why does `keep` start at `-1` and not 0?** Because 0 is a real length: the empty block. If `keep` started at 0, a train with no valid block would print `n - 0 = n`, as if detaching everything worked. `-1` means "no valid block found yet", and it is different from "the empty block works".

**Why is it correct?** For each `right`, after the `while`, `left` is the smallest start whose block `w[left..right]` weighs at most `target`. Any block ending at `right` and starting earlier weighs more than `target`, so it cannot match. Any block starting later is shorter. So if some block ending at `right` has sum exactly `target`, the longest such block is `w[left..right]`, and the window checks exactly that one. Every possible kept block ends at some `right`, so the longest one is found.

**Another way: prefix sums and a hash map.** The front total for `a` wagons and the back total for `b` wagons must add up to `x`. Store each back total in a hash map from total to count `b`; then for each `a`, look up `x - front[a]`. That is also O(n), and it does not even need positive loads for the lookup itself. But it needs a map of up to `2 · 10^5` entries and care with `a + b ≤ n`. With positive loads, the window does the same job with 3 variables. It is good to know both: if the loads could be 0 or negative, the window would break and the map would be the way.

**Complexity boxes.** The brute force is O(n^2). Sorting would destroy the order of the wagons, and the order is the whole problem. Binary search on the back totals would work, because they strictly grow: for each `a`, binary search `x - front[a]`, O(n log n). That is a fine middle step. The window gets to O(n), because `left` and `right` each move at most `n` times in total. We cannot beat O(n), since every load must be read.

## Writing The Solution

If the middle-block view and the table are clear, the code is short. Sanity checks first:

- Are `total`, `target`, `cur` and `x` all 64-bit?
- Is `target < 0` handled before the loop, with `-1`?
- Is the shrink a `while (cur > target)`, and does it stop by itself when the window is empty (`cur = 0`)?
- Is a match accepted even when the window is empty?
- Does `keep` start at `-1`, and is the answer `n - keep` only when `keep ≥ 0`?

**C++.**

```cpp
long long target = total - x;
if (target < 0) { cout << -1 << '\n'; return 0; }
int keep = -1, left = 0;
long long cur = 0;
for (int right = 0; right < n; right++) {
    cur += w[right];
    while (cur > target) {
        cur -= w[left];
        left++;
    }
    if (cur == target) keep = max(keep, right - left + 1);
}
cout << (keep >= 0 ? n - keep : -1) << '\n';
```

**Java.**

```java
long target = total - x;
if (target < 0) { System.out.println(-1); return; }
int keep = -1, left = 0;
long cur = 0;
for (int right = 0; right < n; right++) {
    cur += w[right];
    while (cur > target) {
        cur -= w[left];
        left++;
    }
    if (cur == target) keep = Math.max(keep, right - left + 1);
}
System.out.println(keep >= 0 ? n - keep : -1);
```

The `while` can never run past `right`: when the window is empty its sum is 0, and 0 is never more than a target that is at least 0. So there is no need for an extra `left <= right` check, and leaving it out is what keeps the empty block alive.

**About the types.** `w[i]` fits in an `int`, but the sums do not. In Java an `int` that passes `2,147,483,647` wraps around to a negative number without any error. A train of 8 · 10^4 wagons of `10^9` tonnes has a total of `8 · 10^13`; kept in an `int`, it becomes a meaningless value, and the target with it. Read `x` with `nextLong()` too: `10^15` does not fit in an `int` at all, and `Integer.parseInt` would throw.

**A stress test.** Write the brute force over all pairs `(a, b)` in a few lines of Python and run it against the window on random trains of 1 to 10 wagons with loads from 1 to 4, with `x` chosen from 1 to the total plus 2. Small loads make many sums repeat, so ties and exact hits are common, and `x` just above the total tests `-1`. Within seconds such a loop catches the greedy, the rejected empty block, and a `keep` that starts at 0. It cannot catch the `int` overflow, because small trains have small totals; that needs a big test on purpose, which is why the hidden tests have trains of `8 · 10^4` heavy wagons.

**About the input size.** The largest tests have 2 · 10^5 numbers, so C++ uses `ios::sync_with_stdio(false)` and `cin.tie(nullptr)`, and Java uses the `In` class with a `BufferedReader`.

[[code-tabs]]

The C version is the same loop with `long long` and `scanf("%lld")`. The JavaScript version uses plain numbers: every sum is at most `2 · 10^14` and `x` at most `10^15`, both below `2^53`, so a JavaScript number holds them exactly.

## Testing / Reflection

Let's run the code on Sample 1. We watch the kept block grow to wagons 1 to 4, which hold exactly 9 tonnes, and then watch later windows go over 9 and shrink.

[[visual:coal-wagons-dry-run]]

The block of wagons 1 to 4 holds exactly `15 - 6 = 9` tonnes, so 4 wagons can stay. No later window holds 9, so `7 - 4 = 3` is printed.

**Time complexity:** O(n). 1 pass to add up the total, then `right` moves `n` times and `left` at most `n` times. For `n = 2 · 10^5` that is under `10^6` steps, against about `2 · 10^10` for trying every split.

**Space complexity:** O(n) to hold the loads (the window needs to read `w[left]` again). The window itself is 3 variables.

Interesting observations:

- **Remove from both ends = keep 1 middle block.** This complement view turns 2 choices into 1 window. It works for any "take from the ends" problem where the order of taking does not matter.
- **Fewest removed = longest kept.** Minimising one thing is maximising its complement.
- **Positive values make exact sums easy.** With positive loads, a too-heavy window can only be fixed by moving `left`. With zeros or negatives, that is no longer true, and you need prefix sums with a hash map.
- **The empty window is a real window.** Its sum is 0 and its length is 0. Here it stands for "detach the whole train".
- **`-1` and 0 are different "nothing" values.** `keep = -1` means "no block found"; `keep = 0` means "the empty block works". Mixing them up gives wrong answers on both sides.

How we tested it:

- The brute force over all pairs `(a, b)` checked every small test.
- Trains where `x` is the whole train (3, 4, 2000 and 8 · 10^4 wagons) check the empty kept block and catch requiring a non-empty one.
- `x` 1 more than the whole train checks `target < 0`.
- Trains where heavy end wagons overshoot `x` catch the greedy.
- 8 · 10^4 wagons of up to `10^9` tonnes push the totals to about `8 · 10^13` and catch `int` sums.
- 2 · 10^5 small wagons with `x` close to the whole train, or 1 more than it, make the split-by-split walk take about `2 · 10^10` steps.

Common mistakes:

- Greedily taking the heavier end wagon.
- Rejecting the empty kept block, so `total = x` prints `-1` instead of `n`.
- Starting `keep` at 0, so "no block found" prints `n`.
- Keeping the total or the window sum in a 32-bit `int`.
- Forgetting `target < 0`. With a negative target the `while` empties the window, finds `0 > target` still true, and keeps moving `left` past `right`, reading outside the array.
- Trying every pair `(a, b)`, which is O(n^2).

Related problems in this chapter: `shortest-stretch-reach-target` (the shortest window with sum at least a target, the other half of the positive-sum template), `longest-subarray-sum-equals-nonneg` (the longest block with an exact sum, the window this problem reduces to) and `budget-longest-stretch` (the longest block with sum at most a budget).

Interview follow-ups:

- **What if a wagon can have load 0?** The window still works: shrinking while `cur > target` stays valid, because adding a 0 never lowers the sum. Zero loads only make more blocks tie.
- **What if loads can be negative?** The window breaks: a heavy block can become lighter by growing. Use prefix sums with a hash map from prefix sum to its first position, and look for `pre[right + 1] - target`.
- **What if you must print which wagons to detach?** Remember `left` and `right` of the best block. Detach wagons 1 to `left` from the front and `right + 2` to `n` from the back (1-based).
- **What if each move costs differently at the 2 ends?** Then the count of moves is not the only cost, and the middle-block view still lists every plan: score each block by its front and back costs, which prefix sums of the costs give in O(1).
- **What if you must unload at least `x`, not exactly?** Then you want the longest kept block with sum at most `total - x`, the classic "longest window with sum ≤ budget".

**Revision card:** target = total − x; target < 0 → −1; longest window with sum exactly target (positive loads: grow right, shrink while sum > target); empty window allowed (target = 0 → n); answer n − keep, −1 if no window; 64-bit; O(n).

**When something is taken from both ends of a row, turn the problem around and look at what stays: it is always 1 window in the middle.**
