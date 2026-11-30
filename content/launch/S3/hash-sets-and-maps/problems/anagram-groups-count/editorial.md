## Problem

**Put `n` words into families of anagrams. Print how many families there are and how many words the largest family has.**

```
Input:
8
naam maan raat taar mana dil lid naam

Output:
3 4
```

`naam`, `maan`, `mana` and the second `naam` all use the letters a, a, m, n. That is 1 family of 4 words. `raat` and `taar` form a second family, and `dil` and `lid` a third. So there are 3 families, and the largest has 4 words.

## Understand The Problem

Let's not jump to code. First let's pin down what "the same family" means, because the whole problem rests on it.

2 words are in 1 family when one is a rearrangement of the other. Every letter must appear the same number of times in both words. Break that into parts:

- **The same letters.** `abc` and `abd` are not a family: `c` is not `d`.
- **The same counts of each letter.** `kal` and `kaal` both use only a, k and l, but `kaal` has 2 copies of a. They are not a family.
- **The order of the letters does not matter.** `dil` and `lid` are a family. That is the whole point of an anagram.
- **A repeated word counts every time.** If `naam` arrives 2 times, the family gets 2 members.

So the family of a word depends only on **how many times each letter appears** in it. 2 words with the same letter counts are in 1 family. 2 words with different letter counts never are. Families never overlap, and every word is in exactly 1 family.

The shape of the solution, before we know it:

```
read n words -> give each word a "family name" -> count words per family name -> print
```

> **Note:** This chapter is about hash maps. A hash map stores pairs (key, value) and finds a key in O(1) time on average. Here the key will be a family name, and the value will be how many words carry that name.

### Questions about the input

- How many words? **From 1 to 6 · 10^4.**
- How long is a word? **1 to 10 lowercase letters.** No capitals and no spaces inside a word.
- How are the words split? **By spaces or line breaks.** Reading token by token handles both.

### Questions about the output

- What do we print? **2 numbers on 1 line:** the number of families, then the size of the largest.
- Can the answer be unclear? **No.** Families are fixed by the letters alone, so both numbers are unique.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's group a few lists by hand.

**Example 1:** `naam maan raat taar mana dil lid naam` → `3 4`.

**Why this example?** It has a family of 4 with a repeated word in it. A solution that counts only different words would say the largest family has 3. It also shows that families can have different sizes.

**Example 2:** `kal lak alk kaal` → `2 3`.

**Why this example?** `kaal` uses the same 3 different letters as `kal`, but not the same counts. A solution that looks only at **which** letters appear, and not **how many times**, would put all 4 words into 1 family and print `1 4`.

**Example 3:** `abc abd abe abf` → `4 1`.

**Why this example?** All 4 words have the same length and the same first letter. A lazy "family name" built from those 2 facts would put them all together and print `1 4`. In truth, no 2 of them are anagrams.

What did we do by hand? For each new word, we looked at the families we already had and asked, "is this word an anagram of that family?" That works, but it is a lot of comparing. The trick is to give every word a **name** that all its anagrams share and no other word has. Then grouping is just counting names.

Observations:

- **Sorting the letters of a word gives such a name.** `naam` → `aamn`, `maan` → `aamn`, `mana` → `aamn`. The sorted letters ignore the order and keep the counts.
- **2 words have the same sorted letters exactly when they are anagrams.** We prove this below.
- **Counting names is the job of a hash map.** The number of different names is the number of families. The biggest count is the size of the largest family.

### Brute force

The plain way follows the hand method. Keep a list of families. For each family, remember its first word and its size. For each new word, compare it with the first word of every family. If it is an anagram of one, add it there. If not, start a new family.

How do we check 2 words? Count each letter. Make an array of 26 zeros. Add 1 for each letter of the first word. Subtract 1 for each letter of the second. The words are anagrams exactly when all 26 entries end at 0.

```
families = empty list of (first word, size)
for each word w:
    for each family f:
        if same letter counts (f.first, w):
            f.size += 1; stop
    if no family matched:
        add (w, 1)
print number of families, biggest size
```

This is clearly correct. Each word joins a family exactly when it is an anagram of that family's first word. And since "being anagrams" depends only on letter counts, it is then an anagram of every word in that family.

But think of the worst case. If all 6 · 10^4 words are in different families, word number `i` is compared with `i − 1` families. That is about n · n / 2 = 1.8 · 10^9 checks, each with up to 10 letters and 26 counts. Far too slow for 1 second. It is still a good checker on small lists.

### Optimal

**Step 1: turn each word into its key.** Sort the letters of the word. The result is the family name, which we call the **key**.

- `naam` → `aamn`
- `kal` → `akl`, `kaal` → `aakl`
- `abc` → `abc`, `abd` → `abd`

**Why is the sorted key correct?** We need 2 facts.

First, if 2 words are anagrams, their keys are equal. They have the same letters with the same counts. The sorted string is fully fixed by those counts: first all the a's, then all the b's, and so on. So both words sort to the same string.

Second, if 2 keys are equal, the words are anagrams. The key keeps every letter of the word, only in a new order. So the 2 words have the same letters with the same counts, which is exactly what an anagram means.

So "same key" and "same family" are the same thing. Families become keys, and counting families becomes counting different keys.

**Step 2: count the keys in a hash map.** For each word, add 1 to the count of its key. Keep the largest count seen so far.

```
cnt = empty hash map from key to count
best = 0
for each word w:
    key = sorted letters of w
    cnt[key] += 1
    best = max(best, cnt[key])
print size of cnt, best
```

**Step 3: read off the answer.** The number of keys in the map is the number of families. `best` is the size of the largest family.

Let's walk it on Example 1:

- `naam` → `aamn`. The map is {aamn: 1}. best = 1.
- `maan` → `aamn`. {aamn: 2}. best = 2.
- `raat` → `aart`. {aamn: 2, aart: 1}.
- `taar` → `aart`. {aamn: 2, aart: 2}.
- `mana` → `aamn`. {aamn: 3, aart: 2}. best = 3.
- `dil` → `dil`, then `lid` → `dil`. {aamn: 3, aart: 2, dil: 2}.
- `naam` → `aamn`. {aamn: 4, aart: 2, dil: 2}. best = 4.

The map has 3 keys and best is 4. The answer is `3 4`. A quick self-check: the counts add up to 4 + 2 + 2 = 8, the number of words. Every word lands in exactly 1 family, so the counts must always add up to `n`.

**C++: `unordered_map<string, int>`.**

```cpp
unordered_map<string, int> cnt;
string key = word;
sort(key.begin(), key.end());   // the family name
int now = ++cnt[key];           // count this word
best = max(best, now);
```

Here `cnt[key]` is fine. When the key is missing, `operator[]` inserts it with the value 0, and `++` makes it 1. That insert is exactly what we want, because a new key means a new family. The danger of `[]` is when you only want to **read**. Asking `if (cnt[key] > 0)` about a key that is not there inserts it, and the map's size grows by 1. That would make our family count wrong. To read without inserting, use `cnt.count(key)` or `cnt.find(key) != cnt.end()`.

> **Note:** In C++, `m[key]` on a missing key inserts it. Use `[]` when you mean "add or update". Use `count` or `find` when you only want to look.

Sorting the 10 letters of a word costs almost nothing. `std::sort` on a `string` sorts its characters in place.

**Java: `HashMap<String, Integer>` with `merge`.**

```java
char[] c = word.toCharArray();
Arrays.sort(c);
String key = new String(c);                 // the family name
int now = cnt.merge(key, 1, Integer::sum);  // 1 if new, else old + 1
best = Math.max(best, now);
```

`merge(key, 1, Integer::sum)` puts 1 when the key is new, and otherwise stores old + 1. It returns the new value, so we get the family's size in the same call. `cnt.put(key, cnt.getOrDefault(key, 0) + 1)` also works.

Why build a `String` and not use the `char[]` as the key? A Java array uses the `equals` and `hashCode` of `Object`. 2 different arrays with the same letters are not equal for a `HashMap`, so every word would become its own family. On Example 1 such a map would hold 8 keys, each with count 1, and the program would print `8 1`. `String` compares by its letters, so 2 equal keys find the same entry.

> **Note:** A `HashMap` key must have `equals` and `hashCode` that compare by content. `String` does. Arrays like `char[]` and `int[]` do not, so never use them as keys directly.

**Python and JavaScript.** In Python, `"".join(sorted(w))` is the key and a `dict` counts it with `count.get(key, 0) + 1`. In JavaScript, `w.split("").sort().join("")` is the key, and a `Map` counts it. The C reference has no hash map in its library. It sorts the letters of each word, then sorts all the keys and counts runs of equal keys, as in the earlier word-counting problem.

**Another key: the 26 letter counts.** Instead of sorting, count each letter and use the 26 numbers as the key, for example as a string like `2,0,0,...`. It is O(L + 26) per word instead of O(L log L). For words of at most 10 letters, sorting is just as fast and shorter to write. For long words, the count key wins.

Let's build the count key for Example 2. `kal` has 1 a, 1 k and 1 l, so its counts are 1 at a, 1 at k, 1 at l and 0 everywhere else. `lak` and `alk` give the same 26 numbers. `kaal` has 2 at a, so its key differs in the very first number. Both kinds of key split the 4 words the same way: 2 families, the larger with 3 words. That is no accident. Both keys describe exactly the letter counts, so they always agree.

One detail matters if you build the count key as a string. Put a separator between the numbers. Without it, the counts 1, 12 and 11, 2 would both become `112`. With commas they stay `1,12` and `11,2`. With at most 10 letters no count passes 9 here, but the habit costs nothing and saves you on bigger inputs.

Now the tempting wrong turns.

The first is a shortcut key. Anagrams have the same length, and many look alike. So why not use the length and the first letter as the key? It is quick to write, and it groups `abc` and `acb` correctly. **But this gives the wrong answer!** Look at Example 3: `abc abd abe abf` all get the key "3, a", so the map has 1 key with count 4, and it prints `1 4`. The true answer is `4 1`. It also fails the other way. `abc` and `cab` are anagrams, but their first letters differ, so they get 2 keys. A key must be a full description of the family, not a guess.

The second wrong turn uses the **set** of letters as the key, for example `sorted(set(w))`. On Example 2 it maps `kal` and `kaal` both to `akl` and prints `1 4`. The counts matter, so the key must keep them. Sorting the whole word keeps them.

The third wrong turn is the brute force itself sent as a solution. It prints correct answers, but with 6 · 10^4 words in different families it needs about 1.8 · 10^9 checks, and the judge stops it.

> **Note:** A good key has 2 properties. Equal objects get equal keys, and different objects get different keys. Test both directions with an example before you trust a key.

## Writing The Solution

If the plan is clear, the code is short. Sanity checks first:

- Does each word become the sorted string of its letters?
- Is the key a `String` in Java, not a `char[]`?
- Is every copy of a repeated word counted?
- Is `best` updated after each count, or computed at the end from the map's values?
- Do we print the map's size first, then `best`, on 1 line?
- Is the input read fast?

[[code-tabs]]

The C++ and Java code match step by step: read the words, sort each word's letters into a key, count the key, keep the best count, and print the map's size with `best`. C++ uses `++cnt[key]`, which inserts a new key with 0 and then adds 1. Java uses `merge`, which does the same job and returns the new count. Both reserve room in the map at the start, so it does not have to grow again and again.

## Testing / Reflection

Let's run the code on 5 words: `pal lap ek alp ke`. We watch each key being made and the map growing.

[[visual:anagram-dry-run]]

`pal`, `lap` and `alp` all sort to `alp`. `ek` and `ke` both sort to `ek`. The map ends with 2 keys, `alp` with count 3 and `ek` with count 2. The program prints `2 3`.

**Time complexity:** each word of length L is sorted in O(L log L), and each map step takes O(L) on average to hash the key. In all, O(n · L log L) on average. With n = 6 · 10^4 and L ≤ 10, that is well under 10^7 simple steps.

**Space complexity:** O(n · L) for the keys stored in the map.

Interesting observations:

- **A canonical key turns "are these 2 the same kind?" into "are these 2 strings equal?".** A hash map can answer the second question fast.
- **The key must keep everything that matters and drop everything that does not.** Here the order of the letters does not matter, and the counts do.
- **The counts add up to `n`.** It is a free check on any hand trace.
- **Average O(1) map steps.** The cost of a hash map step is O(1) on average, plus the time to hash the key.

How we tested it:

- The brute force, comparing letter counts, checked every small test.
- Words with the same length and first letter, but different letters, catch the shortcut key.
- Pairs like `aab` and `abb` catch a key made from the set of letters.
- 6 · 10^4 words in different families catch the pairwise brute force.
- 6 · 10^4 shuffles of 1 word check the largest family and a map with 1 key.

Common mistakes:

- A key that is not a full description of the family, like length plus first letter.
- Using `char[]` as a Java `HashMap` key.
- Counting only different words, so a repeated word adds nothing.
- In C++, reading with `cnt[key]` in a check, which inserts the key and changes the map's size.
- Printing the 2 numbers in the wrong order.

Related problems in this chapter: `isomorphic-codes` (another question about letter patterns, solved with maps) and `anagram-window-count` (anagrams again, inside a moving window).

Interview follow-ups:

- **What if you must print the families themselves?** Store a list of words for each key, `unordered_map<string, vector<string>>` in C++ or `computeIfAbsent(key, k -> new ArrayList<>()).add(word)` in Java.
- **What if the words are long, say 10^5 letters?** Use the 26 letter counts as the key. Building it is O(L), and the key has a fixed size.
- **What if capital letters should match small ones?** Lowercase each word before making its key.
- **What if you only need to know whether any 2 words are anagrams?** Keep a hash set of keys and stop at the first key already in the set.

**Revision card:** key = sorted letters of the word; count keys in a hash map; families = number of keys, largest = biggest count; O(n · L log L) on average; never use a key that forgets letters or counts.

**Give every object a key that is the same exactly for objects of the same kind, and a hash map counts the kinds for you.**
