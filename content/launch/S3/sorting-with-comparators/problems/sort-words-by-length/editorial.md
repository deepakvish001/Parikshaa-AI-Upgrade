## Problem

**A teacher has `n` lowercase words. Print them from the shortest to the longest; words of the same length go in dictionary order.**

```
Input:
6
mango kiwi fig apple pear plum

Output:
fig kiwi pear plum apple mango
```

fig has 3 letters, so it is first. kiwi, pear and plum all have 4 letters, so the dictionary decides their order. apple and mango have 5 letters each, and apple comes before mango in the dictionary.

## Understand The Problem

Let's read slowly and ask questions before we write anything.

> **Note:** This is the first problem in the chapter with **2 keys**. The length is the main key. The word itself only breaks ties. Getting the order of the keys right is the whole problem.

Break the statement into parts:

- **Shorter words first.** The length decides first.
- **Equal lengths: dictionary order.** "ant" before "bee" before "zoo".
- **Every word is printed**, repeats too, on one line.

The shape of the solution:

```
list of words -> the same words, sorted by (length, word)
```

### Questions about the input

- How many words? **1 to 3 × 10^4.**
- How long? **1 to 15 lowercase letters**, so the dictionary order is the plain letter-by-letter order.
- Can a word repeat? **Yes.** Both copies are printed, next to each other.

### Questions about the output

- Is there only one right answer? **Yes.** 2 words that tie on both keys are the same word, so their order does not show.

## Coming Up With The Solution

Let's sort some lists by hand.

**Example 1:** mango kiwi fig apple pear plum → `fig kiwi pear plum apple mango`.

**Why this example?** It has a group of 3 words with 4 letters and a group of 2 words with 5 letters. In the input, mango comes before apple, so the tie-break must move it.

**Example 2:** zoo ant bee cat dog → `ant bee cat dog zoo`.

**Why this example?** Every word has 3 letters. The length decides nothing here; the dictionary order decides everything.

**Example 3:** zebra ox apple b ox → `b ox ox apple zebra`.

**Why this example?** In the dictionary, "apple" comes before "b". Here "b" must come first, because it is shorter. This shows that the length is checked first.

Observations:

- We compare 2 words in 2 stages: first their lengths, then, only if the lengths are equal, the words.
- This is exactly how a library sort with a custom comparator works.

### Brute force

Insertion sort with a small function `before(x, y)`: true if `x` is shorter, or if the lengths are equal and `x < y`.

```
for i from 1 to n - 1:
    j = i
    while j > 0 and before(w[j], w[j - 1]):
        swap w[j] and w[j - 1]
        j = j - 1
```

This is correct, but it can make about n²/2 swaps: more than 4 × 10^8 for 3 × 10^4 words.

### Optimal

Give the library sort the same `before` test as a comparator.

- **C++:** the lambda first checks `x.size() != y.size()` and returns `x.size() < y.size()`. Only if the sizes are equal does it return `x < y`, which compares strings in dictionary order. Why is it correct? Each stage is a strict "less than", and the second stage is used only when the first says "equal". So `x` never comes before itself, and if `x` comes before `y` and `y` before `z`, then `x` comes before `z`. That is what `sort` needs.
- **Java:** `(x, y) -> x.length() != y.length() ? Integer.compare(x.length(), y.length()) : x.compareTo(y)`. `Integer.compare` gives the sign for the lengths; `compareTo` gives the sign for the dictionary order. The same order can be written as `Comparator.comparingInt(String::length).thenComparing(Comparator.naturalOrder())`.
- **Python:** `key=lambda s: (len(s), s)`. Tuples compare part by part, so this is the same rule in one line.

```
sort w with "x before y when len(x) < len(y), or len(x) == len(y) and x < y"
print w
```

Now the tempting wrong turn. "The problem says sort by length, so I sort by length." The comparator becomes `return x.size() < y.size();` and nothing else. **But this gives the wrong answer!** For 2 words of the same length, this comparator says "neither comes first". `std::sort` is free to leave them in any order. On example 2 every word has 3 letters, so nothing is reordered at all, and the program printed `zoo ant bee cat dog`.

> **Note:** Even a **stable** sort by length only is wrong here. A stable sort keeps the input order inside a tie, and the input order is not the dictionary order. On example 1 it would print mango before apple.

The second wrong turn swaps the keys. A Java comparator that calls `x.compareTo(y)` first and checks the lengths only when the words are equal is just the dictionary order: 2 different words are never "equal", so the length is never used. On example 3 it printed `apple b ox ox zebra`: "apple" before "b", because "a" comes before "b".

> **Note:** With several keys, write them in the order of importance. The first key that differs decides, and later keys only break ties. Putting a tie-breaker first changes the whole answer.

A small point for JavaScript: `x.length - y.length` is safe as a comparator, because the lengths are tiny numbers. For the strings it uses `x < y ? -1 : x > y ? 1 : 0`, since you cannot subtract 2 strings.

## Writing The Solution

Sanity checks first:

- Is the length compared first?
- Do equal lengths fall back to the dictionary order?
- Are repeated words all printed?
- Is the output built in one string and printed once?

[[code-tabs]]

C++ sorts a `vector<string>` with the 2-stage lambda. Java reads tokens with `BufferedReader` and `StringTokenizer` into a `String[]` and sorts with `Integer.compare` on lengths and `compareTo` on ties. Python sorts with the tuple key. JavaScript joins the 2 stages with `||`: when the length difference is 0, the string comparison decides. C uses `qsort` with `strlen` and `strcmp`.

## Testing / Reflection

Let's run the code on the first sample. Watch fig come first, then the 3 words with 4 letters in dictionary order, then apple before mango.

[[visual:sort-words-dry-run]]

**Time complexity:** O(n log n) comparisons. Each comparison looks at up to 15 letters, so it is O(1) here. The brute force was O(n²).

**Space complexity:** O(n) for the words and the output.

Interesting observations:

- **A tie-breaker is part of the order.** Without it, the problem has no single answer for the sort to find.
- **Stability does not replace a tie-breaker.** It keeps the input order, which may not be the order asked for.
- **Tuples and `thenComparing` are the same idea.** Key 1, then key 2, then key 3.

Common mistakes:

- Comparing by length only.
- Comparing the words first and the lengths second.
- Writing `<=` instead of `<` in a C++ comparator, which breaks the strict order `sort` needs.

Related problems in this chapter: `stable-roll-call` (when the input order itself is the tie-breaker) and `custom-alphabet-order` (a dictionary order with a different alphabet).

Interview follow-ups:

- **What if longer words must come first, but ties stay in dictionary order?** Flip only the first stage: `x.size() > y.size()`, and keep `x < y` for ties.
- **What if the words have capital letters too?** Plain `<` puts every capital before every small letter. Compare lowercased copies if the case must not matter.

**Revision card:** 2 keys: C++ `if (x.size() != y.size()) return x.size() < y.size(); return x < y;`; Java `Integer.compare(lengths)`, then `compareTo` on ties; Python `key=(len(s), s)`. Length only leaves ties unordered (WA); word first ignores the length (WA).

**With several keys, the first key that differs decides.**
