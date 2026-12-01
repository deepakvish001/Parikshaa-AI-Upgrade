## Problem

**Given `n` lowercase words in a row, count the pairs `i < j` where word `j`, read backwards, is exactly word `i`. A palindrome pairs with its equal copies; a slip never pairs with itself.**

```
Input:
6
ram mar naan dil naan mar

Output:
3
```

The pairs are slips 1 and 2 (`ram`, `mar`), slips 1 and 6 (`ram`, `mar`) and slips 3 and 5 (`naan`, `naan`). Slips 2 and 6 both say `mar`, but `mar` read backwards is `ram`, so they do not pair. `dil` read backwards is `lid`, which nobody wrote.

## Understand The Problem

Let's not jump to code. First let's make the rule for a pair sharp, because the palindromes make it a little tricky.

Slips `i < j` pair when `reverse(w_j) = w_i`. Reversing both sides, that is the same as `w_j = reverse(w_i)`. So the rule is **symmetric**: it does not matter which of the 2 words comes first. `ram` then `mar` is a pair, and `mar` then `ram` is a pair too. The condition `i < j` is only there so that every pair of slips is counted **once**, not twice.

There are 2 kinds of pairs:

- **A word and its reverse, when they differ.** `ram` and `mar`, `ab` and `ba`. Every slip with `ram` pairs with every slip with `mar`.
- **2 copies of a palindrome.** A palindrome reads the same both ways, like `naan`, `aa` or a single letter `x`. Its reverse is itself, so 2 slips with the same palindrome pair up.

And 2 cases that are **not** pairs:

- **A slip with itself.** `naan` reversed is `naan`, but 1 slip is not a pair. The rule needs 2 different slips `i < j`.
- **2 copies of a word that is not a palindrome.** 2 slips with `ram`: `ram` reversed is `mar`, not `ram`. No pair.

Here is Sample 1 with every word and its reverse:

| slip | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| word | `ram` | `mar` | `naan` | `dil` | `naan` | `mar` |
| reversed | `mar` | `ram` | `naan` | `lid` | `naan` | `ram` |

A slip `j` pairs with an earlier slip `i` exactly when the word on slip `i` equals the "reversed" cell of slip `j`.

> **Note:** When a problem counts pairs "i < j" with a symmetric rule, the `i < j` is a bookkeeping device, not a real order. It tells you to count every unordered pair once. Your algorithm can walk left to right and pair each item only with the items before it; that visits every pair exactly once.

The shape of the solution, before we know it:

```
read n and the words -> for each word left to right: count earlier copies of its reverse, then record it -> print the total
```

### Questions about the input

- How many slips? **From 1 to 2 · 10^5.**
- How long is a word? **From 1 to 20 lowercase letters.** All words together have at most `6 · 10^5` letters.
- Can words repeat? **Yes,** any number of times. Repeats are the whole point.
- Are 1-letter words allowed? **Yes,** and each 1-letter word is a palindrome.

### Questions about the output

- How many numbers? **1,** the number of mirror pairs.
- Can it be 0? **Yes,** when no word's reverse appears on another slip. With `n = 1` it is always 0.
- How big can it get? If all `2 · 10^5` slips say `a`, every 2 slips pair: `2 · 10^5 · (2 · 10^5 - 1) / 2 = 19999900000`, about `2 · 10^10`. **That is more than an `int` holds** (up to `2,147,483,647`). Use `long long` in C++ and `long` in Java.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's count some cases by hand.

**Example 1:** Sample 1 → `3`.

**Why this example?** It has every case in 6 slips: a word and its reverse (`ram`, `mar`), 2 copies of a palindrome (`naan`), a word with no partner (`dil`), and 2 copies of a non-palindrome (`mar`, `mar`) that must **not** pair.

**Example 2:** `aa aa aa aa` → `6`.

**Why this example?** Only palindromes. Any 2 of the 4 slips pair, so the answer is `4 · 3 / 2 = 6`. A solution that lets a slip pair with itself gets 10; a solution that ignores palindromes gets 0.

**Example 3:** `ab ba ab ba ba` → `6`.

**Why this example?** It shows that the order inside a pair does not matter. Slips with `ab` (2 of them) pair with every slip with `ba` (3 of them), whether the `ab` comes first or not: `2 · 3 = 6`.

**Example 4:** `ab ab ab` → `0`.

**Why this example?** Equal words are not automatically a pair. `ab` reversed is `ba`, and nobody wrote `ba`.

Let's start from slip 1 and count Example 1 by hand. For each slip `j`, we look at the slips **before** it and count those that hold `reverse(w_j)`:

- Slip 1, `ram`: we need an earlier `mar`. No earlier slips. Pairs: 0.
- Slip 2, `mar`: we need an earlier `ram`. Slip 1 has it. Pairs: 1.
- Slip 3, `naan`: we need an earlier `naan`. None yet. Pairs: 1.
- Slip 4, `dil`: we need an earlier `lid`. None. Pairs: 1.
- Slip 5, `naan`: we need an earlier `naan`. Slip 3 has it. Pairs: 2.
- Slip 6, `mar`: we need an earlier `ram`. Slip 1 has it. Pairs: 3.

Total 3. Every pair was counted exactly once: at its later slip.

Observations:

- **For each slip, its partner word is fixed.** Slip `j` can only pair with slips that hold exactly `reverse(w_j)`. This is the complement idea from the lesson: for a pair sum the partner of `x` is `T - x`; here the partner of `w` is `reverse(w)`.
- **We only need how many earlier slips hold that word.** Not where they are, not which ones. A count per word is enough.
- **Counting at the later slip counts each pair once.** The pair `(i, j)` is counted when we stand on `j` and look back at `i`, and never again.
- **Look before you record.** If slip `j` were already in the counts when we look, a palindrome would find itself.

**A wrong turn first.** Many people write the loop as "record the word, then look up its reverse", because it feels natural to update the map first. On Example 2 (`aa aa aa aa`) the first slip records `aa` (count 1) and then looks up `aa` and finds 1. **But this gives the wrong answer!** That 1 is the slip itself. Over 4 slips this counts `1 + 2 + 3 + 4 = 10` instead of `0 + 1 + 2 + 3 = 6`. The extra 4 are the 4 slips each pairing with itself. **Lesson: in a "count pairs with earlier items" loop, the current item must not be in the map yet. Look up first, then add.**

**A second wrong turn.** Someone else counts all words first and then multiplies: for every distinct word `w`, add `count[w] · count[reverse(w)]`, and divide the total by 2 because each pair `{w, reverse(w)}` was counted from both sides. On Example 3 that is `2 · 3 + 3 · 2 = 12`, halved to 6. Right! On Example 2 it is `4 · 4 = 16`, halved to 8. **But this gives the wrong answer!** The answer is 6. For a palindrome, `count[w] · count[w]` counts every slip with itself and every pair twice, and halving fixes only the second problem. The right count for a palindrome with `f` copies is `f · (f - 1) / 2`. **Lesson: when a formula treats "w and its partner" as 2 different things, check the case where the partner is `w` itself.**

### Brute force

The plain way is to try every pair:

```
pairs = 0
for i = 1 .. n:
    r = reverse(w_i)
    for j = i + 1 .. n:
        if w_j == r: pairs += 1
print pairs
```

It is clearly correct: it checks the rule on every pair `i < j`, once. Palindromes are handled without any special care, and no slip is compared with itself because `j` starts at `i + 1`.

How slow is it? There are `n(n - 1) / 2` pairs, about `2 · 10^10` for `n = 2 · 10^5`, and each comparison may look at up to 20 letters. That is far too slow for 1 second. It is a fine checker for small tests.

Where is the waste? For every `i` the inner loop scans all later slips just to count how many hold `r`. A hash map can answer "how many slips hold `r`?" in O(1) on average.

### Optimal

Walk the slips left to right with a hash map `seen` from word to the number of **earlier** slips with that word.

For slip `j` with word `w`:

1. Compute `r = reverse(w)`.
2. Add `seen[r]` to the answer (0 if `r` is not in the map).
3. Add 1 to `seen[w]`.

Let's walk Sample 1:

| slip | `w` | `r` | `seen[r]` before | pairs | `seen` after |
|---|---|---|---|---|---|
| 1 | `ram` | `mar` | 0 | 0 | `ram:1` |
| 2 | `mar` | `ram` | 1 | 1 | `ram:1, mar:1` |
| 3 | `naan` | `naan` | 0 | 1 | `+ naan:1` |
| 4 | `dil` | `lid` | 0 | 1 | `+ dil:1` |
| 5 | `naan` | `naan` | 1 | 2 | `naan:2` |
| 6 | `mar` | `ram` | 1 | 3 | `mar:2` |

The answer is 3, as in the hand run. Look at slip 5: when we look up `naan`, the map holds only slip 3's copy, because slip 5 is added after the look-up. That is exactly why the palindrome pairs with its earlier copy and not with itself.

**Why is it correct?** Take any mirror pair `i < j`. When the loop is on slip `j`, slip `i` has already been added to `seen` and slip `j` has not, and `w_i = reverse(w_j) = r`. So slip `i` is one of the `seen[r]` slips added at step 2. Each pair is counted at its larger index only, so exactly once. And every slip counted in `seen[r]` really is an earlier slip holding `reverse(w_j)`, so nothing extra is counted.

**C++.**

```cpp
unordered_map<string, int> seen;
seen.reserve(2 * n);
long long pairs = 0;
for (int j = 0; j < n; j++) {
    string w;
    cin >> w;
    string r(w.rbegin(), w.rend());
    auto it = seen.find(r);
    if (it != seen.end()) pairs += it->second;
    seen[w]++;
}
```

`string r(w.rbegin(), w.rend())` builds the reversed word from reverse iterators. We use `find` for the look-up rather than `seen[r]`, because `seen[r]` would insert `r` with count 0 when it is missing: harmless for the answer, but it fills the map with words nobody wrote. `pairs` is `long long`.

**Java.**

```java
HashMap<String, Integer> seen = new HashMap<>();
long pairs = 0;
for (int j = 0; j < n; j++) {
    String w = in.next();
    String r = new StringBuilder(w).reverse().toString();
    pairs += seen.getOrDefault(r, 0);
    seen.merge(w, 1, Integer::sum);
}
```

`new StringBuilder(w).reverse().toString()` is the standard way to reverse a `String`. `getOrDefault(r, 0)` returns 0 for a word not seen yet, and `merge(w, 1, Integer::sum)` adds 1. The counts per word fit in `Integer`, because 1 word is on at most `2 · 10^5` slips; only the total `pairs` needs `long`.

**A second correct way.** Count every word first, then add up by kind: for each palindrome `w` with `f` copies add `f · (f - 1) / 2`, and for each non-palindrome `w` with `w < reverse(w)` add `count[w] · count[reverse(w)]`. The condition `w < reverse(w)` makes sure each pair of partner words is used once. Our C reference uses this form, because C has no built-in hash map: it sorts the words and finds counts with binary search. It is more code and more cases, which is why the one-pass loop is the one to remember.

## Writing The Solution

Sanity checks before the code:

- Is the look-up done **before** the current word is added?
- Is the look-up for `reverse(w)`, not for `w`?
- Is the total a 64-bit type?
- Does a missing word count as 0, without crashing?
- Are the words read as whole tokens, so a 20-letter word is not cut?

**About the input size.** The input can be about 800 KB of letters and spaces. Use `ios::sync_with_stdio(false)` in C++ and the `In` reader in Java (`in.next()` reads 1 word). In C++, `seen.reserve(2 * n)` prepares the map once; without it the map rebuilds itself many times as it grows.

**About the cost of reversing.** Every slip builds 1 reversed copy of at most 20 letters, so all reversals together touch at most `6 · 10^5` letters. Hashing a word also touches each of its letters. So the work is proportional to the total length of the input, which is as good as it can be.

[[code-tabs]]

The C++ and Java code match line by line: read `n`, then for each word build the reverse, add the count of the reverse, and count the word. Python reverses with `w[::-1]` and uses a plain `dict` with `get(r, 0)`. In JavaScript the answer can reach about `2 · 10^10`, which is still far below `2^53`, so an ordinary `Number` counts it exactly. The C version uses the "count first, then pair by kind" form described above.

## Testing / Reflection

Let's run the code on Sample 1. We watch the map grow and the pairs rise at slips 2, 5 and 6.

[[visual:mirror-pairs-dry-run]]

The pairs grow 0, 1, 1, 1, 2, 3. Each rise happens when a slip finds its reversed word among the earlier slips.

**Time complexity:** each slip costs 1 reversal and 2 hash map operations on a word of length at most `L = 20`, so `O(n · L)` in all, proportional to the input size. That is about `6 · 10^5` letter steps at the limits, against about `2 · 10^10` pair checks for the brute force.

**Space complexity:** `O(n · L)` for the words stored in the map.

Interesting observations:

- **The partner of a word is its reverse.** This is the complement lookup of the lesson with a new "complement": instead of `T - x`, it is `reverse(w)`.
- **Look up, then add.** The order of these 2 lines decides whether a palindrome pairs with itself.
- **A symmetric rule plus "i < j" means "count each pair once".** Walking left to right and pairing with earlier items does that for free.
- **The answer grows like n².** A small input can have a huge answer: 1-letter words are enough to pass 2^31 - 1.

How we tested it:

- The brute force, trying every pair, checked every small test.
- Copies of palindromes (`aa`, `naan`, `x`) catch adding the word before the look-up, skipping palindromes, and `count · count / 2`.
- Copies of a non-palindrome (`ab ab ab`) check that equal words alone do not pair.
- Half `ab`, half `ba` (10^10 pairs) and 2 · 10^5 copies of `a` (19999900000 pairs) catch an `int` total.
- 20-letter words and 2 · 10^5 short words check both ends of the limits.

Common mistakes:

- Adding the current word to the map before looking up its reverse.
- Looking up `w` instead of `reverse(w)`, which counts equal words instead of mirror words.
- Treating palindromes as a special case and skipping them.
- Counting both orders and forgetting to halve, or halving with the palindrome formula wrong.
- Keeping the total in a 32-bit `int`.

Related problems in this chapter: `matching-jersey-pairs` (count pairs of equal values, the same "count, then add" loop), `matching-domino-pairs` (pairs that are equal after turning round, with a signature) and `tiffin-pair-earliest` (the complement `T - x` looked up in a map).

Interview follow-ups:

- **What if a word could pair with itself (count `i ≤ j`)?** Add 1 for every palindrome slip, or swap the 2 lines.
- **What if we wanted the pairs where word `j` is an anagram of word `i`?** Then the partner of `w` is not 1 word but a class: use the sorted letters as the key and count `seen[key]`.
- **What if the words were very long, say 10^5 letters each?** Reversing and hashing are still linear in the total length, but storing every word costs memory. Rolling hashes of the word and of its reverse make the key a single number.
- **What if slips could be added and removed between questions?** Keep the same map, and when a slip with `w` is removed, first lower `seen[w]` by 1 and then subtract `seen[reverse(w)]` from the answer, the exact reverse of adding it.
- **What if we had to list the pairs, not count them?** Store the list of positions per word. The output itself can then be `2 · 10^10` lines, so ask how many pairs are expected first.

**Revision card:** walk left to right; `pairs += seen[reverse(w)]`, then `seen[w] += 1`; `O(n · L)`; 64-bit total; never add before looking, never skip palindromes, never use `f · f / 2` for a palindrome.

**To count pairs under a symmetric rule, stand on each item, ask the map how many earlier items are its partner, and only then add the item itself.**
