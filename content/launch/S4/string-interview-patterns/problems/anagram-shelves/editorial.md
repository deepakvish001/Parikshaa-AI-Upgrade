## Problem

**Given `n` words of small letters, put words that are anagrams of each other in one group. Print the number of groups, then each group on its own line: the words of a group in dictionary order with repeats kept, and the groups in dictionary order of their first word.**

```
Input:
8
melon tar night kite lemon thing rat melon

Output:
4
kite
lemon melon melon
night thing
rat tar
```

`lemon` and `melon` use the letters e, l, m, n, o once each, so they share a shelf, and `melon` was written on 2 cards, so that shelf holds 3 cards. `night` and `thing` share a shelf, and so do `tar` and `rat`. `kite` has no anagram among the cards, so it stands alone. The shelves start with `kite`, `lemon`, `night` and `rat`, and that is the order they are printed in.

## Understand The Problem

The task has **2 separate jobs**, and it helps to keep them apart in your head.

- **Job 1, grouping:** decide which words belong together. 2 words belong together exactly when they are anagrams: the same letters, each letter the same number of times. The order of the letters does not matter at all.
- **Job 2, ordering:** print the groups in a fixed order. Inside a group the words are sorted. The groups are sorted by their first word, which, after the inside sort, is the smallest word of the group.

Job 1 is the interesting part, and it is where this chapter's lesson comes in. Job 2 is plain sorting, but it has 2 small traps of its own, and a solution that gets Job 1 right can still print the wrong output.

**What exactly is an anagram here?** `lemon` and `melon` are anagrams: both have 1 e, 1 l, 1 m, 1 n and 1 o. `dear` and `dread` are **not**, even though they use the same 4 different letters, because `dread` has 2 `d`s and `dear` has 1. And a word is an anagram of itself, so 2 cards with the same word always share a shelf.

**Are repeats kept?** Yes. If 2 children write `melon`, the shelf has 2 `melon` cards, and the output line shows `melon` twice. The cards are physical objects; nobody throws one away.

> **Note:** Before you code a "group the anagrams" task in an interview, ask 3 things: are repeats kept, how are the groups ordered, and how are the words inside a group ordered? Many versions of this task exist, and each has its own answer. Here all 3 are fixed by the statement, so the output is unique and can be checked exactly.

The shape of the solution, before we know it:

```
read n and the n words -> give every word a key -> group words by key -> sort inside groups -> sort groups -> print
```

### Questions about the input

- How many words? **From 1 to 10^5.**
- Which characters? **Only small letters `a` to `z`.** No capitals, digits or spaces inside a word.
- How long is a word? **1 to 100 letters,** and all words together have at most `5 · 10^5` letters.
- How are the words given? **All on the second line, separated by single spaces.** Since no word contains a space, reading them as tokens (`cin >> w`, `StringTokenizer`, `split()`) is safe.
- Can the same word appear twice? **Yes,** and both copies are printed.

### Questions about the output

- What is on the first line? **The number of groups,** `g`.
- How many lines follow? **Exactly `g`,** 1 per group.
- Can a group have 1 word? **Yes.** It is printed as a line with that 1 word.
- What is dictionary order? **Letter by letter, and a prefix comes first:** `a` < `ab` < `b`. This is exactly how `std::string`, Java's `String.compareTo` and Python's `<` compare words of small letters.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's answer a few inputs by hand.

**Example 1:** Sample 1, `melon tar night kite lemon thing rat melon` → 4 groups: `kite`, `lemon melon melon`, `night thing`, `rat tar`.

**Why this example?** It has a group with a repeated word, a group of 1, and groups whose input order is not their output order: `tar` is the second card, but its group comes last, because after sorting it starts with `rat`. A solution that prints groups in the order it first meets them, or keeps the words inside a group in input order, fails here.

**Example 2:** `read dread dear adder dared` → 2 groups: `adder dared dread` and `dear read`.

**Why this example?** It is the counting trap. `dear` and `dread` have the same **set** of letters, {a, d, e, r}, so a key made from the set of letters puts all 5 words in 1 group. The right answer separates the 4-letter words from the 5-letter words, because the counts differ.

**Example 3:** `b a ab ba` → 3 groups: `a`, `ab ba`, `b`.

**Why this example?** It checks the order between groups when one first word is a prefix of another: `a` comes before `ab`, and `ab` comes before `b`. Every built-in string comparison already does this, but a hand-written comparison that looks at lengths first would print `a`, `b`, `ab` instead.

**Example 4:** `zoo ozo ooz zoo` → 1 group: `ooz ozo zoo zoo`.

**Why this example?** Every word is an anagram of every other, so the output has a single line, and the repeat `zoo` must appear twice.

Let's start from the first card of Example 1 and group by hand. To decide whether 2 words are anagrams, we write each word's letters in alphabetical order:

- `melon` → `elmno`. New shelf.
- `tar` → `art`. New shelf.
- `night` → `ghint`. New shelf.
- `kite` → `eikt`. New shelf.
- `lemon` → `elmno`. Same as `melon`: joins that shelf.
- `thing` → `ghint`. Joins `night`.
- `rat` → `art`. Joins `tar`.
- `melon` → `elmno`. Joins the `melon` shelf again, which now has 3 cards.

Then we sort each shelf: `lemon melon melon`, `art`'s shelf becomes `rat tar`, `ghint`'s becomes `night thing`, `kite` stays. And we sort the shelves by their first word: `kite` < `lemon` < `night` < `rat`.

Observations:

- **Sorting the letters gives a label that is equal exactly for anagrams.** If 2 words are anagrams, they have the same letters with the same counts, so their sorted copies are equal. If their sorted copies are equal, they have the same letters with the same counts. The label works both ways.
- **Equal labels can be found with a hash map.** Then each word finds its shelf in about O(length) time, no matter how many shelves exist.
- **The order of output is a separate sort.** It uses the words, not the labels: the shelf with label `art` is printed by its first word `rat`, and it comes after the shelf with label `elmno` (first word `lemon`), although `art` < `elmno`.
- **Repeats need no special care.** A list keeps everything we append to it.

**A wrong turn first.** "Anagrams use the same letters," so a natural first key is the set of letters: for `dear` the set {a, d, e, r}, written as the string `ader`. On Example 2 every word gets the key `ader`, so the output is 1 shelf with 5 cards. **But this gives the wrong answer!** `dread` has 2 `d`s and `dear` has 1, so they are not anagrams. **Lesson: an anagram key must keep the count of every letter. A sorted copy keeps counts; a set throws them away.**

**A second wrong turn.** Someone groups correctly with a hash map, then prints the map as it is: the groups in the order they were first seen and the words in input order. On Example 1 that prints `melon lemon melon`, then `tar rat`, then `night thing`, then `kite`. **But this gives the wrong answer!** The statement asks for both orders to be sorted. Even an ordered map (`std::map` in C++, `TreeMap` in Java) does not fix it on its own: it orders the shelves by their **key**, and `art` < `eikt` < `elmno` < `ghint` puts `rat tar` first, while the statement wants `kite` first. **Lesson: the key decides who goes together; it does not decide the printed order. Sort by what the statement says, the first word.**

### Brute force

The plain way follows the story: walk the cards one by one, and for each card look along the shelves already opened. Compare the card with the first card of each shelf; if they are anagrams, put it there; if no shelf matches, open a new one.

```
shelves = empty list
for each word w:
    for each shelf s in shelves:
        if w and s[0] are anagrams:   # compare letter counts or sorted copies
            add w to s; stop
    if no shelf took w: open a new shelf [w]
sort each shelf; sort shelves by first word; print
```

It is clearly correct: each word is compared with a representative of every existing group, and anagram-ness is transitive, so checking against the first card is enough.

How slow is it? The cost is the number of comparisons. When almost every word is its own shelf, word number `i` is compared with about `i` shelves, so the total is about `n² / 2`. With `n = 10^5` that is `5 · 10^9` comparisons. Even if each comparison stops at the first letter, that is far too many: our C++ version, which compares sorted keys, runs for more than 10 seconds on the largest tests against a 1 second limit. It is a fine checker for small inputs.

Where is the waste? Each word walks past thousands of shelves whose labels are different from its own. We already have a label that is equal exactly for anagrams. What we need is to **jump straight** to the shelf with that label, and that is what a hash map does.

### Optimal

**Step 1: the key.** For each word, make a copy and sort its letters. `melon` → `elmno`. Sorting a word of length `L` costs O(L log L), and with `L ≤ 100` that is tiny. (The lesson's other key, the 26 letter counts, works too; we look at it below.)

**Step 2: group.** Keep a hash map from key to a list of words. Append each word to the list of its key. A new key gets a new empty list automatically.

**Step 3: sort inside.** Sort each list. Repeats stay, because sorting never removes anything.

**Step 4: sort the groups.** Sort the lists by their first element. After step 3 the first element is the smallest word of the group. 2 different groups never have the same first word, because a word belongs to exactly 1 group, so this order has no ties.

**Step 5: print.** The number of lists, then each list joined with single spaces.

Let's walk Example 2, `read dread dear adder dared`:

| word | sorted key | list for that key after it |
|---|---|---|
| read | ader | read |
| dread | adder | dread |
| dear | ader | read dear |
| adder | adder | dread adder |
| dared | adder | dread adder dared |

Note that the sorted key of `dread` is `adder`, which is also a real word: keys are just labels, and it does not matter whether they mean anything. Sorting inside gives `dear read` and `adder dared dread`. The first words are `dear` and `adder`, and `adder` < `dear`, so the output is:

```
2
adder dared dread
dear read
```

That matches. The set-of-letters key would have given both `ader` and `adder` the same label `ader`; the sorted copy keeps the second `d` and keeps them apart.

**C++.**

```cpp
unordered_map<string, vector<string>> shelves;
for (const string& w : words) {
    string key = w;
    sort(key.begin(), key.end());
    shelves[key].push_back(w);
}
vector<vector<string>> groups;
for (auto& kv : shelves) {
    vector<string> g = move(kv.second);
    sort(g.begin(), g.end());
    groups.push_back(move(g));
}
sort(groups.begin(), groups.end(), [](const vector<string>& a, const vector<string>& b) { return a[0] < b[0]; });
```

In C++ a `string` is mutable, so `string key = w;` makes a copy and `sort` reorders the copy in place, leaving `w` untouched. `shelves[key]` creates an empty vector the first time a key is seen. The comparison in the last `sort` looks only at `a[0]` and `b[0]`, the first words, which is all the statement asks for.

**Java.**

```java
HashMap<String, List<String>> shelves = new HashMap<>();
for (String w : words) {
    char[] c = w.toCharArray();
    Arrays.sort(c);
    String key = new String(c);
    shelves.computeIfAbsent(key, k -> new ArrayList<>()).add(w);
}
List<List<String>> groups = new ArrayList<>(shelves.values());
for (List<String> g : groups) Collections.sort(g);
groups.sort((a, b) -> a.get(0).compareTo(b.get(0)));
```

In Java a `String` is immutable, so we copy it into a `char[]`, sort the array, and build a new `String` from it with `new String(c)`. Do not use `c.toString()`: on an array it gives something like `[C@1b6d3586`, a different text for every array, so no 2 words would ever share a key. `computeIfAbsent` creates the list on the first sight of a key.

**Why is it correct?** 2 words end up in the same list exactly when their sorted copies are equal, which happens exactly when they are anagrams. So the lists are exactly the shelves. Sorting each list puts its words in dictionary order with every copy kept, and sorting the lists by their first word gives the shelf order of the statement. Nothing else is printed.

**The 26-count key.** Instead of sorting the letters, count them: `melon` has counts e=1, l=1, m=1, n=1, o=1 and 0 for the rest. Turn the 26 counts into a string, for example `"0,0,0,0,1,0,..."` or with `Arrays.toString(count)` in Java. 2 words have the same count string exactly when they are anagrams. Building it costs O(L + 26) per word instead of O(L log L). For words of up to 100 letters the difference is small, and the sorted copy is shorter and easier to read, so we use it. For very long words, say 10^5 letters each, the count key would be the better choice. The one thing to watch with counts is the separator: without commas, the counts 1, 11 and 11, 1 would both become `111`, and 2 different words could share a key.

**Complexity boxes.** The brute force is O(n · g · L) in the worst case. Could sorting the whole list help? Yes: sorting all words **by their key** puts anagrams next to each other, and that is a fine O(S log n) alternative, which is what the C reference does. A hash map does the grouping in O(S) expected time, where S is the total length, and then the sorts cost O(S log n) for comparing strings. We cannot do better than reading all S letters, and the output must be sorted, so a sort is natural.

**What does a string key cost in a hash map?** Not O(1). To find `elmno` in the map, the map first computes a hash of all 5 letters, then compares the key with the keys stored in that bucket, letter by letter. So 1 lookup costs O(L) for a key of length L, and all n lookups together cost O(S). That is still linear in the input, which is why the hash map beats the shelf-by-shelf scan: the scan pays for every shelf, while the map pays only for the letters of the word in hand. It is worth saying this in an interview when someone asks "is a hash map lookup O(1)?": for string keys, it is O(length of the key).

## Writing The Solution

If the 2 jobs are clear, the code is short. Sanity checks first:

- Is the key the **sorted copy** of the word (or the 26 counts), not the set of letters?
- Is the original word appended to the list, not the key? Printing keys would print `elmno` instead of `melon`.
- Are repeats kept: a `vector` or `ArrayList` for each group, not a `set`?
- Is each list sorted before the groups are sorted, so that "first word" means the smallest word?
- Are the groups sorted by their first word, not by their key and not by first appearance?
- Is the number of groups printed first?
- Is the output built in 1 string and printed once?

**About reading.** The words are on 1 line, separated by spaces, and no word contains a space. So token reading is correct: `cin >> w` in C++, a `StringTokenizer` in Java, `split()` in Python and JavaScript. The line can be about 6 · 10^5 characters long; `BufferedReader.readLine` handles that without trouble, and `StringTokenizer` splits it in 1 pass.

**About output.** The output is about as large as the input, up to about 6 · 10^5 characters over up to 10^5 lines. C++ builds 1 `string` and prints it once; Java appends to a `StringBuilder`, and Python and JavaScript join a list. Printing each word with its own `cout` is fine in speed here, but building the line first makes the single spaces easy to get right: put a space **before** every word except the first, and there is never a trailing space.

**Test it against the brute force.** A small random test with words over 2 or 3 letters (like `aab`, `aba`, `abb`) is the best stress test here: such words collide often, so groups are big, and the set-of-letters bug shows up within a few tries. A test where every group's first word in input order is its largest word catches a forgotten inside sort, and a test with groups seen in reverse order catches a forgotten outside sort.

[[code-tabs]]

The C++, Java, Python and JavaScript versions follow the 5 steps above with a hash map. The C version has no built-in hash map, so it uses the other route: it builds the key of every word with a 26-count pass (writing the letters back out in order, which gives the sorted copy in O(L)), sorts the word indexes by (key, word) with `qsort`, so that each group is a run of neighbours already in order, and then sorts the runs by their first word. JavaScript's default `sort()` compares strings by UTF-16 code units, which for small letters is exactly dictionary order; we still pass a comparison so the intent is clear.

## Testing / Reflection

Let's run the Python reference on Sample 1. We watch each card get its key and join the list for that key, then each shelf printed after sorting.

[[visual:anagram-shelves-dry-run]]

The keys are `elmno`, `art`, `ghint`, `eikt`, `elmno`, `ghint`, `art`, `elmno`. The list for `elmno` grows to 3 cards. After sorting, the shelves are printed as `kite`, `lemon melon melon`, `night thing`, `rat tar`.

**Time complexity:** each word costs O(L log L) to sort its letters and O(L) to hash its key, so all keys together cost O(S log L), where S ≤ `5 · 10^5` is the total length. Sorting inside the groups and sorting the groups compares strings, which costs at most O(S log n) together. In all, O(S log n), a few million simple steps, against `5 · 10^9` comparisons for the brute force on 10^5 different words.

**Space complexity:** O(S) for the words, their keys and the lists.

Interesting observations:

- **A key turns "are these 2 related?" into "are these 2 labels equal?".** Equality of labels is what hash maps are built for. The same trick groups words by their letter shape, numbers by their digit sum, or points by their row.
- **A good key is equal exactly for related items, in both directions.** The set of letters is equal for all anagrams but also for non-anagrams (`dear`, `dread`), so it fails one direction.
- **The key and the printed order are different things.** Group by the key; sort by what the statement asks.
- **Sorting by key is a second way to group.** Equal keys become neighbours. It is slower by a log factor than hashing but needs no hash map, which is why the C version uses it.
- **Repeats come for free with lists.** Only a set would lose them.

How we tested it:

- The brute force, comparing each word with every shelf, checked every small test.
- Words over the letters a and b with the same set but different counts (`aab`, `abb`, `aabb`) catch the set-of-letters key.
- Groups whose input order and inside order are reversed catch printing in input order, and printing in key order.
- Tests with many copies of 1 word catch a set that drops repeats.
- Prefix words like `a`, `aa`, `ab`, `b` check the order between groups.
- 10^5 words of 5 random letters, almost all in different groups, catch the O(n · g) scan: it runs more than 10 times over the limit.
- 1 group of 10^5 words, and 10^5 copies of 1 word, check the largest single output line.

Common mistakes:

- A key from the set of letters, which merges `dear` and `dread`.
- `chars.toString()` in Java as the key, which gives a different key for every word.
- Storing each group in a `set` and losing repeats.
- Printing groups in input order, or in key order from a `map` / `TreeMap`.
- Sorting the groups before sorting inside them, so "first word" is the first word seen, not the smallest.
- A trailing space at the end of a line, or forgetting the count line.

Related problems in this chapter: `anagram-roll-call` (the same key, but counting matches for query words instead of printing groups), `most-said-word-in-speech` (another hash map keyed by a cleaned-up word) and `parcel-label-decoder` (another task where reading strings exactly is half the work).

Interview follow-ups:

- **What if the words can have capital letters and `Lemon` should match `melon`?** Lower-case each word before making its key, but print the original word.
- **What if the words are very long, 10^5 letters each, but few?** Use the 26-count key, O(L) per word, with a separator between counts.
- **What if you only need the number of groups?** Put the keys in a hash set and print its size. No sorting is needed.
- **What if you must print only the largest group?** Group as before, then pick the longest list; decide with the interviewer how to break ties (here, by first word would be natural).
- **What if the words arrive as a stream and the groups must be reported at any time?** Keep the hash map from key to a sorted container (`multiset` in C++, a `TreeMap` of counts in Java), so each insertion stays sorted.

**Revision card:** key = sorted copy of the word (or 26 counts with separators); hash map key → list; sort each list; sort lists by first word; print the count, then the lists; never a set-of-letters key, never a set that drops repeats, never the input or key order.

**Group by a key that is equal exactly for the things that belong together, and then order the groups by what the question asks, not by the key.**
