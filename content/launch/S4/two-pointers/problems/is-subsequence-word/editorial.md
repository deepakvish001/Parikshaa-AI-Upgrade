## Problem

**Given `t` pairs of strings, a board `s` and a word `p`, decide for each pair whether `p` can be made from `s` by painting over some letters of `s`, keeping the order of the rest. Print YES or NO for each pair.**

```
Input:
3
ganeshtraders
gate
kirana
rain
papad
ppp

Output:
YES
NO
NO
```

From `ganeshtraders` we keep the `g`, the `a`, the `t` of "traders" and the `e` after it, and paint over the rest: `gate`. From `kirana` we cannot make `rain`: the board has an `r`, an `a`, an `i` and an `n`, but its only `i` stands before the `r`. From `papad` we cannot make `ppp`: the board has only 2 letters `p`.

## Understand The Problem

Let's not jump to code. A plan made with a system leaves less room for mistakes, so let's take the statement apart.

Painting over a letter is the same as **deleting** it. The letters we keep stay **in their old order**. So the question is: can we pick some positions of `s`, from left to right, whose letters spell `p` exactly? In computer science this is called asking whether **`p` is a subsequence of `s`**.

3 rules hide in the story, and each one is important:

- **Gaps are allowed.** The kept letters do not have to be next to each other. `gate` from `ganeshtraders` uses positions 0, 1, 6 and 10.
- **Order cannot change.** We cannot move a letter. `bij` cannot be made from `jalebi`, even though all 3 letters are there.
- **Each letter of the board is used at most once.** 1 painted `p` on the board cannot stand for 2 letters of the word.

There are `t` boards in one input, and we answer each one on its own line.

The shape of the solution, before we know it:

```
read t -> for each pair (s, p): decide if p is a subsequence of s -> print YES or NO
```

We do not know the method yet, but we know exactly what "can be made" means.

> **Note:** "Subsequence" and "substring" sound alike and are different. A substring is a block of letters next to each other; a subsequence may skip letters. In an interview, say which one you mean before you code, and check it with a pair like `ace` in `abcde`: a subsequence, but not a substring.

### Questions about the input

- How many boards? **From 1 to 10^4.**
- How long are the strings? **Each at least 1 letter; all boards together at most 3 · 10^5 letters, all words together at most 3 · 10^5.** So the total work must be close to linear in these totals.
- Which characters? **Only `a` to `z`.** No spaces inside a string, so we can read each one as a token.
- Can the word be longer than the board? **Yes.** Then the answer is surely NO.
- Can the word equal the board? **Yes.** Then the answer is YES: paint over nothing.

### Questions about the output

- What do we print? **`YES` or `NO`, 1 line per board, in input order.**
- Can there be several ways to make the word? **Yes, but it does not matter.** We only say whether at least 1 way exists.

Short questions, but each one changes the code: "gaps allowed" rules out a substring test, "order kept" rules out letter counting, "used once" decides how the board pointer moves, and the totals tell us how fast we must be.

Now we have a basic understanding. Let's move towards the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** `ganeshtraders` and `gate` → YES.

**Why this example?** The letters we need are spread out with gaps, and `gate` is not a block of the board, so it shows the difference between a subsequence and a substring. It is the first board of the dry run below.

**Example 2:** `kirana` and `rain` → NO.

**Why this example?** Every letter of `rain` is on the board, and in enough copies. Only the order fails. It shows that counting letters is not enough.

**Example 3:** `papad` and `ppp` → NO.

**Why this example?** The word repeats 1 letter more times than the board has it. A method that lets one letter of the board serve twice says YES here.

**Example 4:** `chai` and `chaii` → NO, and `dosa` and `dosa` → YES.

**Why this example?** These are the 2 ends: a word longer than its board, and a word equal to its board.

Let's start from index 0 on Example 1 and match by hand. We read the word letter by letter and look for each letter on the board, always **after** the letter we used last.

- The word needs `g`. The board starts `g`: use position 0.
- The word needs `a`. Look after position 0: position 1 is `a`. Use it.
- The word needs `t`. Look after position 1: `n`, `e`, `s`, `h`, then `t` at position 6. Use it.
- The word needs `e`. Look after position 6: `r`, `a`, `d`, then `e` at position 10. Use it.
- The word is finished: YES.

Now Example 2, `kirana` and `rain`:

- The word needs `r`. `k`, `i`, then `r` at position 2.
- The word needs `a`. Position 3 is `a`.
- The word needs `i`. After position 3 there are only `n` and `a`. The board ends. NO.

Notice what happened to the `i` at position 1: we passed it while looking for `r`. It was too early to use, and we never come back for it, because the word's `i` must come after its `r`.

Observations:

- **We never need to look back.** Each letter of the word must be found after the previous one, so the search on the board only moves right.
- **Taking the earliest possible match is safe.** Using an earlier letter of the board never hurts: it leaves more board for the rest of the word.
- **Each board letter is passed once.** After we use a letter or skip it, we move past it.
- **The answer is YES exactly when the whole word gets matched.**

### Brute force

The definition gives a simple, slow method: try **every way** to choose positions. For the first letter of `p`, try every position of `s` that has that letter; for each choice, solve the rest of `p` on the part of `s` after it.

```
can(a, b):        // can p[b..] be made from s[a..]?
    if b == len(p): return true
    for x = a to len(s) - 1:
        if s[x] == p[b] and can(x + 1, b + 1): return true
    return false
answer = can(0, 0)
```

It is correct, because it tries all choices. How slow is it? Without memory it can try a huge number of choices: on a board of only `a` letters and a word of `a` letters that ends in `b`, it tries roughly every way to pick positions, which grows like a binomial coefficient. Even with a memo table, there are `|s| · |p|` states and each one loops over `s`, so about `|s|^2 · |p|` steps. For a board and a word of 3 · 10^5 letters that is far beyond any limit. Our `brute.py` is exactly this method with a memo, and we run it only on small tests to check the fast answer.

> **Note:** "Try every choice" is a fine first step, because it proves you understand what a valid answer is. Then ask: "Is one choice always at least as good as the others?" When it is, you can stop trying and just take it.

### Optimal

The second observation is the key: **the earliest match is always as good as any later one.** Suppose some way to make `p` uses position `x` for the first letter, while the earliest position with that letter is `e < x`. Swap `x` for `e`. The rest of the word was matched after `x`, so it is also after `e`, and nothing breaks. Repeat this letter by letter, and you get the greedy way: always take the first fitting letter. So if any way exists, the greedy way finds one.

That gives **2 pointers over 2 strings**:

- `i` walks the board `s`. It moves **every** step, because every board letter is looked at once and then left behind.
- `j` walks the word `p`. It moves **only when** `s[i] == p[j]`, because then the letter the word needs is found.

```
for each pair (s, p):
    i = 0, j = 0
    while i < len(s) and j < len(p):
        if s[i] == p[j]: j = j + 1
        i = i + 1
    print YES if j == len(p) else NO
```

The loop stops when the board ends or when the word is complete. Then `j` counts how many letters of `p` were found, in order. YES exactly when that is all of them.

Let's run Example 3, `papad` and `ppp`, with indices:

- `i = 0`: `p` equals `p[0] = p`. `j = 1`. `i = 1`.
- `i = 1`: `a` is not `p`. `i = 2`.
- `i = 2`: `p` equals `p[1]`. `j = 2`. `i = 3`.
- `i = 3`: `a`. `i = 4`.
- `i = 4`: `d`. `i = 5`. The board ends.

`j = 2`, but the word has 3 letters: NO. Each `p` on the board was used once, as the rules say.

And Example 4: for `chai` and `chaii` the board ends with `j = 4 < 5`, so NO. For `dosa` and `dosa` every letter matches, `j = 4 = len(p)`, so YES.

**Why is it correct?** If the loop says YES, it found the letters of `p` in order at increasing positions of `s`, each used once: that is a valid way. If a valid way exists, the exchange argument above shows the greedy matches are at or before the positions of that way, letter by letter, so the greedy never runs out of board before the word is done: it says YES. So the answer is right in both directions.

Now the tempting wrong turns.

The first is the **substring test**: in Python `p in s`, in C++ `s.find(p) != string::npos`. It is 1 line and it feels right. On Example 1 it says NO. **But this gives the wrong answer!** `gate` is not a block of `ganeshtraders`, yet it can be made, because painting over letters leaves gaps. The lesson: check which word the problem means, subsequence or substring, before you reach for a library call.

The second wrong turn is **using 1 board letter twice**. A common way to write it: for each letter `c` of the word, move `i` forward while `s[i] != c`, and if `i` did not fall off the board, call it found. The bug is that after finding `c` at position `i`, the code does not step past it. The next letter of the word starts searching at the same `i`. On Example 3, all 3 letters `p` are "found" at position 0, and it says YES. The fix is 1 `i++` after each match. On `a` and `aa` the bug is just as clear.

The third wrong turn is to **count letters**: YES if the board has at least as many of each letter as the word. That is the test for "can the letters be rearranged into the word", which allows any order. Example 2 shows it fails: `kirana` has every letter of `rain`, but not in the order `r`, `a`, `i`, `n`.

> **Note:** For two pointers over 2 strings, decide which pointer moves on a match and which on a mismatch. Here the board pointer moves always and the word pointer only on a match. Write that rule down in words before writing the loop.

**C++: `i` on the board, `j` on the word.**

```cpp
size_t i = 0, j = 0;
while (i < s.size() && j < p.size()) {
    if (s[i] == p[j]) {
        j++;
    }
    i++;
}
cout << (j == p.size() ? "YES" : "NO") << '\n';
```

The indices are `size_t`, the same type as `s.size()`, so the comparisons do not mix signed and unsigned. Nothing here subtracts from an index, so `size_t` cannot underflow.

**Java: the same loop with `charAt`.**

```java
int i = 0, j = 0;
while (i < s.length() && j < p.length()) {
    if (s.charAt(i) == p.charAt(j)) {
        j++;
    }
    i++;
}
out.append(j == p.length() ? "YES" : "NO").append('\n');
```

Read each string as a token with the `In` reader, and collect all answers in a `StringBuilder`: with 10^4 boards, 10^4 separate prints would be slow.

## Writing The Solution

If the hand runs are clear, the code is short. Sanity checks first:

- Does `i` move on every step, and `j` only on a match?
- Does the loop stop when either string ends?
- Is the verdict `j == len(p)`, not `i == len(s)`?
- Are `i` and `j` reset to 0 for every board?
- Are all `t` answers printed, each on its own line?

[[code-tabs]]

All 5 programs loop over the `t` boards, walk each board once with 2 pointers, and collect the answers before printing. C uses `scanf` with a width limit, so a long board cannot overflow its buffer.

## Testing / Reflection

Let's run the code on the first sample and watch `j` move only when the board shows the letter the word needs.

[[visual:board-dry-run]]

On `ganeshtraders`, `j` moves at positions 0, 1, 6 and 10, and reaches 4: YES. On `kirana`, it moves at `r` and `a` and then the board ends at `j = 2`: NO. On `papad`, the 2 letters `p` give `j = 2` of 3: NO.

**Time complexity:** O(|s| + |p|) for each board, since `i` moves every step and the loop runs at most `|s|` times. Over all boards that is O(total length), at most about 6 · 10^5 steps here.

**Space complexity:** O(1) besides the strings themselves.

Interesting observations:

- **The earliest match is never worse.** That is why 1 greedy pass replaces trying every choice.
- **The 2 pointers move by different rules.** The board pointer always moves; the word pointer only on a match.
- **Moving `i` after a match is what "used once" means in code.**
- **Order is the whole difference from an anagram check,** and gaps are the whole difference from a substring check.

How we tested it:

- The memo brute force checked every small test.
- Boards where the word fits only with gaps, like `gate` in `ganeshtraders` and `ace` in `abcde`, catch the substring test.
- Words that repeat a letter more often than the board, like `ppp` and `papad` or `aaaaa` and `aaaa`, catch a letter used twice.
- Shuffled words, like `cba` from `abcabc` and `bij` from `jalebi`, catch letter counting.
- Words longer than the board, words equal to the board, and the word being the last letter check both ends.
- 10^4 small boards in one input check that the pointers are reset each time, and boards of 3 · 10^5 letters check the speed.

Common mistakes:

- Testing for a substring instead of a subsequence.
- Not stepping past a matched board letter.
- Comparing letter counts only.
- Answering from `i == len(s)` instead of `j == len(p)`.
- Forgetting to reset `i` and `j` for the next board.

Related problems in this chapter: `common-in-two-sorted` (2 pointers over 2 sorted lists, where the smaller side moves), `two-strings-backspace-compare` (2 pointers over 2 strings, read from the right), and `reverse-vowels-only` (2 pointers on 1 string, from both ends).

Interview follow-ups:

- **What if one board is checked against many words?** Precompute, for each position and letter, the next position of that letter on the board. Then each word takes O(|p|) jumps, independent of the board length.
- **What if you must print the positions you kept?** Record `i` each time `j` moves; those are the earliest valid positions.
- **What if you want the longest word that is a subsequence of both of 2 strings?** That is the longest common subsequence, solved with dynamic programming in O(|s| · |p|), a later topic.
- **What if you may also change 1 letter of the board?** Track 2 states while walking: "no change used yet" and "change used", and allow a mismatch to use the change.
- **What if the board is a stream too large to store?** The loop reads it once from left to right, so it works on a stream with O(1) memory.

**Revision card:** `i` on the board moves every step; `j` on the word moves only on `s[i] == p[j]`; YES iff `j == len(p)`. The earliest match is always safe. O(|s| + |p|) per board.

**When order matters and gaps are allowed, walk both strings once: the longer one at full speed, the shorter one only when it is matched.**
