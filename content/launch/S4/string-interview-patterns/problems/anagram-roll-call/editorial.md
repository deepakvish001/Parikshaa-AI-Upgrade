## Problem

**Given `n` wall words and `q` called words, print for each called word how many wall words are its anagrams (the same letters, the same number of times, in any order). Repeated wall words count every time.**

```
Input:
5 3
pans snap naps span pan
naps nap pass

Output:
4
1
0
```

The wall words `pans`, `snap`, `naps` and `span` all use `a`, `n`, `p` and `s` once each, so the called word `naps` has 4 anagrams on the wall (itself included). `nap` matches only `pan`. `pass` has 2 `s` and no `n`, so nothing matches it.

## Understand The Problem

Let's not jump to code. Let's first pin down what "anagram" means here, because every detail of it ends up in the code.

Two words are **anagrams** when they use **the same letters, the same number of times**. Order does not matter. Let's test the definition on a few pairs:

- `naps` and `span`: both have 1 `a`, 1 `n`, 1 `p`, 1 `s`. **Anagrams.**
- `naps` and `naps`: the same word. **Anagrams.** A word is an anagram of itself, so a called word that is written on the wall counts that wall word.
- `aab` and `abb`: the same set of letters `{a, b}`, but `aab` has 2 `a` and `abb` has 2 `b`. **Not anagrams.** The counts matter, not just which letters appear.
- `nap` and `naps`: different lengths. **Not anagrams.** Anagrams always have the same length.

Two more rules decide the output:

- **Every wall word counts separately.** If `tea` is written 2 times, a call of `eat` counts it 2 times.
- **Each called word gets its own answer**, 1 line each, in the order they were called. A count of 0 is printed as `0`.

The shape of the solution, before we know it:

```
read the wall words -> prepare something once -> for each called word: count wall anagrams quickly -> print 1 count per line
```

The words "prepare something once" are the whole trick. We will find out what to prepare.

> **Note:** When a problem asks the same question many times (here `q` times) about a fixed collection (the wall), ask yourself first: what can I compute once about the collection, so that each question becomes cheap?

### Questions about the input

- How many wall words? **From 1 to 10^5.**
- How many called words? **From 1 to 10^5.**
- Which characters? **Only lowercase letters `a` to `z`.** No capitals, no digits, no spaces inside a word. That is why 26 counts are enough to describe a word.
- How long is a word? **At least 1 letter.** One word can be very long, but **all `n + q` words together have at most `6 · 10^5` letters.**
- Can the wall have repeats? **Yes,** and they all count.
- Can a called word also be on the wall? **Yes,** and then it counts as its own anagram.

### Questions about the output

- How many lines? **Exactly `q`,** 1 per called word.
- How big can an answer be? **At most `n`, so at most 10^5.** An `int` is enough.
- Is there always an answer? **Yes,** a count, possibly 0.

Short questions, but each one changes the code: the 26 letters give us a small key, repeats mean we count instead of just marking, and `q` up to 10^5 means each call must be fast.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** wall `pans snap naps span pan`, calls `naps nap pass` → `4 1 0`.

**Why this example?** It has a group of 4 anagrams, a shorter word `pan` that shares letters but not counts, and a call `pass` with the same length as the big group but different letters. It is small enough to check in your head.

**Example 2:** wall `aab abb bab aba`, calls `aab ab` → `2 0`.

**Why this example?** Every word uses only `a` and `b`. Only the counts tell them apart: `aab` and `aba` have 2 `a`, while `abb` and `bab` have 2 `b`. A program that looks only at which letters appear says 4 here. The call `ab` has the same letters again but is shorter, so the answer is 0.

**Example 3:** wall `tea eat tea ate tae`, calls `eat tea e` → `5 5 0`.

**Why this example?** `tea` is written 2 times and must count 2 times. Every wall word is an anagram of `eat`, so the answer is `n` itself. `e` matches nothing.

Let's start from index 0 on Example 1, the plain way: for the called word `naps`, compare it with every wall word. To compare 2 words, sort the letters of both and check if the results are equal.

- `naps` sorted is `anps`.
- Wall word 1, `pans`, sorted `anps`. Equal. Count 1.
- Wall word 2, `snap`, sorted `anps`. Equal. Count 2.
- Wall word 3, `naps`, sorted `anps`. Equal. Count 3.
- Wall word 4, `span`, sorted `anps`. Equal. Count 4.
- Wall word 5, `pan`, sorted `anp`. Not equal.

Answer 4. Then `nap` (sorted `anp`) matches only `pan`: answer 1. Then `pass` (sorted `apss`) matches nothing: answer 0.

Look at what we did: we sorted `pans`, `snap`, `naps` and `span` again for every call. And every time, they all turned into the same text, `anps`.

Observations:

- **Sorting the letters gives every word a "name" for its group.** All anagrams of `naps` sort to `anps`, and no other word does. Two words are anagrams exactly when their sorted copies are equal.
- **The wall does not change between calls.** So the names of the wall words can be computed once, not `q` times.
- **We do not need the wall words themselves, only how many have each name.** "How many wall words are named `anps`?" is a question for a counting map.
- **Repeats are handled by counting.** `tea` written 2 times adds 2 to the count of `aet`.

### Brute force

The plain way compares every called word with every wall word:

```
for each called word c:
    count = 0
    for each wall word w:
        if sorted(w) == sorted(c): count = count + 1
    print count
```

This is clearly correct: it checks every wall word, and it counts repeats because each written copy is its own wall word. It is our `brute.py`.

How slow is it? There are `q` calls and `n` wall words, so `n · q` comparisons. With `n = q = 10^5` that is **10^10 comparisons**, each one looking at a few letters. Even if we sort each wall word only once in advance, 10^10 string comparisons take tens of seconds in C++, and the limit is 1 second. We timed exactly that program on our largest test: still running after 10 seconds. On small tests it is a fine checker.

> **Note:** Count the work as "how many times does the inner line run?" Here it is `n · q`. When both `n` and `q` can be 10^5, a product of 2 limits is a warning sign before you write a single line.

### Optimal

The observations already give the idea. Give each word a **key**: a value that all its anagrams share and no other word shares. Then:

1. For every wall word, compute its key and add 1 to `seen[key]` in a hash map.
2. For every called word, compute its key and print `seen[key]`, or 0 if the key is not in the map.

What makes a good key? The chapter gives 2 choices.

- **The sorted copy.** `naps` → `anps`. Equal for anagrams, different otherwise, because sorting keeps every letter and its count and only throws away the order. It costs `O(L log L)` for a word of length `L`.
- **The 26 counts.** `naps` → 1 `a`, 0 `b`, ..., 1 `n`, ..., 1 `p`, ..., 1 `s`, ... It costs `O(L + 26)`: 1 pass to count, then 26 numbers to write. This is the faster key for long words, and it is natural because we know the alphabet has exactly 26 letters.

**Why is it correct?** A key equals another key exactly when the 2 words have the same count of every letter, which is the definition of anagram. So `seen[key]` is exactly the number of wall words in the called word's anagram group, repeats included, because each written copy added 1.

Let's walk Example 1 with the sorted key:

- Add `pans` → `anps`: `seen = {anps: 1}`.
- Add `snap` → `anps`: `{anps: 2}`.
- Add `naps` → `anps`: `{anps: 3}`.
- Add `span` → `anps`: `{anps: 4}`.
- Add `pan` → `anp`: `{anps: 4, anp: 1}`.
- Call `naps` → `anps`: print 4.
- Call `nap` → `anp`: print 1.
- Call `pass` → `apss`: not in the map, print 0.

The same `4 1 0`, but each wall word was looked at once.

Now the tempting wrong turns. Each one is a key that is **too weak**: anagrams get equal keys, but so do some words that are not anagrams.

**Wrong turn 1: the set of letters.** "Anagrams use the same letters", so the key could be the sorted set of letters: `naps` → `anps`. It works on Example 1. **But this gives the wrong answer!** On Example 2, `aab`, `abb`, `bab` and `aba` all get the key `ab`, so the call `aab` prints 4 instead of 2, and the call `ab` also gets the key `ab` and prints 4 instead of 0. The lesson: a key must keep **how many** of each letter, not just **which** letters.

**Wrong turn 2: the sum of letter codes.** Add up the character codes, maybe with the length: anagrams have the same sum, and it is 1 cheap number. But `ad` and `bc` both have the sum `97 + 100 = 98 + 99 = 197` and the same length, and they are not anagrams. A sum is a **summary**, and different words can share a summary. A key must be **exact**: equal keys only for anagrams.

**Wrong turn 3: the 26 counts glued together.** This is the right idea with a writing mistake. If the counts are turned into text with no separator, the counts `a = 1, b = 11` become `1` then `11`, which is `111` followed by 24 zeros, and the counts `a = 11, b = 1` become `11` then `1`, also `111` followed by 24 zeros. The words `abbbbbbbbbbb` and `aaaaaaaaaaab` get the same key. The fix is a separator after each count, like `1#11#0#...`, or Java's `Arrays.toString(counts)`, which writes `[1, 11, 0, ...]`.

> **Note:** A key must be equal for things that belong together, and different for things that do not. Test the "different" half on purpose: find 2 words that are not anagrams and check that your key tells them apart. Sums and sets fail this test; glued numbers fail it when a count reaches 10.

**C++: a key of 26 counts with separators, and an `unordered_map`.**

```cpp
string keyOf(const string& w) {
    int counts[26] = {0};
    for (char c : w) counts[c - 'a']++;
    string key;
    for (int i = 0; i < 26; i++) {
        key += to_string(counts[i]);
        key += '#';
    }
    return key;
}

unordered_map<string, int> seen;
for (int i = 0; i < n; i++) {
    string word;
    cin >> word;
    seen[keyOf(word)]++;
}
for (int j = 0; j < q; j++) {
    string call;
    cin >> call;
    auto it = seen.find(keyOf(call));
    cout << (it == seen.end() ? 0 : it->second) << "\n";
}
```

We use `find` for the calls, not `seen[keyOf(call)]`: the `[]` operator would insert a new key with count 0 for every call that has no anagram. The answer would still be right, but the map would grow for nothing.

**Java: `Arrays.toString` as the key, and a `HashMap`.**

```java
static String keyOf(String w) {
    int[] counts = new int[26];
    for (int i = 0; i < w.length(); i++) counts[w.charAt(i) - 'a']++;
    return Arrays.toString(counts);
}

HashMap<String, Integer> seen = new HashMap<>();
for (int i = 0; i < n; i++) seen.merge(keyOf(in.next()), 1, Integer::sum);
StringBuilder out = new StringBuilder();
for (int j = 0; j < q; j++) {
    out.append(seen.getOrDefault(keyOf(in.next()), 0)).append('\n');
}
System.out.print(out);
```

The key must be a `String`, not the `int[]` itself: 2 different arrays with the same contents are different keys in a `HashMap`, because arrays compare by identity. That is the Java version of the same lesson, the key must compare by value.

## Writing The Solution

If the key and the map are clear, this part is short. Sanity checks first:

- Does the key keep the count of every letter, not just which letters appear?
- If the key is text made of counts, is there a separator after each count?
- Do repeated wall words add 1 each time?
- Does a called word with no anagram print 0, without crashing on a missing key?
- Is the output 1 line per called word, built in a buffer so 10^5 lines print fast?

[[code-tabs]]

All 5 programs build the keys of the wall words once and count them. Python uses the sorted copy, `"".join(sorted(word))`: sorting a short string runs inside Python's C code, so it is fast, and the key is easy to read. C++ and JavaScript write the 26 counts with a separator, and Java uses `Arrays.toString`. C has no hash map in its library, so it sorts the letters of every word (a counting sort over 26 letters), sorts the wall keys, and counts each call's key with 2 binary searches: a different tool with the same key idea.

## Testing / Reflection

Let's run the code on Example 1 and watch the map fill up, then answer the calls.

[[visual:anagram-roll-call-dry-run]]

The first 4 wall words all land on the key `anps`, and `pan` starts its own key `anp`. The calls then cost 1 lookup each: 4, 1 and 0.

**Time complexity:** O(total length · 26) with the count key, because each word is counted in 1 pass and its key has 26 numbers; with the sorted key it is O(total length · log L). Each hash map operation is O(1) on average, plus the cost of hashing the key. For our limits that is a few million steps, against 10^10 for the brute force.

**Space complexity:** O(total length) for the words and the map: at most `n` distinct keys are stored.

Interesting observations:

- **A key turns "are these 2 the same kind?" into "are these 2 equal?"** Equality is what hash maps are built for.
- **Prepare once, answer many times.** The wall is processed once; each call is 1 key and 1 lookup.
- **A good key is exact, not just similar.** Sets and sums are cheap summaries, and summaries collide.
- **Writing a key as text needs separators** whenever a part can have more than 1 digit.
- **A missing key means 0.** Use `find`, `get` or `getOrDefault`, not an insert.

How we tested it:

- The brute force, comparing sorted copies of every pair, checked every small test.
- Words with the same letters but different counts (`aab`, `abb`, `ab`) catch the set key.
- Pairs like `ad` and `bc`, and random words over 3 or 4 letters, catch the sum key.
- Words where 1 letter appears 10 to 12 times catch counts glued without a separator.
- Repeated wall words, calls that are on the wall, and calls of other lengths.
- `n = q = 10^5` with 3-letter words makes the every-pair program do 10^10 comparisons.
- 1 word of `3 · 10^5` letters, and tests where every answer is `n` or every answer is 0.

Common mistakes:

- Using the set of letters or a sum as the key.
- Writing counts without separators.
- Using an array as a map key in Java.
- Comparing every called word with every wall word.
- Inserting a key for every call with `seen[key]` and then reading it, or crashing on a missing key.
- Printing with `endl` or `System.out.println` 10^5 times instead of building the output once.

Related problems in this chapter: `anagram-shelves` (put the anagrams into groups and print the groups), `ledger-line-number-sum` (another problem where the definition of a token is everything), and `mirror-word-couples` (a map from words to their reversed partners, a harder pairing problem).

Interview follow-ups:

- **What if words can have capital letters, digits or any characters?** The 26-count key no longer covers everything. Use the sorted copy, or a map from character to count written in a fixed order.
- **What if the wall changes between calls (words added and removed)?** Keep the same map: add 1 or subtract 1 at the key of the changed word. Each change is still O(L).
- **What if you must print the matching wall words, not just the count?** Store a list of positions per key instead of a count. The output can then be large, so its size is part of the cost.
- **What if the words are huge and you want a short key?** A hash of the counts, for example a polynomial or a random value per letter added up, gives a short key, but collisions become possible; a strong random hash makes them very unlikely.
- **How would you find all groups of anagrams in the wall?** Group by the same key; that is `anagram-shelves`.

**Revision card:** key = sorted copy or 26 counts with separators; count the wall keys in a hash map once; each call = 1 key + 1 lookup, missing = 0; O(total length · 26); never a set, a sum or glued counts.

**When many questions ask "which ones are the same kind?", find an exact key for the kind, count the keys once, and every question becomes a single lookup.**
