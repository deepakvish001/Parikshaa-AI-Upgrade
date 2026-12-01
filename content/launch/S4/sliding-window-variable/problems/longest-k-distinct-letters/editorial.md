## Problem

**Given a string `s` of `n` lowercase letters and a number `k`, find the length of the longest block of letters in a row that has at most `k` different letters.**

```
Input:
8 2
aabcbbca

Output:
5
```

The block `bcbbc` (positions 3 to 7, counting from 1) uses only `b` and `c`, 2 letters, and has length 5. Any longer block would also take in an `a` from one side, and `a`, `b`, `c` are 3 letters, more than `k = 2`. So the answer is 5.

## Understand The Problem

Let's not jump to code. Let's first be clear about what a valid block is.

A block is a **substring**: letters that stand next to each other, `s[l..r]`. We cannot skip a tiffin in the middle, because the trolley takes tiffins that stand side by side. The block is **valid** when the number of different letters in it is **at most `k`**. "At most" means fewer is fine too: a block of only `b`s is valid for `k = 2`.

We print one number, the **length** of the longest valid block. We do not print the block itself, so if 2 blocks tie, it does not matter which one we find.

The key fact about the rule:

- **Shrinking a block never adds letters.** If `s[l..r]` has at most `k` different letters, every smaller block inside it has at most `k` too. And if `s[l..r]` has more than `k`, every bigger block around it has more than `k` too.
- That is a **monotone** rule, the kind the variable-size window from the lesson handles: grow at the right, and when the window breaks, shrink at the left until it is valid again.

Two more facts that shape the code:

- **There are only 26 letters.** So "how many of each letter are in the window" fits in an array of 26 numbers. No hash map is needed.
- **`k ≥ 1`.** A single letter is always a valid block, so the answer is at least 1. And if `k` is at least the number of different letters in the whole string, the answer is `n`.

The shape of the solution, before we know it:

```
read n, k, s -> slide a window that never holds more than k letters -> remember the longest -> print it
```

> **Note:** Before coding a window problem, say the rule in the form "a window is broken when ...". Here: broken when it has more than `k` different letters. That sentence becomes the condition of your `while` loop, word for word.

### Questions about the input

- How long is the string? **From 1 to 2 · 10^5.**
- Which characters? **Only `a` to `z`.** So `s[i] - 'a'` is an index from 0 to 25.
- How big is `k`? **From 1 to 26.** It can be larger than the number of letters the string uses.
- Can letters repeat? **Yes, any number of times.** That is exactly why we count copies, not just "seen or not".

### Questions about the output

- Is there always an answer? **Yes,** at least 1.
- Can the answer be `n`? **Yes,** when the whole string has at most `k` different letters.
- Do we need 64-bit numbers? **No.** The answer is at most `2 · 10^5`.

Short questions, but each one changes the code: a count array of 26, the "at most" in the check, and no special case for small `k`.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's look at a few cases by hand.

**Example 1:** `k = 2`, `s = aabcbbca` → `5`.

**Why this example?** The window has to shrink twice, and the second time it drops 4 letters in one go. A letter (`b`) leaves the window while other copies of it stay inside, which is the exact spot where a common bug lives. And the best block sits in the middle.

**Example 2:** `k = 4`, `s = xyzzyx` → `6`.

**Why this example?** The string has only 3 different letters, fewer than `k`. The answer is the whole string. A solution that reads "at most `k`" as "exactly `k`" never finds a window with 4 letters and prints 0.

**Example 3:** `k = 1`, `s = ppqqqpp` → `3`.

**Why this example?** With `k = 1` the question becomes "the longest run of one letter". It checks that the window shrinks all the way past a run when a new letter arrives.

Let's start from index 0 on Example 1 (0-based now) and grow a window, writing the letters inside:

- `right = 0`: window `a`, letters {a}. Valid, length 1.
- `right = 1`: window `aa`, letters {a}. Length 2.
- `right = 2`: window `aab`, letters {a, b}. Length 3.
- `right = 3`: window `aabc`, letters {a, b, c}. **3 letters, broken.** Drop from the left: drop `a` → `abc`, still {a, b, c}, since 1 `a` is still inside. Drop `a` → `bc`, letters {b, c}. Valid, `left = 2`, length 2.
- `right = 4`: `bcb`, length 3.
- `right = 5`: `bcbb`, length 4.
- `right = 6`: `bcbbc`, length 5.
- `right = 7`: `bcbbca`, letters {a, b, c}. Broken. Drop `b` → `cbbca`, still 3 letters. Drop `c` → `bbca`, still 3 (another `c` is inside). Drop `b` → `bca`, still 3. Drop `b` → `ca`, letters {a, c}. Valid, `left = 6`, length 2.

The longest valid window we saw is 5. That matches.

Look at the step `right = 3`: dropping the first `a` did **not** remove the letter `a` from the window, because a second `a` was still there. Only when the last copy left did the number of letters go down. That is why we need **counts**, not a set.

Observations:

- **For each right end, the best start is the smallest `left` that keeps the window valid,** and that `left` never moves backward when `right` moves forward. If `s[left - 1..right]` was broken, `s[left - 1..right + 1]` is broken too.
- **A letter leaves the window only when its count drops to 0.** One copy leaving says nothing on its own.
- **Every valid window is a candidate.** The longest one among them, over all right ends, is the answer.
- **The answer is at least 1 and at most `n`.**

### Brute force

The plain way tries every start and walks right until a `(k + 1)`-th letter appears.

```
best = 0
for l = 0 to n - 1:
    seen = empty set
    for r = l to n - 1:
        add s[r] to seen
        if size(seen) > k: break      // every longer block from l is broken too
        best = max(best, r - l + 1)
print best
```

This is clearly correct: for each start it finds the longest valid block, and the `break` is safe because adding letters never removes one.

How slow is it? When the `break` comes early, it is fast. But when the whole string has at most `k` letters, the `break` never happens, and every start walks to the end: `n · (n + 1) / 2` steps. For `n = 2 · 10^5` that is about **`2 · 10^10` steps**. Even C++ needs many seconds, and the limit is 1 second. Our tests have strings like that: `k = 26` on random letters, and strings that cycle through fewer than `k` letters. On small tests the brute force is a fine checker; it is our `brute.py`.

> **Note:** "Stop early" does not make a brute force fast. Find the input that never stops early. Here it is any string with at most `k` different letters, and it is easy to make.

### Optimal

The window keeps 3 things:

- `count[c]`: how many copies of letter `c` are inside `s[left..right]`, an array of 26.
- `distinct`: how many letters have `count[c] > 0`.
- `left`: the start of the window.

For each new `right`:

1. **Add `s[right]`.** If its count was 0, it is a new letter: `distinct++`. Then `count[s[right]]++`.
2. **Shrink while broken.** While `distinct > k`: take the letter `d = s[left]`, do `count[d]--`, and **only if `count[d]` is now 0**, do `distinct--`. Then `left++`.
3. **Record.** The window is valid now. `best = max(best, right - left + 1)`.

The order inside step 1 matters: check "was it 0?" **before** adding, or check "is it 1?" after adding. The same in step 2: lower the count first, then check for 0.

Let's walk Example 3 with this loop: `k = 1`, `s = ppqqqpp`.

- `right = 0, 1`: `p`, `pp`. `distinct = 1`. Best 2.
- `right = 2`: `q` is new, `distinct = 2 > 1`. Drop `p` (count of `p` 1, not 0), `left = 1`. Drop `p` (count 0, `distinct = 1`), `left = 2`. Window `q`, length 1.
- `right = 3, 4`: `qq`, `qqq`. Best 3.
- `right = 5`: `p` is new, `distinct = 2`. Drop 3 `q`s, the last one makes `distinct = 1`, `left = 5`. Window `p`.
- `right = 6`: `pp`, length 2.

We print 3. Correct.

**Why is it correct?** After step 2, `left` is the smallest start with `s[left..right]` valid. It cannot be smaller: every start before `left` was dropped while some window ending at or before `right` had more than `k` letters, and adding letters on the right never fixes that. So `right - left + 1` is the longest valid block **ending at `right`**. Every block ends somewhere, so the maximum over all `right` is the longest valid block of all.

And `distinct` is always right, because it changes exactly when a count goes from 0 to 1 (a letter arrives) or from 1 to 0 (its last copy leaves).

**Why is it O(n)?** `right` moves `n` times. Each turn of the inner `while` moves `left` forward by 1, and `left` never goes past `n`. So the `while` runs at most `n` times **in total**, over the whole run. Each letter enters once and leaves at most once: about `2n` steps, each O(1).

Now the tempting wrong turns.

The first is **lowering `distinct` on every removal**. It feels natural: "a letter left, so there is one letter fewer". On Example 2 it still works, since nothing is ever removed. **But this gives the wrong answer!** On Example 1, at `right = 3` the window `aabc` drops one `a`, and this version says `distinct = 2` and stops, with `abc` still inside: 3 letters in a window that claims 2. From there the window carries too many letters and the answer comes out too large. The lesson: `distinct` counts letters, not copies, so it may change only when a count crosses 0.

The second wrong turn is **"exactly `k`"**. Some solutions record a length only when `distinct == k`, maybe from a similar problem they saw before. On Example 2 the string has only 3 letters and `k = 4`, so `distinct` never equals 4, and the program prints 0. Read the rule again: "at most `k`". Every valid window is a candidate, whatever its number of letters.

> **Note:** "At most `k`" and "exactly `k`" are different problems. The lesson shows how to get "exactly `k`" from "at most": for counting, `atMost(k) - atMost(k - 1)`. But for "the longest", at most is what is asked here, and every window with 1 to `k` letters counts.

A third, smaller slip is using a `HashMap<Character, Integer>` in Java, or `unordered_map<char, int>` in C++, and forgetting to erase a letter whose count hits 0. Then `map.size()` stays too large. With an array of 26 and a separate `distinct` counter, that slip cannot happen, and the array is also faster.

**C++: the window with `count[26]` and `distinct`.**

```cpp
int count[26] = {0};
int distinct = 0, left = 0, best = 0;
for (int right = 0; right < n; right++) {
    int c = s[right] - 'a';
    if (count[c] == 0) distinct++;
    count[c]++;
    while (distinct > k) {
        int d = s[left] - 'a';
        count[d]--;
        if (count[d] == 0) distinct--;
        left++;
    }
    best = max(best, right - left + 1);
}
cout << best << "\n";
```

**Java: the same with `int[26]`.**

```java
int[] count = new int[26];
int distinct = 0, left = 0, best = 0;
for (int right = 0; right < n; right++) {
    int c = s.charAt(right) - 'a';
    if (count[c] == 0) distinct++;
    count[c]++;
    while (distinct > k) {
        int d = s.charAt(left) - 'a';
        count[d]--;
        if (count[d] == 0) distinct--;
        left++;
    }
    best = Math.max(best, right - left + 1);
}
System.out.println(best);
```

In Java, read the string with one token read (`in.next()`), not character by character, and use `charAt`. An `int[26]` is much faster than a `HashMap` that boxes every character.

## Writing The Solution

If the walk is clear, the code is short. Sanity checks first:

- Does `distinct` go up only when a count goes from 0 to 1?
- Does `distinct` go down only when a count goes from 1 to 0?
- Is the shrink condition `distinct > k`, so a window with exactly `k` letters stays?
- Is the length recorded **after** the shrink, when the window is valid?
- Is every valid window recorded, not only those with exactly `k` letters?

[[code-tabs]]

All 5 programs keep a count array of 26 and a `distinct` counter, grow the window by one letter, drop letters from the left while more than `k` different letters are inside, and keep the longest valid window. Lengths are at most `2 · 10^5`, so plain `int` is enough everywhere. C reads the string with `%s` into a buffer of `200005` bytes; Java reads it as one token.

## Testing / Reflection

Let's run the code on Example 1 and watch the window shrink twice.

[[visual:k-letters-dry-run]]

The window grows to `aab`, then the `c` breaks it and both `a`s leave. It grows to `bcbbc`, the best at length 5. The last `a` breaks it again, and 4 letters leave before only `c` and `a` remain.

**Time complexity:** O(n). `right` moves `n` times and `left` moves at most `n` times in total; each move is O(1) with the count array. For `n = 2 · 10^5` that is about `4 · 10^5` steps, against `2 · 10^10` for the brute force.

**Space complexity:** O(26) = O(1) for the counts, plus the string.

Interesting observations:

- **`distinct` follows counts crossing 0,** never single moves. That is the whole trick of the state.
- **The window answers "longest ending here" for every right end,** and the best of those is the answer.
- **`k ≥` the letters in the string makes the window never shrink,** and the answer is `n`.
- **`k = 1` turns it into "longest run of one letter"**, a good small test.
- **The same window with `k = 2`** is `longest-at-most-two-kinds`, and with "letters to repaint" instead of "letters present" it becomes `longest-same-after-k-replacements`.

How we tested it:

- The brute force, walking right from every start, checked every small test.
- Strings where a letter leaves while copies of it stay (like `abacabad`) catch lowering `distinct` on every removal.
- Strings with fewer than `k` different letters catch "exactly `k`".
- `k = 1` and long runs check that the window shrinks fully past a run.
- `k = 26` on 2 · 10^5 random letters, and strings that cycle through fewer than `k` letters, make the brute force walk about `2 · 10^10` steps.
- Best blocks at the start, in the middle and at the end of the string.

Common mistakes:

- Lowering `distinct` every time a letter leaves.
- Recording only windows with exactly `k` letters.
- Recording the length before the shrink, while the window is still broken.
- Using a hash map and not erasing letters whose count is 0.
- Restarting the count for every start, which is O(n^2).
- Using `if` instead of `while` with a check that is not monotone, so the window can stay broken.

Related problems in this chapter: `longest-at-most-two-kinds` (the same window with `k = 2`), `longest-same-after-k-replacements` (a window where the rule counts letters to change), and `count-subarrays-product-below` (the same skeleton, but counting windows instead of finding the longest).

Interview follow-ups:

- **What if the characters are any Unicode, not 26 letters?** Use a hash map from character to count, and erase a character when its count reaches 0; `distinct` is then the map's size.
- **What if you must count the substrings with at most `k` letters?** Add `right - left + 1` for each `right` instead of taking the maximum. With exactly `k`: `atMost(k) - atMost(k - 1)`.
- **What if you must print the block itself?** Remember `left` and `right` when `best` improves, and print `s.substr(bestLeft, best)`.
- **What if the string comes as a stream and you cannot store it?** The window needs `s[left]` when it shrinks, so keep the window's letters in a queue; memory is the size of the longest window.
- **What if queries ask for different `k` values?** Run the window once per query, O(n) each; or note that the answer only grows with `k` and answer all 26 values of `k` in `26 · n` steps.

**Revision card:** `count[26]` + `distinct`; add `s[right]` (`distinct++` if its count was 0); `while distinct > k`: `count[s[left]]--`, `distinct--` only at 0, `left++`; record `max(right - left + 1)`; O(n).

**A window over letters needs counts, not a set: a letter is gone only when its last copy leaves, and that moment is the only time `distinct` may drop.**
