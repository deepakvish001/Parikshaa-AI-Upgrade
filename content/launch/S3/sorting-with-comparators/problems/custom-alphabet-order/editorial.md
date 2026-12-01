## Problem

**You get a new order of the 26 letters. Sort `n` words the way a dictionary in that new alphabet would, where a word that is the start of a longer word comes first. Print the words.**

```
Input:
hlabcdefgijkmnopqrstuvwxyz
5
hello
leaf
hat
apple
he

Output:
hat
he
hello
leaf
apple
```

In this alphabet `h` is the 1st letter, `l` the 2nd and `a` the 3rd. So the 3 words that start with `h` come first, then `leaf`, then `apple`. Among the `h` words, the 2nd letter decides: `a` comes before `e`, so `hat` is first. `he` is the start of `hello`, so `he` comes before `hello`.

## Understand The Problem

Sorting is one library call. The work is the **rule** for 2 words. Let's take the rule apart.

- **The alphabet is a ranking of letters.** The 1st letter of the given line has rank 0, the 2nd has rank 1, and so on up to rank 25. A letter with a smaller rank comes earlier.
- **Words are compared letter by letter.** Find the first place where the 2 words differ. The word whose letter there has the smaller rank comes first. Everything after that place does not matter.
- **A prefix comes first.** If one word runs out before any difference, it is the start of the other word, and the shorter word comes first. `he` before `hello`, in every alphabet.
- **Words can repeat.** 2 copies of the same word sit next to each other. They look the same, so the output is still unique.

The shape of the solution:

```
read the alphabet -> rank of each letter, once -> sort the words with a rank-based rule -> print
```

> **Note:** This is exactly how normal dictionary order works. The only change is which letter counts as "smaller". So the plan is: keep the dictionary rule, and replace the letter comparison.

### Questions about the input

- What is the first line? **A permutation of the 26 lowercase letters:** each letter appears exactly once.
- How many words? **From 1 to 2 · 10^4.**
- How long is a word? **From 1 to 20 lowercase letters.**
- Can words repeat? **Yes.**

### Questions about the output

- How many lines? **`n`**, 1 word per line, in the new dictionary order.
- Is the order unique? **Yes.** 2 different words always differ at some letter or in length, so the rule always decides.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's sort some small lists by hand.

**Example 1:** alphabet `hlabcdefgijkmnopqrstuvwxyz`, words `hello leaf hat apple he` → `hat he hello leaf apple`.

**Why this example?** The first letters already go against the normal alphabet: `h` before `l` before `a`. Inside the `h` group, the 2nd letter decides, by rank: `a` (rank 2) before `e` (rank 6). And `he` against `hello` needs the prefix rule. It uses every part of the rule.

**Example 2:** alphabet `zyxwvutsrqponmlkjihgfedcba`, words `abc b ab ba a` → `b ba a ab abc`.

**Why this example?** The alphabet is turned around, so `b` comes before `a`. But look at `a`, `ab` and `abc`: the shorter word still comes first. Turning the alphabet around does **not** turn the prefix rule around. A prefix is first in every alphabet, because it simply runs out first.

**Example 3:** alphabet `qwertyuiopasdfghjklzxcvbnm`, words `type query wet tree we` → `query we wet tree type`.

**Why this example?** This is the order of the letters on a keyboard. `q` comes first, then `w`, then `e`, `r` and `t`. `tree` and `type` share the first letter, and `r` (rank 3) comes before `y` (rank 5). `we` is a prefix of `wet`.

What did we do each time? We looked up the **place** of each letter in the new alphabet. Then we compared 2 words as in a normal dictionary, using those places instead of the normal letter order.

Observations:

- Looking up a letter's place by searching the alphabet line takes up to 26 steps. We will do it very often, so we should work out all 26 places **once**, before the sort.
- After that, comparing 2 words costs at most 20 letter steps.
- The rule is "lexicographic order", only on ranks instead of letters.

### Brute force

The plain way is selection sort, with a compare function that searches the alphabet line for every letter.

```
while words are left:
    best = the first word left
    for each word w left:
        if w goes before best:      # first different letter, by its place in the alphabet line
            best = w
    print best and remove it
```

It is clearly correct. But it needs about n · (n − 1) / 2 comparisons: for n = 2 · 10^4, about 2 · 10^8. Each one can look at 20 letters and search the alphabet line for 2 of them. Far too slow, but useful to check small tests.

### Optimal

**Step 1: a rank table.** We make an array `rank` of 26 numbers. For i from 0 to 25, the letter `alphabet[i]` gets `rank[alphabet[i] - 'a'] = i`. For Example 1: `rank['h'] = 0`, `rank['l'] = 1`, `rank['a'] = 2`, `rank['b'] = 3`, and so on. This costs 26 steps, once. Now "where does letter c stand?" is 1 array read.

**Step 2: sort with a comparator.** In C++ we give `sort` a lambda. It captures `rank` and walks both words:

```cpp
sort(words.begin(), words.end(), [&rank](const string& a, const string& b) {
    size_t m = min(a.size(), b.size());
    for (size_t i = 0; i < m; i++)
        if (a[i] != b[i]) return rank[a[i] - 'a'] < rank[b[i] - 'a'];
    return a.size() < b.size();
});
```

The loop stops at the first difference and decides by rank. If there is no difference in the first `m` letters, the shorter word is a prefix of the longer one, so the last line puts the shorter word first. For 2 equal words it returns `false` both ways, as `sort` needs. The `[&rank]` part means "use the `rank` array from outside, without copying it".

Let's walk the lambda by hand on 2 pairs from Example 1. For `hat` against `he`: at place 0 both have `h`, so the loop goes on. At place 1, `a` and `e` differ; `rank['a']` is 2 and `rank['e']` is 6, and 2 < 6, so the lambda returns `true`: `hat` goes first. For `hello` against `he`: `m` is 2, and both words have `h` and `e` in the first 2 places. The loop ends with no difference, so the last line compares the lengths, 5 < 2, which is false. `hello` does not go before `he`. Asked the other way, `he` against `hello`, the lengths give 2 < 5, which is true. So `he` goes first, as the prefix rule says.

**Why is this a strict weak ordering?** Replace every letter by its rank. Each word becomes a list of numbers, like `hat` → (0, 2, 19) in Example 1. Because every letter has its own rank, 2 different words always give 2 different lists. Our lambda is then exactly the normal dictionary order on these lists: first difference decides with `<`, and a shorter prefix comes first. That order is irreflexive (no list is before itself), transitive (if list A is before B and B before C, then A is before C), and only equal lists tie. So `sort` can trust it.

> **Note:** Do the expensive lookup once, outside the comparator. A comparator runs about 2 · n log n times, so any work inside it is repeated that often. Here `alphabet.find(c)` inside the lambda would multiply each letter step by up to 26.

**Java: the same rule as a `Comparator`.**

```java
Arrays.sort(words, (a, b) -> {
    int m = Math.min(a.length(), b.length());
    for (int i = 0; i < m; i++) {
        char x = a.charAt(i), y = b.charAt(i);
        if (x != y) return Integer.compare(rank[x - 'a'], rank[y - 'a']);
    }
    return Integer.compare(a.length(), b.length());
});
```

It returns a negative number when `a` goes first, a positive one when `b` goes first, and 0 for equal words. Here `rank[x - 'a'] - rank[y - 'a']` would be safe, because ranks are from 0 to 25. But `Integer.compare` is the habit that never breaks, so we use it. A lambda in Java can use `rank` because the array variable is never reassigned.

**A second way: translate each word once.** Map every letter to the normal letter with the same rank: the letter with rank 0 becomes `a`, rank 1 becomes `b`, and so on. In Example 1, `hat` becomes `act`, `he` becomes `ag`, `hello` becomes `agbbo`, `leaf` becomes `bgch`, and `apple` becomes `cppbg`. Now the normal string order on the new words is exactly the new dictionary order, prefix rule included. Sort pairs (translated word, original word), and print the originals. The Python and JavaScript references do this. In Python, `str.maketrans(alphabet, "abcdefghijklmnopqrstuvwxyz")` builds the map and `word.translate(table)` uses it. This is the "compute the key once" idea: the translation costs O(length) per word, once, and then each comparison is a plain string comparison.

**Why does the translation give the right order?** The translation sends a letter with rank r to the normal letter number r. So for any 2 letters x and y, "x comes before y in the new alphabet" is true exactly when "the translation of x comes before the translation of y in the normal alphabet". The translation also keeps every word's length. Now compare 2 words. They first differ at the same place before and after the translation, and at that place the 2 letters compare the same way in both worlds. If there is no difference, the shorter word is a prefix in both worlds. So every comparison gives the same answer, and the 2 sorted orders are the same.

**How much does the rank table save?** Without it, each letter comparison searches the alphabet line, up to 26 steps for each of the 2 letters. The sort does about 2 · 10^4 · 15 = 3 · 10^5 comparisons, each up to 20 letters. With the table that is about 6 · 10^6 letter steps; with the search it can be about 52 times as many, roughly 3 · 10^8. In C++ that might still pass, in Python it would not. Doing a lookup once, before the sort, is a habit worth keeping.

Let's check the rule on Example 3. The ranks are `q` 0, `w` 1, `e` 2, `r` 3, `t` 4, `y` 5. `query` starts with rank 0, so it is first. `we` and `wet` start with rank 1, and `we` is a prefix, so `we`, then `wet`. `tree` and `type` start with rank 4; at the 2nd letter, `r` has rank 3 and `y` has rank 5, so `tree` comes before `type`. The list is query, we, wet, tree, type. Correct.

Now the tempting wrong turns.

The first wrong turn is to compare only the first letters by rank. It feels like "that is what the new alphabet changes". **But this gives the wrong answer!** In Example 1 the 3 words `hello`, `hat` and `he` all start with `h`, and a first-letter rule calls them equal. Then they come out in whatever order the sort leaves them. One such run printed `hello hat he`. The new alphabet changes how **every** letter compares, not just the first.

The second wrong turn is in the prefix rule. When the loop finds no difference, it is easy to write the last line backwards and put the longer word first, maybe thinking "it has more letters, so it is bigger, so it goes first". In Example 2 that prints `ba b abc ab a`. The rule is the other way: a word that runs out first is smaller and goes first.

The third wrong turn is subtle: building the map in the wrong direction. The input says "the letter at place i is `alphabet[i]`". What the comparator needs is the opposite: "the place of letter c". If you translate each normal letter i into `alphabet[i]`, you use the line backwards. For the turned-around alphabet of Example 2, both directions happen to agree, because turning around twice gives back the start. For the alphabet of Example 1 they do not: that code prints `he hello hat apple leaf`.

> **Note:** A permutation and its inverse are easy to mix up. Write the direction in words before you code it: "rank[letter] = place". Then test on an alphabet that is not just a..z or z..a, because those 2 are their own inverses and hide the bug.

## Writing The Solution

Sanity checks first:

- Is the rank table filled as `rank[alphabet[i] - 'a'] = i`, and not the other way round?
- Is it built once, before the sort, and not searched inside the comparator?
- Does the comparator decide at the **first** different letter, by rank?
- When there is no difference, does the **shorter** word go first?
- For 2 equal words, does the C++ lambda return `false` and the Java comparator return 0?
- Is the output built in 1 string and printed once?

[[code-tabs]]

The C++ and Java solutions match: build the rank table, read the words, sort with a comparator that walks letters by rank, and print. The C solution keeps the ranks in a global array, so the `qsort` compare function can read them; it walks both words until one ends, and returns −1 or 1 at the first difference. The Python and JavaScript solutions translate each word once and sort by the translated word.

## Testing / Reflection

Let's run the Python reference on Example 1 and watch each word being translated, the sort, and the output.

[[visual:alphabet-dry-run]]

The 5 translated keys are `agbbo` for hello, `bgch` for leaf, `act` for hat, `cppbg` for apple and `ag` for he. Sorted in the normal way: `act`, `ag`, `agbbo`, `bgch`, `cppbg`. So the words come out as hat, he, hello, leaf, apple. `ag` before `agbbo` is the prefix rule at work.

**Time complexity:** O(26) for the rank table. The sort does O(n log n) comparisons, and each looks at up to L = 20 letters, so O(n log n · L), about 2 · 10^4 · 15 · 20 = 6 · 10^6 letter steps. The translation in the second way costs O(n · L) once.

**Space complexity:** O(n · L) for the words (and their translations, in the second way).

Interesting observations:

- **Only the letter comparison changes.** The dictionary rule, first difference decides and prefix first, stays the same in every alphabet.
- **A rank table turns a search into an array read.** Working it out once makes each letter comparison O(1).
- **Translating keys once is a general trick.** If a new order can be written as "map, then normal order", sort the mapped keys.

How we tested it:

- The brute force, a selection sort that searches the alphabet line for every letter, checked every small test.
- Tests where many words share the first 2 letters catch a first-letter-only rule.
- Tests where many words are prefixes of each other catch a backwards prefix rule.
- Random alphabets, not only a..z and z..a, catch a map built in the wrong direction.

Common mistakes:

- Comparing only the first letter.
- Putting the longer word first when one word is a prefix of the other.
- Building the map as `alphabet[letter]` instead of `rank[letter]`.
- Searching the alphabet line inside the comparator.
- Forgetting that 2 equal words must compare as "not before" both ways.

Related problems in this chapter: `largest-concatenation` (another comparator that works on strings) and `sort-words-by-length` (words ordered by a key other than the letters).

Interview follow-ups:

- **How do you check that a list of words is already sorted in the new alphabet?** Compare each pair of neighbours with the same comparator. If every word is "not after" the next, the list is sorted. That is O(n · L), no sort needed.
- **What if the alphabet is not given, but you get a sorted word list and must find a possible alphabet?** Each pair of neighbours gives 1 fact at its first different letter: "x comes before y". These facts form a graph on letters, and an order that obeys all of them is a topological sort of that graph, which a later chapter teaches.
- **What if capital and small letters must count as the same letter?** Lowercase each letter before you read its rank. If 2 words then tie, decide by a further rule, for example the original text.
- **What if words can be up to 10^5 letters long?** Translating each word once is then the safer way: the comparator stays a plain string comparison, and the library string comparison is fast.

**Revision card:** build `rank[letter] = place` once; sort with a comparator that decides at the first different letter by rank, and puts the shorter word first when one is a prefix; or translate each word once and sort the translations.

**Keep the dictionary rule, change only how 2 letters compare, and work out that change once before the sort.**
