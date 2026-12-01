## Problem

**Given a row of letters `s`, each a village code from `a` to `z`, cut the row into the most boxes of neighbouring letters so that all letters of 1 village sit in the same box. Print the number of boxes and their sizes from left to right.**

```
Input:
8
abacbdee

Output:
3
5 1 2
```

The 2 letters `a` sit at positions 0 and 2, and the 2 letters `b` at positions 1 and 4. So `a`, `b` and the `c` between them must share 1 box: `abacb`, 5 letters. The `d` appears once, so it gets a box of its own. The 2 letters `e` form the last box. That is 3 boxes, and no split makes 4.

## Understand The Problem

Let's not jump to code. A greedy problem punishes a quick guess more than most, so let's first be exact about what is asked.

- **The row stays in order.** A box is a run of letters that stand next to each other. We never move letters around. So a split is just a choice of **cut points** between neighbouring letters.
- **The van rule:** for every village code `c`, every letter `c` is in the same box. In string words: **each letter appears in only 1 part.**
- **The goal:** the **most** boxes. Not the fewest, not the most even.
- **The output:** the count `k`, then the `k` sizes from left to right. The sizes add up to `n`.

Here is Sample 1 with positions, which we will use all the way through:

| position | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|---|
| letter | a | b | a | c | b | d | e | e |

A cut between position 4 and position 5 is fine: the left side has `a b c`, the right side has `d e`, and no letter is on both sides. A cut between 2 and 3 is not fine: `b` is at 1 on the left and at 4 on the right.

> **Note:** In an interview, ask "can I reorder the letters?" and "is it the most parts or the fewest?" before anything else. If letters could be moved, the answer would simply be the number of different letters. The order is what makes this problem real.

The shape of the solution, before we know it:

```
read n and s -> decide where to cut -> print k and the k sizes
```

### Questions about the input

- How long is the row? **From 1 to 5 · 10^5 letters.**
- Which characters? **Only `a` to `z`.** No spaces, no capitals.
- Can a letter appear only once? **Yes.** Then it never forces anything.
- Can the whole row be 1 letter repeated? **Yes.** Then it is 1 box.
- Are all 26 letters always there? **No.** Any subset can appear.

### Questions about the output

- Is there always an answer? **Yes.** The whole row as 1 box follows the rule.
- How many boxes at most? **26.** Each box holds at least 1 village, and a village lives in only 1 box, so there are at most as many boxes as different letters. The output line is tiny, even for a long row.
- Can 2 different splits both have the most boxes? **No.** We will prove that the best split is unique, which is why the checker can compare the sizes exactly.
- Any overflow? **No.** Sizes are at most `5 · 10^5`, so `int` is fine.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's play with a few rows by hand.

**Example 1:** Sample 1, `abacbdee` → `3` boxes, `5 1 2`.

**Why this example?** It has a box that has to **grow**: the first `a` only asks to reach position 2, but the `b` picked up on the way asks to reach position 4. It also has a letter that appears once (`d`) and a box at the very end.

**Example 2:** `kabaddi` → `4` boxes, `1 3 2 1`.

**Why this example?** It has 4 boxes of different sizes, including 2 boxes of 1 letter, at the start and at the end. And inside `aba`, the letter `b` finishes before `a` does, which matters below.

**Example 3:** `abba` → `1` box, `4`.

**Why this example?** It is the smallest row where a natural greedy goes wrong. The letter `b` finishes at position 2, but the box is not finished there, because the first `a` is still waiting for the last `a`.

**Example 4:** `abab` → `1` box, `4`.

**Why this example?** It breaks a second natural greedy. The first letter `a` finishes at position 2, but the `b` inside the box finishes later, at position 3.

Let's start from position 0 of Example 1 and think the way a sorter would. The first box must contain position 0, the letter `a`. Where can it end?

- It cannot end before position 2, because the other `a` is at 2. So the box is at least `aba` (positions 0 to 2).
- But `aba` contains a `b`, and the last `b` is at position 4. So the box must reach 4: `abacb`.
- On the way we picked up `c` (last at 3) and `b` again (last at 4). Nothing asks for more than 4.
- At position 4 every letter we have seen is done. **The box can end here,** and it is the shortest first box any valid split can have.

Then the next box starts at 5 with `d`. Its last place is 5 itself, so this box ends at once: size 1. The next box starts at 6 with `e`, whose last place is 7: size 2. We get `5 1 2`.

Observations:

- **Every letter of a box pulls the end of the box to at least its own last position.** Call `last[c]` the last position of letter `c` in the whole row.
- **So a box that starts at `start` must reach at least the largest `last[c]` over the letters inside it.** And the set of letters inside grows as the box grows, so this "reach" can keep moving right.
- **A cut right after position `i` is allowed exactly when no letter at positions `0..i` appears after `i`.** In other words, when `max(last[s[0]], ..., last[s[i]]) = i`.
- **There are at most 26 boxes,** because every box owns at least 1 letter completely.

### A tempting wrong greedy

The lesson of this chapter says: take the best-looking move now. The best-looking move here is "cut as soon as you can". But "as soon as you can" has to be measured right.

**Wrong greedy 1: cut when the current letter is done.** Walk the row; when the letter at position `i` does not appear again (`last[s[i]] = i`), cut after it. It sounds right: the letter we are holding is complete. On `abba`:

- position 0, `a`: the last `a` is at 3, no cut;
- position 1, `b`: the last `b` is at 2, no cut;
- position 2, `b`: the last `b` is 2 itself. Cut after `abb`!
- position 3, `a`: a box `a`.

It prints `2` boxes, `3 1`. **But this gives the wrong answer!** The 2 letters `a` ended up in different boxes, and the van rule is broken. The correct answer is 1 box of 4. The greedy only looked at the letter in its hand and forgot the `a` still waiting at the start of the box. **Lesson: a box is done only when every letter in it is done, not just the latest one.**

**Wrong greedy 2: a box ends where its first letter ends.** Start a box at `start`, jump straight to `last[s[start]]`, cut there, repeat. On `kabaddi` it happens to work. On `abab`:

- the box starts at 0 with `a`, and the last `a` is at 2, so the box is `aba`;
- the next box starts at 3 with `b`: a box `b`.

It prints `2` boxes, `3 1`. **But this gives the wrong answer!** The `b` at position 1 and the `b` at position 3 are in different boxes. The first letter is only the first demand on the box; the letters it picks up make new demands. **Lesson: when every item you pick up can extend the goal, keep a running maximum of the goal, not the first goal.**

Both wrong greedies are fast and both are "obvious". The habit from the lesson is the cure: **before trusting a greedy, try to break it on a row of 4 or 5 letters.** `abba` and `abab` take 10 seconds to find and save a wrong submission.

### Brute force

The safest idea follows the cut rule directly. For each position `i`, find where its letter appears for the last time by walking the rest of the row. Keep `reach` as the largest such place seen in the current box, and cut when `i` equals `reach`.

```
start = 0, reach = 0
for i = 0 .. n-1:
    lastPos = i
    for j = i+1 .. n-1:
        if s[j] == s[i]: lastPos = j
    reach = max(reach, lastPos)
    if i == reach:
        record a box of size reach - start + 1
        start = i + 1
```

It is correct, because it computes the same `last` values as we did by hand, just again and again.

How slow is it? For position `i` the inner loop runs `n - 1 - i` times, so the total is about `n^2 / 2`. With `n = 5 · 10^5` that is about `1.25 · 10^11` steps. Our C++ version of it already needs more than 8 seconds for `n = 2 · 10^5`, against a limit of 1 second. Too slow by a wide margin.

Where is the waste? The last position of the letter `e` is the same number every time we ask. There are only 26 letters, so there are only 26 different answers to "where is the last one?". We should ask each question once.

### Optimal

Two passes.

**Pass 1:** walk the row once and write `last[s[i]] = i`. After the pass, `last[c]` holds the last position of every letter `c`, because later positions overwrite earlier ones.

**Pass 2:** walk the row again with 2 numbers: `start`, where the current box begins, and `reach`, the furthest position the current box must cover.

- At position `i`, set `reach = max(reach, last[s[i]])`.
- If `i == reach`, the box from `start` to `i` is complete: record its size `reach - start + 1`, and start a new box at `i + 1`.

Let's run Example 1, `abacbdee`. Pass 1 gives `last[a] = 2`, `last[b] = 4`, `last[c] = 3`, `last[d] = 5`, `last[e] = 7`.

| i | letter | last[letter] | reach | cut? |
|---|---|---|---|---|
| 0 | a | 2 | 2 | no |
| 1 | b | 4 | 4 | no |
| 2 | a | 2 | 4 | no |
| 3 | c | 3 | 4 | no |
| 4 | b | 4 | 4 | **yes, size 5** |
| 5 | d | 5 | 5 | **yes, size 1** |
| 6 | e | 7 | 7 | no |
| 7 | e | 7 | 7 | **yes, size 2** |

The output is `3` and `5 1 2`, as in the hand run. Notice row 3: the letter `c` is done at once (`last[c] = 3 = i`), and that is exactly where wrong greedy 1 would cut. The `reach` of 4 stops us.

Now `abba`: `last[a] = 3`, `last[b] = 2`. The reach becomes 3 at position 0 and stays 3, so the only cut is at position 3: 1 box of 4. And `abab`: `last[a] = 2`, `last[b] = 3`. The reach is 2 after position 0 and grows to 3 at position 1, so again 1 box. Both traps are handled by the running maximum, with no special case.

One more run, on Example 2, `kabaddi`, because it cuts 4 times. Pass 1 gives `last[k] = 0`, `last[a] = 3`, `last[b] = 2`, `last[d] = 5`, `last[i] = 6`. Position 0 has `k` with `last = 0`, so the reach is 0 and we cut at once: a box of 1. The next box starts at 1. Position 1 has `a`, reach 3. Position 2 has `b` with `last = 2`, which does not move the reach. Position 3 has `a`, and now `i = 3 = reach`: cut, a box of `3 - 1 + 1 = 3`. Position 4 has `d`, reach 5; position 5 is the second `d`, cut, a box of 2. Position 6 has `i`, reach 6, cut, a box of 1. The output is `4` and `1 3 2 1`. The `b` inside `aba` is exactly where wrong greedy 1 would have cut too early.

**C++.**

```cpp
int last[26] = {0};
for (int i = 0; i < n; i++) last[s[i] - 'a'] = i;
vector<int> sizes;
int start = 0, reach = 0;
for (int i = 0; i < n; i++) {
    reach = max(reach, last[s[i] - 'a']);
    if (i == reach) {
        sizes.push_back(reach - start + 1);
        start = i + 1;
    }
}
```

The array `last` has 26 slots, one per letter, indexed by `s[i] - 'a'`. We call the variable `reach`, not `end`, because `end` is also a function name in the standard library.

**Java.**

```java
int[] last = new int[26];
for (int i = 0; i < n; i++) last[s.charAt(i) - 'a'] = i;
List<Integer> sizes = new ArrayList<>();
int start = 0, reach = 0;
for (int i = 0; i < n; i++) {
    reach = Math.max(reach, last[s.charAt(i) - 'a']);
    if (i == reach) {
        sizes.add(reach - start + 1);
        start = i + 1;
    }
}
```

The same 2 passes. `s.charAt(i) - 'a'` turns the letter into an index from 0 to 25.

### Why the greedy is right: it stays ahead

A greedy needs a proof, and this one has a clean "stays ahead" argument.

Call a position `i` **safe** if a cut right after `i` is allowed, that is, if no letter at positions `0..i` appears after `i`. The last position `n - 1` counts as safe too (the row ends there).

**Fact 1: our walk cuts at exactly the safe positions.** When we are at position `i`, `reach` is the largest `last` over the letters from `start` to `i`. All letters before `start` are already finished before `start` (that is why we cut there). So `reach = i` means no letter from `0` to `i` is used after `i`: `i` is safe. And if `i` is safe, then every letter seen so far has `last ≤ i`, and `last[s[i]] ≥ i`, so `reach` is exactly `i` and we cut. So the greedy's cuts are all the safe positions, no more, no less.

**Fact 2: any valid split only cuts at safe positions.** If a split cuts after position `i` and `i` is not safe, then some letter appears on both sides of the cut, which breaks the van rule.

**Fact 3: taking every safe cut at once is valid.** Look at any box of the greedy split, from one safe position to the next. A letter inside it cannot appear before the box (the earlier cut was safe) or after it (the later cut was safe). So every letter is in only 1 box.

Now compare the greedy with any valid split, box by box. Let the greedy's cuts be `g1 < g2 < ...` and the other split's cuts be `o1 < o2 < ...`. By Fact 2, every `o` is a safe position, and by Fact 1, the greedy cuts at **every** safe position. So the other split's cuts are a subset of the greedy's cuts. In particular `g1 ≤ o1`, `g2 ≤ o2`, and so on: **the greedy's `j`-th box always ends at or before the other split's `j`-th box.** It stays ahead, so it never has fewer boxes.

You can also say it as an exchange. Take a best split and look at its first box. If it ends later than the greedy's first box, the greedy's first cut `g1` is safe, so we can add that cut to the best split without breaking anything. That gives 1 more box, which contradicts "best". So the best split's first box is the greedy's first box, and the same reasoning repeats on the rest of the row.

**Why the answer is unique.** The greedy cuts at all safe positions, and any other split cuts at a subset of them. A subset smaller than the full set gives fewer boxes. So the only split with the most boxes is the one that takes every safe cut, which is the one we print. That is why the statement can promise 1 answer.

> **Note:** "Stays ahead" is the right tool when the greedy makes a sequence of choices and you can compare the `j`-th choice of the greedy with the `j`-th choice of any other answer. Here the choice is "where does box `j` end", and the greedy always ends it first.

**Complexity boxes.** The brute force is O(n^2). What else could we try? Sorting would destroy the order, which is the whole problem. Binary search on the number of boxes has no monotone check that is simpler than the walk itself. O(n) means 1 or 2 passes with O(1) work per letter, and that is exactly what the 26-slot `last` table gives. We cannot beat O(n), because every letter must be read.

## Writing The Solution

If the table above is clear, the code is short. Sanity checks first:

- Is `last` filled in a **full** first pass before the second pass starts? Filling it on the fly gives the first place of a letter, not the last.
- Is `reach` updated with `max`, not overwritten with `last[s[i]]`? Overwriting is exactly wrong greedy 1 in disguise.
- Is the box size `reach - start + 1`, with the `+ 1` for 0-based positions?
- Is `start` moved to `i + 1` after each cut?
- Is the count printed before the sizes, on its own line?
- Does a row of 1 letter print `1` and `1`?

**About reading the input.** The row can have `5 · 10^5` letters on 1 line. In C++, `cin >> s` into a `string` is fast with `ios::sync_with_stdio(false)` and `cin.tie(nullptr)`. In Java, the `In` class reads the whole line with a `BufferedReader` and `next()` returns it as 1 token. The output has at most 26 numbers, so printing is never the slow part here.

**Test it against the brute force.** A stress test with random rows of 5 to 10 letters from only 2 or 3 different letters finds both wrong greedies within a few tries: small alphabets make letters repeat and cross each other, which is where the traps live. Rows from all 26 letters are too easy, because most letters appear once.

[[code-tabs]]

The C++, Java and Python code match step by step: read the row, fill `last`, then 1 walk with `start` and `reach`. The C version keeps the sizes in a fixed array of 26, because there can never be more boxes than that. The JavaScript version uses an `Int32Array(26)` for `last` and `charCodeAt(i) - 97` for the index (97 is the code of `a`).

## Testing / Reflection

Let's run the code on Sample 1. We watch `reach` grow while the box is open, and the cuts that close each box.

[[visual:village-boxes-dry-run]]

The reach climbs 2, 4, 4, 4, 4 in the first box and the walk cuts at 4. Then `d` closes at once, and the 2 letters `e` close at 7. The output is `3` and `5 1 2`.

**Time complexity:** O(n). Pass 1 touches every letter once, and pass 2 does O(1) work per letter: one `max`, one compare, sometimes one push. For `n = 5 · 10^5` that is about `10^6` simple steps, against about `1.25 · 10^11` for the brute force.

**Space complexity:** O(1) beyond the string itself: 26 numbers for `last`, 2 counters, and at most 26 sizes.

Interesting observations:

- **The running maximum is the whole trick.** Each letter adds a demand "reach at least here", and the box is done when the demands are met. Same shape as "how far can I jump" in `stepping-stones-reach-end`.
- **The cut rule is local, the proof is global.** We decide each cut from a prefix only, and the "stays ahead" proof shows no future letter can make an earlier cut better.
- **The answer is small.** At most 26 boxes, whatever `n` is. Noticing that tells you a fixed array is enough in C.
- **Most parts and unique parts come together.** The greedy takes every allowed cut, so any other split is a subset of it. Many greedy problems have several best answers; this one has exactly 1.
- **The same 2 passes work for any alphabet.** For general values instead of letters, `last` becomes a hash map and the walk is unchanged.

How we tested it:

- The brute force (every cut checked by comparing the letters on both sides) checked every small test and the big ones too.
- `abba`, `xyyxzz` and the "cross" tests catch cutting when only the current letter is done.
- `abab` and the "trap" tests catch ending a box where its first letter ends.
- 26 different letters in a row give 26 boxes of 1; 1 letter repeated `5 · 10^5` times gives 1 box.
- Rows of `5 · 10^5` letters catch the O(n^2) rescan, which runs for tens of seconds.

Common mistakes:

- Cutting when the current letter is finished, instead of when every letter of the box is finished.
- Ending a box at the last place of its first letter and never growing it.
- Filling `last` and walking in the same loop, so `last` holds the first place seen so far.
- Printing `reach - start` instead of `reach - start + 1`.
- Rescanning the rest of the row for every letter.

Related problems in this chapter: `most-balanced-slices` (cut whenever a running balance says the piece is complete, the same "cut as soon as it is safe" greedy with a counter instead of a reach), `stepping-stones-reach-end` (keep the farthest reach while you walk) and `most-shows-one-hall` (activity selection, the lesson's core greedy, where the earliest finish wins).

Interview follow-ups:

- **What if we want the fewest boxes with each box at most `m` letters?** Then the safe cuts are still the only allowed cuts, and you choose among them greedily from the left: take the furthest safe cut that keeps the box at most `m`, or report that it is impossible.
- **What if the row is very long and arrives as a stream?** You cannot know `last` before the end. You can still find the boxes after the stream ends with the 2 passes, or keep the first and last position of every letter as intervals and merge them.
- **What if we print the boxes themselves?** Print `s.substr(start, size)` for each box; the walk is unchanged.
- **What is the link with intervals?** Each letter is an interval `[first[c], last[c]]`. Overlapping intervals must be in the same box, so the boxes are the merged groups of overlapping intervals. Merging sorted intervals gives the same answer; the `reach` walk is that merge without the sort, because positions are already in order.

**Revision card:** `last[c]` for the 26 letters; walk with `reach = max(reach, last[s[i]])`; cut when `i == reach`; O(n); the greedy cuts at every safe position, so it stays ahead and the split is unique; test `abba` and `abab`.

**A box is complete only when every demand inside it is met: keep the running maximum of the demands, and cut the moment the walk catches up with it.**
