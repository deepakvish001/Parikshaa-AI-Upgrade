## Problem

**Given a line of `n` students as a string of house letters `s`, answer `q` questions: for each range `l..r`, how many pairs of neighbours `i, i + 1` with the same letter have both students inside the range?**

```
Input:
rrgggbb
4
1 7
2 4
5 6
3 5

Output:
4
1
0
2
```

The matches are the students 1-2 (`r r`), 3-4 (`g g`), 4-5 (`g g`) and 6-7 (`b b`). The whole line holds all 4. The range 2 to 4 holds only 3-4, because the match 1-2 has student 1 outside. The range 5 to 6 is `g b`, no match. The range 3 to 5 is `g g g`, which holds 2 matches.

## Understand The Problem

Let's not jump to code. First let's be exact about what "inside" means, because the whole problem lives in that word.

A match is a **pair** of positions, `i` and `i + 1`. It is inside `l..r` when **both** `i ≥ l` and `i + 1 ≤ r`. So its left student must be at least `l`, and its left student must be at most `r - 1`. A range of `k` students has `k - 1` neighbour pairs, not `k`. That 1 missing pair is where most wrong answers come from.

Now the details that decide the output:

- **A range of 1 student has no pair.** If `l = r`, the answer is 0.
- **Half-matches do not count.** In `abbc`, the range 1 to 2 is `ab`: the `bb` match starts at student 2 but ends at student 3, outside. Its answer is 0.
- **Only neighbours count.** 2 students of house `g` with someone between them are not a match.
- **The questions do not change the line.** The letters are fixed; only the window we look through moves.
- **Many questions.** Up to 10^5 of them, each on a range of up to 10^5 students.

The shape of the solution, before we know it:

```
read s -> prepare something from s once -> for each question (l, r): answer it fast -> print
```

> **Note:** When a problem talks about **pairs of neighbours**, write down which position "owns" each pair before you count anything. Owning by the left student and owning by the right student give 2 different, both correct, formulas. Mixing them gives an off-by-one.

### Questions about the input

- How long is the line? **From 1 to 10^5 students.** A line of 1 student has no pairs at all.
- How many questions? **From 1 to 10^5.**
- What letters? **Only `a` to `z`.** We only ever compare 2 letters for equality, so the alphabet size does not matter.
- Is `l ≤ r` always? **Yes,** and both are between 1 and `n`.

### Questions about the output

- How big can an answer be? **At most `n - 1`,** less than 10^5. An `int` is enough here.
- How many lines? **Exactly `q`,** 1 per question, in the order asked, even when the answer is 0.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

The statement does not name a tool, so let's look for the clue. 2 things stand out. First, **many questions on ranges of a fixed line**: the line never changes, and only `l` and `r` move. Second, each answer is a **count over the range**: we add 1 for every match inside. "Many range totals over data that does not change" is exactly what a running total (a prefix sum) answers in 1 subtraction. The only twist is that we count pairs, not single students, so we must decide where each pair lives.

Let's work out a few cases by hand first.

**Example 1:** `rrgggbb` with the questions `1 7`, `2 4`, `5 6`, `3 5` → `4 1 0 2`.

**Why this example?** It has matches at the very start, in the middle and at the very end. The question `2 4` cuts the match 1-2 in half on the left. The question `5 6` sits on the border between the `g` block and the `b` block.

**Example 2:** `y` with the question `1 1` twice → `0 0`.

**Why this example?** 1 student can never form a pair. A formula like `pre[r - 1] - pre[l - 1]` must still work here, with `r - 1 = 0`.

**Example 3:** `yyyyy` with `1 5`, `2 3`, `4 4` → `4 1 0`.

**Why this example?** Every neighbour matches, so the answer is exactly `r - l`. That makes it easy to see the "a range of `k` students has `k - 1` pairs" rule.

Let's start from index 0 on Example 1 and mark every pair. In the code the string is 0-based, so the students 1 and 2 are `s[0]` and `s[1]`.

- Students 1-2: `r r`, match.
- Students 2-3: `r g`, no.
- Students 3-4: `g g`, match.
- Students 4-5: `g g`, match.
- Students 5-6: `g b`, no.
- Students 6-7: `b b`, match.

For the question `2 4`, the pairs with both students in 2..4 are 2-3 and 3-4. Only 3-4 matches. So the answer is 1.

Observations:

- **A range `l..r` contains exactly the pairs whose left student is in `l..r - 1`.** That is the whole rule in 1 line.
- **Each pair is either a match or not, and that never changes.** So we can mark every pair once, before reading any question.
- **Counting marked pairs in a block of positions is a range total.** If we file each pair under its left student, the block is `l..r - 1`.

### Brute force

The plain way walks the range for every question.

```
for each question (l, r):
    count = 0
    for i = l to r - 1:            // students i and i + 1, 1-based
        if s[i] == s[i + 1]: count = count + 1
    print count
```

It is clearly correct: it looks at every pair with both students inside and nothing else. How slow is it? 1 question costs up to `r - l` steps, about `n`. With `q` questions that is `n · q`, up to `10^5 · 10^5 = 10^10`. Our largest tests use 10^5 students and 6 · 10^4 questions with long ranges, so about **6 · 10^9 comparisons**. That takes several seconds even in C++, and the limit is 1 second. On small tests it is the perfect checker, and it is our `brute.py`.

> **Note:** "q questions, each on a range" almost always means the brute force is `O(n · q)`. Before writing it, multiply the 2 limits. If the product is above about 10^8, look for a way to prepare the data once.

### Optimal

Let's file every pair under its **left** student. Define, with 1-based students,

```
match(i) = 1 if s[i] == s[i + 1], else 0        for i = 1 .. n - 1
pre[0] = 0
pre[i] = pre[i - 1] + match(i)                  // matches whose left student is 1..i
```

A question `l..r` wants the matches whose left student is in `l..r - 1`. That is a range total of `match`, so:

```
answer(l, r) = pre[r - 1] - pre[l - 1]
```

`pre[r - 1]` counts the matches with their left student in `1..r - 1`, and subtracting `pre[l - 1]` removes those with their left student in `1..l - 1`. What is left is exactly `l..r - 1`.

Let's check the 2 ends. If `l = r`, the formula is `pre[l - 1] - pre[l - 1] = 0`. Correct: 1 student, no pair. If `l = 1` and `r = n`, it is `pre[n - 1] - pre[0]`, every match of the line. Correct.

Let's walk Example 1. The marks `match(1..6)` are `1 0 1 1 0 1`, so:

```
i:      0  1  2  3  4  5  6
pre[i]: 0  1  1  2  3  3  4
```

- `1 7`: `pre[6] - pre[0] = 4 - 0 = 4`.
- `2 4`: `pre[3] - pre[1] = 2 - 1 = 1`. The match 1-2 is in `pre[1]`, and it is subtracted away. Good.
- `5 6`: `pre[5] - pre[4] = 3 - 3 = 0`.
- `3 5`: `pre[4] - pre[2] = 3 - 1 = 2`.

The answers `4 1 0 2` match the hand count.

Example 3 is a good second check. In `yyyyy` every pair matches, so `pre` is `0 1 2 3 4`. The question `1 5` is `pre[4] - pre[0] = 4`, the question `2 3` is `pre[2] - pre[1] = 1`, and `4 4` is `pre[3] - pre[3] = 0`. In general, when every pair matches, `pre[i] = i` and the formula gives `(r - 1) - (l - 1) = r - l`, the number of pairs in a block of `r - l + 1` students. The formula and the rule "1 pair fewer than students" agree.

**Why is it correct?** A pair is inside `l..r` if and only if its left student `i` satisfies `l ≤ i ≤ r - 1`. `pre[r - 1] - pre[l - 1]` adds `match(i)` for exactly those `i`, because a prefix total up to `r - 1` minus a prefix total up to `l - 1` is the total of `l..r - 1`. Each `match(i)` is 1 for a match and 0 otherwise, so the total is the number of matches inside.

Now the tempting wrong turns.

The first comes from habit. In the chapter "Prefix sums" every range `l..r` was `pre[r] - pre[l - 1]`. So we write that here too, with pairs filed under their left student. On the question `2 4` it gives `pre[4] - pre[1] = 3 - 1 = 2`. **But this gives the wrong answer!** It also counts `match(4)`, the pair 4-5, and student 5 is outside the range. The lesson: `pre[r] - pre[l - 1]` counts the **positions** `l..r`. Here the positions are pairs, and a range of students holds 1 pair fewer than it holds students.

The second wrong turn is the mirror image. File each pair under its **right** student instead (`match'(i) = 1` if `s[i - 1] == s[i]`), and again use `pre[r] - pre[l - 1]`. Now the question `2 4` gives the pairs whose right student is 2, 3 or 4: that is 1-2, 2-3 and 3-4. The match 1-2 sticks out on the left, and the answer is 2 again. This filing is fine, but the correct formula for it is `pre[r] - pre[l]`. Either filing works if the formula matches it. The tests have ranges that end just before a match and ranges that start just after one, so both slips are caught.

A third idea skips the pairs altogether: for each house letter, count how many of its students are in the range and add `count - 1`. It feels natural, since the 3 `g` students of `ggg` make 2 matches. But it fails as soon as a house appears in 2 separate blocks. In `gbg` the 2 `g` students give `2 - 1 = 1`, and there is no match at all. Matches are about **neighbours**, not about how many students share a house, so the count must be built from the pairs themselves.

> **Note:** Test a pair-range formula on 2 tiny strings: `abbc` with the range `1 2` (a match starts at `r`) and `aabc` with the range `2 4` (a match ends at `l`). Both answers must be 0.

**C++: pairs filed under their left student, 0-based string.**

```cpp
string s;
int q;
cin >> s >> q;
int n = s.size();
vector<int> pre(n, 0);
for (int i = 1; i < n; i++)
    pre[i] = pre[i - 1] + (s[i - 1] == s[i] ? 1 : 0);
string out;
for (int k = 0; k < q; k++) {
    int l, r;
    cin >> l >> r;
    out += to_string(pre[r - 1] - pre[l - 1]);
    out += '\n';
}
cout << out;
```

`pre` has `n` boxes, `pre[0]` to `pre[n - 1]`, because there are only `n - 1` pairs. `pre[i]` adds the pair of students `i` and `i + 1`, which are `s[i - 1]` and `s[i]` in the 0-based string. With `r ≤ n` and `l ≥ 1`, both `r - 1` and `l - 1` are valid indices.

**Java: the same, with the `In` reader for the string.**

```java
String s = in.next();
int q = in.nextInt();
int n = s.length();
int[] pre = new int[n];
for (int i = 1; i < n; i++)
    pre[i] = pre[i - 1] + (s.charAt(i - 1) == s.charAt(i) ? 1 : 0);
StringBuilder out = new StringBuilder();
for (int k = 0; k < q; k++) {
    int l = in.nextInt(), r = in.nextInt();
    out.append(pre[r - 1] - pre[l - 1]).append('\n');
}
System.out.print(out);
```

Up to 10^5 answers are collected in a `StringBuilder` and printed once, because `System.out.println` in a loop of 10^5 is slow.

## Writing The Solution

If the filing rule is clear, this part is short. Sanity checks first:

- Is each pair filed under 1 student only, and do you know which one?
- Is the formula `pre[r - 1] - pre[l - 1]` for left filing (or `pre[r] - pre[l]` for right filing)?
- Does `l = r` give 0, and does a line of 1 student work without going out of range?
- Do you read the string as a whole token, with no spaces inside?
- Do you print 1 line per question, collected and printed once?

[[code-tabs]]

All 5 programs build the running count in 1 pass over the string and then answer each question with 1 subtraction. The counts stay below 10^5, so plain `int` is safe everywhere. C reads the string into a fixed buffer of 100005 characters; Java and JavaScript read it as a token.

## Testing / Reflection

Let's run the code on Example 1 and watch the running count grow and then answer 4 questions.

[[visual:house-pairs-dry-run]]

The running count is `0 1 1 2 3 3 4`. Each question reads 2 boxes of it: `pre[6] - pre[0]`, `pre[3] - pre[1]`, `pre[5] - pre[4]` and `pre[4] - pre[2]`.

**Time complexity:** O(n + q): 1 pass of `n - 1` comparisons to build `pre`, then O(1) per question. For the largest tests that is about 1.6 · 10^5 steps, against 6 · 10^9 for the brute force.

**Space complexity:** O(n) for `pre` (the string itself is already O(n)).

Interesting observations:

- **Pairs are positions too.** Once each pair has an owner, counting pairs in a range is an ordinary range total.
- **A range of `k` students holds `k - 1` pairs.** That is where `r - 1` comes from.
- **There are 2 correct filings.** Left owner: `pre[r - 1] - pre[l - 1]`. Right owner: `pre[r] - pre[l]`. Each formula belongs to its filing.
- **The same idea counts any local pattern.** "Students `i` and `i + 1` differ", "3 in a row of the same house", "a boy then a girl": mark each spot where the pattern starts, and a range holds the marks whose whole pattern fits.

How we tested it:

- The brute force, comparing every pair in the range, checked every small test.
- Ranges that end exactly where a match starts, and ranges that start exactly where a match ends, against both off-by-one formulas.
- Lines with no matches (`abab...`), lines of 1 house (every answer is `r - l`), and lines of long blocks.
- Questions with `l = r`, and a line of 1 student.
- 6 · 10^4 questions over 10^5 students with long ranges, so walking each range is about 6 · 10^9 steps.

Common mistakes:

- `pre[r] - pre[l - 1]` with left filing, which counts the pair `(r, r + 1)`. This is stage mistake **off-by-one in a window**: the window of pairs is 1 shorter than the window of students. The formula comes from the chapter "Prefix sums".
- `pre[r] - pre[l - 1]` with right filing, which counts the pair `(l - 1, l)`. Same mistake, other side.
- Walking every range (`O(n · q)`), which times out.
- Reading the string character by character with spaces in mind; the letters come in 1 token with no spaces.
- Printing with 1 output call per question in Java or Python, which is slow for 10^5 lines.

Related problems in this ladder: `mela-drone-x-view` (precompute once, look up many times, in a grid), `telegraph-retries-letter-count` (counts per position from many prefixes), and `price-orders-in-bulletins` (ranges of ranges).

Interview follow-ups:

- **What if a match needs 3 students in a row of the same house?** File each triple under its first student: `match3(i) = 1` if `s[i] = s[i + 1] = s[i + 2]`. A range `l..r` holds the triples with first student in `l..r - 2`, so the answer is `pre3[r - 2] - pre3[l - 1]` when `r - l ≥ 2`, and 0 otherwise.
- **What if the teacher also swaps 2 students between questions?** A swap changes at most 4 pairs, so a plain running count would need rebuilding. A Fenwick tree updates 1 mark in O(log n) and answers a range in O(log n). That comes in a later stage.
- **What if the question asks for the longest block of 1 house inside `l..r`?** A running count is not enough, because a longest block does not split into a difference. That needs a different structure, such as a sparse table over block lengths.
- **What if the line is a circle, so student `n` stands next to student 1?** Add the pair `(n, 1)` as 1 extra mark and handle ranges that wrap by splitting them into 2 pieces.

**Revision card:** file the pair `(i, i + 1)` under `i`; `pre[i]` = matches with left student `1..i`, `pre[0] = 0`; answer = `pre[r - 1] - pre[l - 1]`; `l = r` gives 0; O(n + q).

**When you count pairs in a range, first decide which position owns each pair; the right formula follows from that choice, and a range of `k` positions holds only `k - 1` pairs.**
