## Problem

**A word `s` of `n` letters is typed `m` times only up to `p[i]` letters, and then 1 time in full. For each of the 26 letters, count how many times it was typed in all.**

```
Input:
1
5 2
train
2 4

Output:
2 0 0 0 0 0 0 0 2 0 0 0 0 1 0 0 0 3 0 3 0 0 0 0 0 0
```

The station master taps `tr`, then `trai`, then the whole `train`. So `t` and `r` are tapped 3 times, `a` and `i` 2 times, and `n` 1 time. The 26 numbers are the counts of `a, b, c, ..., z` in that order: `a` is the 1st number (2), `i` the 9th (2), `n` the 14th (1), `r` the 18th (3) and `t` the 20th (3).

## Understand The Problem

Let's not jump to code. First let's see what 1 try really taps.

Every try starts from the first letter. A failed try with `p[i] = 4` taps letters 1, 2, 3 and 4 of the word, then stops. The last try taps letters 1 to `n`. So **every try taps a prefix of the word**: the first `p[i]` letters, or all `n`.

Now the details that decide the output:

- **The last, full try always happens.** Even if `m` failed tries came first, the word is tapped once completely at the end.
- **`p[i]` counts letters, and they are tapped correctly.** A try with `p[i] = 2` taps 2 letters, not 1 and not 3.
- **Letters repeat inside the word.** In `banana`, the letter `a` sits at positions 2, 4 and 6, so its total is the sum over those 3 positions.
- **We print all 26 counts,** with 0 for letters that are not in the word.
- **There are `t` messages.** Counts start again from 0 for each message.

The shape of the solution, before we know it:

```
read the message -> for every position k: how many tries tap it? -> add that to the letter at k -> print 26 counts
```

> **Note:** When many operations each cover a **prefix** (or any range) of an array, stop following the operations. Ask the opposite question: for 1 position, how many operations cover it? The answer is usually 1 running count.

### Questions about the input

- How long is a word? **From 2 to 2 · 10^5 letters,** and the sum over all messages is at most 2 · 10^5.
- How many failed tries? **From 1 to 2 · 10^5,** with the same limit on the sum.
- What is `p[i]`? **From 1 to `n - 1`.** A failed try taps at least 1 letter and never the whole word.
- Can 2 tries stop at the same place? **Yes,** and both count.

### Questions about the output

- How big can a count be? **Up to `(m + 1) · n`,** about `2 · 10^5 · 2 · 10^5 = 4 · 10^10` for a word of 1 letter. That is more than `2^31 - 1`, so the totals need 64 bits: `long long` in C++, `long` in Java.
- How many numbers per message? **Always 26,** on 1 line, separated by spaces.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

The statement does not name a tool. The clue is in the shape of each try: **it always starts at letter 1** and stops after `p[i]` letters. Many prefixes, and a question about how often each position is used. Asking "how many prefixes reach position `k`?" turns the whole story into 1 running count from the end of the word, which is the prefix sum (or difference array) habit of this stage, read backwards.

Let's work out a few cases by hand first.

**Example 1:** `train` with stops `2 4` → `t 3, r 3, a 2, i 2, n 1`.

**Why this example?** The 2 failed tries stop at different places, so the counts form steps: 3, 3, 2, 2, 1 along the word. It also shows that the last letter is tapped only by the final try.

**Example 2:** `aaaa` with stops `1 1 3`, then `zyx` with stop `2` → `a 9`, then `x 1, y 2, z 2`.

**Why this example?** 2 tries stop at the same place, and the word is 1 repeated letter, so all position counts land on `a`. It also has 2 messages, so the counts must restart.

**Example 3:** `banana` with stops `5 5 1 2` → `a 8, b 5, n 6`.

**Why this example?** The stops are not sorted, and the same letter sits at several positions with different counts. `a` collects 4, 3 and 1 from positions 2, 4 and 6.

Let's start from index 0 on Example 1 and count each position by hand. Positions are 1-based in the story.

- Position 1 (`t`): the try with `p = 2` reaches it, the try with `p = 4` reaches it, and the final try reaches it. 3 taps.
- Position 2 (`r`): `p = 2` reaches it (it is the 2nd letter, still inside), `p = 4` too, and the final try. 3 taps.
- Position 3 (`a`): `p = 2` stops before it. `p = 4` and the final try reach it. 2 taps.
- Position 4 (`i`): `p = 4` reaches it, and the final try. 2 taps.
- Position 5 (`n`): only the final try. 1 tap.

Observations:

- **Position `k` is tapped by the final try and by every failed try with `p[i] ≥ k`.** That is the whole rule.
- **The count can only go down as `k` grows.** A try that reaches position 5 also reaches positions 1 to 4.
- **A letter's total is the sum of the counts of its positions.** We never need to know which try tapped what.

### Brute force

The plain way replays every try.

```
total[a..z] = 0
for each try length L in p[1], ..., p[m], n:
    for k = 1 to L:
        total[s[k]] += 1
print total
```

It is clearly correct: it does exactly what the station master does. How slow is it? Its work is the number of taps, `p[1] + ... + p[m] + n`. If every try stops at `n - 1`, that is about `m · n`. Our largest tests have `n = 2 · 10^5` and `m = 8 · 10^4` with every stop near the end, so about **1.6 · 10^10 taps**. That is many seconds even in C++. On small tests it is the perfect checker, and it is our `brute.py`.

> **Note:** "Replay what happens" is the first idea for any story problem, and it is a great checker. But estimate the total work first: here it is the sum of all `p[i]`, not `n + m`. A sum of lengths is the hidden product that makes a simulation slow.

### Optimal

Turn the rule into numbers. Let `stop[k]` be the number of failed tries with `p[i] = k` exactly. Then the number of failed tries with `p[i] ≥ k` is

```
stop[k] + stop[k + 1] + ... + stop[n - 1]
```

That is a **suffix sum** of `stop`. If we walk `k` from `n` down to 1 and keep a running sum, each step adds 1 number. Start the running sum at 1 for the final try:

```
stop[p[i]] += 1 for every failed try
run = 1                      // the final try reaches every position
for k = n down to 1:
    run += stop[k]           // tries that stop exactly at k start to count here
    total[s[k]] += run       // position k is tapped run times
```

There is another way to see the same thing, the **difference array** from the chapter "2D prefix sums and difference arrays". A try that taps positions 1 to `p` adds 1 to a whole range. In a difference array that is `+1` at position 1 and `-1` at position `p + 1`. Summing from the left then gives the count of each position. Our walk from the right is the same sum, just read from the other end: all the `+1`s are at position 1, so it is simpler to collect the "ends" from the right.

Let's walk Example 1. The stops are 2 and 4, so `stop[2] = 1` and `stop[4] = 1`, and every other `stop` is 0.

```
k:          5   4   3   2   1
letter:     n   i   a   r   t
stop[k]:    0   1   0   1   0
run:        1   2   2   3   3
```

So `n` gets 1, `i` gets 2, `a` gets 2, `r` gets 3 and `t` gets 3. Those are the hand counts.

Example 3 shows letters adding up. For `banana` with stops `5 5 1 2`: `stop[5] = 2`, `stop[2] = 1`, `stop[1] = 1`. Walking from `k = 6`: run is 1 (`a`), 3 (`n`), 3 (`a`), 3 (`n`), 4 (`a`), 5 (`b`). So `a = 1 + 3 + 4 = 8`, `n = 3 + 3 = 6`, `b = 5`.

A quick self-check for any output: the 26 numbers must add up to the total number of taps, `p[1] + ... + p[m] + n`. For Example 1 that is `2 + 4 + 5 = 11`, and indeed `2 + 2 + 1 + 3 + 3 = 11`. For Example 3 it is `5 + 5 + 1 + 2 + 6 = 19`, and `8 + 5 + 6 = 19`. This check costs O(m), and it catches both a forgotten final try (the sum comes out `n` too small) and the `p[i] - 1` slip (it comes out `m` too small).

**Why is it correct?** By the rule, position `k` is tapped `1 + #{i : p[i] ≥ k}` times. When the walk is at `k`, `run` equals `1 + stop[n] + stop[n - 1] + ... + stop[k]`, which is exactly that number, because `stop` counts the tries by their exact stop. Each tap of position `k` is a tap of the letter `s[k]`, so adding `run` to `total[s[k]]` for every `k` gives every letter's total.

Now the tempting wrong turns.

The first is to forget the final try and start `run` at 0. On Example 1 it prints `t 2, r 2, a 1, i 1, n 0`. **But this gives the wrong answer!** The statement says the whole word is tapped once at the end. The lesson: write down every event in the story before you count, including the last one, which is easy to read past because it has no number in the input.

The second is an off-by-one on what `p[i]` means. If you think "the line breaks at letter `p[i]`, so letter `p[i]` is not tapped", you file the try under `p[i] - 1`. On Example 1 the letter `r` (position 2) then loses the try with `p = 2`, and `i` (position 4) loses the try with `p = 4`. The statement says the first `p[i]` letters are tapped correctly, so position `p[i]` is inside. Check it on `p = 1`: the try taps exactly 1 letter.

The third is `int` totals. Each `stop` value and each `run` fits in an `int`, since `run ≤ m + 1`. But a letter's total is a sum of up to `n` such values. With 8 · 10^4 tries over a word of 2 · 10^5 copies of 1 letter, every try stopping at `n - 1`, the total is about 1.6 · 10^10. In 32 bits it wraps around.

**C++: count the stops, walk from the end, 64-bit totals.**

```cpp
int n, m;
string s;
cin >> n >> m >> s;
vector<int> stop(n + 1, 0);
for (int i = 0; i < m; i++) {
    int k;
    cin >> k;
    stop[k] += 1;
}
vector<long long> total(26, 0);
long long run = 1;
for (int k = n; k >= 1; k--) {
    run += stop[k];
    total[s[k - 1] - 'a'] += run;
}
```

`stop` has `n + 1` boxes so that `stop[p[i]]` is always valid for `p[i] ≤ n - 1`. The string is 0-based, so position `k` is `s[k - 1]`. `s[k - 1] - 'a'` turns a letter into its index 0 to 25.

**Java: the same, with `long` totals.**

```java
int n = in.nextInt(), m = in.nextInt();
String s = in.next();
int[] stop = new int[n + 1];
for (int i = 0; i < m; i++) stop[in.nextInt()] += 1;
long[] total = new long[26];
long run = 1;
for (int k = n; k >= 1; k--) {
    run += stop[k];
    total[s.charAt(k - 1) - 'a'] += run;
}
for (int c = 0; c < 26; c++) out.append(total[c]).append(c == 25 ? '\n' : ' ');
```

The arrays are created inside the loop over messages, so every message starts from zeros.

## Writing The Solution

If the rule "1 + tries with `p[i] ≥ k`" is clear, this part is short. Sanity checks first:

- Does `run` start at 1 for the final try?
- Is each failed try filed at `stop[p[i]]`, not `p[i] - 1` or `p[i] + 1`?
- Does the walk go from `k = n` down to `k = 1`, adding `stop[k]` before using `run`?
- Are the 26 totals 64-bit, and fresh for every message?
- Do you print exactly 26 numbers per message, on 1 line?
- Do the 26 numbers of each sample add up to `p[1] + ... + p[m] + n`?

[[code-tabs]]

All 5 programs count the stops in 1 pass and then walk the word once from the end. C++, Java and C keep the totals in 64-bit integers; JavaScript numbers are exact up to 2^53, about 9 · 10^15, far above 4 · 10^10. C clears its `stop` array for the first `n + 1` boxes of each message instead of making a new one.

## Testing / Reflection

Let's run the code on Example 1 and watch the 2 stops land and the running count climb from the end of the word.

[[visual:taps-dry-run]]

`stop[2]` and `stop[4]` become 1. Walking back from position 5, `run` is 1, 2, 2, 3, 3, and each value goes to the letter at that position.

**Time complexity:** O(n + m) per message, so O(4 · 10^5) for the whole file: 1 pass over the stops and 1 pass over the word, plus 26 numbers to print. The replay is the sum of all `p[i]`, up to about 1.6 · 10^10.

**Space complexity:** O(n) for `stop`, plus 26 totals.

Interesting observations:

- **Every operation that starts at the beginning is a prefix.** For prefixes, "how many cover `k`" is a suffix count of their ends.
- **A difference array and a suffix sum are the same tool here.** The `+1` of every range is at position 1, so only the ends matter.
- **Per-position counts, then group by value.** First count each position, then add each position's count to its letter. The same 2 steps solve "how many times is each word of a sentence read".
- **The story hides an event without a number.** The final try is in the text, not in the input.

How we tested it:

- The replay brute force checked every small test.
- Tries that all stop after letter 1, and tries that all stop just before the last letter.
- Words of 1 repeated letter, words with every letter once, and words where letters repeat at many positions.
- Many messages in 1 file, against counts that are not cleared.
- A word of 2 · 10^5 copies of `a` with 8 · 10^4 tries stopping at `n - 1`: about 1.6 · 10^10 taps, which breaks `int` totals and the replay.

Common mistakes:

- Forgetting the final full try (`run` starting at 0): a **misread** of the story.
- Filing a try under `p[i] - 1`: the stage mistake **off-by-one in a window**, here at the end of a prefix.
- `int` totals: stage mistake **overflow**, which is the reason the constraints say "use a 64-bit type". It is also the classic `(long) a * b` family: the factors fit, the result does not.
- Replaying every try: correct, but the work is the sum of all `p[i]`. The chapter "2D prefix sums and difference arrays" taught the fix: add the ranges as marks and sum once.
- Not resetting the counts between messages.

Related problems in this ladder: `same-house-neighbour-queries` (a running count answers many questions), `price-orders-in-bulletins` (a difference array over difference arrays), and `mela-drone-x-view` (count once, reuse for every position).

Interview follow-ups:

- **What if a failed try can start anywhere, tapping letters `l[i]` to `r[i]`?** Then each try is a range, not a prefix. Use the full difference array: `+1` at `l[i]`, `-1` at `r[i] + 1`, and a prefix sum from the left gives each position's count.
- **What if we only need the total number of taps, not per letter?** It is `p[1] + ... + p[m] + n`, 1 sum in O(m), with no arrays at all.
- **What if the questions come after the tries: "how many taps of letter `c` among positions `x..y`?"** Build the 26 per-position counts as 26 prefix arrays of tap counts, and answer each question with 1 subtraction.
- **What if the word is very long (10^9 letters, given as blocks of repeated letters) but the stops are few?** Sort the stops, walk the blocks and the stops together, and multiply a block's length by the current `run` instead of visiting each letter.

- **What if you must print the count of every position instead of every letter?** Record `run` at each position during the walk from the right, then print them from left to right; no letter table is needed.

**Revision card:** every try is a prefix; position `k` is tapped `1 + #{p[i] ≥ k}` times; `stop[p[i]] += 1`, then `run = 1`, walk `k = n..1`, `run += stop[k]`, `total[s[k]] += run`; 64-bit; O(n + m).

**When every operation starts at the beginning, stop replaying them: count where they end, sum those counts from the far end, and every position learns how many operations reached it.**
