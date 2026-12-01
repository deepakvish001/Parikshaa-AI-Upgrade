## Problem

**For each pair of words `s` and `t` of equal length, decide whether a letter rule turns `s` into `t`. A rule sends each letter to 1 letter, and never sends 2 different letters to the same letter.**

```
Input:
4
mama papa
nanak lilim
abc xxy
aab bxx

Output:
YES
YES
NO
NO
```

`m → p, a → a` turns `mama` into `papa`. `n → l, a → i, k → m` turns `nanak` into `lilim`. For `abc` and `xxy`, both `a` and `b` would have to become `x`, which a rule may not do. For `aab` and `bxx`, the first 2 letters of `aab` are equal, but the first 2 letters of `bxx` are not, so no rule works.

## Understand The Problem

Let's not jump to code. A letter rule has 2 promises, and both matter.

- **Promise 1: the same letter always becomes the same letter.** If `a` becomes `x` once, it becomes `x` everywhere.
- **Promise 2: 2 different letters never become the same letter.** If `a` becomes `x`, no other letter may become `x`.

A rule may send a letter to itself, and it may swap 2 letters, like `a → b` and `b → a`. Letters that do not appear in `s` do not matter at all.

There is a neat way to say both promises at once. Look at 2 positions `i` and `j`. Promise 1 says: if `s[i] == s[j]`, then `t[i] == t[j]`. Promise 2 says the reverse: if `t[i] == t[j]`, then `s[i] == s[j]`. Together: **`s[i] == s[j]` exactly when `t[i] == t[j]`.** In other words, `s` and `t` have the same **pattern** of repeats. `mama` and `papa` both have the pattern "1st, 2nd, 1st, 2nd".

So the question is: do `s` and `t` have the same shape? That is why such words are called **isomorphic**, a word meaning "same shape".

The shape of the solution, before we know it:

```
for each pair (s, t):
    walk both words together, remember which letter goes to which -> any clash? NO : YES
```

> **Note:** A rule with both promises is a **1-to-1** rule, also called a bijection between the letters used. Promise 1 alone gives a function. Promise 2 adds "no 2 letters share a target".

### Questions about the input

- How many pairs? **From 1 to 10^4.**
- How long is a word? **1 to 10^5 letters,** and `s` and `t` always have the same length.
- How much in all? **The total length of all words `s` is at most 4 · 10^5.** So the whole input is under 1 MB, and an O(L) check per pair is fast.
- Which letters? **Only lowercase English letters,** so at most 26 different letters on each side.

### Questions about the output

- How many lines? **1 per pair,** `YES` or `NO`, in the input order.
- Can the answer be unclear? **No.** A rule either exists or it does not.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's check a few pairs by hand.

**Example 1:** `mama papa` → YES, `nanak lilim` → YES, `abc xxy` → NO, `aab bxx` → NO.

**Why this example?** The 2 NO pairs fail in 2 different ways. `abc xxy` breaks only promise 2: every letter of `abc` has 1 target, but `a` and `b` share it. `aab bxx` breaks promise 1 at once: `a` meets `b` and then `x`. Most wrong solutions catch only 1 of these 2 kinds.

**Example 2:** `xyz xyz` → YES, `abab baba` → YES, `q z` → YES.

**Why this example?** It shows what a rule **may** do. A letter may stay as it is. 2 letters may swap. A word of 1 letter can always be turned into any other word of 1 letter. A solution that is too strict, for example one that wants `s` and `t` to use the same letters, fails here.

**Example 3:** `ccd eef` → YES, `ccd efe` → NO.

**Why this example?** `eef` and `efe` have the same letters with the same counts, 2 e's and 1 f. Only the places of the letters differ. So the counts alone cannot decide the answer.

What did we do by hand? We walked along both words and kept a little table: "`m` goes to `p`, `a` goes to `a`". Each time we met a letter again, we checked that it met the same partner again. That table is a map.

Observations:

- **Each position gives a pair (`s[i]`, `t[i]`).** The rule must contain every such pair.
- **Promise 1 is checked by a map from `s` letters to `t` letters.** If `a` is already linked to `x` and now meets `y`, it is a clash.
- **Promise 2 needs a second map, from `t` letters back to `s` letters.** If `x` is already linked to `a` and now meets `b`, it is a clash.
- **If no position clashes, the 2 maps together are the rule.** So the answer is YES.

### Brute force

The plain way checks the pattern definition directly. For every 2 positions `i < j`, check that `s[i] == s[j]` is true exactly when `t[i] == t[j]` is true.

```
for each pair (s, t):
    ok = true
    for i in 0 .. L-1:
        for j in i+1 .. L-1:
            if (s[i] == s[j]) != (t[i] == t[j]): ok = false
    print YES if ok else NO
```

This is clearly correct. It is the 2 promises written as 1 condition, checked for every pair of positions.

But a word of length L has about L · L / 2 pairs of positions. For L = 10^5 that is 5 · 10^9 checks for 1 pair of words. Far too slow. It is still a good checker on short words.

### Optimal

Walk both words once with 2 maps.

- `fwd` maps a letter of `s` to the letter of `t` it must become.
- `back` maps a letter of `t` to the letter of `s` it came from.

At position `i`, let `a = s[i]` and `b = t[i]`:

1. If `fwd` already has `a` and `fwd[a] != b`, then `a` would need 2 targets. **NO.**
2. If `back` already has `b` and `back[b] != a`, then 2 letters would share the target `b`. **NO.**
3. Otherwise, store `fwd[a] = b` and `back[b] = a`, and go on.

If the walk ends with no clash, print **YES**.

```
fwd = empty map, back = empty map
for i in 0 .. L-1:
    a = s[i], b = t[i]
    if a in fwd and fwd[a] != b: return NO
    if b in back and back[b] != a: return NO
    fwd[a] = b; back[b] = a
return YES
```

Let's walk it on `nanak` and `lilim`:

- i = 0: (n, l). Both maps are empty. Link n → l and l → n.
- i = 1: (a, i). New on both sides. Link a → i and i → a.
- i = 2: (n, l). `fwd[n]` is l, a match. `back[l]` is n, a match.
- i = 3: (a, i). Both match again.
- i = 4: (k, m). New on both sides. Link k → m and m → k.

No clash, so YES. The rule is n → l, a → i, k → m.

Now `abc` and `xxy`:

- i = 0: (a, x). Link a → x and x → a.
- i = 1: (b, x). `fwd` has no b, so promise 1 is fine. But `back[x]` is a, not b. Clash: NO.

And `aab` and `bxx`:

- i = 0: (a, b). Link a → b and b → a.
- i = 1: (a, x). `fwd[a]` is b, not x. Clash: NO.

**Why is it correct?** If the walk finds a clash, a rule cannot exist. A clash in `fwd` means 1 letter of `s` meets 2 different letters of `t`, which breaks promise 1. A clash in `back` means 2 different letters of `s` meet 1 letter of `t`, which breaks promise 2. If the walk finds no clash, `fwd` itself is a rule. Each letter of `s` has exactly 1 target, so promise 1 holds. And if 2 letters `a` and `c` had the same target `b`, then `back[b]` would have been set to 1 of them and then met the other, which is a clash we did not find. So promise 2 holds too, and applying `fwd` to `s` gives `t` position by position.

**C++: 2 `unordered_map<char, char>`.**

```cpp
auto f = fwd.find(a);
if (f != fwd.end() && f->second != b) return false;
auto g = back.find(b);
if (g != back.end() && g->second != a) return false;
fwd[a] = b;
back[b] = a;
```

We read with `find`, not `fwd[a]`. Here `fwd[a]` on a missing letter would insert it with the character 0, and the check `fwd[a] != b` would then be true for every new letter, so every pair would say NO. Writing with `fwd[a] = b` is fine, because we want the link stored.

**Java: 2 `HashMap<Character, Character>`.**

```java
Character f = fwd.get(a);
if (f != null && f.charValue() != b) return false;
Character g = back.get(b);
if (g != null && g.charValue() != a) return false;
fwd.put(a, b);
back.put(b, a);
```

`get` returns `null` when the letter has no link yet, so we test for `null` first. The values are `Character` objects. We compare them as `char` values with `charValue()`. Comparing 2 `Character` objects with `==` compares references, which happens to work for small values because Java caches them, but it is a bad habit that breaks with `Integer` and `Long` keys.

> **Note:** With only 26 letters, 2 arrays of size 26 can play the part of the 2 maps, and they are faster. The C reference does exactly that. A hash map is the general tool: it works the same way when the "letters" are words, numbers or ids.

**Python and JavaScript.** Python's `fwd.get(a, b) != b` is a compact form of both checks for 1 map: if `a` has no link, `get` returns `b` and the test passes. JavaScript uses `Map` with `has` and `get`. Both create fresh maps for each pair, so links from 1 pair never leak into the next.

**Another way: compare first-appearance patterns.** Give each letter the number of the order in which it first appears: the first new letter gets 0, the next new letter gets 1, and so on. Then write the word as these numbers. 2 words are isomorphic exactly when their number lists are equal. Let's try Example 3:

- `ccd`: c is new, so 0; c again, 0; d is new, 1. The pattern is 0 0 1.
- `eef`: e is new, 0; e again, 0; f is new, 1. The pattern is 0 0 1. Equal, so YES.
- `efe`: e is new, 0; f is new, 1; e again, 0. The pattern is 0 1 0. Not equal to 0 0 1, so NO.

This also needs a map per word, from a letter to its number, so the cost is the same O(L). It is a little longer to write for 1 pair, but it gives each word a **key**. That key is what you need when you must group many words by shape, as the follow-ups below show.

Now the tempting wrong turns.

The first is to use only 1 map. It looks complete: it checks that each letter always becomes the same letter, and that is what "a rule" sounds like. It passes `nanak lilim` and it catches `aab bxx`. **But this gives the wrong answer!** On `abc xxy`, the map `fwd` gets a → x, b → x and c → y, and it never clashes, because each letter of `s` keeps its target. So it prints YES. But `a` and `b` both become `x`, and promise 2 forbids that. The second map is not decoration. It is promise 2.

A quick test for this mistake is to swap `s` and `t`. The answer must not change, because a 1-to-1 rule can be run backwards. With 1 map, `abc xxy` says YES while `xxy abc` says NO. That difference is a red flag.

> **Note:** "Same shape" is symmetric: if `s` can be turned into `t`, then `t` can be turned into `s`. A check that gives different answers for (s, t) and (t, s) is missing half of the condition.

The second wrong turn compares letter counts. Count each letter in `s` and in `t`, sort the 2 lists of counts, and compare them. If a rule exists, the counts really are equal, because each letter of `s` turns into its own letter of `t` with the same count. But the reverse is false. In `aab` and `bxx`, the counts are {2, 1} and {1, 2}, which sort to the same list. Yet the repeats sit at positions 0 and 1 in `aab` and at positions 1 and 2 in `bxx`. Counts forget **where** the letters are, and the shape is all about where. Equal counts are a necessary condition, not a sufficient one.

A third, smaller trap is to reuse the maps from 1 pair to the next without clearing them. A link `a → x` from pair 1 has nothing to do with pair 2. Our references create new maps, or call `clear()`, for every pair.

## Writing The Solution

If the plan is clear, the code is short. Sanity checks first:

- Are there 2 maps, `s` to `t` and `t` to `s`?
- Does every position check both maps before storing the new links?
- Do we read with `find` in C++, and check for `null` in Java?
- Are the maps fresh for each pair?
- Do we stop at the first clash, and print YES only when the whole walk is clean?
- Is the output built in 1 string and printed once?

[[code-tabs]]

The C++ and Java code match step by step: read `q`, then for each pair walk both words with `fwd` and `back`, return `false` at the first clash, and print YES or NO. The check is a function of its own, `sameShape`, so a clash can simply `return false` and end the walk. C++ keeps the 2 maps outside the function and calls `clear()` at the start of every pair, which keeps their memory; Java makes 2 new maps inside the function. Either way, they start empty for every pair.

## Testing / Reflection

Let's run the code on 3 pairs: `aba cdc`, `ab cc` and `xy yy`. We watch the 2 maps grow and stop at a clash.

[[visual:two-maps-dry-run]]

For `aba cdc`, the walk links a → c and b → d, and the last `a` meets `c` again: YES. For `ab cc`, the walk links a → c, then `b` meets `c`, which already belongs to `a`: NO. For `xy yy`, the walk links x → y, then `y` meets `y`, which already belongs to `x`: NO. That last pair shows that a letter mapping to itself is checked like any other.

**Time complexity:** each position does 2 lookups and 2 stores, O(1) each on average. So a pair of length L costs O(L), and the whole input costs O(total length), at most 4 · 10^5 steps.

**Space complexity:** O(26) per pair, since each map holds at most 26 letters.

Interesting observations:

- **2 promises, 2 maps.** Each map checks exactly 1 promise. Dropping 1 map drops 1 promise.
- **Symmetry is a free test.** Swapping `s` and `t` must never change the answer.
- **Counts are necessary, not sufficient.** They match whenever a rule exists, but they can match when none exists.
- **The shape idea is general.** Replace each letter by the index of its first appearance: `mama` → 0 1 0 1, `papa` → 0 1 0 1. 2 words are isomorphic exactly when these lists are equal.

How we tested it:

- The brute force, checking every pair of positions, checked every small test.
- Pairs where 2 letters of `s` go to 1 letter of `t` catch the 1-map solution.
- Pairs where `t` has the right letter counts in shuffled places catch the count comparison.
- Pairs that differ from a YES pair in 1 position check clashes in the middle and at the end.
- 4 pairs of length 10^5 and 10^4 short pairs check the speed and the fresh maps per pair.

Common mistakes:

- Using only the map from `s` to `t`.
- Comparing letter counts instead of positions.
- Reading with `fwd[a]` in C++, which inserts a 0 character.
- Comparing `Character` or `Integer` objects with `==` in Java.
- Keeping the maps from the previous pair.

Related problems in this chapter: `anagram-groups-count` (a key that ignores the order of letters, where this problem cares about the order) and `map-api-trace` (the map operations used here, with their traps).

Interview follow-ups:

- **What if the input is 2 sentences and the "letters" are words?** The same 2-map check works with `unordered_map<string, string>` or `HashMap<String, String>`, which is where hash maps really shine.
- **What if only promise 1 is required, so 2 letters may share a target?** Keep only `fwd`. That is a different question, and the 1-map code is right for it.
- **How do you group many words by shape?** Turn each word into its first-appearance pattern, such as `0,1,0,1`, and count the patterns in a hash map, just as anagrams were counted by their sorted letters.

**Revision card:** walk `s` and `t` together; `fwd` checks that a letter of `s` keeps 1 target, `back` checks that a letter of `t` has 1 source; a clash in either means NO; O(L) per pair; never trust 1 map or letter counts alone.

**A 1-to-1 rule has 2 promises: check each one with its own map, and the answer is clean in a single walk.**
