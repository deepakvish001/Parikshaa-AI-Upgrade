## Problem

**Count how many times each different word appears in a text of `n` words. Print the words with their counts: the most frequent first, equal counts in dictionary order.**

```
Input:
10
the cat and the dog and the bird sat down

Output:
the 3
and 2
bird 1
cat 1
dog 1
down 1
sat 1
```

`the` appears 3 times and `and` appears 2 times, so they are on top. The other 5 words appear once each. They tie, so dictionary order decides: bird, cat, dog, down, sat.

## Understand The Problem

Let's not jump to code. There are 2 jobs here. First we must **count**: for each different word, how many times it appears. Then we must **order** the counts by a rule with 2 levels.

Break the statement into parts:

- **The answer has 1 line per different word, not per word.** A text of 10 words can give 7 lines.
- **Level 1 is the count, big first.**
- **Level 2 is the word, in dictionary order, small first.** It only matters for words with the same count.
- **The order of the text does not matter for the answer.** Only the counts and the words do. This is the key fact that makes the whole method work.

The shape of the solution, before we know it:

```
read n words -> count each different word -> sort the (word, count) pairs -> print
```

> **Note:** The usual tool for counting is a map from word to count, and the next chapter covers maps. Here we count with sorting alone, which is a classic trick and needs nothing beyond this chapter.

### Questions about the input

- How many words? **From 1 to 8 · 10^4.**
- What does a word look like? **1 to 10 lowercase letters.** No capitals and no punctuation, so 2 words are the same exactly when their letters match.
- How are the words split? **By spaces or line breaks.** Reading token by token handles both.

### Questions about the output

- How many lines? **The number of different words**, from 1 to `n`.
- Is the order unique? **Yes.** 2 different words are never equal in dictionary order, so the 2 levels decide every pair.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's count a few texts by hand.

**Example 1:** `the cat and the dog and the bird sat down` → `the 3`, `and 2`, then `bird cat dog down sat` with 1 each.

**Why this example?** It has 3 different counts and a large tie at count 1. The tie is broken by dictionary order, which is not the order of the text: `cat` comes before `bird` in the text, but `bird` comes first in the answer.

**Example 2:** `mango apple mango apple kiwi kiwi` → `apple 2`, `kiwi 2`, `mango 2`.

**Why this example?** Every word ties. Only the second level decides. The first word of the text, `mango`, ends up last. A solution that settles ties by first appearance prints `mango apple kiwi` and fails.

**Example 3:** `ab a abc a ab` → `a 2`, `ab 2`, `abc 1`.

**Why this example?** It tests dictionary order on words that are prefixes of each other. `a` comes before `ab`, because when one word is the start of another, the shorter one is smaller. Also, the 2 copies of `a` are not next to each other in the text.

What did we do by hand? We scanned the text and kept a tally for each word. A tally sheet is a map. Without a map, how else can we gather the copies of a word?

Observations:

- **Sorting puts equal items next to each other.** After sorting the words, all copies of `the` sit in 1 block, all copies of `and` in another.
- **The length of a block is the count.** Walk the sorted list, and each time the word changes, a block ends.
- After that, we have 1 pair per different word, and the problem becomes a 2-key sort of those pairs.

### Brute force

The plain way counts each different word by scanning the whole text.

```
distinct = the different words of the text
for each word w in distinct:
    count[w] = number of positions where the text has w
repeat until no pair is left:
    take the pair with the biggest count (the smallest word on a tie), print it, remove it
```

This is clearly correct: each count is computed by its definition, and the selection follows the rule.

But each count scans all `n` words. If all words are different, there are `n` counts to compute, so about n · n = 6.4 · 10^9 steps for n = 8 · 10^4. Far too slow, but a good checker on small texts.

### Optimal

**Step 1: sort the words.** Sorting strings puts them in dictionary order, and equal strings end up side by side. For Example 1 we get `and and bird cat dog down sat the the the`.

**Step 2: count the runs.** Walk the sorted list with 2 indices. `k` is the start of a run. Move `j` forward while `words[j] == words[k]`. Now the run is positions `k` to `j − 1`, and its length `j − k` is the count. Save the pair (word, count) and continue from `k = j`.

```
k = 0
while k < n:
    j = k
    while j < n and words[j] == words[k]: j += 1
    save (words[k], j - k)
    k = j
```

Every position is visited once by `j`, so this walk is O(n).

Let's walk it on Example 1. The sorted list has 10 words, positions 0 to 9: `and and bird cat dog down sat the the the`.

- k = 0: `and`. j moves to 2, where `bird` starts. The pair is (and, 2). Now k = 2.
- k = 2: `bird`. j moves to 3. The pair is (bird, 1). Then (cat, 1) from k = 3, (dog, 1) from k = 4, (down, 1) from k = 5 and (sat, 1) from k = 6.
- k = 7: `the`. j moves to 10, the end of the list. The pair is (the, 3). Now k = 10 and the loop stops.

7 pairs for 7 different words, and the counts add up to 2 + 1 + 1 + 1 + 1 + 1 + 3 = 10, the number of words. That sum is a handy self-check when you test by hand: the counts must always add up to `n`.

Notice that the pairs come out in dictionary order already, because the words were sorted. So the second sort only has to move pairs with bigger counts to the front. Pairs with the same count are already in the right relative order. That is why a stable sort by count alone would also work **here**, after the first sort. But that depends on a fact from far away in the code, and the next person to change the code may not see it. Writing the word as a real second level keeps the rule in 1 place.

**Step 3: sort the pairs with a comparator.** The rule is: the bigger count first; for the same count, the smaller word first.

**C++: a lambda on `pair<string, int>`.**

```cpp
sort(pairs.begin(), pairs.end(), [](const pair<string, int>& a, const pair<string, int>& b) {
    if (a.second != b.second) return a.second > b.second;   // more often first
    return a.first < b.first;                               // then dictionary order
});
```

The pairs are taken by `const` reference, so the strings are not copied for every comparison. The first line uses `>`, which puts the bigger count first. The second uses `<` on strings, which is dictionary order.

Why is this comparator correct? It is exactly the order of the pair (−count, word), compared field by field. That is a real order, so the sort can trust it. It is strict: for a pair compared with itself, the counts are equal and `a.first < a.first` is false. And 2 different pairs always have different words, so the comparator never calls 2 different pairs "equal". The result does not depend on stability.

Could we skip the comparator? Yes: store the pairs as `pair<int, string>` with the count negated, (−count, word), and call plain `sort`. A pair's built-in `<` compares the first field, then the second. Both ways are fine. The lambda reads closer to the statement.

**Java: a `record` and a comparator lambda.**

```java
record Pair(String word, int count) {}

pairs.sort((a, b) -> {
    if (a.count() != b.count()) return Integer.compare(b.count(), a.count());   // big first
    return a.word().compareTo(b.word());
});
```

`List.sort` takes a comparator, like `Arrays.sort`. `Integer.compare(b.count(), a.count())` has its 2 sides swapped, which puts the bigger count first. `String.compareTo` compares letter by letter, and when one word is the start of the other, the shorter one is smaller. That is exactly dictionary order.

Why is this comparator correct? It returns a negative number exactly when `a` must come first, a positive number exactly when `b` must come first, and 0 only for a pair compared with itself. `compare(a, b)` and `compare(b, a)` always have opposite signs, because both `Integer.compare` and `compareTo` behave that way.

Java can also build the same comparator as a chain:

```java
pairs.sort(Comparator.comparingInt(Pair::count).reversed().thenComparing(Pair::word));
```

Here `.reversed()` is right **before** `thenComparing`, so it reverses only the count. If you put `.reversed()` at the very end, it would also reverse the words, and ties would come out in reverse dictionary order.

**Python and JavaScript.** Python's `sorted` on strings gives dictionary order, and the key `(-count, word)` sorts the pairs. JavaScript's default `sort()` on strings compares UTF-16 code units, which is dictionary order for lowercase letters. For the pairs, the reference returns `b[1] - a[1]` (bigger count first), and on a tie compares the words with `<` and `>`.

Let's check the method on Example 3: `ab a abc a ab`. Sorted: `a a ab ab abc`. Runs: `a` at positions 0 to 1, count 2; `ab` at 2 to 3, count 2; `abc` at 4, count 1. The pairs are (a, 2), (ab, 2), (abc, 1). Sorted by the rule: a 2, ab 2, abc 1. Correct.

Now the tempting wrong turns. The first one is to count the runs **without sorting first**. It looks like the same loop, and it works on texts where equal words already stand together, like `x x x y y`. **But this gives the wrong answer!** In Example 3, the text `ab a abc a ab` has no 2 equal words side by side. The loop finds 5 runs of length 1 and prints 5 lines, `a 1`, `a 1`, `ab 1`, `ab 1`, `abc 1`, instead of 3. The sort is what makes the runs mean "all copies of a word".

The second wrong turn uses a map from an earlier language course, then sorts the entries by count only. In Python a `dict` keeps insertion order, and `sorted` is stable, so words with the same count stay in order of first appearance. On Example 2 that prints `mango 2`, `apple 2`, `kiwi 2`. The statement asked for dictionary order on ties. Stability gives you the input order, which is a different order. The second level must be written in the comparator.

> **Note:** A stable sort keeps the **input** order for ties. If a statement asks for a different tie order, such as dictionary order, put it in the comparator as a real level.

A third, smaller trap is the direction of the count. `a.second < b.second` puts the rarest words on top. The habit from the earlier problems helps: say the directions out loud before coding, "count descending, word ascending".

**Why is the whole method correct?** After step 1, all copies of a word are in 1 block, because sorting makes the list non-decreasing, and any word between 2 copies of `w` would have to be both at least `w` and at most `w`, so it is `w`. So the blocks are exactly the different words, and each block's length is that word's count. Step 3 then orders those pairs by the 2-level rule, which is a real order. The 3 steps together give exactly the list the statement asks for.

## Writing The Solution

If the plan is clear, the code is short. Sanity checks first:

- Are the words sorted **before** counting the runs?
- Does the run loop move `k` to `j`, so no word is counted twice?
- Does the pair comparator put the bigger count first (`>` in C++, swapped sides in Java)?
- Does it break ties by the word, in dictionary order?
- Do we print 1 line per different word, as "word count"?
- Is the input read fast, and the output built in one string and printed once?

[[code-tabs]]

The C++ and Java code match step by step: read and sort the words, the run loop with `k` and `j`, the pair sort, print. In Java the run loop compares words with `equals`, never `==`, because `==` compares references, not letters. In C++, `words[j] == words[k]` on `std::string` compares the letters, so it is correct. The C reference sorts a 2-D `char` array with `strcmp`, builds an array of structs and sorts it with a second compare function.

> **Note:** Sorting `n` strings costs O(n log n) comparisons, and each string comparison can look at up to 10 letters. With words of at most 10 letters, that is still small: about 1.3 · 10^6 comparisons for n = 8 · 10^4.

## Testing / Reflection

Let's run the code on 7 words: `chai paani chai doodh paani chai lassi`. We watch the runs being counted, the pair sort, and the output lines.

[[visual:frequency-dry-run]]

Sorted, the words are `chai chai chai doodh lassi paani paani`. The runs give (chai, 3), (doodh, 1), (lassi, 1) and (paani, 2). The pair sort puts chai first with 3, then paani with 2. doodh and lassi tie at 1, and doodh comes first in dictionary order. The output is chai 3, paani 2, doodh 1, lassi 1.

**Time complexity:** O(n log n) to sort the words, O(n) for the run walk, and O(d log d) to sort the `d` pairs, where `d ≤ n`. In all, O(n log n). For n = 8 · 10^4 that is about 1.3 · 10^6 string comparisons.

**Space complexity:** O(n) for the words, the pairs and the output.

Interesting observations:

- **Sorting groups equal items.** That turns counting into measuring the length of blocks, with no map.
- **2 sorts, 2 different jobs.** The first sort groups the words. The second sort orders the results.
- **Stability is not a tie rule.** It only keeps the input order. Any other tie order must be in the comparator.
- **The counts always add up to `n`.** It is a free check on any hand trace or debug print: if they do not, a run was split or counted twice.

How we tested it:

- The brute force, counting each word by a full scan, checked every small test.
- Texts where 2 to 4 words take turns catch counting runs without sorting.
- Texts where every word appears the same number of times, shuffled, catch ties by first appearance.
- Texts of prefixes like `ka`, `kab`, `kabi` check dictionary order on prefixes.
- 1 word repeated 8 · 10^4 times and 8 · 10^4 different words check the 2 extremes of the number of lines.

Common mistakes:

- Counting runs before sorting.
- Leaving ties to the input order or to stability.
- Putting the rarest word first by using `<` on the count.
- In Java, comparing strings with `==` in the run loop.
- Calling `.reversed()` at the end of a Java comparator chain.
- Printing only the words and forgetting the counts, or printing them in the wrong order, count first.

Related problems in this chapter: `team-stable-groups` (sorting to gather a group, then sorting again) and `kth-after-sort` (sort once, then read the answer by position).

Interview follow-ups:

- **What if you only need the top 10 words?** Count as before, then use `partial_sort` in C++ for the 10 best pairs, or a min-heap of size 10, in O(d log 10).
- **What if the text is too big to sort in memory?** Count with a hash map while streaming, or split the text into chunks, count each chunk, and merge the counts.
- **What if capital letters appear and `The` and `the` are the same word?** Lowercase every word before sorting.
- **What if ties must go by first appearance after all?** Sort (word, position) pairs instead of words. In each run, the first position is the word's first appearance. Use it as the second level instead of the word.
- **Is a map faster here?** A hash map counts in O(n) on average, and only the `d` different words need sorting. When `d` is much smaller than `n`, that is faster. The next chapter covers it.

**Revision card:** sort the words; each run of equal words gives (word, run length); sort the pairs by count high first, then word; O(n log n); never count runs before sorting, and never leave ties to stability.

**Sorting brings equal things together: count the runs, then sort the results by the rule the statement gives.**
