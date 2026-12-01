## Problem

**Given a record `s` of `n` days, `1` for a practised day and `0` for a missed day, strike out exactly 1 day and print the longest run of `1`s that is left.**

```
Input:
8
11011101

Output:
5
```

Strike out day 3, the first `0`. The record becomes `1111101`, and its longest run of `1`s is 5 days long. No other choice does better: striking out day 7 gives `1101111` with a best run of 4, and striking out a practised day only breaks a run.

## Understand The Problem

Let's not jump to code. The problem is short, but it has 2 words that change everything: **exactly 1**. So let's take the statement apart.

- **The record:** a string of `0` and `1`, 1 character per day, in order.
- **The card:** removes exactly 1 day. The 2 neighbours of that day then stand next to each other. This is a **deletion**, not a flip: the day does not turn into a `1`, it disappears.
- **The streak:** the longest block of `1`s standing next to each other after the deletion.
- **It is compulsory.** Even if Ishaan never missed a day, 1 day goes. This is the part that is easy to miss.

> **Note:** In an interview, repeat the task back in your own words before you solve it: "I delete exactly 1 character, it may be a 1, and I want the longest run of 1s left; on an all-1 string the answer is n - 1." One sentence like that catches the 2 traps of this problem before any code exists.

The shape of the solution, before we know it:

```
read n and s -> scan the record once -> print 1 number
```

### Questions about the input

- How many days? **From 1 to 2 · 10^5.**
- Which characters? **Only `0` and `1`.** No spaces inside the string.
- Can every day be `0`? **Yes.** Then no `1` is left anywhere, and the answer is 0.
- Can every day be `1`? **Yes.** Then the card still removes a `1`, and the answer is `n - 1`.
- Can `n` be 1? **Yes.** Striking out the only day leaves nothing: the answer is 0.

### Questions about the output

- What is printed? **1 integer, the length of the best run.** Not which day to strike out.
- Can it be 0? **Yes:** all days missed, or a single day.
- How big can it get? **At most `n - 1`,** because 1 day always goes. That fits easily in an `int`.

Now we know the task. Let's find the solution.

**Deletion or flip? A small table.** These 2 rules are easy to confuse, so let's put them side by side on the record `1101`:

| card | what happens to day 3 | record after | longest run |
|---|---|---|---|
| deletion (this problem) | it disappears | `111` | 3 |
| flip (a different problem) | it becomes a `1` | `1111` | 4 |

The flip keeps 4 days, the deletion keeps 3. The window we will find is the same in both cases; only the score changes by 1. Keep this table in mind: it is the reason for the `- 1` everywhere below.

## Coming Up With The Solution

Let's answer a few records by hand.

**Example 1:** `11011101` → `5`.

**Why this example?** It has 2 missed days, and they are not equal choices. Striking out day 3 joins a run of 2 with a run of 3. Striking out day 7 joins the run of 3 with a run of 1. The answer needs the better of the 2 joins, so a solution that only looks at the first `0` or only at the last one can fail.

**Example 2:** `11111` → `4`.

**Why this example?** There is no `0` to strike out, so a `1` must go. It is the trap in its cleanest form: the natural answer "5, nothing is broken" is wrong.

**Example 3:** `110011011` → `4`.

**Why this example?** It has 2 missed days next to each other, at days 3 and 4. Striking out one of them leaves the other one in place, so the runs on both sides never join. The best choice is day 7, which joins `11` and `11` into 4.

**Example 4:** `1` → `0`, and `00000` → `0`.

**Why this example?** These are the smallest answers. With a single day the record becomes empty. With no `1` at all there is nothing to count, whatever we strike out.

Let's start from day 1 and solve Example 1 by trying every day, the most direct way.

- Strike day 1: `1011101`, runs 1, 3, 1 → best 3.
- Strike day 2: `1011101`, the same → 3.
- Strike day 3: `1111101`, runs 5, 1 → 5.
- Strike day 4: `1101101`, runs 2, 2, 1 → 2.
- Strike day 5: `1101101` → 2.
- Strike day 6: `1101101` → 2.
- Strike day 7: `1101111`, runs 2, 4 → 4.
- Strike day 8: `1101110`, runs 2, 3 → 3.

The best is 5, from day 3.

Observations:

- **Striking out a `1` never helps when a `0` exists.** It can only shorten a run or split one. Striking out a `0` keeps every run and may join 2 of them.
- **So the useful move is: pick 1 missed day and join the runs on its 2 sides.** The new run is "the `1`s just before it" plus "the `1`s just after it".
- **The joined run is a block of the record with exactly 1 `0` inside.** Reading it the other way: take any block of days with at most 1 `0`, strike that `0` out, and the rest of the block is a run of `1`s.
- **The answer is "longest block with at most 1 zero" minus 1.** If the block has 1 zero, that zero is the struck-out day. If it has no zero (the whole record is `1`s), the card still removes 1 of its days. Either way, 1 day of the block is lost.

**Recap.** (1) Only a missed day is worth striking out, unless there is none. (2) Striking out a missed day joins the runs on its 2 sides. (3) A joined run is a window with 1 zero, minus that zero. (4) A record with no zero still loses 1 day. So: **longest window with at most 1 zero, minus 1.**

That last observation is the whole problem. Before we use it, let's make sure the first observation is really true, because everything rests on it. Suppose the record has at least 1 `0`, and we strike out a `1` instead. That `1` belonged to some run. Deleting it makes that run 1 shorter and leaves every other run as it was, so the longest run after the deletion is at most the longest run before it. Now strike out a `0` that stands next to the longest run (there is always one, unless the longest run fills the whole record, which cannot happen when a `0` exists). That run survives whole and may grow by joining its neighbour. So some `0` is always at least as good as any `1`.

With that settled, the recap turns "choose a deletion" into "find the **longest window with at most 1 zero**", which is the first shape this chapter's lesson taught.

**A wrong turn first.** It is tempting to solve the window problem and print its length. On Example 1 the longest window with at most 1 zero is days 1 to 6, `110111`, of length 6. So we print 6. **But this gives the wrong answer!** The `0` on day 3 is inside the window, and the card removes it, so only 5 days are left. **Lesson: when a window stands for "something after a change", check what the change does to the length. Here the deleted day must be subtracted.**

**A second wrong turn.** After fixing that, someone writes the answer as "window length minus the number of zeros in it". On a window with 1 zero that is right. On Example 2, `11111`, the window has 0 zeros and the formula gives 5. **But this gives the wrong answer!** The card is compulsory, and on an all-`1` record it removes a practised day. **Lesson: read every word of the rule. "Exactly 1" means that the length always drops by 1, zero or no zero.** So the answer per window is simply `length - 1`, which is `right - left` for a window `s[left..right]`.

### Brute force

The plain way follows the story: try every day as the struck-out day, build the record without it, and find its longest run.

```
best = 0
for each day i:
    rest = s without s[i]
    best = max(best, longest run of 1s in rest)
print best
```

It is clearly correct, because it tries every possible use of the card. It costs `n` deletions times `n` characters to rebuild and scan, so O(n^2).

A slightly smarter brute force uses the window idea without the 2 pointers: from every start day `i`, walk right while at most 1 zero has been seen, and score `length - 1`.

```cpp
int best = 0;
for (int i = 0; i < n; i++) {
    int zeros = 0, j = i;
    while (j < n) {
        if (s[j] == '0' && ++zeros > 1) break;
        j++;
    }
    best = max(best, j - i - 1);   // the window s[i..j-1], minus the struck-out day
}
```

```java
int best = 0;
for (int i = 0; i < n; i++) {
    int zeros = 0, j = i;
    while (j < n) {
        if (s.charAt(j) == '0' && ++zeros > 1) break;
        j++;
    }
    best = Math.max(best, j - i - 1);   // the window s[i..j-1], minus the struck-out day
}
```

How slow is that? When the missed days are many, each walk stops soon. When they are rare, each walk runs far. With no `0` at all, the walk from day `i` reaches the end: `n + (n - 1) + ... + 1`, about `n^2 / 2` steps. For `n = 2 · 10^5` that is `2 · 10^10` steps. In C++ our tests take 6 to 8 seconds this way, against a 1 second limit.

Where is the waste? The walk from day `i + 1` repeats almost all of the walk from day `i`. When we move the start 1 day to the right, the far end can only stay or move right, never left: a block with at most 1 zero stays valid when we cut a day off its front. So there is no reason to walk back.

### Optimal

Keep 2 pointers, `left` and `right`, and the count `zeros` of missed days inside `s[left..right]`.

1. Move `right` 1 day at a time. If `s[right]` is `0`, add 1 to `zeros`.
2. **While** `zeros > 1`, the window is broken. Move `left` right by 1; if the day that leaves is a `0`, take 1 off `zeros`.
3. Now the window has at most 1 zero. Its score is `right - left`: the length `right - left + 1`, minus the struck-out day. Keep the best.

Each day enters the window once (when `right` reaches it) and leaves at most once (when `left` passes it). That is at most `2n` pointer moves in all, so O(n) time and O(1) extra space.

Let's walk Example 1, `s = 11011101`, with 0-based positions (day = position + 1):

| right | s[right] | zeros after adding | left after shrinking | score right - left | best |
|---|---|---|---|---|---|
| 0 | 1 | 0 | 0 | 0 | 0 |
| 1 | 1 | 0 | 0 | 1 | 1 |
| 2 | 0 | 1 | 0 | 2 | 2 |
| 3 | 1 | 1 | 0 | 3 | 3 |
| 4 | 1 | 1 | 0 | 4 | 4 |
| 5 | 1 | 1 | 0 | 5 | 5 |
| 6 | 0 | 2 → 1 | 3 | 3 | 5 |
| 7 | 1 | 1 | 3 | 4 | 5 |

At `right = 6` the second `0` comes in. The `while` moves `left` from 0 to 3: positions 0 and 1 are `1`s and do not change `zeros`; position 2 is the old `0`, so `zeros` drops back to 1 and the loop stops with `left = 3`. The window is now `s[3..6] = 1110`, which stands for "days 4 to 7, strike out day 7". The best stays 5, found at `right = 5`: the window `s[0..5] = 110111`, strike out day 3.

Now Example 2, `11111`: `zeros` stays 0, `left` stays 0, and the scores are 0, 1, 2, 3, 4. The answer is 4, with no special case. The formula `right - left` already removes 1 day from a window without zeros.

And Example 3, `110011011`: at position 3 the second `0` comes in, and `left` walks past position 2, leaving `s[3..3] = 0`. From there the window grows to `s[3..5] = 011` (score 2), then position 6 brings a second `0`, `left` walks to 4, and the window grows to `s[4..8] = 11011` with score 4. That is the answer.

> **Note:** The shrink is a `while`, and it checks the count, `zeros > 1`. An `if` that moves `left` by only 1 step can leave both zeros inside the window, for example when the day that leaves is a `1`. The `while` keeps moving until the window is valid again, and only then is the score `right - left` the score of a real use of the card.

**Why is it correct?** For every `right`, the loop leaves `left` at the smallest position where `s[left..right]` has at most 1 zero. Any window ending at `right` and starting earlier has 2 zeros or more, so it is not allowed. So for each `right` we score the longest allowed window that ends there, and the best window overall ends at some `right`. And every allowed window maps to a real use of the card: strike out its zero, or any of its days when it has none. So the best score is exactly the best streak.

**Another way to see it: runs around each zero.** For each `0` at position `i`, let `before[i]` be the length of the run of `1`s ending just before it and `after[i]` the run starting just after it. Striking out that `0` gives `before[i] + after[i]`. Take the maximum over all zeros; if there is no `0`, the answer is `n - 1`. This is also O(n), with 2 extra arrays. It is a fine solution, and a good check on the window, but it needs the special case written by hand. Forgetting it and printing `n` is one of the wrong solutions in our tests. The window gets the special case for free.

Here is that version, because it is a good second opinion:

```cpp
vector<int> before(n), after(n);
for (int i = 0; i < n; i++) before[i] = s[i] == '1' ? (i ? before[i - 1] : 0) + 1 : 0;
for (int i = n - 1; i >= 0; i--) after[i] = s[i] == '1' ? (i + 1 < n ? after[i + 1] : 0) + 1 : 0;
int best = -1;
for (int i = 0; i < n; i++)
    if (s[i] == '0') best = max(best, (i ? before[i - 1] : 0) + (i + 1 < n ? after[i + 1] : 0));
if (best < 0) best = n - 1;   // no missed day: the card removes a practised day
```

```java
int[] before = new int[n], after = new int[n];
for (int i = 0; i < n; i++) before[i] = s.charAt(i) == '1' ? (i > 0 ? before[i - 1] : 0) + 1 : 0;
for (int i = n - 1; i >= 0; i--) after[i] = s.charAt(i) == '1' ? (i + 1 < n ? after[i + 1] : 0) + 1 : 0;
int best = -1;
for (int i = 0; i < n; i++)
    if (s.charAt(i) == '0') best = Math.max(best, (i > 0 ? before[i - 1] : 0) + (i + 1 < n ? after[i + 1] : 0));
if (best < 0) best = n - 1;   // no missed day: the card removes a practised day
```

`best` starts at -1 so that "no zero was seen" is easy to detect. On Example 1, the `0` at position 2 has `before = 2` and `after = 3`, giving 5, and the `0` at position 6 has `before = 3` and `after = 1`, giving 4. The answer is 5, the same as the window. On Example 3, the `0`s at positions 2 and 3 give `2 + 0` and `0 + 2`, and the `0` at position 6 gives `2 + 2 = 4`. Both methods agree, which is what we want from a second opinion.

**Complexity boxes.** The brute force is O(n^2). O(n log n) would mean sorting or binary search, and neither fits: the days must stay in order, and nothing here is monotone to search on. O(n) means 1 pass with O(1) work per step on average, which is exactly what the 2 pointers give. We cannot beat O(n), because every day must at least be read.

## Writing The Solution

If the table above is clear, the code is short. Sanity checks first:

- Is `zeros` raised when a `0` enters at `right`, and lowered only when a `0` leaves at `left`?
- Is the shrink a `while (zeros > 1)`, placed before the score?
- Is the score `right - left`, not `right - left + 1`?
- Does an all-`1` record give `n - 1` and a 1-day record give 0, without any `if`?
- Is the string read as 1 token, with fast input in C++ and Java?

**C++.**

```cpp
int best = 0, zeros = 0, left = 0;
for (int right = 0; right < n; right++) {
    if (s[right] == '0') zeros++;
    while (zeros > 1) {
        if (s[left] == '0') zeros--;
        left++;
    }
    best = max(best, right - left);
}
```

**Java.**

```java
int best = 0, zeros = 0, left = 0;
for (int right = 0; right < n; right++) {
    if (s.charAt(right) == '0') zeros++;
    while (zeros > 1) {
        if (s.charAt(left) == '0') zeros--;
        left++;
    }
    best = Math.max(best, right - left);
}
```

The 2 programs match line by line. In Java, `s.charAt(i)` on a `String` is fast; there is no need for a `char[]` here. In C++, read the record with `cin >> s` into a `std::string`; with `ios::sync_with_stdio(false)` and `cin.tie(nullptr)`, 2 · 10^5 characters take no time.

**A stress test.** The brute force that tries every day is 6 lines in Python. Run it against the window on random records of length 1 to 12 with a random mix of `0`s and `1`s. Within a few seconds it shows any slip: the `+ 1` in the score fails on almost every record, and printing `n` for no zeros fails on the first all-`1` record. Small records also make the failing case easy to read.

**Read the record as a string, not as a number.** A record like `0011` looks like a number, and some learners read it with `cin >> x` into a `long long`, or with `int(input())` in Python. That drops the leading zeros (`0011` becomes 11) and, for long records, overflows or becomes a huge integer. The record is text: read it into a `string` in C++, a `String` in Java, and keep it as a `str` (or bytes) in Python.

[[code-tabs]]

The C version is the same loop over a `char` array read with `scanf("%s")`. The JavaScript version reads all of stdin, takes the second token as the record and runs the same loop. All 5 versions keep only 3 integers besides the string.

## Testing / Reflection

Let's run the code on Sample 1, `11011101`. We watch the window grow, see the second missed day push `left` past day 3, and see the best score stay at 5.

[[visual:tabla-streak-dry-run]]

The window grows to days 1 to 6 with 1 missed day and scores 5. Day 7 brings a second missed day, so `left` moves past day 3. The later windows score 3 and 4, so 5 is printed.

**Time complexity:** O(n). `right` moves `n` times and `left` moves at most `n` times in total, so the whole run is at most `2n` steps. For `n = 2 · 10^5` that is about `4 · 10^5` steps, against `2 · 10^10` for the walk from every start.

**Space complexity:** O(1) besides the input string: 3 integers.

Interesting observations:

- **A deletion becomes a window.** "Remove 1 element, then measure" turned into "find a window with at most 1 bad element". This turn is worth remembering: many "change at most k things" problems become a window with at most k bad things.
- **Deletion costs length, a flip does not.** If the card turned a `0` into a `1`, the answer would be the window length itself. Here the day disappears, so the answer is the length minus 1. Same window, different score.
- **"Exactly" versus "at most".** With "at most 1 day struck out", an all-`1` record would give `n`. With "exactly 1", it gives `n - 1`. 1 word, 1 test, 1 different answer.
- **The window remembers only a count.** We never store where the zero is; `zeros` and the 2 pointers are enough, because the `while` finds the old zero again by walking `left` forward. A version that remembers the position of the last zero can jump `left` there in 1 step, which is the same idea with less walking.
- **The pointers only move right.** That is the amortised argument of the lesson: each day enters once and leaves once, so the total work is linear even though there is a loop inside a loop.

How we tested it:

- The brute force, trying every struck-out day, checked every small test.
- Records with no `0`, of length 2, 2000 and 2 · 10^5, catch printing `n` instead of `n - 1`.
- Records with no `1` and records of 1 day check the answer 0.
- A single `0` at the first day, at the last day and in the middle checks that the window covers the whole record.
- 2 `0`s next to each other check that 2 runs are not joined across 2 missed days.
- Every sample catches the `+ 1` in the score.
- Records of 2 · 10^5 days with only a few `0`s, or none, make the walk from every start take `2 · 10^10` steps.

A habit that pays off here: after reading the statement, write the 3 smallest inputs that test its special words (`1`, `11`, `0`) and their answers (0, 1, 0) before writing any code. They take a minute, and 2 of them catch the 2 traps of this problem.

Common mistakes:

- Printing the window length, `right - left + 1`, so every answer is 1 too big.
- Treating the card as optional and printing `n` on an all-`1` record.
- Treating the card as a flip, so the struck-out `0` is counted as a practised day.
- Lowering `zeros` when any day leaves, instead of only when a `0` leaves.
- Restarting the walk from every start day, which is O(n^2).

Related problems in this chapter: `longest-ones-after-k-flips` (the same window with at most `k` zeros, where a flip keeps the length), `longest-same-after-k-replacements` (the window is valid when its length minus its most common letter is at most `k`) and `longest-at-most-two-kinds` (a window limited by the number of different values inside).

Interview follow-ups:

- **What if the card may strike out up to `k` days?** The window allows at most `k` zeros, and the answer is the window length minus the zeros inside it. Striking out a `1` never helps, so only zeros are struck out, and an all-`1` record gives `n`. Talk through "exactly" versus "at most" with the interviewer before you code.
- **What if the card is optional?** Then the answer is the longest window with at most 1 zero, minus the number of zeros in it: `n` on an all-`1` record.
- **What if you must also print which day to strike out?** Remember the `right` and `left` of the best window; the day is the `0` inside it, or any day of it when it has no `0`.
- **What if the record arrives 1 day at a time and you must answer after each day?** The window works online: after each new day, `best` is the answer for the record so far.
- **What if the record is circular, so the last day is followed by the first?** Run the window over the record written twice, with windows limited to `n - 1` days after the deletion, or handle the wrap-around run separately.

**Revision card:** longest window with at most 1 zero; answer = `right - left` (length minus the struck-out day); all `1`s gives `n - 1`, 1 day gives 0; O(n), O(1) space; never print the window length, never skip the card.

**When a problem says "remove exactly 1", look for the window that holds the removed item, and then subtract it from the length every time.**
