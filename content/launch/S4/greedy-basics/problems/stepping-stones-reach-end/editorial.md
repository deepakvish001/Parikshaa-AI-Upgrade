## Problem

**Stones are numbered 1 to `n`. From stone `i` Ravi may jump forward to any stone from `i + 1` to `i + a[i]`. He starts on stone 1. Print `YES` if he can reach stone `n`; otherwise print the number of the farthest stone he can stand on.**

```
Input:
7
2 3 1 0 2 0 1

Output:
YES
```

Ravi jumps 1 → 2 (stone 1 allows 1 or 2 stones), then 2 → 5 (stone 2 allows up to 3), then 5 → 7 (stone 5 allows up to 2). Stone 7 is the last stone, so we print `YES`.

## Understand The Problem

Let's slow down before any code. The words "jump up to `a[i]` stones" hide two details that decide everything.

First, **"up to" means any length from 1 to `a[i]`**, not exactly `a[i]`. From stone 1 with push 2, Ravi may land on stone 2 or on stone 3. He chooses. That choice is what makes the problem look like a search over many paths.

Second, **a 0 stone is a trap only if you land on it.** With push 0 Ravi cannot leave the stone. But nothing stops him from jumping over it. In the example, stone 4 and stone 6 are 0 stones, and the path 1 → 2 → 5 → 7 never touches them.

Now the output. There are 2 kinds of answers:

- **`YES`** when stone `n` can be reached by some sequence of jumps.
- **A stone number** when it cannot. That number is the largest stone Ravi can stand on, using any sequence of jumps. It is 1-based, like the stones in the story.

The shape of the solution, before we know it:

```
read a -> find which stones can be stood on -> last stone among them? YES : the largest one
```

### Questions about the input

- How many stones? **From 1 to 2 · 10^5.** With 1 stone, Ravi is already on the last stone.
- How big is a push? **From 0 to 10^9.** A push can point far past stone `n`. That is fine: he can land on any existing stone up to `i + a[i]`.
- Can a push be negative? **No.** He never jumps back.
- Does the last stone's push matter? **No.** Once he stands on stone `n`, he is done.

### Questions about the output

- Is there always an answer? **Yes.** Stone 1 can always be stood on, so the farthest stone is at least 1.
- Can several outputs be right? **No.** The farthest reachable stone is a single number.
- Is the number 0-based? **No.** Stones are numbered from 1, so the answer is between 1 and `n - 1` when it is not `YES`.

> **Note:** "Up to `a[i]`" and "exactly `a[i]`" are different problems. With "exactly", the reachable stones can have holes in them, and you need a real search. With "up to", we will see that there are no holes. Read that word twice before you design anything.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** `a = 2 3 1 0 2 0 1` → `YES`.

**Why this example?** It has 2 zero stones, and one tempting strategy walks straight into the first of them. It also shows that a jump does not have to be the longest one to be the best one.

**Example 2:** `a = 3 1 1 0 5 2` → `4`.

**Why this example?** Stones 1, 2 and 3 all fall short at stone 4, a 0 stone. Stone 5 has a huge push of 5, but Ravi can never stand on stone 5. A solution that uses every stone's push, reachable or not, prints `YES` here, which is wrong.

**Example 3:** `a = 0 5 5 5` → `1`.

**Why this example?** Ravi is stuck from the start. The answer is the smallest possible one, stone 1. It checks that we print a stone number, not 0 and not "NO".

Let's start from stone 1 on Example 1 and write down every stone Ravi could stand on.

- Stone 1 (push 2) lets him land on stones 2 and 3.
- Stone 2 (push 3) lets him land on stones 3, 4 and 5.
- Stone 3 (push 1) lets him land on stone 4.
- Stone 4 (push 0) lets him land nowhere.
- Stone 5 (push 2) lets him land on stones 6 and 7.

So the stones he can stand on are 1, 2, 3, 4, 5, 6 and 7. Stone 7 is among them: `YES`.

Look at that list. Each new reachable stone was **right next to** the ones before. Stone 1 gave 2 and 3; stone 2 gave up to 5; stone 5 gave up to 7. There was never a gap like "1, 2, 3, then 6". Keep this in mind; it is the heart of the solution.

Observations:

- **If Ravi can stand on stone `j`, he can stand on every stone before `j`.** Whatever jump landed him on `j` or past it started on some stone `i < j` with `i + a[i] ≥ j`, so the same push could have landed him on any stone between `i` and `j` instead.
- **So the reachable stones are always a block `1, 2, ..., r`.** One number, `r`, describes the whole set.
- **A stone outside the block never helps.** Its push is useless, because he never stands on it.

### The tempting wrong greedy

The lesson said: before you trust a greedy, try to break it. The most natural greedy here is **"from where you stand, always take the longest jump"**. It feels right: going far is good, so go as far as you can.

Run it on Example 1. From stone 1 the longest jump is 2 stones, to stone 3. From stone 3 the longest jump is 1, to stone 4. Stone 4 has push 0. Ravi is stuck, and this greedy prints `4`.

**But the right answer is `YES`!** The shorter jump 1 → 2 lands on stone 2, whose push of 3 carries him to stone 5. The longest jump from stone 1 was the wrong choice because it measured the wrong thing. It looked at **where you land**, not at **how far the landing stone can take you next**.

That is our counter-example: `2 3 1 0 2 0 1`. An even smaller one is `2 4 1 0 0 0`: the longest jump from stone 1 lands on stone 3 and ends on stone 4, while the short jump onto stone 2 reaches stone 6 at once. The lesson: a greedy must be greedy about the right quantity. Here it is not "the farthest landing", it is "the farthest reach".

A second wrong idea is **"a 0 stone blocks the path"**. On `2 0 1` the 0 stone is stone 2, and Ravi jumps over it from stone 1 to stone 3. Stopping at the first 0 prints `2` instead of `YES`.

### Brute force

The plain way follows the list we made by hand. Mark stone 1. Go through the stones in order; from every marked stone `i`, mark every stone from `i + 1` to `i + a[i]` (but not past `n`).

```
can[1] = true
for i = 1 to n:
    if can[i]:
        for j = i + 1 to min(n, i + a[i]):
            can[j] = true
if can[n]: print YES
else: print the largest j with can[j]
```

Going in order is safe, because jumps only move forward: by the time we reach stone `i`, every jump that can land on `i` started on an earlier stone, so `can[i]` is already final.

This is clearly correct; it is our `brute.py`. How slow is it? Each marked stone marks up to `min(a[i], n - i)` stones. If every push is large, stone 1 marks about `n` stones, stone 2 about `n - 1`, and so on: about `n^2 / 2` marks. For `n = 2 · 10^5` that is **2 · 10^10 marks**, far beyond 1 second. Even with tiny pushes it is wasteful: it marks stones that are already marked again and again.

> **Note:** A brute force that marks every reachable cell is a fine checker, and it is how you should think about "can I reach it?" at first. The speed-up comes from noticing that the marked set has a simple shape, here an unbroken block, and storing only that shape.

### Optimal

Since the reachable stones are always the block `1..reach`, we keep only `reach`, the farthest stone known to be reachable so far.

- Start with `reach = 1`.
- Walk `i = 1, 2, 3, ...` **as long as `i ≤ reach`**. Stone `i` is inside the block, so Ravi can stand on it, and from it he can land on anything up to `i + a[i]`. So set `reach = max(reach, i + a[i])`.
- Stop when `i` passes `reach` (stuck) or when `reach ≥ n` (the last stone is inside).

At the end, `reach ≥ n` means `YES`. Otherwise `reach` is exactly the farthest stone he can stand on.

Let's walk Example 1, `2 3 1 0 2 0 1`:

- Start: `reach = 1`.
- `i = 1`: `1 + 2 = 3 > 1`, so `reach = 3`.
- `i = 2`: `2 + 3 = 5 > 3`, so `reach = 5`.
- `i = 3`: `3 + 1 = 4`, not more than 5.
- `i = 4`: `4 + 0 = 4`, not more than 5.
- `i = 5`: `5 + 2 = 7 > 5`, so `reach = 7`. Now `reach ≥ 7 = n`, so we stop and print `YES`.

And Example 2, `3 1 1 0 5 2`:

- Start: `reach = 1`.
- `i = 1`: `1 + 3 = 4`, so `reach = 4`.
- `i = 2`: `3`, no change. `i = 3`: `4`, no change. `i = 4`: `4`, no change.
- `i = 5`: but `5 > reach = 4`, so the walk stops. Stone 5 is never used.

`reach = 4 < 6`, so we print `4`. The condition `i ≤ reach` is exactly what keeps stone 5's push out.

**Why is it correct? A "stays ahead" argument.** Compare our `reach` with any real sequence of jumps Ravi might make. Claim: after the walk has looked at stones `1..i`, `reach` is at least as far as any stone Ravi can get to using pushes only from stones `1..i`. It is true at the start, before any push, when both are stone 1. Now suppose it holds for `i - 1`, and some path uses stone `i`'s push. To stand on stone `i`, that path must have got there with pushes from stones before `i`, so `i ≤ reach`, and our walk does look at stone `i`. The path then lands at most on `i + a[i]`, and our `reach` becomes at least `i + a[i]`. So our `reach` **stays ahead** of every path at every step. It also never claims too much: every value `reach` takes is `i + a[i]` for a stone `i` that is really reachable, and from there every stone up to it is reachable. So `reach` is exactly the farthest reachable stone.

Notice how this matches the lesson's way of thinking. The greedy choice is "remember only the farthest reach and never undo it". We never need to decide which jump Ravi takes; we only keep the best frontier, and the proof shows no path can get past it.

About numbers: `i + a[i]` is at most `2 · 10^5 + 10^9`, about `1.0002 · 10^9`. That still fits in a 32-bit `int` (up to about `2.1 · 10^9`). We use `long long` and `long` anyway; it costs nothing and stays safe if the limits ever grow.

**C++: the walk with the `i ≤ reach` guard.**

```cpp
long long reach = 1;
for (int i = 1; i <= reach && reach < n; i++) {
    long long far = i + a[i];
    if (far > reach) reach = far;
}
if (reach >= n) cout << "YES\n";
else cout << reach << "\n";
```

The loop condition has 2 parts. `i <= reach` means "Ravi can stand on stone `i`". `reach < n` means "we are not done yet". Since `reach < n` while the loop runs, `i` never passes `n`, so `a[i]` is always a real stone.

**Java: the same with `long`.**

```java
long reach = 1;
for (int i = 1; i <= reach && reach < n; i++) {
    long far = i + a[i];
    if (far > reach) reach = far;
}
System.out.println(reach >= n ? "YES" : String.valueOf(reach));
```

Here `a` is a `long[]` of size `n + 1`, filled from index 1, so stone `i` is `a[i]`.

## Writing The Solution

If the block idea is clear, the code is a few lines. Sanity checks first:

- Does `reach` start at 1, the stone Ravi stands on?
- Does the loop use a stone only while `i ≤ reach`?
- Does it stop as soon as `reach ≥ n`?
- Is a 0 stone treated as "adds nothing", not as "stop everything"?
- Is the printed stone 1-based?
- With `n = 1`, does it print `YES` without reading past the array?

[[code-tabs]]

All 5 programs keep one number, `reach`, and walk the stones while they lie inside it. C, C++ and Java store the pushes as 64-bit values; JavaScript numbers are exact far beyond `10^9 + 2 · 10^5`. Java reads with the `In` reader, because 2 · 10^5 numbers through `Scanner` would be slow.

## Testing / Reflection

Let's run the code on Example 1 and watch `reach` grow.

[[visual:stones-dry-run]]

`reach` goes 1, 3, 5, then stays at 5 for stones 3 and 4, then jumps to 7 at stone 5. The 0 stones never pull it back; they simply add nothing.

**Time complexity:** O(n). Each stone is looked at once at most, with 1 addition and 1 comparison. For `n = 2 · 10^5` that is about 2 · 10^5 steps, against up to 2 · 10^10 marks for the brute force.

**Space complexity:** O(n) to store the pushes. The walk itself needs only `i` and `reach`; you could even process each push as you read it, but only while `i ≤ reach`, so storing them is simpler.

Interesting observations:

- **The set of reachable stones is a block.** That one fact turns a search over paths into one number.
- **Be greedy about the right thing.** "Longest jump from here" fails; "farthest reach so far" works.
- **A stone you cannot stand on has no push.** The guard `i ≤ reach` is the whole difference between right and wrong on Example 2.
- **0 stones are harmless when jumped over.** They only stop you if every path lands on them.

How we tested it:

- The brute force, marking every reachable stone, checked all small tests.
- Tests built like `2 3 1 0` repeated make the longest jump land on a 0 stone, which catches that greedy.
- "Wall" tests send every reachable push exactly to one 0 stone and put big pushes after it, which catches using every stone's push.
- Tests where 0 stones are always jumped over catch "stop at the first 0".
- Tests whose answer is stone 1 or stone `n - 1` catch a 0-based answer and off-by-one bounds.
- Tests with `n = 2 · 10^5`, a few pushes near 10^9 and long chains of push 1 check speed and large values.

Common mistakes:

- Taking the longest jump from the current stone.
- Updating `reach` from stones beyond `reach`.
- Treating any 0 stone as a dead end.
- Printing a 0-based index, or printing `NO` instead of the stone number.
- Forgetting that `n = 1` is already `YES`.

Related problems in this chapter: `fewest-hops-to-shore` (the same stones, but now the fewest jumps; the frontier idea grows into layers), `most-shows-one-hall` (the lesson's classic greedy with an exchange argument), and `fuel-pump-round-trip` (another walk that keeps one running number and knows when to give up on a start).

Interview follow-ups:

- **What is the fewest number of jumps to reach the end?** Keep the farthest reach of the current number of jumps as a layer; when `i` passes the end of the layer, count one more jump. That is `fewest-hops-to-shore`.
- **What if Ravi may also jump backward?** Then the reachable stones need not be a block, and you need a breadth-first search over stones.
- **What if the push is exact, not "up to"?** Same: the block property breaks, and you mark stones like the brute force (or use a graph search).
- **What if you must report one actual path?** Remember, for each new value of `reach`, which stone `i` produced it; then walk back from the end.
- **What if pushes change between questions?** Then you need a data structure for range maximums of `i + a[i]`, which comes later in the course.

**Revision card:** `reach = 1`; for `i = 1, 2, ...` while `i ≤ reach` and `reach < n`: `reach = max(reach, i + a[i])`; `reach ≥ n` → `YES`, else print `reach`. O(n). Proof: the reachable stones are the block `1..reach`, and `reach` stays ahead of every path.

**When the reachable set has no holes, stop searching paths: keep only its frontier, push it as far as any reachable stone allows, and test every tempting greedy on a small counter-example first.**
