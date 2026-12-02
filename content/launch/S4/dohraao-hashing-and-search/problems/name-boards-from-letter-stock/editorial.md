## Problem

**Given a name `s`, the number of wooden pieces of each letter `a` to `z`, and `w` blank pieces that can each become any 1 letter, print the largest number of boards that each show the whole name.**

```
Input:
amar
60 0 0 0 4 0 0 0 0 0 3 0 27 0 0 0 0 25 0 0 0 0 0 0 0 0
5

Output:
28
```

One board of `amar` needs 2 `a`, 1 `m` and 1 `r`. For 28 boards that is 56 `a`, 28 `m` and 28 `r`. The stock has 60 `a`, 27 `m` and 25 `r`, so it lacks 1 `m` and 3 `r`: 4 letters, and the 5 blanks cover them. For 29 boards it lacks 2 `m` and 4 `r`, 6 letters, more than 5 blanks. So 28 is the most.

## Understand The Problem

Let's not jump to code. This is a review problem, so no chapter title tells us the tool. We read the statement slowly and collect the facts.

- **A board is 1 full copy of the name.** If the name has a letter twice, every board uses 2 pieces of it.
- **The stock is given as counts, 1 per letter.** We never see the pieces one by one.
- **A blank can become any letter, but only once.** After carving, it is used like any other piece. So the `w` blanks are 1 shared pool for all letters.
- **Letters that are not in the name do not help.** The 4 `e` and 3 `k` of Sample 1 stay in the cupboard.
- **We print 1 number:** the most complete boards. Half a board does not count.

The shape of the solution, before we know it:

```
read s, the 26 counts and w -> count each letter of s -> find the largest x that works -> print x
```

> **Note:** In a timed round, the first thing to pin down is what is shared. Here the blanks are shared between all letters. Many wrong answers come from treating a shared budget as if each letter had its own.

### Questions about the input

- How long is the name? **From 1 to 2 · 10^5 letters,** all lowercase.
- How big is a count? **From 0 to 10^12.** That is far over `int`, so the counts are 64-bit from the start.
- How many blanks? **From 0 to 10^12.**
- Can a count be 0 for a letter the name needs? **Yes.** Then every piece of that letter must come from the blanks.
- Does the order of letters in the name matter? **No.** Only how many times each letter appears.

### Questions about the output

- What do we print? **1 integer, the number of boards.**
- Can it be 0? **Yes,** when not even 1 board can be finished.
- How big can it be? A name of 1 letter with `10^12` pieces of it and `10^12` blanks gives `2 · 10^12` boards. **The answer needs 64 bits,** and it can be far bigger than `10^9`.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

**Example 1:** Sample 1, `amar`, `a = 60`, `m = 27`, `r = 25`, `w = 5` → `28`.

**Why this example?** It has a repeated letter (`a` twice), 2 letters that run short at different speeds, and letters in the stock that the name does not use. The blanks are just not enough for 1 more board, so it tests the exact limit.

**Example 2:** Sample 2, `om`, every count 0, `w = 7` → `3`.

**Why this example?** Every piece comes from the blanks. Each board uses 2 blanks, so 7 blanks make 3 boards and 1 blank is left over. It is the "no stock at all" corner.

**Example 3:** Sample 3, `kk`, `k = 999999999999`, `w = 1` → `500000000000`.

**Why this example?** The answer is huge, `5 · 10^11`. The stock alone gives `999999999999 / 2 = 499999999999` boards with 1 `k` left. That `k` plus the 1 blank make 1 more board, and the blanks are used up exactly. A check that wants the shortfall to be strictly less than `w` refuses that last board.

**Example 4:** `aab`, `a = 5`, `b = 1`, `w = 3` → `3`.

**Why this example?** For 3 boards we need 6 `a` and 3 `b`: we lack 1 `a` and 2 `b`, so 3 blanks, exactly `w`. For 4 boards we lack 3 `a` and 3 `b`, 6 blanks. So the answer is 3, and again the budget is used to the last blank.

Let's start from 0 boards and answer Example 1 the slow way, 1 board at a time. The name needs `a: 2, m: 1, r: 1` per board.

- Boards 1 to 25 use only the stock: after them we have `a = 10`, `m = 2`, `r = 0`, and still 5 blanks.
- Board 26: `a` from the stock (8 left), `m` from the stock (1 left), `r` from a blank (4 blanks left).
- Board 27: `a` (6 left), `m` (0 left), `r` from a blank (3 left).
- Board 28: `a` (4 left), `m` from a blank (2 left), `r` from a blank (1 left).
- Board 29 would need 1 `m` and 1 `r` from blanks, but only 1 blank is left. Stop.

So 28 boards. This is the brute force in words. Notice that it never mattered which board took which blank: after `x` boards, the blanks used are exactly the letters the stock lacks for `x` boards.

Why is that true? Look at 1 letter, say `r`. The `x` boards need `x` pieces of `r` in all. The stock gives as many as it has, up to `x`, and every missing `r` has to be a carved blank. It does not matter whether the blanks went to board 26 or board 28; the number of carved `r` is `max(0, x - 25)` either way. The same holds for every letter, and the letters never compete for the same stock piece. So the blanks used depend only on `x`, not on the order of the boards. **That is what makes a formula possible: "can `x` boards be made?" has an answer we can compute without building anything.**

### Reading the clues

This is a review chapter, so let's say which words point to which tool.

- **"each board shows the whole name"** and the stock given **per letter**: we must know how many times each letter appears in the name. That is a **frequency count**, 26 counters, the counting idea from the hashing chapters. The name itself can be thrown away once it is counted.
- **"the largest number of boards"**: we are asked for the best value of a whole number `x`. When the question is "the largest `x` that works", ask at once: **if `x` boards work, do `x - 1` boards work too?** Here yes: drop 1 board and give its pieces back. So "works" is true, true, ..., true, false, false, ... as `x` grows. That shape is the signal for **binary search on the answer**.
- **"counts up to `10^12`"**: the answer can be about `10^12`, so trying `x = 1, 2, 3, ...` is hopeless. A binary search needs only about 45 checks.
- **"a blank can become any letter"**: the check for a fixed `x` is a sum. For each letter, the shortfall is `max(0, need[c] · x - have[c])`. Add them up and compare with `w`.

So the plan is: count the letters, then binary search the largest `x` whose total shortfall is at most `w`.

**How does the shortfall grow?** Let's write it out for Sample 1. Up to 25 boards nothing is missing: `short(x) = 0`. The `r` pieces run out first, at 25 boards, so from there each extra board adds 1 to the shortfall: `short(26) = 1`, `short(27) = 2`. The `m` pieces run out at 27 boards, so after that each board adds 2 (1 `m` and 1 `r`): `short(28) = 4`, `short(29) = 6`. The `a` pieces would run out at 30 boards, and from then on each board adds 4, the full length of the name. So the shortfall is 0 for a while and then climbs, faster and faster, and it never comes down. With `w = 5` the last `x` at or under the line is 28. A binary search does not need this picture, only the fact that the curve never comes down, but the picture explains why it never does.

Observations:

- **The check is monotone.** The shortfall of every letter can only grow when `x` grows, so the total can only grow. Once it passes `w`, it stays above.
- **There is a simple upper bound.** Every board uses `L` pieces (`L` is the length of the name), and there are `have[a] + ... + have[z] + w` pieces in all. So `x ≤ (all pieces) / L`. In Sample 1 that is `(60 + 4 + 3 + 27 + 25 + 5) / 4 = 124 / 4 = 31`.
- **The lower bound is 0,** and 0 boards always work, because they need nothing.
- **Overflow is under control.** For any `x` up to that bound, `need[c] · x ≤ L · x ≤` all pieces, which is at most `27 · 10^12`. The sum of 26 shortfalls stays below `10^15`. All fits in 64 bits.

**A wrong turn first.** It is tempting to handle each letter on its own: "the letter `c` allows `(have[c] + w) / need[c]` boards, so the answer is the smallest of these". On Sample 1: `a` gives `(60 + 5) / 2 = 32`, `m` gives `(27 + 5) / 1 = 32`, `r` gives `(25 + 5) / 1 = 30`. The smallest is 30. **But this gives the wrong answer!** The answer is 28. The formula lets `m` use all 5 blanks and `r` use all 5 blanks at the same time, 10 blanks in all. **Lesson: when a budget is shared, the check must add up what everyone takes from it, not test each one alone.**

**A second wrong turn.** Someone copies the binary search from an earlier problem with the range `0 .. 10^9`. On Sample 3 the answer is `5 · 10^11`, so the search can never reach it and prints `10^9`. **But this gives the wrong answer!** **Lesson: take the bounds of a binary search from this problem's own limits. Here the upper bound is (all pieces) / L, not a number that worked elsewhere.**

### Brute force

Build the boards 1 at a time, as in the hand run.

```
boards = 0
loop:
    lack = sum over letters of max(0, need[c] - have[c])
    if lack > w: stop
    w -= lack
    for every letter: have[c] = max(0, have[c] - need[c])
    boards += 1
print boards
```

It is correct: each round takes the letters of 1 board from the stock and the missing ones from the blanks, and stops at the first board that cannot be finished. It does about 26 steps per board.

How slow is it? The answer can be `2 · 10^12` boards. Even at `10^9` simple steps per second, `26 · 2 · 10^12` steps would take more than 14 hours. Our C++ version of this loop runs out of time on every test with a large answer, including Sample 3. A small trick, "first make the `min(have[c] / need[c])` boards that need no blank at once", helps only until the blanks start to be used, and with `w = 10^12` there are still up to `10^12` rounds left. Our `brute.py` uses that trick and is fine for tests with few blanks.

Where is the waste? We do not need to know the boards 1 by 1. We only need a yes or no for "can `x` boards be made?", and that has a formula.

### Optimal

**Step 1: count.** `need[c]` = how many times letter `c` appears in the name. 1 pass over the name.

**Step 2: the check.** For a number `x`:

```
short(x) = sum over c of max(0, need[c] * x - have[c])
x boards can be made  <=>  short(x) <= w
```

**Step 3: binary search the largest `x` with `short(x) ≤ w`.** We use the closed template: `lo = 0`, `hi = (all pieces) / L`, and an answer variable.

```
lo = 0, hi = (have[a] + ... + have[z] + w) / L, ans = 0
while lo <= hi:
    mid = lo + (hi - lo) / 2
    if short(mid) <= w: ans = mid, lo = mid + 1   # mid works: try more
    else:               hi = mid - 1              # mid is too many
print ans
```

When `mid` works, it is a candidate, so we save it in `ans` and look for something bigger on the right. When it fails, every bigger number fails too, so we look left. The loop ends when `lo > hi`, and `ans` holds the last value that worked, which is the largest one.

Let's walk Sample 1. `need: a = 2, m = 1, r = 1`, `have: a = 60, m = 27, r = 25`, `w = 5`, `hi = 31`.

| `lo` | `hi` | `mid` | lack of `a`, `m`, `r` | `short(mid)` | works? |
|---|---|---|---|---|---|
| 0 | 31 | 15 | 0, 0, 0 | 0 | yes, `ans = 15` |
| 16 | 31 | 23 | 0, 0, 0 | 0 | yes, `ans = 23` |
| 24 | 31 | 27 | 0, 0, 2 | 2 | yes, `ans = 27` |
| 28 | 31 | 29 | 0, 2, 4 | 6 | no |
| 28 | 28 | 28 | 0, 1, 3 | 4 | yes, `ans = 28` |

After the last row `lo = 29 > hi = 28`, and we print 28. 5 checks instead of 28 rounds; with an answer near `10^12` it is about 45 checks instead of `10^12` rounds.

Sample 2 is short too. `need: m = 1, o = 1`, every count is 0, `w = 7`, so `hi = 7 / 2 = 3`. The search checks `mid = 1` (shortfall 2, works, `ans = 1`), `mid = 2` (shortfall 4, works, `ans = 2`) and `mid = 3` (shortfall 6, works, `ans = 3`). Then `lo = 4 > hi = 3`, and we print 3. Here the upper bound itself is the answer, which checks that the search includes `hi`.

And Sample 3: `need[k] = 2`, `have[k] = 999999999999`, `w = 1`. For `x = 500000000000`, the stock lacks `10^12 - 999999999999 = 1` piece, and `1 ≤ 1`: it works. For 1 more board the stock lacks 3 pieces: it fails. So the answer is `500000000000`, and the test `short ≤ w` must use `≤`.

> **Note:** The closed template has 3 parts that must agree: `while (lo <= hi)`, `lo = mid + 1` and `hi = mid - 1`, and an answer variable that is set only when `mid` works. Do not mix it with `hi = mid` from another template, or the loop can run forever.

**C++.**

```cpp
long long total = w;
for (long long x : have) total += x;
long long lo = 0, hi = total / L, ans = 0;
while (lo <= hi) {
    long long mid = lo + (hi - lo) / 2;
    long long shortBy = 0;
    for (int c = 0; c < 26; c++)
        if (need[c] * mid > have[c]) shortBy += need[c] * mid - have[c];
    if (shortBy <= w) {
        ans = mid;
        lo = mid + 1;
    } else {
        hi = mid - 1;
    }
}
```

`need` is a `vector<long long>`, so `need[c] * mid` is computed in 64 bits. If `need` were `int` and `mid` `long long`, C++ would still convert, but it is clearer to keep every number in the check 64-bit.

**Java.**

```java
long total = w;
for (long x : have) total += x;
long lo = 0, hi = total / L, ans = 0;
while (lo <= hi) {
    long mid = lo + (hi - lo) / 2;
    long shortBy = 0;
    for (int c = 0; c < 26; c++)
        if (need[c] * mid > have[c]) shortBy += need[c] * mid - have[c];
    if (shortBy <= w) {
        ans = mid;
        lo = mid + 1;
    } else {
        hi = mid - 1;
    }
}
```

The counts are read with `nextLong()`. `Integer.parseInt` on `999999999999` throws an exception, so an `int` here is not just a wrong answer, it is a crash.

**Why is it correct?** The check is exact: after `x` boards the stock of letter `c` has given `min(have[c], need[c] · x)` pieces, and the rest, `max(0, need[c] · x - have[c])`, must come from blanks. Different letters cannot share a piece, so the blanks needed are the sum. The check is monotone, so the set of good `x` is `0, 1, ..., X` for some `X`, and the upper bound is never below `X`, because `X` boards use `X · L` pieces. The closed binary search over `0 .. hi` finds the last good value of a true-then-false sequence.

**Is there a direct formula?** Yes, with more care. Sort the needed letters by `have[c] / need[c]`, the number of boards each could make alone. Between 2 neighbouring values the shortfall grows in a straight line, so you can walk the letters in order and solve 1 division in the right piece. It is O(26 log 26), but it is easy to get an off-by-one in the pieces. With only 26 letters, the binary search costs about `45 · 26` steps, so it is just as fast in practice and much safer in a timed round.

**Complexity boxes.** The brute force is O(answer · 26), hopeless. Counting the name is O(L) and cannot be avoided, because we must read it. The search adds O(26 · log(answer)), about 1,200 steps. So O(L + 26 log(answer)) in all.

## Writing The Solution

Sanity checks first:

- Are the counts, `w`, `lo`, `hi`, `mid`, `ans` and the shortfall all 64-bit?
- Is the upper bound `(all pieces) / L`, not a fixed `10^9`?
- Is the test `shortBy <= w`, with `<=`?
- Are letters with `need[c] = 0` skipped automatically? They are: `0 · mid > have[c]` is never true.
- Is `ans` set only when `mid` works, and does it start at 0?

**About the upper bound.** Any bound that is never below the true answer works. `(all pieces) / L` is the simplest safe one. Another good one is `min over needed letters of have[c] / need[c] + w`, because each blank can add at most 1 board. Both keep `need[c] · mid` small enough for 64 bits. A bound that is too large, like `4 · 10^18`, is dangerous: `need[c] · mid` with `need[c] = 2 · 10^5` would overflow even a `long long`, and the check would give nonsense. So the bound is not only about speed; it is also what keeps the products safe.

**About the name.** It can have `2 · 10^5` letters. Read it as 1 token and count it once. Nothing in the search looks at it again.

**Test it against the brute force.** A stress test with short names (up to 6 letters from 3 different ones), counts up to 30 and `w` up to 30 runs the brute force in no time, and it finds the per-letter blank mistake within a few tries, because 2 short letters are common. The strict `<` test needs a case where the blanks are used exactly; random small tests hit it often too, and the hidden tests have many on purpose. The `10^9` bound needs a huge answer, which random small tests never have, so the hidden tests include names of 1 to 5 letters with counts near `10^12`.

[[code-tabs]]

The 5 programs are the same search. Python, C++, Java and C count the letters into an array of 26 and run the closed binary search. JavaScript uses `BigInt` for the counts and the shortfall: a plain number is exact only up to about `9 · 10^15`, and while our sums stay below that, `BigInt` removes the need to prove it.

## Testing / Reflection

Let's run the code on Sample 1. We watch the search range shrink, the shortfall at each `mid`, and the answer.

[[visual:name-boards-dry-run]]

The checks try 15, 23, 27, 29 and 28 boards. Only 29 needs more than 5 blanks, so the last good value, 28, is printed.

**Time complexity:** O(L) to count the name, plus O(26 · log(hi)) for the search. With `hi` up to `2.7 · 10^13`, the search does at most about 45 checks of 26 letters each.

**Space complexity:** O(1) beyond the name: 2 arrays of 26 numbers.

Interesting observations:

- **"The largest `x` that works" plus "fewer always works" means binary search on the answer.** The check is where the problem lives.
- **A shared budget is checked as a sum.** The blanks go to whichever letters are short, so the check adds all shortfalls before comparing with `w`.
- **The bounds come from the problem.** Every board uses `L` pieces, which gives an upper bound that is always safe and keeps the products in 64 bits.
- **Counting first shrinks the input.** A name of `2 · 10^5` letters becomes 26 numbers, and the search never touches the name again.

How we tested it:

- The brute force checked every small test, built 1 board at a time.
- Tests where the boards use the blanks exactly, like Example 4 and Sample 3, catch a strict `<` test.
- Names with 2 or more short letters catch letting each letter use all the blanks.
- Names of 1 to 5 letters with counts near `10^12` give answers near `10^12`, which catch a search capped at `10^9` and make building boards 1 at a time far too slow.
- Stocks with no letter of the name, so only blanks help, and stocks with no blanks at all.
- A name of `2 · 10^5` letters checks that counting is done once.
- The largest answer, `2 · 10^12`, comes from a name of 1 letter with `10^12` pieces and `10^12` blanks.

Common mistakes:

- Letting every letter use all `w` blanks on its own.
- Searching only up to `10^9`.
- Testing `short < w` instead of `short ≤ w`.
- Reading the counts as `int`.
- Mixing templates, such as `hi = mid` with `while (lo <= hi)`, which can loop forever.

Edge cases tested: a name of 1 letter; no stock and only blanks; no blanks; a stock where nothing helps; repeated letters; every letter of the alphabet once; the exact use of all blanks; and answers from 0 up to `2 · 10^12`.

Related problems in this chapter: `cube-tower-height` (binary search on a whole number with an overflow-safe check), `least-frequent-badge` (counting with a map) and `kth-free-locker` (binary search on a sorted array instead of on the answer).

Interview follow-ups:

- **What if a blank costs money and you must reach exactly `b` boards?** The blanks needed are `short(b)`, so the cost is that times the price. No search is needed.
- **What if every board must show a different name?** Then the boards are no longer copies of 1 pattern, and the check is no longer monotone in a single number. It becomes a matching or flow question.
- **What if a blank can only become a vowel?** Keep 2 budgets: the vowel shortfall must be at most the number of vowel blanks, and the consonant shortfall must be 0, or count consonant blanks separately. The search stays the same.
- **What if `q` schools each ask with their own number of blanks?** The counts do not change, so count once and run 1 search per school: O(L + q · 26 · log(hi)). With the piecewise picture of the shortfall you could even answer each school with a binary search over the 26 break points.
- **What if the name has capital letters and digits too?** Use an array of 62 or a hash map from character to count. The search does not change.

**Revision card:** count the 26 letters of the name; `x` boards work when the summed shortfall `max(0, need[c] · x - have[c])` is at most `w`; closed binary search on `0 .. (all pieces) / L` with an answer variable; everything 64-bit; the blanks are shared.

**When the question is "the most copies you can build" and fewer copies always fit, stop building them one by one: write a yes or no check for `x` copies and binary search the largest `x`.**
