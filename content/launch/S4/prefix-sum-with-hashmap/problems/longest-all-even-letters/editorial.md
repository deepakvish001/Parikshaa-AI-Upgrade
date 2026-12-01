## Problem

**Given a string `s` of `n` lowercase letters (the colours of bangle boxes), find the length of the longest stretch of consecutive letters in which every letter appears an even number of times. If there is no such stretch, print 0.**

```
Input:
9
abdacacdd

Output:
6
```

The stretch `dacacd` (boxes 3 to 8) has `d` 2 times, `a` 2 times and `c` 2 times, so every colour can be sold in pairs. All other letters appear 0 times in it, and 0 is even. No stretch of length 8 pairs up, so 6 is the answer.

## Understand The Problem

Let's not jump to code. This is the last-but-one problem of the chapter, and it joins 2 ideas: the "equal prefixes, keep the first one" trick from the lesson, and a new way of writing many small facts in 1 integer. Before any idea, let's read the condition carefully.

- **A stretch is consecutive boxes.** Boxes 3 to 8 form a stretch. Boxes 3 and 8 alone do not.
- **A stretch has at least 1 box.** The empty stretch never counts.
- **"Every colour appears an even number of times."** This is about all 26 colours, but a colour that is missing from the stretch appears 0 times, and 0 is even. So only the colours that **do** appear need checking, and each of them must appear 2, 4, 6, ... times.
- **The counts themselves do not matter, only whether they are even.** `aaaa` pairs up just like `aa`. `aaa` does not.
- **The answer is a length.** It is always even, because a sum of even counts is even. It is between 2 and `n`, or 0 when no stretch pairs up.

> **Note:** In an interview, say the condition back with a tiny example first: "so `abba` is fine, `aab` is not because `b` is alone, and `aaaa` is fine because 4 is even?" The word "even" is easy to misread as "equal" (every letter the same number of times) or as "the length is even". Each misreading is a different problem: `aabbbb` pairs up but its letters are not equal in number, and `ab` has an even length but does not pair up.

The shape of the solution, before we know it:

```
read n and s -> find the longest stretch where every letter count is even -> print its length or 0
```

### Questions about the input

- How long is the string? **From 1 to 2 · 10^5.** So trying all pairs of ends is about `2 · 10^10` pairs: far too slow. We need about O(n).
- Which characters? **Only `a` to `z`, 26 letters.** This small number is what makes the trick in this problem possible. Remember it.
- Can the string be 1 letter repeated? **Yes.** Then the answer is `n` when `n` is even and `n - 1` when it is odd.
- Can every letter be different? **Yes,** when `n ≤ 26`. Then nothing pairs up and the answer is 0.

### Questions about the output

- What is printed? **1 integer: a length,** even, between 2 and `n`, or 0.
- Do we print the stretch? **No,** only its length. If 2 stretches tie, the length is the same anyway.
- Can the answer be 0 for a long string? **Yes.** A string like `abcd...` cycling through all 26 letters has no stretch that pairs up until its length reaches 52.

The answer is at most `2 · 10^5`, so an `int` is enough. The masks we build later use 26 bits, which also fit in an `int`. This problem is about the idea, not about overflow.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's solve a few inputs by hand. We will use them to test every idea that follows.

**Example 1:** Sample 1, `s = abdacacdd` → `6`.

**Why this example?** The best stretch starts in the middle (box 3) and ends in the middle (box 8). There is also a shorter good stretch inside it, `acac`, and a good stretch of the same length 6 that ends later, `acacdd`. So the answer is not at either end of the string, and there are ties to think about.

**Example 2:** Sample 2, `s = xyzxy` → `0`.

**Why this example?** `x` and `y` each appear twice in the whole string, but the single `z` sits between their copies. No stretch pairs up, so we print 0. It shows that the counts in the whole string are not enough; what matters is the count inside the stretch.

**Example 3:** Sample 3, `s = aabcbcd` → `6`.

**Why this example?** The best stretch, `aabcbc`, starts at box 1. A solution that can only measure a stretch "between 2 seen positions" must also know about the position before box 1. This is the example that catches a missing starting entry.

**Example 4:** `s = abdg` → `0`.

**Why this example?** Every letter appears once, so the answer is plainly 0. But if you combine letters by XOR of their codes (`'a' ^ 'b' ^ 'd' ^ 'g'`), the result is 0, and a wrong solution believes the whole string pairs up. We will meet this trap below.

**Example 5:** `s = abba` → `4`.

**Why this example?** The whole string pairs up, but `a`, `ab` and `abb` do not. A stretch that is bad can become good again when it grows. That rules out the sliding window from the earlier chapter.

Let's start from box 1 and solve Example 1 by hand. We write the stretch from box 1 to box `r`, and next to it the letters that appear an odd number of times in it:

- `a`: odd letters `{a}`.
- `ab`: odd `{a, b}`.
- `abd`: odd `{a, b, d}`.
- `abda`: `a` is now even. Odd `{b, d}`.
- `abdac`: odd `{b, d, c}`.
- `abdaca`: `a` is odd again. Odd `{a, b, c, d}`.
- `abdacac`: odd `{a, b, d}`.
- `abdacacd`: odd `{a, b}`.
- `abdacacdd`: odd `{a, b, d}`.

None of these has an empty odd set, so no stretch starting at box 1 pairs up. Now look closely at 2 lines of this list. After box 2 the odd set is `{a, b}`, and after box 8 the odd set is `{a, b}` again. What happened in between, in boxes 3 to 8? Every letter that was odd stayed odd, and every letter that was even stayed even. So each letter was added an **even** number of times in boxes 3 to 8. That is exactly what "pairs up" means. Boxes 3 to 8 are `dacacd`, our answer.

That is the whole idea, found by hand. Let's collect what we saw.

Observations:

- **Only the parity (even or odd) of each count matters.** We never need the count itself.
- **A stretch pairs up exactly when the odd sets at its 2 ends are equal.** The odd set after the stretch equals the odd set before it.
- **The odd set is a set of at most 26 letters.** So there are at most `2^26` different odd sets, and at most `n + 1` of them appear in our string, one after each prefix plus the empty prefix.
- **Growing a stretch can turn it from bad to good and back.** So "shrink while bad" windows will not work.

### A wrong turn: a sliding window

The previous chapters taught a strong template for "longest stretch with a condition": grow the right end, and while the window is bad, shrink the left end. Let's try it. "Bad" here means some letter is odd in the window.

Run it on Example 5, `abba`. At `r = 0` the window is `a`: `a` is odd, bad, so we shrink, and the window becomes empty. At `r = 1` the window is `b`: bad, shrink. At `r = 2` it is `b` again: bad, shrink. At `r = 3` it is `a`: bad, shrink. The window never pairs up, and the template prints **0. But this gives the wrong answer!** The whole string `abba` pairs up.

The template threw away the first `a` because the window `a` was bad. But that `a` was not the problem; it was waiting for its partner at box 4.

**Lesson: a shrinking window needs a monotone condition.** Here a bad window can become good by growing, so shrinking can destroy the answer. When a condition can be broken and repaired by the same move, think of prefixes instead of windows.

### A second wrong turn: XOR the letters themselves

The lesson showed XOR prefixes: XOR is its own inverse, so `x ^ x = 0`, and a value that appears twice cancels out. So a tempting idea is: keep `pre ^= s[i]` (the character code), and a stretch whose XOR is 0 "has every letter twice".

Run it on Example 4, `abdg`. The codes are 97, 98, 100 and 103. In binary, `97 ^ 98` is 3, and `100 ^ 103` is also 3, so `97 ^ 98 ^ 100 ^ 103` is 0. The method says the whole string pairs up and prints **4. But this gives the wrong answer!** Every letter appears once; the answer is 0.

The problem is that the codes of different letters share bits. `a` and `b` both have the bit for 64 and the bit for 32, and so on. When letters share bits, 4 different letters can cancel each other out.

**Lesson: XOR cancels pairs only when each letter owns its own bit.** Give letter `c` the value `1 << c` (bit `c` alone). Then different letters never touch the same bit, and a bit is 0 exactly when its letter has appeared an even number of times. That is the mask we found by hand, written as a number.

### Brute force

The plainest correct idea: try every stretch. Fix the start `l`, grow `r` from `l`, and keep the parity of every letter. A stretch pairs up when every parity is even.

We can keep the 26 parities as 1 mask: flip bit `s[r]` when box `r` joins. The stretch pairs up when the mask is 0.

```
best = 0
for l = 0 .. n - 1:
    mask = 0
    for r = l .. n - 1:
        mask ^= 1 << s[r]
        if mask == 0:
            best = max(best, r - l + 1)
print best
```

It is clearly correct: every stretch is checked, and the mask is exactly the set of odd letters of `s[l..r]`.

How slow is it? There are about `n^2 / 2 = 2 · 10^10` stretches for `n = 2 · 10^5`, with 1 step each. Even at `10^9` simple steps per second that is 20 seconds; our C++ version of it runs for more than 15 seconds on the large tests, against a limit of 1 second. A version that keeps 26 counts and checks all of them for each stretch is 26 times slower still.

So checking each stretch is cheap, but there are too many stretches. We need to stop looking at pairs `(l, r)` and look at each `r` once.

### Optimal

Let's turn the hand run into a method.

**Step 1: prefix masks.** Let `mask[i]` be the set of letters that appear an odd number of times in the first `i` boxes, written as a 26-bit number: bit `c` is 1 when letter `c` is odd. So `mask[0] = 0` (the empty prefix, nothing is odd), and

```
mask[i + 1] = mask[i] ^ (1 << s[i])
```

Adding box `i` flips the bit of its letter: even becomes odd, odd becomes even. This is the prefix sum of the lesson, with `^` in place of `+`, done 26 times at once in 1 integer.

**Step 2: what a stretch looks like.** The stretch `s[l..r]` (boxes `l + 1` to `r + 1`, 0-based indices `l` to `r`) adds the boxes `l, ..., r` to the prefix of length `l`. Each letter of the stretch flips its bit once per copy. So letter `c` ends with the same bit as it started exactly when it appears an even number of times in the stretch. Therefore:

**`s[l..r]` pairs up exactly when `mask[r + 1] == mask[l]`.**

Let's check this with counts, for 1 letter, to be sure. Say letter `c` appears `P` times in the first `l` boxes and `Q` times in the first `r + 1` boxes. Then it appears `Q - P` times in the stretch. `Q - P` is even exactly when `P` and `Q` are both even or both odd, that is, when bit `c` is the same in `mask[l]` and `mask[r + 1]`. Here is a small table for the 4 cases:

| `P` | `Q` | `Q - P` in the stretch | bit before | bit after | pairs up for this letter? |
|---|---|---|---|---|---|
| 2 | 4 | 2 | 0 | 0 | yes |
| 3 | 5 | 2 | 1 | 1 | yes |
| 2 | 3 | 1 | 0 | 1 | no |
| 3 | 6 | 3 | 1 | 0 | no |

The stretch pairs up when this is "yes" for all 26 letters at once, which means all 26 bits agree, which means the 2 masks are equal as numbers.

Another way to see it: XOR is its own inverse, so the mask of the stretch is `mask[r + 1] ^ mask[l]`, and that is 0 exactly when the 2 are equal. Either way, the problem becomes: **among the `n + 1` prefix masks, find 2 equal ones as far apart as possible.**

**Step 3: the farthest equal pair.** That is the lesson's "longest" pattern. Walk `r` from left to right. For the current mask, the longest stretch ending at `r` starts right after the **first** prefix with the same mask. So store, for each mask, the **first** index where it appeared, and never overwrite it. When the current mask is already stored at index `j`, the stretch after `j` up to `i` has length `i - j`.

**Step 4: the empty prefix.** The prefix of length 0 has mask 0. In the code we index masks by the box that ends the prefix, so the empty prefix sits at index `-1`. That is the starting entry `{0: -1}` from the lesson. Without it, a stretch that starts at box 1 can never be measured (Example 3).

In code:

```
first = {0: -1}
mask = 0, best = 0
for i = 0 .. n - 1:
    mask ^= 1 << s[i]
    if mask in first:
        best = max(best, i - first[mask])
    else:
        first[mask] = i
print best
```

**Why is the first index enough?** Take the best stretch, from index `l` to index `r`. Its 2 masks are equal: `mask after r` equals `mask before l`. When the loop reaches `i = r`, the map already holds the first index `j` with this mask, and `j` is at most `l - 1`, the index of the prefix before `l`. So the loop finds a stretch of length `r - j`, at least as long as the best one. And every length the loop records belongs to a real stretch whose 2 masks are equal, which pairs up. So the loop records exactly the best length.

**Why not the last index?** If we overwrite `first[mask] = i` every time, the map holds the **latest** index with each mask. Then at each `r` we measure the stretch from the nearest equal prefix, which is the **shortest** stretch that pairs up and ends at `r`, not the longest. On Example 3 it finds `aa`, then `bcbc`, and prints 4 instead of 6.

Let's walk Example 1, `abdacacdd`. The letters `a, b, c, d` own bits 1, 2, 4 and 8. We write each mask as a number and as its odd set.

| i | box | mask | odd set | in the map? | stretch | best |
|---|---|---|---|---|---|---|
| start | - | 0 | {} | store 0 → -1 | - | 0 |
| 0 | a | 1 | {a} | new, store 1 → 0 | - | 0 |
| 1 | b | 3 | {a, b} | new, store 3 → 1 | - | 0 |
| 2 | d | 11 | {a, b, d} | new, store 11 → 2 | - | 0 |
| 3 | a | 10 | {b, d} | new, store 10 → 3 | - | 0 |
| 4 | c | 14 | {b, c, d} | new, store 14 → 4 | - | 0 |
| 5 | a | 15 | {a, b, c, d} | new, store 15 → 5 | - | 0 |
| 6 | c | 11 | {a, b, d} | yes, first at 2 | indices 3 to 6, `acac` | 4 |
| 7 | d | 3 | {a, b} | yes, first at 1 | indices 2 to 7, `dacacd` | 6 |
| 8 | d | 11 | {a, b, d} | yes, first at 2 | indices 3 to 8, `acacdd` | 6 |

At `i = 8` the stretch `acacdd` also pairs up, with length 6, but it does not beat 6. The answer is 6, from indices 2 to 7, which are boxes 3 to 8.

Now Example 2, `xyzxy`. Here the bits are large (`x` is bit 23), so we follow only the odd sets: `{}`, `{x}`, `{x, y}`, `{x, y, z}`, `{y, z}`, `{z}`. All 6 are different. No mask repeats, so no stretch pairs up, and the answer stays 0. The single `z` is in the odd set of every prefix after box 3 and in none before it, so no prefix before box 3 can match a prefix after it.

And Example 3, `aabcbcd`, with `a, b, c, d` as bits 1, 2, 4 and 8. The masks after each box are 1, 0, 2, 6, 4, 0 and 8. After box 2 the mask is 0, which is stored at index `-1`: the stretch from box 1 to box 2, `aa`, length 2. After box 6 the mask is 0 again: the stretch from box 1 to box 6, length `5 - (-1) = 6`. Both times the match is with the empty prefix. Without `{0: -1}` in the map, the first 0 would be stored as new at index 1, and the second would give only `5 - 1 = 4`, the stretch `bcbc`.

Finally Example 5, `abba`, the input that broke the window. The masks after each box are 1, 3, 1 and 0. After box 3 the mask 1 repeats the mask after box 1: the stretch `bb`, length 2. After box 4 the mask is 0, stored at index `-1`: the whole string, length `3 - (-1) = 4`. The window threw away the first `a` too early; the prefix method never throws anything away. It only remembers, for each mask, where it was first seen, and a later box can always come back to it.

**How many masks can there be?** With all 26 letters, `2^26` masks are possible, far more than `n + 1`, so on random strings over many letters most masks are new and the answer is often small. With only a few letters the picture changes. With 2 letters there are only 4 masks, so among any 5 prefixes 2 are equal, and among `n + 1` prefixes the same mask appears again and again. In general, if a string uses only `A` different letters and `n + 1 > 2^A`, then 2 prefixes must share a mask (the pigeonhole idea), so the answer is at least 2. This is why the long random tests over 4 or 10 letters have long answers, while the tests over 26 letters have short ones.

**C++.**

```cpp
unordered_map<int, int> first;
first.reserve(2 * n + 2);
first[0] = -1;
int mask = 0, best = 0;
for (int i = 0; i < n; i++) {
    mask ^= 1 << (s[i] - 'a');
    auto it = first.find(mask);
    if (it != first.end()) {
        best = max(best, i - it->second);
    } else {
        first[mask] = i;
    }
}
cout << best << '\n';
```

`1 << 25` is the largest bit we use, and it fits in an `int`. `reserve` makes room for all masks at once, so the map does not rehash as it grows. We use `find` and not `first[mask]`, because `first[mask]` on a missing key would create it with the value 0, a real index, and break the "first index" rule.

**Java.**

```java
HashMap<Integer, Integer> first = new HashMap<>(2 * n + 2);
first.put(0, -1);
int mask = 0, best = 0;
for (int i = 0; i < n; i++) {
    mask ^= 1 << (s.charAt(i) - 'a');
    Integer seen = first.get(mask);
    if (seen != null) {
        best = Math.max(best, i - seen);
    } else {
        first.put(mask, i);
    }
}
System.out.println(best);
```

`first.get` returns `null` for a mask that was never stored, so we test for `null` before using the value. Do not write `first.put(mask, i)` outside the `else`: that overwrites the first index with the latest one, the bug from above. `getOrDefault` and `putIfAbsent` are also fine, as long as the stored index is never replaced.

### Why not an array instead of a map?

There are only `2^26` possible masks, so it is tempting to use a plain array `first[1 << 26]`. That is 67108864 entries; as 4-byte `int` values it is 268435456 bytes, which is 256 MB, the whole memory limit, before anything else. Only `n + 1` masks ever appear, at most 200001, so a hash map with about `2 · 10^5` entries is the right size.

If you want to avoid hashing, there is a clean second way: collect the `n + 1` prefix masks, sort a copy, and replace each mask by its position in the sorted list. Then the masks are numbers from 0 to `n`, and a plain array of `n + 1` first indices works. That costs O(n log n) for the sort and is just as correct. With a small alphabet the array is fine too: for 5 vowels the mask has only 5 bits and an array of 32 entries is enough.

> **Note:** The pattern of this chapter is always the same: turn the stretch condition into "2 prefix values are equal" (or differ by `k`), then let a hash map remember the prefix values seen so far. What changes from problem to problem is the prefix value: a sum, a sum mod `k`, a balance of +1 and -1, an XOR, or, here, a set of parities packed into the bits of 1 integer.

**Complexity boxes.** The brute force is O(n^2), or O(26 · n^2) with 26 counters. Sorting the string destroys the order of the boxes, which defines the stretches. A binary search on the length fails, because "a stretch of length `L` pairs up" is not monotone in `L`: `abba` pairs up at length 4 but no stretch of length 3 does, and none of odd length ever does. The sliding window fails, as we saw. The prefix masks with the first index give O(n) with a hash map, and since we must read all `n` boxes, we cannot do better than O(n).

## Writing The Solution

If the masks and the "first index" rule are clear, the code is short. Sanity checks first:

- Does the map start with mask 0 at index `-1`?
- Does each box flip exactly 1 bit, with `1 << (letter - 'a')`, not the letter code itself?
- When the mask is already in the map, do we measure `i - first[mask]` and leave the stored index alone?
- When the mask is new, do we store the current index `i`?
- Is the answer started at 0, so that "nothing pairs up" prints 0?
- Do 1 box and 2 different boxes give 0, and 2 equal boxes give 2?

**The order inside the loop.** First flip the bit, then look up. The current mask is the mask **after** box `i`, and we compare it with masks after earlier boxes (or the empty prefix). If you look up before flipping, you compare the mask before box `i` with older masks, which measures stretches that end at box `i - 1`, and on the last box nothing is checked.

**`find` versus `[]` in C++.** `first[mask]` on a missing key inserts the key with value 0. If you then test "was it there?" with `first[mask] != 0`, index 0 and "missing" look the same. Use `find` or `count`, as the reference does.

**About the input.** The input is 1 number and 1 word of up to `2 · 10^5` letters. In C++, `cin >> n >> s` with `ios::sync_with_stdio(false)` reads it at once. In Java, the `In` class's `next()` returns the whole word as 1 token. In Python, `sys.stdin.buffer.read().split()` gives the number and the word.

**Test it against the brute force.** A stress loop with random strings of length up to 12 over 2 to 4 letters finds the missing `{0: -1}`, the latest-index bug and the XOR-of-codes bug within a few tries. Use few letters on purpose: with all 26 letters, short random strings almost never pair up, and every program prints 0.

Here is what such a stress loop looks like when it finds a bug. Say the program stores the latest index. On the random string `abab` the brute force prints 4 (the whole string: `a` twice, `b` twice). The masks are 1, 3, 2, 0 with `{0: -1}` stored first. At box 4 the mask is 0, still stored at `-1`, so this run happens to print 4 too. On `aabaab` the brute force prints 6, because `a` appears 4 times and `b` 2 times. The masks are 1, 0, 2, 3, 2, 0. With the latest index, the mask 0 after box 2 overwrites `-1` with 1, so after box 6 the program measures only `5 - 1 = 4`. The loop prints the input, the 2 outputs, and the bug is in plain sight. Shrink such an input by hand until every box matters; that small case is the best possible unit test.

**What the C version does differently.** C has no hash map in its standard library, so the C reference builds a tiny one. It allocates 2 arrays, `keys` and `vals`, whose size `cap` is a power of 2 at least `2 (n + 1)`, so the table is at most half full. Empty slots hold `-1`, which can never be a mask because masks are 0 or positive. To find a mask, it multiplies it by a large odd constant, keeps the low bits, and walks forward slot by slot until it finds the mask or an empty slot (this is called linear probing). Keeping the table half empty keeps those walks short. You do not need to write this in C++ or Java, but it is good to know that a hash map is not magic: it is an array, a mixing function and a rule for collisions.

**What the Python version does.** It reads the word as bytes and decodes it, then uses `ord(s[i]) - 97` for the letter number. The `dict` starts as `{0: -1}`. The test `mask in first` and the read `first[mask]` are both average O(1). It never writes into `first` when the mask is already there, which is the whole "first index" rule in 1 `else`.

[[code-tabs]]

The C++ and Java code follow the loop above line by line, with a hash map from mask to first index. The C version has no built-in map, so it uses a small open-addressing hash table with a power-of-2 size at least `2 (n + 1)`; empty slots hold `-1`, which is never a mask. The JavaScript version uses a `Map`. The Python version uses a `dict`; at `n = 2 · 10^5` it runs in well under a second.

## Testing / Reflection

Let's run the code on Sample 1. We see each new mask being stored, and each time a repeated mask gives a longer stretch than the best so far.

[[visual:bangle-mask-dry-run]]

The first 6 boxes give 6 new masks. Box 7 repeats the mask from box 3 (the stretch `acac`), and box 8 repeats the mask from box 2 (the stretch `dacacd`). Box 9 repeats a mask too, but only ties the best. The answer 6 is printed.

**Time complexity:** O(n). Each box does 1 XOR, 1 hash lookup and at most 1 insert, all O(1) on average. For `n = 2 · 10^5` that is about `2 · 10^5` map operations, against about `2 · 10^10` steps for the brute force.

**Space complexity:** O(n) for the map, which holds at most `n + 1` masks, plus O(n) for the string.

Interesting observations:

- **Parity is a 1-bit count.** When only "even or odd" matters, keep 1 bit per letter, and XOR is the way to add.
- **26 parities fit in 1 integer.** A whole set of letters becomes 1 number that can be a key in a hash map. With 62 symbols (letters of both cases and digits) the same trick needs a 64-bit `long long` or `long`.
- **"Every letter even" is "2 masks equal".** This is the same as "total 0" and "as many B as G" from earlier in the chapter, with a richer prefix value.
- **The answer is always even.** Each letter appears an even number of times, so their sum is even. An odd `n` with 1 letter gives `n - 1`.
- **The first index gives the longest; the latest gives the shortest.** The same map answers both questions, depending on whether you overwrite.

How we tested it:

- The brute force, trying every stretch, checked every small test.
- `abba` and `aabcbcd`, where the answer starts at box 1, catch a missing `{0: -1}`.
- `abdg` and long random strings over all 26 letters catch the XOR of letter codes.
- Random strings over 2 to 10 letters, where masks repeat often and far apart, catch storing the latest index.
- 1 letter repeated `n` times, with `n` even and odd, gives `n` and `n - 1`.
- The alphabet once (answer 0), the alphabet twice (answer 52), and 26 letters in a cycle check the extreme cases.
- An all-even block of 150000 boxes planted inside random letters gives a long answer that starts and ends inside the string.
- Strings of `2 · 10^5` boxes catch the O(n^2) brute force.

Common mistakes:

- Forgetting the starting entry `{0: -1}`, so stretches from box 1 are lost.
- Overwriting the stored index, which finds the shortest stretches.
- XORing the letter codes instead of `1 << (letter - 'a')`.
- Using `first[mask]` in C++ to test for presence, which inserts 0.
- Declaring an `int` array of size `1 << 26`: 256 MB, over the memory limit.
- Looking up before flipping the bit, which checks stretches that end 1 box too early.

Related problems in this chapter: `rearrange-to-palindrome-substrings` (the same masks, but count stretches whose mask has at most 1 bit set), `longest-zero-total-stretch` (the same "first index" rule with sums), `longest-even-team-line` (as many B as G, a balance instead of a mask) and `xor-target-stretches` (XOR prefixes with a hash map).

Interview follow-ups:

- **What if we want the number of stretches that pair up, not the longest?** Count masks instead of storing first indices: at each box add `count[mask]`, then increase it. Start with `count[0] = 1`. The count can reach about `n^2 / 4`, so use 64-bit.
- **What if only vowels must be even?** Then the mask has 5 bits, other letters do not flip anything, and a plain array of 32 first indices replaces the map.
- **What if at most 1 letter may be odd?** That is "can the stretch be rearranged into a palindrome", the next problem. For each prefix, look up the same mask and the 26 masks that differ in 1 bit.
- **What if we also want the stretch itself?** Store the pair `(first[mask] + 1, i)` together with `best` when you record. Any longest stretch is fine unless the interviewer asks for the leftmost one.
- **What if the string has 10^6 different symbols?** A mask no longer fits in a machine word. Give each symbol a random 64-bit number and XOR those (a hash of the odd set). Equal odd sets give equal hashes, and different ones collide only with tiny probability. Say plainly that it is a randomized method.

**Revision card:** only parity matters, so keep a 26-bit mask and flip bit `c` for each letter `c`; a stretch pairs up exactly when the masks at its 2 ends are equal; store the first index of each mask, start with `{0: -1}`, never overwrite; best is the largest `i - first[mask]`; O(n) with a hash map.

**When a condition is about many small yes/no facts, pack them into the bits of 1 number: then "the stretch is fine" becomes "2 prefix numbers are equal", and a hash map of first indices finds the longest stretch in 1 pass.**
