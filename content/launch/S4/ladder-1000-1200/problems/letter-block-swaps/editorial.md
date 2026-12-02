## Problem

**A board reads `s`. You may swap any 2 tiles, or repaint 2 letters `x` and `y` that are both on the board (every `x` becomes `y` and every `y` becomes `x` at once). Can the board be made to read `t`? Answer `q` customers with `YES` or `NO`.**

```
Input:
3
abbccc
caabbb
patang
tangam
aab
abb

Output:
YES
NO
YES
```

Board 1 has 1 `a`, 2 `b` and 3 `c`. The target has 1 `c`, 2 `a` and 3 `b`. Repaint `a` and `c` (now 1 `c`, 2 `b`, 3 `a`), then `a` and `b` (1 `c`, 2 `a`, 3 `b`), and swap tiles into order. Board 2 has a `p` and the target needs an `m`; no move ever creates a new letter, so `NO`. Board 3: repaint `a` and `b` to get `bba`, then swap to `abb`.

## Understand The Problem

Let's not jump to code. Let's first understand what each move can and cannot do, one at a time.

**The swap.** Swapping 2 tiles changes the order and nothing else. With enough swaps you can put the tiles in **any order you like**: it is like sorting, which only needs swaps. So after this move, the order of `s` does not matter at all. All that matters is the **bag** of tiles: how many tiles of each letter.

**The repaint.** Take `x` and `y`, both on the board. If there were 3 tiles of `x` and 5 of `y`, after the repaint there are 5 of `x` and 3 of `y`. So a repaint **swaps the counts of 2 letters**. It never makes a count bigger or smaller, and it never creates or removes a letter: both `x` and `y` are on the board before, and both are still there after.

So the 2 moves together can:

- reorder the tiles in any way;
- shuffle the counts among the letters that are already present.

And they can **never**:

- change the length of the board;
- bring in a letter that is not on the board, or remove one that is;
- change the list of counts, if we ignore which letter owns which count.

That last one is the key idea, so let's say it with an example. `abbccc` has the counts `{a: 1, b: 2, c: 3}`. Forget the letters and keep only the numbers, sorted: `1 2 3`. Every board we can reach from `abbccc` also has the counts `1 2 3` on the letters `a, b, c`, in some order.

### Questions about the input

- How many customers? **Up to 10^4,** with the total length of all `s` at most 2 · 10^5, and the same for `t`.
- Can `s` and `t` have different lengths? **Yes.** Then the answer is `NO` straight away, since no move changes the length.
- Which letters? **Only `a` to `z`,** so 26 counts describe a word completely for our purpose.

### Questions about the output

- What do we print? **1 word per customer, `YES` or `NO`.** Exactly in capitals.
- Do we need the moves? **No,** only whether some sequence of moves exists.

> **Note:** For a "can A be turned into B with these moves?" problem, look for what the moves **cannot** change. Such a quantity is called an **invariant**. If A and B differ in an invariant, the answer is no. The hard part is then to show the invariants you found are enough for yes.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** `aab` → `abb`: `YES`.

**Why this example?** It is the smallest case where the repaint is needed. The counts are `{a: 2, b: 1}` and `{a: 1, b: 2}`, so `abb` is not a reordering of `aab`. But repainting `a` and `b` turns `aab` into `bba`, which is a reordering of `abb`.

**Example 2:** `aab` → `ccd`: `NO`.

**Why this example?** The counts as numbers are the same, `1 2`, but the letters are different. `aab` has no `c` and no `d`, and a repaint can only use letters that are on the board. So `c` never appears.

**Example 3:** `aabbbb` → `aaabbb`: `NO`.

**Why this example?** Same length, same letters `a` and `b`, but the counts are `2 4` against `3 3`. A repaint only swaps the 2 counts, giving `4 2`, never `3 3`.

These 3 examples are the 3 ways to get it wrong, which is why they are in the samples and the edge tests.

Let's start from index 0 on Example 1 and run the moves by hand, slowly:

- Board `aab`. Letters on it: `a`, `b`.
- Repaint `a` and `b`: tile 0 `a` → `b`, tile 1 `a` → `b`, tile 2 `b` → `a`. Board `bba`.
- Swap tile 0 and tile 2: `abb`. Done.

Observations:

- **The swap makes order irrelevant.** Only the bag of tiles matters, so we can work with the 26 counts of each word.
- **The repaint keeps the set of letters.** If a letter is on one board and not on the other, the answer is `NO`.
- **The repaint keeps the multiset of counts.** If the sorted counts differ, the answer is `NO`.
- **Are those 2 checks enough for `YES`?** We will show they are.

### Brute force

The plain way is a search over boards. Start from `s`, apply every possible swap and every possible repaint, and keep going from every new board, remembering which boards we have seen. If `t` shows up, `YES`; if the search runs out, `NO`.

```
seen = {s}; queue = [s]
while queue not empty:
    b = take from queue
    for every swap (i, j) and every repaint (x, y) of letters on b:
        w = b after that move
        if w == t: return YES
        if w not in seen: add w to seen and to queue
return NO
```

This is clearly correct: it tries everything the moves can reach.

How slow is it? The number of boards reachable from a word of length `n` can be as large as the number of ways to arrange its tiles, which grows like `n!`. For `n = 10` with all letters different that is already 3,628,800 boards, each with 45 swaps to try. For `n = 2 · 10^5` it is hopeless. Our `brute.py` is this search, and we run it only on words of up to 7 tiles.

> **Note:** A search over all reachable states is the honest first idea for "can A become B?", and on tiny inputs it is a great checker for the clever rule. Writing it once and comparing on random small cases is exactly the stress testing of the S4 chapter on it.

### Optimal

We found 2 invariants: the set of letters, and the sorted counts. The claim is:

**`s` can become `t` exactly when `s` and `t` use the same letters and have the same sorted counts.**

We already know that if either check fails, the answer is `NO`. Now the other way: suppose both checks pass. Then the letters of `s` can be matched to the letters of `t` so that matched letters have equal counts (sort both by count and match in order). That matching is a shuffle of the letters, and any shuffle of the letters can be built from repaints of 2 letters at a time, just as any order of tiles can be built from swaps of 2 tiles. After those repaints, every letter has exactly the count it has in `t`. Then swaps put the tiles in the order of `t`. So the answer is `YES`.

The sample board 1 shows this: `abbccc` has `a: 1, b: 2, c: 3`, the target `caabbb` has `c: 1, a: 2, b: 3`. We need the count 1 on `c`, 2 on `a` and 3 on `b`. Repaint `a` and `c`: `a: 3, b: 2, c: 1`. Repaint `a` and `b`: `a: 2, b: 3, c: 1`. Now the counts match, and swaps finish the job.

Why can every shuffle of the letters be built from repaints? Take the hardest small case, a full rotation of 3 letters: we want the count of `a` to move to `b`, the count of `b` to move to `c`, and the count of `c` to move to `a`. Say the counts are `a: 1, b: 2, c: 4`, and we want `a: 4, b: 1, c: 2`. Repaint `a` and `b`: `a: 2, b: 1, c: 4`. Repaint `a` and `c`: `a: 4, b: 1, c: 2`. Done in 2 repaints. In general, a rotation of `k` letters needs `k - 1` repaints, and any shuffle is a set of rotations. So at most 25 repaints fix the counts of any board, and then at most `n - 1` swaps fix the order.

Also notice what a repaint is **not** allowed to do in this argument: it never needs a letter that is missing. Every repaint above uses 2 letters that are on the board at that moment. That is exactly why the first check, the same set of letters, is needed. If `t` had a letter that `s` lacks, the matching in the argument would have to send a count to a letter that does not exist on the board, and no repaint can do that.

So the whole solution is 2 checks on 26 counts:

```
count the 26 letters of s into cs, and of t into ct
same_letters = for every letter: (cs > 0) == (ct > 0)
same_counts  = sorted nonzero cs == sorted nonzero ct
print YES if both, else NO
```

The length check is free: if the sorted counts are equal, their sums are equal, and the sum is the length.

Let's walk sample 1 with the counts:

- `abbccc` / `caabbb`: counts sorted `1 2 3` and `1 2 3`; letters `{a, b, c}` both. `YES`.
- `patang` / `tangam`: `patang` has `p 1, a 2, t 1, n 1, g 1`, sorted `1 1 1 1 2`. `tangam` has `t 1, a 2, n 1, g 1, m 1`, also `1 1 1 1 2`. The counts match, but `p` is only in `patang` and `m` only in `tangam`. `NO`.
- `aab` / `abb`: `2 1` → sorted `1 2` for both; letters `{a, b}` for both. `YES`.

Now the tempting wrong turns.

The first is "same sorted counts is enough". It is a very natural guess once you see that a repaint swaps counts. On sample board 2 it says `YES`. **But this gives the wrong answer!** The repaint needs both letters on the board right now. `patang` has no `m`, so no repaint can ever produce one. The lesson: read the exact condition of a move. "2 letters that are both on the board" is what makes the set of letters an invariant.

The second wrong turn is "same letters and same length is enough". It feels like the repaint can "move tiles between letters". It cannot: it swaps whole counts. `aabbbb` and `aaabbb` pass this test, but 2 and 4 never become 3 and 3.

The third wrong turn is to forget the repaint and check for an anagram, that is, the same count for every letter. That is correct for the swap alone, and it is a check many people have written before, so the hand writes it again. On `aab` / `abb` it says `NO`, but 1 repaint makes it `YES`.

> **Note:** The 3 wrong answers each keep 1 of the 2 invariants or use a stronger one. A good test set has at least 1 case that breaks each of them: same counts with different letters, same letters with different counts, and same shape with a different owner for each count.

**C++: 26 counts per word, 2 checks.**

```cpp
int cs[26] = {0}, ct[26] = {0};
for (char ch : s) cs[ch - 'a']++;
for (char ch : t) ct[ch - 'a']++;
bool same_letters = true;
for (int i = 0; i < 26; i++)
    if ((cs[i] > 0) != (ct[i] > 0)) same_letters = false;
vector<int> shape_s, shape_t;
for (int i = 0; i < 26; i++) {
    if (cs[i] > 0) shape_s.push_back(cs[i]);
    if (ct[i] > 0) shape_t.push_back(ct[i]);
}
sort(shape_s.begin(), shape_s.end());
sort(shape_t.begin(), shape_t.end());
bool same_counts = (shape_s == shape_t);
cout << ((same_letters && same_counts) ? "YES" : "NO") << "\n";
```

The arrays are declared inside the loop over customers, so each customer starts from zeros. `vector ==` compares element by element.

**Java: the same with `int[]` and `Arrays`.**

```java
int[] cs = new int[26], ct = new int[26];
for (int i = 0; i < s.length(); i++) cs[s.charAt(i) - 'a']++;
for (int i = 0; i < t.length(); i++) ct[t.charAt(i) - 'a']++;
boolean sameLetters = true;
for (int i = 0; i < 26; i++)
    if ((cs[i] > 0) != (ct[i] > 0)) sameLetters = false;
int[] shapeS = Arrays.copyOf(cs, 26), shapeT = Arrays.copyOf(ct, 26);
Arrays.sort(shapeS);
Arrays.sort(shapeT);
boolean sameCounts = Arrays.equals(shapeS, shapeT);
out.append((sameLetters && sameCounts) ? "YES" : "NO").append('\n');
```

Sorting all 26 counts, zeros included, is the same as comparing the nonzero counts: both words have 26 entries, so the number of zeros matches whenever the rest matches. Copy the arrays before sorting, because the letter check needs the unsorted counts. `Arrays.sort` on 26 numbers is no risk; the "anti-quicksort" worry from the stage list is about long arrays an adversary chooses.

## Writing The Solution

If the 2 invariants are clear, the code is short. Sanity checks first:

- Are the counts fresh for every customer?
- Does the letter check compare "present or not" for each of the 26 letters, not the counts themselves?
- Are the counts sorted **after** the letter check, or on copies?
- Is a length difference handled? (It is, through the sorted counts, but check it on `mela` / `melaa`.)
- Is the output exactly `YES` / `NO`?

[[code-tabs]]

All 5 programs build 2 arrays of 26 counts per customer, compare the sets of letters, then compare the sorted counts. Each customer costs 1 pass over both words plus a sort of 26 numbers, so 10^4 customers are fast. Java reads with the `In` reader and prints through 1 `StringBuilder`.

## Testing / Reflection

Let's run the code on sample 1 and watch the 2 checks for each board.

[[visual:board-dry-run]]

The first board passes both checks. The second has matching counts `1 1 1 1 2` but different letters. The third passes both.

**Time complexity:** O(|s| + |t|) per customer, plus a sort of 26 numbers. Over all customers that is about 4 · 10^5 letter steps and 10^4 tiny sorts. The search over boards is exponential.

**Space complexity:** O(26) per customer, besides the words themselves.

Interesting observations:

- **Look for what the moves keep.** Here: the set of letters and the sorted counts.
- **Swaps of 2 can build any order,** whether they swap tiles or swap letter names.
- **A frequency table is a signature.** 2 words with the same signature are the same for this problem, whatever their order.
- **The sum of the counts is the length,** so 1 check covers 2 conditions.
- **Each wrong answer keeps only part of the truth,** and the tests are built to break each part.

How we tested it:

- The brute force, searching every reachable board, checked every small test.
- Tests with the same counts but a new letter in `t` break the "counts only" idea.
- Tests with the same letters and length but moved counts break the "letters only" idea.
- Tests that need a repaint break the "anagram only" idea.
- Tests with `t` 1 tile longer check the length.
- Files with 10^4 short customers check that the counts are reset each time.

Common mistakes:

- Comparing only the sorted counts (the frequency-signature pattern of the S4 hashing patterns chapter, but with half of the signature missing).
- Comparing only the letters and the length.
- Checking for an anagram and forgetting the repaint.
- Sorting the count arrays before the letter check, which mixes up which letter owns which count.
- Reusing a global count array across customers.

Related problems in this ladder: `distinct-kite-counts` (another problem decided by the counts of 26 letters), `one-off-plate-codes` (a signature per word, used to find pairs), and `repeat-free-playlist-tail` (a set used to ask "is this here?").

Interview follow-ups:

- **What if the repaint may use a letter that is not on the board?** Then any letter can be renamed to any other, the set of letters stops being an invariant, and only the sorted counts must match.
- **What if the repaint changes only `x` into `y`, not both ways?** Then 2 letters can merge into 1, the number of letters can only go down, and the question becomes whether `t`'s counts can be formed by merging groups of `s`'s counts.
- **What if you must print the fewest moves?** The swaps are a permutation problem and the repaints a matching of letters; the count is a sum over cycles, a nice harder exercise.
- **What if the alphabet is all of Unicode?** Use a hash map for the counts instead of an array of 26, and compare the key sets and the sorted value lists.

**Revision card:** swaps make order irrelevant; repaints swap counts and keep the set of letters; `YES` iff same letters and same sorted counts; 26 counts, O(|s| + |t|).

**When a puzzle asks "can A become B?", name what the moves can never change; if A and B agree on all of it and the moves can do everything else, you have the answer.**
