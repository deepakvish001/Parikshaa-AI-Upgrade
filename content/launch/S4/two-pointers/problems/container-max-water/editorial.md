## Problem

**Given the heights `h[1..n]` of poles standing 1 metre apart in a row, pick 2 poles `l < r` so that `(r - l) · min(h[l], h[r])`, the side area of water a sheet between them can hold, is as large as possible. Print that largest area.**

```
Input:
6
3 8 1 2 8 4

Output:
24
```

Poles 2 and 5 are both 8 metres tall and stand 3 metres apart, so they hold `3 · 8 = 24`. The widest pair, poles 1 and 6, holds only `5 · min(3, 4) = 15`: it is wide, but pole 1 is short and the water spills over it at 3 metres.

## Understand The Problem

Let's not jump to code. The formula is short, but it hides 2 forces that pull in opposite directions, and the whole problem is about balancing them.

- **The width `r - l`.** Poles far apart make a wide tank. The widest pair is always pole 1 with pole `n`.
- **The height `min(h[l], h[r])`.** Water rises only up to the **shorter** of the 2 poles. A 9 metre pole next to a 1 metre pole holds water 1 metre deep. The taller pole's extra height is wasted.
- **The poles in between do not count.** The sheets hang only on poles `l` and `r`. A tall pole in the middle does not raise the water, and a short pole in the middle does not let it leak.

The last point is important. This is **not** the problem where water fills the dips between many walls (that is `trapped-rainwater-two-ptr`, the next problem). Here exactly 2 poles make the tank, and the rest of the row is ignored.

So we want a pair that is both wide and tall, and usually no pair is the best at both. The answer is a trade-off, and we have to find the best trade-off without trying every pair.

> **Note:** In an interview, say the formula back in your own words before you code: "width times the shorter height, and the poles between are ignored". Half of the wrong solutions to this problem come from a different reading: some people add up the water over every gap, some think the middle poles block the sheet. One sentence of checking saves the whole attempt.

The shape of the solution, before we know it:

```
read n and h[1..n] -> look at some pairs (l, r) cleverly -> keep the largest (r - l) * min(h[l], h[r]) -> print it
```

### Questions about the input

- How many poles? **From 2 to 2 · 10^5.** So there is always at least 1 pair.
- How tall can a pole be? **From 0 to 10^9.** A height of 0 is allowed: a stump holds no water with anyone.
- Are the heights sorted? **No.** They come in the order of the row, and that order matters, because the width is the distance between positions.
- Can heights repeat? **Yes.** 2 poles of the same height are a tie we must handle when deciding which side to move.

### Questions about the output

- How many numbers? **Exactly 1:** the largest area. We do not print the pair.
- Can it be 0? **Yes,** for example when every pole except 1 is a stump.
- How big can it get? The width is at most `n - 1`, just under `2 · 10^5`, and the height at most `10^9`. The product reaches about `2 · 10^14`. An `int` holds only up to `2,147,483,647`, so **the area needs 64 bits:** `long long` in C++, `long` in Java. Even Sample 3, `3 · 10^9`, is already too big for an `int`.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's look at a few rows of poles first.

**Example 1:** Sample 1, `h = 3 8 1 2 8 4` → `24`.

**Why this example?** The best pair, poles 2 and 5, is neither the widest pair nor a pair of neighbours. It also has a tie: poles 2 and 5 are both 8 metres. And it has a short pole at each end, which is exactly the shape that fools a careless pointer move.

**Example 2:** `h = 0 9 9 0` → `9`.

**Why this example?** Both end poles are stumps. The widest pair holds 0, and the answer is the narrowest kind of pair, 2 neighbours. A solution that trusts width too much fails here.

**Example 3:** `h = 9 1 1 1 9` → `36`.

**Why this example?** Here the widest pair really is the best: 2 tall poles at the ends, `4 · 9 = 36`. The middle poles are low, and they do not spoil anything, because the sheets hang only on the ends. Any method must still find the ends when they are best.

**Example 4:** `h = 1 2 3 4 5 6 7` → `12`.

**Why this example?** The heights only grow. The tallest pole, pole 7, is at the end, and the best pair is poles 4 and 7: `3 · 4 = 12`. Neither the widest pair (`6 · 1 = 6`) nor the 2 tallest poles (`1 · 6 = 6`) are best. The best pair sits in a middle ground.

Let's start from index 0 and answer Example 1 by hand, pair by pair. We use positions 1 to 6 for the poles, so the width is just the difference of the positions.

- Pole 1 with poles 2, 3, 4, 5, 6: `1 · 3 = 3`, `2 · 1 = 2`, `3 · 2 = 6`, `4 · 3 = 12`, `5 · 3 = 15`. Best so far 15.
- Pole 2 with poles 3, 4, 5, 6: `1 · 1 = 1`, `2 · 2 = 4`, `3 · 8 = 24`, `4 · 4 = 16`. Best so far 24.
- Pole 3 with poles 4, 5, 6: `1 · 1 = 1`, `2 · 1 = 2`, `3 · 1 = 3`.
- Pole 4 with poles 5, 6: `1 · 2 = 2`, `2 · 2 = 4`.
- Pole 5 with pole 6: `1 · 4 = 4`.

That is 15 pairs, and the best is 24, from poles 2 and 5.

Look at the row of pole 1. Pole 1 is 3 metres tall, so **every** pair that uses it holds at most width · 3. The widest of them, with pole 6, gives 15, and every other pair with pole 1 is narrower and no taller. Once we know 15, the other 4 pairs with pole 1 were a waste of time. Keep that thought; it is the whole solution.

Observations:

- **Every area is limited by the shorter pole.** Making the taller pole even taller changes nothing.
- **The widest pair is a natural place to start.** It is the only pair of width `n - 1`. Every other pair has to make up for lost width with more height.
- **To beat a wide pair, a narrower pair needs a taller "shorter pole".** Width only goes down as we move inward, so the only way to win is a larger `min`.
- **The order of the poles matters.** Sorting the heights would destroy the positions, and the width is made of positions. So the usual "sort first" step is not available here.

**A wrong turn first.** "Width is the biggest factor, so the first and last poles must win." On Example 1 that prints `5 · min(3, 4) = 15`. **But this gives the wrong answer!** The answer is 24. On Example 2 it is even worse: it prints `3 · 0 = 0` when the answer is 9. A short end pole ruins the widest pair. **Lesson: when a value is a product of 2 things, maximising 1 of them alone is a guess, not a solution.**

**A second wrong turn.** "Then take the 2 tallest poles." On Example 4, the 2 tallest are poles 6 and 7, 1 metre apart: `1 · 6 = 6`, and the answer is 12. Another version tries every pair of neighbours together with the widest pair, thinking the answer is "very wide" or "very close". On Example 1 that finds at most 15. **Lesson: the best pair can be anywhere in the middle of the trade-off. We need a method that looks at many pairs, but not all of them.**

### Brute force

The simplest correct idea: try every pair.

```
best = 0
for l = 1 .. n:
    for r = l + 1 .. n:
        best = max(best, (r - l) * min(h[l], h[r]))
print best
```

It is clearly correct: the answer is a maximum over all pairs, and this looks at all pairs. It uses a 64-bit `best` and a 64-bit product.

How slow is it? There are `n(n - 1) / 2` pairs. For `n = 2 · 10^5` that is about `2 · 10^10` pairs. Even at 10^9 simple steps per second, that is 20 seconds, and the limit is 1 second. Our C++ version of this brute force takes about 15 seconds on the largest tests. It is fine for checking small tests, nothing more.

Where is the waste? We saw it in the hand run: once we know the area of pole 1 with pole 6, all the narrower pairs with pole 1 cannot beat it, yet the brute force measures every one of them. The same happens again and again for other poles.

### Optimal

Let's turn that waste into a rule.

**Start with the widest pair.** Put a left finger `l` on pole 1 and a right finger `r` on pole `n`. Measure `(r - l) · min(h[l], h[r])` and remember it as `best`.

**Now ask: which pole can we throw away?** Say `h[l] < h[r]`, so the left pole is the shorter one. Think about every other pair that uses pole `l` with some pole `j` where `l < j < r`. Its width `j - l` is smaller than `r - l`. Its height `min(h[l], h[j])` is at most `h[l]`. So its area is

```
(j - l) * min(h[l], h[j])  <=  (j - l) * h[l]  <  (r - l) * h[l]  =  area(l, r)
```

**Every remaining pair with pole `l` is worse than the pair we just measured.** (The pairs of `l` with poles beyond `r` were already thrown away earlier, as we will see.) So pole `l` has nothing more to give, and we move the left finger: `l = l + 1`.

If instead `h[r] < h[l]`, the same argument works on the right: every remaining pair with pole `r` is narrower and no taller than `h[r]`, so we move `r = r - 1`.

**And on a tie, `h[l] = h[r]`?** Then both poles are "the shorter one", and the argument works for either: every remaining pair with pole `l` has area at most `(j - l) · h[l] < (r - l) · h[l]`. So moving either finger is safe. Our code moves `r` on a tie, but moving `l` gives the same answer.

**We repeat until the fingers meet.** Each step throws away 1 pole for good, so there are exactly `n - 1` steps.

Let's walk Example 1, `h = 3 8 1 2 8 4`, with positions 1 to 6:

| step | l | r | h[l] | h[r] | width | area | best | move |
|---|---|---|---|---|---|---|---|---|
| 1 | 1 | 6 | 3 | 4 | 5 | 15 | 15 | `l` (3 < 4) |
| 2 | 2 | 6 | 8 | 4 | 4 | 16 | 16 | `r` (4 < 8) |
| 3 | 2 | 5 | 8 | 8 | 3 | 24 | 24 | `r` (tie) |
| 4 | 2 | 4 | 8 | 2 | 2 | 4 | 24 | `r` |
| 5 | 2 | 3 | 8 | 1 | 1 | 1 | 24 | `r` |

The fingers meet at pole 2, and the answer is 24. We measured 5 pairs instead of 15. On 2 · 10^5 poles we measure about `2 · 10^5` pairs instead of `2 · 10^10`.

Notice step 1. Pole 1 is short, so we drop it at once. The brute force spent 5 pairs on pole 1; we spent 1. Then pole 6 is the shorter one against pole 2, and we drop it. After that, pole 2 is never the shorter one again, so it stays while the right finger walks in.

**A third wrong turn, the most common one.** Many people write the loop and move the finger at the **taller** pole, with the feeling that "the taller one has done its job". On Example 1: step 1 is `(1, 6)`, area 15; the taller pole is pole 6, so `r` moves to 5. Then `(1, 5)`: `4 · 3 = 12`; the taller is pole 5, so `r` moves to 4. Then `(1, 4)`: `3 · 2 = 6`, and so on. The left finger never leaves pole 1, the short one, and the answer comes out as 15. **But this gives the wrong answer!** The answer is 24. Keeping the short pole means every area after it is capped at its 3 metres while the width keeps shrinking. **Lesson: drop the side that limits the answer. The shorter pole is the bottleneck, so the shorter pole goes.**

**Why no better pair is skipped.** Let's say it carefully, because the brief of this chapter asks for it. Suppose the best pair is `(a, b)` with `a < b`. The fingers start at `l = 1 ≤ a` and `r = n ≥ b`, and each step moves 1 finger inward by 1. Before the fingers meet, 1 of them must reach its target first. Say the left finger reaches `a` while the right finger is still at some `r ≥ b`. From then on, the left finger leaves `a` only if `h[a]` is smaller than the height at the current `r`. If `r = b`, we are measuring the best pair right now, so `best` gets it. If `r > b`, could the left finger leave `a` before the right finger gets down to `b`? A step that moves `l` needs `h[a] < h[r]` (on a tie our code moves `r`). But then the pair `(a, r)` is wider than `(a, b)` and at least as tall, because `min(h[a], h[r]) = h[a] ≥ min(h[a], h[b])`. So `area(a, r) > area(a, b)`, and `(a, b)` was not the best pair after all. That is a contradiction. (If the best area is 0, there is nothing to find: `best` starts at 0.) So while `l = a`, only `r` moves, and it walks down until `r = b`, where the best pair is measured. The case where the right finger reaches `b` first is the mirror image. **In both cases the best pair is measured before the fingers can step past it.**

There is a shorter way to say the same thing: each step removes 1 pole together with all its remaining pairs, and we showed that every removed pair is no better than a pair we already measured. A pair that was never measured was removed, so it was never needed.

> **Note:** The rule "move the shorter pole" is not a rule of thumb; it is backed by the inequality `(j - l) · min(h[l], h[j]) < (r - l) · h[l]`. Whenever you use 2 pointers, find the 1 line that says why the side you drop can never be part of a better answer. If you cannot write that line, the method is probably wrong.

**C++.**

```cpp
int l = 0, r = n - 1;
long long best = 0;
while (l < r) {
    long long area = (long long)(r - l) * min(h[l], h[r]);
    best = max(best, area);
    if (h[l] < h[r]) l++;
    else r--;
}
```

The code uses 0-based indexes, so pole 1 is `h[0]` and the width is still `r - l`. The cast `(long long)(r - l)` matters only if `h` is an `int` array; our `h` is already `long long`, so the product is 64-bit either way, but the cast makes the intent clear.

**Java.**

```java
int l = 0, r = n - 1;
long best = 0;
while (l < r) {
    long area = (long) (r - l) * Math.min(h[l], h[r]);
    best = Math.max(best, area);
    if (h[l] < h[r]) l++;
    else r--;
}
```

In Java, `int * int` is computed in `int` and wraps around silently before it is stored in a `long`. So `long area = (r - l) * Math.min(a, b)` with `int` heights is still wrong. Either keep the heights in a `long[]`, as here, or cast 1 factor to `long` before multiplying.

**Complexity boxes.** The brute force is O(n^2). What is better? O(n log n) usually means sorting, but sorting destroys the positions, and the width is made of positions. Binary search needs something monotone, and the area as a function of `r` is not monotone. O(n) means 1 pass with O(1) work per step, which is exactly what the 2 fingers give: each step drops 1 pole, `n - 1` steps in all. We cannot beat O(n), because a single pole we never look at could be a giant that changes the answer.

## Writing The Solution

The code is short; the thinking is in the move rule. Sanity checks first:

- Do the fingers start at the first and the last pole, `l = 0` and `r = n - 1`?
- Is the area measured **before** a finger moves, so the pair `(l, r)` is counted?
- Does the finger at the **shorter** pole move? On a tie, does the code move exactly 1 finger, so the loop cannot get stuck?
- Is the loop condition `l < r`, so a pole is never paired with itself?
- Is the area computed in 64 bits, not just stored in 64 bits?
- Is `best` started at 0, which is safe because every area is at least 0?

**About the input size.** The largest tests have 2 · 10^5 numbers. C++ uses `ios::sync_with_stdio(false)` and `cin.tie(nullptr)`, and Java uses the small `In` class (a `BufferedReader` with a `StringTokenizer`) instead of `Scanner`. The output is a single number, so printing is not a concern here.

**Test it against the brute force.** A stress test is the best way to trust a pointer rule. Write a loop that makes random rows of 2 to 8 poles with heights 0 to 5, runs both programs, and stops at the first difference. Small heights give many ties, which is exactly where a pointer rule tends to break. A stress loop finds the "move the taller pole" bug within a few tries. It will not find the `int` overflow, because small inputs have small areas; that needs a test with tall poles far apart on purpose, and the hidden tests have one.

[[code-tabs]]

The C++ and Java code match step by step: read the heights, start the fingers at both ends, measure, move the shorter side, print `best`. The C version is the same loop with a hand-written `min`. JavaScript stores numbers as 64-bit floats, which hold every whole number up to about `9 · 10^15` exactly; our largest area is about `2 · 10^14`, so plain numbers are safe.

## Testing / Reflection

Let's run the code on Sample 1. We watch the 2 fingers: each step measures 1 area and then drops the shorter pole.

[[visual:rain-sheet-dry-run]]

The areas are 15, 16, 24, 4 and 1, and `best` ends at 24. Pole 1 is dropped first, then the right finger walks in from pole 6 to pole 3 while pole 2 stays.

**Time complexity:** O(n). Each step moves 1 finger by 1 position, and the fingers start `n - 1` positions apart, so the loop runs exactly `n - 1` times with O(1) work each time. For `n = 2 · 10^5` that is about `2 · 10^5` steps, against about `2 · 10^10` for the brute force.

**Space complexity:** O(1) besides the heights themselves: 2 fingers and 2 numbers.

Interesting observations:

- **Drop the bottleneck.** In a product limited by a `min`, the smaller side is the one that cannot improve, so it is the one to throw away.
- **2 pointers can work on unsorted data.** The chapter's first examples needed a sorted array. Here the heights are not sorted at all. What makes 2 pointers work is a proof that the dropped side is useless, not sortedness itself.
- **Width only shrinks.** Every step loses 1 metre of width, so a new best needs a taller shorter pole. This is why the loop can skip a long run of short poles at no cost.
- **Ties are harmless.** On equal heights, both poles are the bottleneck, and dropping either one is safe.
- **The middle poles are ignored by the formula, not by the loop.** The loop still visits them as candidate ends; it just never adds their heights to anything.

How we tested it:

- The brute force over all pairs checked every small test.
- Rows with short poles at both ends and 2 tall poles inside catch moving the taller pole.
- Rows whose best pair is in the middle (growing heights, spikes, a mountain) catch "widest pair or neighbours only".
- Rows with stumps of height 0, at the ends and in the middle, check that the fingers move past zeros correctly.
- Rows where every pole has the same height check the tie rule.
- 2 poles of `10^9` at both ends of a row of 2 · 10^5 give an area of about `2 · 10^14`, which catches `int`.
- 2 · 10^5 poles catch the O(n^2) loop over all pairs.

Common mistakes:

- Moving the finger at the taller pole.
- Moving both fingers on a tie (it happens to be safe here, but it is easy to get the loop condition wrong and skip the meeting point).
- Computing `(r - l) * min(...)` in 32 bits, even when the result is stored in a 64-bit variable.
- Using `l <= r`, which pairs a pole with itself (the area is 0, so it is harmless here, but it is a sign of a shaky loop).
- Thinking the poles between `l` and `r` block or hold the water.

Related problems in this chapter: `trapped-rainwater-two-ptr` (water held by every dip between many walls, where the middle walls do matter), `closest-pair-to-target` (opposite-end pointers on a sorted array, moving the side that is too small or too big) and `boats-of-two` (pairing the heaviest with the lightest, another "drop the side that cannot help" proof).

Interview follow-ups:

- **What if you must print the pair, not just the area?** Remember `l` and `r` whenever `best` improves. If many pairs tie, ask which one they want, for example the leftmost.
- **What if the poles are not 1 metre apart, but at given positions `x[i]` in increasing order?** Use `x[r] - x[l]` as the width. The proof is unchanged, because the width still shrinks whenever a finger moves inward.
- **What if the tank leaks through the middle poles, so the water level is the minimum height over all poles from `l` to `r`?** Then the middle poles matter, and the problem becomes "largest rectangle in a histogram", solved with a monotonic stack in O(n).
- **What if you can pick 3 poles and make 2 tanks side by side?** The 2 tanks share the middle pole. Try every middle pole `m`, and for each side you need the best partner: that is a harder problem, and a good one to discuss before coding.
- **Why is O(n) the best possible?** Any pole you never read could be `10^9` tall and change the answer, so every pole must be read at least once.

**Revision card:** fingers at the 2 ends; measure `(r - l) · min(h[l], h[r])`; move the finger at the shorter pole (tie: either); `n - 1` steps, O(n); 64-bit area; never move the taller pole.

**When 2 pointers squeeze a product limited by the smaller side, drop the smaller side: it is the only one that can never do better, and writing down why is what makes the method safe.**
