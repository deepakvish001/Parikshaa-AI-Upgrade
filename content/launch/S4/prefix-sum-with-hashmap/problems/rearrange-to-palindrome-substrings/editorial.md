## Problem

**Given a string `s` of `n` lowercase letters (wooden letter blocks), count the stretches of consecutive blocks whose letters can be rearranged into a palindrome. Stretches at different places count separately. The count can pass `2^31 - 1`.**

```
Input:
6
abaabc

Output:
13
```

The 6 single blocks are palindromes by themselves. Then come `aa`, `aba`, `baa`, `aab`, `baab` and `abaab` (which can become `baaab`), and finally `baabc`, which can become `abcba`. That is 13. Stretches like `ab`, `abaa` or the whole `abaabc` have 2 letters that appear an odd number of times, and no order of their blocks reads the same both ways.

## Understand The Problem

Let's not jump to code. This is the last problem of the chapter, and it uses everything the chapter built: prefixes, a hash map of what we have seen, counting instead of "longest", and the parity mask of the previous problem. It adds 1 new twist: we look up not 1 prefix value but 27 of them. First, let's read the condition carefully.

- **A stretch is consecutive blocks.** Blocks 2 to 5 form a stretch. Blocks 2 and 5 alone do not.
- **A stretch has at least 1 block.** The empty stretch never counts.
- **We may reorder the blocks of a stretch.** The stretch itself does not have to be a palindrome. `aab` is not a palindrome, but its blocks can be laid out as `aba`, so it counts.
- **We count positions, not words.** In `zzzz` the stretch `zz` appears 3 times (blocks 1-2, 2-3, 3-4), and each one counts.
- **The answer can be huge.** In the worst case every stretch counts, which is `n (n + 1) / 2` stretches.

> **Note:** In an interview, settle the word "rearranged" first, with a tiny example: "so `aab` counts because it can become `aba`, even though `aab` itself is not a palindrome?" Many people hear "palindromic substrings" and solve that problem instead, which has a different answer (and a different, harder method). On Sample 1 the palindromic substrings are only 9, not 13.

The shape of the solution, before we know it:

```
read n and s -> count stretches whose letters can form a palindrome -> print the count (64-bit)
```

### Questions about the input

- How long is the string? **From 1 to 2 · 10^5.** All pairs of ends is about `2 · 10^10` pairs: far too slow. We need about O(n) times a small factor.
- Which characters? **Only `a` to `z`, 26 letters.** As in the previous problem, this lets 1 integer describe a whole set of letters.
- Can the string be 1 letter repeated? **Yes.** Then every stretch is a palindrome, and the answer is `n (n + 1) / 2`.
- Can every letter be different? **Yes,** when `n ≤ 26`. Then only the `n` single blocks count.

### Questions about the output

- What is printed? **1 integer: the count.**
- What is the smallest possible answer? **`n`,** because every single block counts.
- What is the largest? **`n (n + 1) / 2`.** For `n = 2 · 10^5` that is 20000100000. The largest `int` is 2147483647, about 2.1 billion, so the total needs `long long` in C++ and C, and `long` in Java. Python's integers never overflow, and JavaScript's numbers are exact up to `2^53`, far above our total.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

The first question is not about code at all: **when can a bag of letters be laid out as a palindrome?**

Think of a palindrome of length `L`. Position 1 must equal position `L`, position 2 must equal position `L - 1`, and so on. So the letters come in matching pairs, one on each side. If `L` is odd, 1 position is left in the middle, and it pairs with nothing. So in a palindrome **every letter appears an even number of times, except at most 1 letter, the one in the middle.**

The other way round works too. Suppose at most 1 letter has an odd count. Take half of the copies of every letter and lay them out on the left in any order. Put the same letters in the reverse order on the right. If 1 letter has an odd count, put its last copy in the middle. That is a palindrome made of exactly our letters.

Let's build 1 by hand to see the recipe work. The stretch `baabc` has `a` 2 times, `b` 2 times and `c` once. Half of the `a` copies is 1 `a`, half of the `b` copies is 1 `b`: lay out `ab` on the left. Mirror it on the right: `ba`. The odd letter `c` goes in the middle. The result is `abcba`, a palindrome using exactly the 5 blocks. Now try `abaabc`: `a` 3 times, `b` 2 times, `c` once. Both `a` and `c` are odd. Whatever order we choose, 1 of them must sit somewhere other than the middle without a partner on the other side, so no palindrome is possible.

So the rule is simple: **a stretch is mirror-ready exactly when at most 1 letter appears in it an odd number of times.** Only parities matter again, as in the previous problem. The difference is "at most 1 odd" instead of "0 odd".

Let's solve a few inputs by hand. We will use them to test every idea that follows.

**Example 1:** Sample 1, `s = abaabc` → `13`.

**Why this example?** It has stretches with 0 odd letters (`aa`, `baab`), stretches with exactly 1 odd letter (`aba`, `aab`, `abaab`, the single blocks), and 1 surprising stretch, `baabc`, which looks nothing like a palindrome but can become `abcba`. A solution that misses any of these kinds gives a different number.

**Example 2:** Sample 2, `s = abc` → `3`.

**Why this example?** Only the single blocks count. It checks the smallest answer, `n`, and it catches a solution that counts only stretches with every letter even: that one prints 0.

**Example 3:** Sample 3, `s = zzzz` → `10`.

**Why this example?** Every stretch counts: `4 + 3 + 2 + 1 = 10`. The same string with `2 · 10^5` blocks gives 20000100000, so this is the shape of the test that breaks an `int` total. It also uses the letter `z`, bit 25, the highest bit.

**Example 4:** `s = aabb` → `9`.

**Why this example?** The 4 singles, `aa`, `bb`, `aab`, `abb` and `aabb`. Here `aab` and `abb` have exactly 1 odd letter, and `aabb` has none. The stretch `ab` in the middle does not count.

**Example 5:** `s = abcabc` → `9`.

**Why this example?** Short stretches fail here: no stretch of length 2, 3 or 4 counts. But the long stretches `abcab`, `bcabc` and the whole `abcabc` do. Only 6 stretches of `abcabc` are palindromes as written (the singles), so counting "palindromic substrings" gives 6, not 9.

Now let's count Example 1 by hand, in an organised way: for each end `r`, list the stretches that end at block `r`, with the set of letters that appear an odd number of times in each.

- End at block 1 (`a`): `a` → odd `{a}`. 1 odd letter: **counts.** 1 stretch.
- End at block 2 (`b`): `b` → `{b}` counts; `ab` → `{a, b}` does not. 1 stretch.
- End at block 3 (`a`): `a` counts; `ba` → `{a, b}` no; `aba` → `{b}` counts. 2 stretches.
- End at block 4 (`a`): `a` counts; `aa` → `{}` counts; `baa` → `{b}` counts; `abaa` → `{a, b}` no. 3 stretches.
- End at block 5 (`b`): `b` counts; `ab` no; `aab` → `{b}` counts; `baab` → `{}` counts; `abaab` → `{a}` counts. 4 stretches.
- End at block 6 (`c`): `c` counts; `bc`, `abc`, `aabc` no; `baabc` → `{c}` counts; `abaabc` → `{a, c}` no. 2 stretches.

Total: `1 + 1 + 2 + 3 + 4 + 2 = 13`. 

Now look at the prefixes. Write the odd set of each prefix of `abaabc`: the empty prefix `{}`, then `{a}`, `{a, b}`, `{b}`, `{a, b}`, `{a}`, `{a, c}`. The stretch from block `l + 1` to block `r` has as its odd set the letters that changed parity between prefix `l` and prefix `r`: the **symmetric difference** of the 2 sets, which for masks is XOR. For example, prefix 1 is `{a}` and prefix 5 is `{a}`: equal, so blocks 2 to 5, `baab`, have no odd letter. Prefix 1 is `{a}` and prefix 6 is `{a, c}`: they differ only in `c`, so blocks 2 to 6, `baabc`, have exactly 1 odd letter, `c`.

Observations:

- **A stretch counts exactly when its odd set has 0 or 1 letters.**
- **The odd set of a stretch is the XOR of the masks of the 2 prefixes around it.** This is the previous problem's idea.
- **"0 or 1 letters" means the 2 prefix masks are equal, or differ in exactly 1 bit.**
- **For a fixed end, there are only 27 masks that a matching start can have:** the current mask itself, and the current mask with 1 of its 26 bits flipped.

### A wrong turn: counting palindromes as written

A quick reading of the task says "count palindromic substrings". That is a classic problem with its own methods (expanding around each centre), so it is tempting to reach for it. Run it on Example 5, `abcabc`: the palindromic substrings are only the 6 single blocks, so it prints **6. But this gives the wrong answer!** The stretches `abcab`, `bcabc` and `abcabc` are not palindromes as written, but their blocks can be rearranged into `abcba`, `bcacb` and `abccba`. The answer is 9.

**Lesson: read the verb.** "Can be rearranged into" throws away the order inside the stretch and keeps only the counts of its letters. Once the order inside does not matter, counts and their parities are what we should look at, and prefix tricks become possible.

### A second wrong turn: only the equal masks

The previous problem taught: "a stretch has every letter even exactly when its 2 prefix masks are equal". So the next tempting idea is to reuse that: keep `count[mask]`, and at each block add `count[mask]`, the number of earlier prefixes with the same mask.

Run it on Example 2, `abc`. The prefix masks are 0, then `{a}`, `{a, b}`, `{a, b, c}`. All 4 are different, so it prints **0. But this gives the wrong answer!** The 3 single blocks count. On Example 1 it finds only `aa` and `baab` and prints 2 instead of 13.

**Lesson: equal masks give the stretches with 0 odd letters; the stretches with exactly 1 odd letter need the masks that differ in 1 bit.** Every odd-length palindrome, including every single block, lives there.

### Brute force

The plainest correct idea: try every stretch. Fix the start `l`, grow `r`, keep the parity mask, and test whether it has at most 1 bit set.

There is a neat test for "at most 1 bit set": `mask & (mask - 1)` clears the lowest set bit of `mask`, so it is 0 exactly when `mask` had 0 or 1 bits set.

```
total = 0
for l = 0 .. n - 1:
    mask = 0
    for r = l .. n - 1:
        mask ^= 1 << s[r]
        if (mask & (mask - 1)) == 0:
            total += 1
print total
```

It is clearly correct: every stretch is checked once, and the mask is exactly its odd set.

How slow is it? About `n^2 / 2 = 2 · 10^10` stretches for `n = 2 · 10^5`, with a few operations each. Our C++ version of it runs for more than 15 seconds on the large tests, against a limit of 1 second. A version that keeps 26 counts and loops over them for every stretch is about 26 times slower again.

The check is already O(1). The waste is in trying all pairs of ends. We need to handle each end once and find all its good starts together.

### Optimal

Let's turn the observations into a method.

**Step 1: prefix masks.** As in the previous problem, `mask[0] = 0` for the empty prefix, and `mask[i + 1] = mask[i] ^ (1 << s[i])`. Bit `c` of `mask[i]` is 1 when letter `c` appears an odd number of times in the first `i` blocks.

**Step 2: the condition on 2 prefixes.** The stretch of blocks `l + 1` to `r` (0-based indices `l` to `r - 1`) has the odd set `mask[r] ^ mask[l]`. It is mirror-ready when that XOR is 0 or a single bit. So:

- `mask[l] == mask[r]`, or
- `mask[l] == mask[r] ^ (1 << b)` for some letter `b` from 0 to 25.

**Step 3: count, do not search.** Walk the blocks from left to right. Keep `count[m]`: how many of the prefixes seen so far have mask `m`. At the current block, after its bit is flipped, the stretches that end here and are mirror-ready are exactly the earlier prefixes whose mask is one of those 27 values. So we add:

```
count[mask] + count[mask ^ (1 << 0)] + count[mask ^ (1 << 1)] + ... + count[mask ^ (1 << 25)]
```

Then we add the current prefix to the counts, `count[mask]++`, so that later blocks can use it.

**Step 4: the empty prefix.** The prefix of length 0 has mask 0, and it must be counted once before the first block: `count[0] = 1`. It stands for every stretch that starts at block 1. Without it, the first block alone is never counted, and neither is anything else that starts at block 1.

In code:

```
count = {0: 1}
mask = 0, total = 0
for i = 0 .. n - 1:
    mask ^= 1 << s[i]
    total += count[mask]
    for b = 0 .. 25:
        total += count[mask ^ (1 << b)]
    count[mask] += 1
print total
```

**Is anything counted twice?** Each earlier prefix has 1 mask. The 27 masks we look up are all different from each other: flipping bit `b` gives a different number for every `b`, and none of them equals `mask` itself. So each earlier prefix matches at most 1 of the 27 lookups, and each mirror-ready stretch ending here is counted exactly once. Across different ends the stretches are different anyway.

**Is anything missed?** A mirror-ready stretch from index `l` to index `r` has `mask[l]` equal to `mask[r + 1]` or 1 bit away from it. When the loop is at `i = r`, prefix `l` has already been added to the counts (it is an earlier prefix, or the empty prefix counted at the start), so its mask is in 1 of the 27 lookups. So it is counted.

**Why counts and not first indices?** In the previous problem we wanted the longest stretch, so for each mask only the earliest prefix mattered, and we stored its index. Here we want every stretch, so every earlier prefix with a matching mask matters, and we store how many there are. The map has the same keys in both problems; only the values change. This is the lesson's split between "longest: keep the first occurrence" and "count: keep how many".

**The order inside the loop matters.** We look up first and only then do `count[mask]++`. If we increased first, the lookup `count[mask]` would also find the current prefix itself, which stands for the empty stretch from block `i + 1` to block `i`, and every block would add 1 too many.

Let's walk Example 1, `abaabc`, with `a, b, c` as bits 1, 2 and 4. `same` is `count[mask]`, and `one_odd` is the sum over the 26 flipped masks.

| i | block | mask | same | masks 1 bit away that were seen | one_odd | added | total |
|---|---|---|---|---|---|---|---|
| start | - | 0 | - | - | - | - | 0 |
| 0 | a | 1 | 0 | 0 (once) | 1 | 1 | 1 |
| 1 | b | 3 | 0 | 1 (once) | 1 | 1 | 2 |
| 2 | a | 2 | 0 | 3 (once), 0 (once) | 2 | 2 | 4 |
| 3 | a | 3 | 1 | 2 (once), 1 (once) | 2 | 3 | 7 |
| 4 | b | 1 | 1 | 0 (once), 3 (twice) | 3 | 4 | 11 |
| 5 | c | 5 | 0 | 1 (twice) | 2 | 2 | 13 |

Check the rows against the hand count. At `i = 3` (block 4) the 3 stretches are `aa` (the equal mask 3, from the prefix after block 2), `a` and `baa` (masks 2 and 1, 1 bit away). At `i = 4` (block 5) the 4 stretches are `baab` (equal mask 1, from the prefix after block 1), `abaab` (mask 0, the empty prefix), and `aab` and `b` (mask 3, seen twice: after block 2 and after block 4). At `i = 5` (block 6) the mask is 5, which is `{a, c}`; flipping `c` gives 1, seen twice, after block 1 and after block 5: the stretches `baabc` and `c`. The total is 13.

Example 2, `abc`: masks 1, 3, 7. At each block, the previous prefix is exactly 1 bit away (the block's own letter), and nothing else matches. So each block adds 1, and the total is 3: the singles.

It helps to split the 13 into the 2 kinds. The "equal mask" lookups found 2 stretches, `aa` and `baab`, both of even length with every letter even. The "1 bit away" lookups found the other 11, all of odd length: the 6 singles, `aba`, `baa`, `aab`, `abaab` and `baabc`. That split is no accident, as the observations at the end explain.

Example 3, `zzzz`: the masks alternate between `1 << 25` and 0. At block `i + 1`, every earlier prefix has either the same mask or the mask 1 bit away (bit 25), so all `i + 1` earlier prefixes match. The total is `1 + 2 + 3 + 4 = 10`. For `n = 2 · 10^5` the same pattern adds `1 + 2 + ... + n`, which is 20000100000.

**C++.**

```cpp
unordered_map<int, int> seen;
seen.reserve(2 * n + 2);
seen[0] = 1;
int mask = 0;
long long total = 0;
for (int i = 0; i < n; i++) {
    mask ^= 1 << (s[i] - 'a');
    auto it = seen.find(mask);
    if (it != seen.end()) total += it->second;
    for (int b = 0; b < 26; b++) {
        auto jt = seen.find(mask ^ (1 << b));
        if (jt != seen.end()) total += jt->second;
    }
    seen[mask]++;
}
cout << total << '\n';
```

`total` is `long long`. The counts inside the map fit in `int`, because no mask is seen more than `n + 1` times. We use `find` for the 27 lookups, so that a missing mask is not inserted; inserting 26 empty entries per block would make the map 27 times bigger and much slower. `seen[mask]++` at the end is fine, because that mask should be in the map anyway.

**Java.**

```java
HashMap<Integer, Integer> seen = new HashMap<>(2 * n + 2);
seen.put(0, 1);
int mask = 0;
long total = 0;
for (int i = 0; i < n; i++) {
    mask ^= 1 << (s.charAt(i) - 'a');
    total += seen.getOrDefault(mask, 0);
    for (int b = 0; b < 26; b++) {
        total += seen.getOrDefault(mask ^ (1 << b), 0);
    }
    seen.merge(mask, 1, Integer::sum);
}
System.out.println(total);
```

`total` is `long`; adding an `int` from `getOrDefault` to a `long` is done in 64 bits. If `total` were an `int`, the line `total += ...` would compile without a warning and quietly wrap around past 2147483647. `merge(mask, 1, Integer::sum)` adds 1 to the count, or puts 1 if the mask is new.

**Making the 27 lookups cheaper.** On a string that uses only a few letters, most of the 26 flipped masks can never appear, because their flipped bit belongs to a letter that is not in the string. You can collect the letters that occur once at the start and flip only those bits. It does not change the worst case, a string with all 26 letters, but it speeds up strings over few letters. Our references keep all 26 for clarity, and they are fast enough: about `27 · 2 · 10^5 = 5.4 · 10^6` lookups.

> **Note:** The step from the previous problem to this one is a general trick: when the condition on 2 prefixes is not "equal" but "close", list everything that counts as close to the current prefix and look each one up. It works when that list is short. Here "close" means "differs in at most 1 bit", and the list has 27 entries. If the condition were "at most 2 odd letters", the list would have `1 + 26 + 325 = 352` entries, which is still fine.

**Complexity boxes.** The brute force is O(n^2). Expanding around centres counts palindromes as written, which is the wrong problem. A sliding window does not apply, because a stretch that is not mirror-ready can become mirror-ready by growing (`ab` → `aba`). The prefix masks with 27 lookups per block give O(27 · n) time with a hash map, and since every block must be read, that is as good as we need.

## Writing The Solution

If the 27 lookups are clear, the code is short. Sanity checks first:

- Does the map start with `count[0] = 1`, for the empty prefix?
- Does each block flip exactly 1 bit, `1 << (letter - 'a')`?
- Do we add `count[mask]` and all 26 `count[mask ^ (1 << b)]`, and only then increase `count[mask]`?
- Is the total a 64-bit integer, and is every addition done in 64 bits?
- Do the lookups avoid inserting missing masks?
- Does a single block give 1, `aa` give 3, and `ab` give 2?

**The total and its type.** The count of stretches is the only big number. Masks stay below `2^26`, the counts in the map stay at most `n + 1`, but their sum over all blocks can reach `n (n + 1) / 2`. In C++ and C use `long long` and print with `%lld`; in Java use `long`. Watch out for an expression like `int same = ...; total += same * something;` where the product is computed in `int` before it is added; our code only adds, so this does not happen.

**`find` versus `[]` in C++.** `seen[mask ^ (1 << b)]` on a missing key inserts it with count 0. The answer stays right, but the map grows by up to 26 entries per block, more than 5 million entries in all, and the program becomes slow and memory-hungry. Use `find` (or `count` followed by `at`) for lookups.

**Tiny answers to check by hand.** Before any stress test, run these 5 inputs and compare with numbers you can count on paper:

| input | answer | why |
|---|---|---|
| `a` | 1 | the single block |
| `ab` | 2 | 2 singles; `ab` has 2 odd letters |
| `aa` | 3 | 2 singles and `aa` |
| `aba` | 4 | 3 singles and `aba`; `ab` and `ba` fail |
| `aabb` | 9 | 4 singles, `aa`, `bb`, `aab`, `abb`, `aabb` |

If `a` gives 2, the current prefix is counted against itself. If `a` gives 0, `count[0] = 1` is missing. If `aa` gives 1, only equal masks are counted. These 5 lines find most bugs before you write any stress loop.

**About the input.** 1 number and 1 word of up to `2 · 10^5` letters. In C++, `cin >> n >> s` with `ios::sync_with_stdio(false)` reads it at once. In Java, the `In` class's `next()` returns the whole word as 1 token. In Python, `sys.stdin.buffer.read().split()` gives the number and the word.

**Test it against the brute force.** A stress loop with random strings of length up to 12 over 2 or 3 letters finds a missing `count[0] = 1`, a forgotten neighbour lookup and the "increase before lookup" bug within a few tries. Then run 1 large test of a single letter repeated `2 · 10^5` times: the answer must be 20000100000. If it prints a negative number or something near 2 billion, the total is 32-bit.

Here is what such a stress loop shows when a bug is present. Say the program increases `count[mask]` before the lookups. On the string `a` the brute force prints 1. The program flips bit 1, sets `count[1] = 1`, then looks up `count[1]`, finds 1, and looks up `count[0]` (1 bit away), finds 1 again: it prints 2. The extra 1 is the empty stretch. On a 1-letter input the bug is already visible, which is why minimal tests are worth having.

**What the C version does differently.** C has no hash map, so the C reference builds a small open-addressing table, the same one as in the previous problem: a power-of-2 size at least `2 (n + 1)`, empty slots marked `-1`, and linear probing. A helper `count_of(key)` returns the stored count or 0, and it never inserts. Only the final step of each block inserts the current mask.

**What the JavaScript version does.** It uses a `Map` from mask to count. The total is an ordinary number, which is a 64-bit floating-point value; it holds every integer up to `2^53` exactly, and our largest total, about `2 · 10^10`, is far below that. It prints the total with `String(total)` so that it never appears in exponent form.

[[code-tabs]]

The C++ and Java code follow the loop above line by line, with a hash map from mask to count and a 64-bit total. The Python version keeps a list `flips` of the 26 single-bit values and a `dict` with its `get` method saved in a local name, which makes the 27 lookups per block quick: at `n = 2 · 10^5` it runs in well under a second.

## Testing / Reflection

Let's run the code on Sample 1. For each block we see the current mask, how many earlier prefixes have the same mask, how many are 1 bit away, and the running total.

[[visual:mirror-mask-dry-run]]

The blocks add 1, 1, 2, 3, 4 and 2 stretches. Block 4 is the first with an equal mask (`aa`), block 5 has both an equal mask (`baab`) and the empty prefix 1 bit away (`abaab`), and block 6 finds `baabc` through the mask that differs only in `c`. The total 13 is printed.

**Time complexity:** O(27 · n). Each block does 1 XOR, 27 hash lookups and 1 update, all O(1) on average. For `n = 2 · 10^5` that is about `5.4 · 10^6` lookups, against about `2 · 10^10` steps for the brute force.

**Space complexity:** O(n) for the map, which holds at most `n + 1` different masks, plus O(n) for the string.

Interesting observations:

- **A palindrome is a parity question.** Every letter even, except at most 1 in the middle. Order inside the stretch does not matter, so counts and parities are enough.
- **"Close" instead of "equal".** Counting stretches with "2 prefix values equal" is the chapter's pattern. Here the 2 values must be equal or 1 bit apart, so we look up a short list of neighbours.
- **The neighbours never overlap.** The current mask and its 26 one-bit flips are 27 different numbers, so no stretch is counted twice.
- **Even-length mirror-ready stretches are the "equal" case, odd-length ones are the "1 bit" case.** A stretch with 0 odd letters has an even length; a stretch with exactly 1 odd letter has an odd length.
- **`mask & (mask - 1) == 0` and "27 lookups" are the same test seen from 2 sides.** The brute force tests 1 stretch at a time: is its XOR 0 or a power of 2? The fast method turns that around: for the current end, which earlier masks would make the XOR 0 or a power of 2? There are exactly 27, so it asks the map about each of them instead of asking each earlier prefix about the current one.
- **The empty prefix is just another prefix.** Counting it once at the start is what lets stretches from block 1 be found by the same lookups as every other stretch, with no special case in the loop.
- **The answer is always at least `n`.** Every single block is a 1-letter palindrome, found through the mask 1 bit away (its own letter).

**How large do the answers get?** It depends a lot on how many different letters the string uses. With 1 letter, every stretch counts, `n (n + 1) / 2`. With 2 letters, only 4 masks exist, and 3 of the 4 possible XORs (0, the `a` bit and the `b` bit) are good, so roughly 3 out of 4 stretches count: our random test over 2 letters with `n = 2 · 10^5` has an answer of about `1.5 · 10^10`. With 26 letters, 2 random prefixes rarely have equal or nearly equal masks, so the answer is only a little above `n`. The tests cover all 3 regimes, because each one stresses a different part: the big totals break `int`, and the many-letter strings make most of the 27 lookups miss.

How we tested it:

- The brute force, trying every stretch, checked every small test.
- `abc` and the alphabet once (only singles) catch counting only equal masks.
- `abcabc` and `aabb` catch counting palindromes as written.
- Every sample has good stretches that start at block 1, at least the first block itself, which catches a missing `count[0] = 1`.
- 1 letter repeated `2 · 10^5` times (answer 20000100000), and random strings over 2 or 3 letters (answers above `10^10`) catch an `int` total.
- `zz`, which uses bit 25, checks the highest bit.
- Strings built from short random palindromes, from words followed by their reverse, and from runs of 1 letter give many mirror-ready stretches of both kinds.
- Strings of `2 · 10^5` blocks catch the O(n^2) brute force.

Common mistakes:

- Counting only the equal masks, which misses every odd-length stretch, even single blocks.
- Forgetting `count[0] = 1`, which loses every stretch that starts at block 1.
- Increasing `count[mask]` before the lookups, which counts the empty stretch at every block.
- Keeping the total in a 32-bit `int`.
- Looking up with `[]` in C++, which inserts millions of empty entries.
- Solving "count palindromic substrings" instead of "count stretches that can be rearranged into a palindrome".

Related problems in this chapter: `longest-all-even-letters` (the same masks, but only equal masks, and the longest stretch instead of a count), `xor-target-stretches` (XOR prefixes and a map of counts), `equal-vowel-consonant-stretches` (counting equal prefix values) and `count-equal-three-letters` (a richer prefix key, a pair of differences).

Interview follow-ups:

- **What if at most `k` letters may be odd?** Look up every mask within `k` bit flips of the current one: `1 + 26 + C(26, 2) + ... + C(26, k)` lookups per block. For `k = 2` that is 352, still fine; for large `k` it grows quickly, and other ideas are needed.
- **What if we only want the stretches with exactly 1 odd letter?** Drop the `count[mask]` lookup and keep the 26 flipped ones. On Sample 1 that gives 11, the odd-length stretches. Dropping the flips instead gives 2, the even-length ones, which is the count version of the previous problem.
- **What if we want the longest mirror-ready stretch?** Store the first index of each mask instead of a count. At each block, look at the first index of the current mask and of its 26 neighbours, and take the earliest one. That is O(27 · n) again.
- **What if the string can have uppercase letters and digits too?** 62 symbols need a 62-bit mask, so use `long long` in C++ and `long` in Java for the mask, `1LL << b` and `1L << b` for the bits, and 63 lookups per block.
- **What if there are many questions, each about a range `[L, R]` of the string: how many mirror-ready stretches lie inside it?** That is much harder; it needs offline processing of the queries, for example sorting them and using a technique like Mo's algorithm with the same 27-neighbour update. Say that the single-string version is the building block.
- **Why not an array of size `2^26` instead of the map?** For counts as `int` it would take 256 MB, the whole memory limit. A map with at most `n + 1` keys is much smaller. Compressing the `n + 1` masks by sorting also works, but each neighbour lookup then needs a binary search.

**Revision card:** a stretch can form a palindrome exactly when at most 1 letter is odd; keep the prefix parity mask; at each block add the counts of the current mask and of its 26 one-bit neighbours, then count the current mask; start with `count[0] = 1`; total in 64 bits; O(27 · n).

**When the condition between 2 prefixes is "almost equal" instead of "equal", list the few values that count as almost equal and look each one up: the hash map of counts still does all the work, once per neighbour.**
