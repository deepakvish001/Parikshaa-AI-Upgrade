## Problem

**Print every different non-empty subsequence of the word `s` in dictionary order, one per line, and then how many there are.**

```text
Input    Output
aba      a
         aa
         ab
         aba
         b
         ba
         6
```

The word `aba` has 3 letters, so there are `2^3 − 1 = 7` non-empty ways to keep some of them. Keeping only the first `a` and keeping only the last `a` both give `a`, so there are 6 different words. In dictionary order, `a` comes before `aa` (a word comes before the longer words that start with it), and `aba` comes before `b`.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Here three small questions decide the answer: "is the empty word included?" (**No.**), "if a word can be made twice, do we print it twice?" (**No.**), and "what does sorted mean for words of different lengths?" (**Letter by letter, so `a` < `ab` < `b`.**).

Let's break the statement into its **key parts**:

- A **subsequence** keeps some letters of `s` and deletes the rest, **without changing their order**. It is not a substring: the kept letters do not have to be next to each other.
- Each letter is **kept or deleted**, so there are `2^n` ways to choose, where `n = |s|`. That is the **pick-or-skip** tree of this chapter.
- The **empty word does not count**. This is important: the pick-or-skip tree always has one leaf where every letter is deleted.
- Different picks can make the **same word**. We print each word **once**.
- The words are printed in **dictionary order**, the normal string order of every language: compare letter by letter, and a prefix comes first.
- The last line is the **number of different words**.

Before any logic, let's write the shape of the function we will fill in:

```cpp
void collectSubsequences(const string& s, int i, string& cur, set<string>& found) {
    // base case: i == |s|: add cur to found if it is not empty
    // skip s[i]; then keep s[i] (push, call, pop)
}
```

We don't know every line yet. But we know the plan: build every word with the recursion, let a set remove the repeats, then print the set in order.

### Questions about the input

- Can `s` have one letter? **Yes.** Then the only word is that letter.
- How long is `s`? **At most 14**, so at most `2^14 = 16384` picks.
- Can letters repeat? **Yes.** That is where repeated words come from.
- Are there capital letters, digits or spaces? **No**, only `a` to `z`.

> **Note:** Small questions like "can letters repeat?" look silly, but they change the method. With all letters different, every pick is a different word and no set is needed. With repeats, a set is the whole difference between right and wrong.

### Questions about the output

- How many lines? **The number of different words, plus one.** At most `16383 + 1`.
- Can the answer be smaller than `2^n − 1`? **Yes**, whenever a letter repeats: `aaa` has only 3 different words, `a`, `aa` and `aaa`.
- How big is the output? At most 16383 words of at most 14 letters: about 240 KB.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
s = ab
picks: b, a, ab        (skip a first, then keep a)
sorted: a, ab, b
answer: a / ab / b / 3
```

**Why this example?** It is the smallest case with two letters, and it shows dictionary order at once: `ab` comes **between** `a` and `b`, not after both. A program that sorts short words first prints `a, b, ab` and is wrong.

```text
s = aba
picks (skip first):  a (pos 2), b, ba, a (pos 0), aa, ab, aba
different words:     a, b, ba, aa, ab, aba          6 words
sorted:              a, aa, ab, aba, b, ba
```

**Why this example?** It is the first sample. It has a repeated letter, so one word, `a`, is made twice. It also mixes lengths, so the sort is tested properly.

```text
s = noon
picks: 15
made twice: n, o, no, on, non
different words: 15 - 5 = 10
sorted: n, nn, no, non, noo, noon, o, on, oo, oon
```

**Why this example?** It is the second sample. Five words can each be made in two ways, so a third of the picks are repeats. Counting picks would give 15; the right answer is 10.

We will use `aba` for the hand run and the dry run: 8 leaves are few enough to follow, and it has a repeat.

Some observations:

- Every subsequence comes from at least one pick of positions, so listing all `2^n` picks finds every word.
- Two different picks give the same word only when letters repeat.
- The empty pick is exactly one leaf: the one that skips every letter.
- Sorting strings with the language's normal comparison gives dictionary order. We do not have to write a comparison ourselves; we only have to **not** write a wrong one.

### Brute force

Every pick of positions is a mask from `1` to `2^n − 1` (mask `0` is the empty pick). For each mask, keep the letters of the set bits in index order, and put the word in a set.

Let's run it by hand on `aba`, from `m = 1` (bit 0 is position 0):

```text
m = 1 = 001   positions 0       a      set {a}
m = 2 = 010   position 1        b      set {a, b}
m = 3 = 011   positions 0, 1    ab     set {a, ab, b}
m = 4 = 100   position 2        a      already there
m = 5 = 101   positions 0, 2    aa     set {a, aa, ab, b}
m = 6 = 110   positions 1, 2    ba     set {a, aa, ab, b, ba}
m = 7 = 111   positions 0, 1, 2 aba    set {a, aa, ab, aba, b, ba}
sorted: a, aa, ab, aba, b, ba     6
```

```python
words = set()
for m in range(1, 1 << n):
    words.add("".join(s[i] for i in range(n) if m >> i & 1))
```

This is our `brute.py`. It is correct and fast enough for `n ≤ 14`. The recursion below does the same work, but it is the shape you will grow in the next problems: there, instead of removing repeats at the end with a set, you will skip them **while** you build, by sorting first and skipping equal letters at the same level.

### Optimal

Let's use the **leap of faith** from the last chapter. We make one promise:

> `collectSubsequences(i, cur)` adds to `found` every non-empty word that starts with the letters in `cur` and continues with some of the letters `s[i..n−1]`.

With that promise:

- **Base case:** `i == n`. Every letter is decided. If `cur` is not empty, add it to `found`. Return.
- **Recursive case:** skip `s[i]`: call for `i + 1`. Keep `s[i]`: push it onto `cur`, call for `i + 1`, and **pop** it again.

```python
def collect_subsequences(s, i, cur, found):
    if i == len(s):
        if cur:
            found.add("".join(cur))
        return
    collect_subsequences(s, i + 1, cur, found)
    cur.append(s[i])
    collect_subsequences(s, i + 1, cur, found)
    cur.pop()
```

Then main sorts and prints:

```python
order = sorted(found)
print("\n".join(order))
print(len(order))
```

Here the order of the two calls does **not** matter, because we sort at the end. Compare that with the first problem of this chapter, where the order of the calls was the order of the output.

Why may we trust the smaller calls? A call at `i` has `n − i` letters left, and both calls below it have one fewer. At `i == n` the base case is surely right: `cur` is one finished word. If the promise holds for `i + 1`, the two calls cover the words without `s[i]` and the words with `s[i]`, and every word that continues from `cur` is in one of those two groups. That is induction.

#### The recursion tree for aba

Each node is a call `f(i, cur)`. The left child skips `s[i]`, the right child keeps it.

```text
                               f(0, "")
                skip a /                    \ keep a
             f(1, "")                        f(1, "a")
       skip b /      \ keep b         skip b /      \ keep b
      f(2, "")      f(2, "b")        f(2, "a")      f(2, "ab")
     /      \       /      \         /      \        /      \
  f(3,"")  f(3,"a") f(3,"b") f(3,"ba") f(3,"a") f(3,"aa") f(3,"ab") f(3,"aba")
  empty    add a   add b   add ba   a again  add aa   add ab   add aba
```

The leaves, left to right, are the 8 picks: one empty, seven words, and `a` appears twice. The tree has `2^3 = 8` leaves and `2^4 − 1 = 15` calls, and it is 4 calls deep.

#### The stack frames, step by step

```text
f(0, cur="")          skip a: call f(1)
  f(1, cur="")          skip b: call f(2)
    f(2, cur="")          skip a: call f(3)
      f(3, "")              leaf: empty, add nothing
    f(2)                  keep a: push, cur="a", call f(3)
      f(3, "a")             leaf: add "a", found has 1
    f(2)                  pop, cur=""; return
  f(1)                  keep b: push, cur="b", call f(2)
    f(2, cur="b")         skip a: f(3, "b") adds "b" (2); keep a: f(3, "ba") adds "ba" (3); pop
  f(1)                  pop, cur=""; return
f(0)                  keep a: push, cur="a", call f(1)
  f(1, cur="a")         skip b: f(2, "a"): f(3, "a") is already in found (3); f(3, "aa") adds (4)
  f(1)                  keep b: cur="ab": f(3, "ab") adds (5); f(3, "aba") adds (6); pop
f(0)                  pop, cur=""; return
main                  sorted: a, aa, ab, aba, b, ba; prints 6
```

At most 4 frames are on the stack, and `cur` is back to empty when the top call returns: every push has its pop.

#### Checking noon with the promise

Let's trust the two calls on the second sample instead of following them. The top call splits on the first letter, `n`.

- The **skip** side makes the words of `oon` alone: `o`, `oo`, `oon`, `on` and `n`. That is 5 different words (`o` and `on` can each be made twice inside `oon`, but the set keeps one).
- The **keep** side makes `n` followed by any word of `oon`, or by nothing: `n`, `no`, `noo`, `noon`, `non` and `nn`. That is 6 words.

The two sides together have `5 + 6 = 11` words, but `n` is on **both** sides: once as the last letter alone, once as the first letter alone. So the set ends with `11 − 1 = 10` words, the expected answer. This shows something important: repeats do not only happen inside one branch. The same word can come from the skip side and from the keep side, so the set must be **shared by the whole search**, not made fresh in each call.

#### Dictionary order, checked by hand

The rule is the one a dictionary uses. Compare the first letters; if they differ, the smaller letter wins. If they are equal, move on to the next letter. If one word runs out first, the shorter word wins.

```text
a   vs aa    a = a, then a has no letter left       a comes first
aa  vs ab    a = a, then a < b                      aa comes first
ab  vs aba   a = a, b = b, then ab runs out          ab comes first
aba vs b     a < b at the first letter              aba comes first
b   vs ba    b = b, then b runs out                  b comes first
```

That is exactly the order of the first sample: `a, aa, ab, aba, b, ba`. Notice the long word `aba` sits before the short word `b`: length decides only when one word is the start of the other.

#### A wrong turn worth seeing

The first wrong turn is to collect the words in a **list**. For `abc` with all letters different it is perfect, and it passes every test without repeated letters. On `aba` it prints `a` twice and the count 7. **Lesson: when a problem says "different", ask yourself which two inputs could make the same thing, and remove repeats with a set or by skipping.**

The second wrong turn is to forget the empty leaf. If the base case adds `cur` without checking it, the set gets the empty string. Most languages sort it first, so the output starts with a **blank line**, and the count is one too big. It is easy to miss by eye, because a blank line is invisible. **Lesson: the pick-or-skip tree always has the empty leaf. Decide on purpose whether it belongs in the answer.**

The third wrong turn is the sort. Many people think "sorted" means "shorter first" and write a comparator by length, then by letters:

```java
order.sort((x, y) -> x.length() != y.length() ? x.length() - y.length() : x.compareTo(y));
```

For `ab` that prints `a, b, ab`. Dictionary order is `a, ab, b`: compare the first letters; they are equal (`a` and `a`), so compare the next; `a` has no next letter, so it is smaller. **Lesson: do not write a comparator you do not need. The default string order is dictionary order.**

#### Removing repeats without a set

C has no built-in set, and sometimes you do not want one. There is a second way, and it uses an idea from the sorting chapters: **after sorting, equal items sit next to each other**. So collect every word, repeats included, in one array of at most `2^n − 1` words. Sort it with `strcmp`. Then walk through it once and print a word only if it is different from the word just before it. For `aba` the sorted array is `a, a, aa, ab, aba, b, ba`; the second `a` equals the one before it and is skipped, so 6 words are printed. This costs the same `O(2^n · n log(2^n))` as the set, and it is exactly what our C reference does.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is the base case `i == |s|`? Yes.
- Is the empty word left out? Yes: `if cur` / `if (!cur.empty())` / `if (cur.length() > 0)`.
- Is `found` a set, so each word is kept once? Yes. In C++ `set<string>` and in Java `TreeSet<String>` are already sorted. In Python and JavaScript we sort the set at the end. In C we collect every pick, sort with `strcmp`, and print a word only when it differs from the one before.
- Does Java add `cur.toString()`, a new string, and not the `StringBuilder` itself? Yes: the builder keeps changing, so adding it would store one object that changes under us.
- Is there one pop for every push? Yes.
- Is the count the number of **different** words? Yes: the size of the set.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, `aba`. The frames show each non-empty leaf adding its word, the second `a` leaving the set at 3 words, and the final sorted list.

[[visual:subseq-dry-run]]

### What is the time complexity?

The tree has `2^(n+1) − 1` calls. Each leaf builds a word of up to `n` letters and adds it to a set; with a tree set that costs `O(n log(2^n)) = O(n^2)` for the comparisons, with a hash set `O(n)`. Sorting at most `2^n` words costs `O(2^n · n · log(2^n))` letter comparisons. So the time complexity is about `O(2^n · n^2)`. For `n = 14` that is about 16384 words of 14 letters with 14 levels of comparisons: a few million steps, instant. The output itself can be `2^n − 1` words, so nothing can be much faster.

### What is the space complexity?

The stack is `n + 1` frames and `cur` is at most `n` letters: `O(n)`. The set holds up to `2^n − 1` words of up to `n` letters: `O(2^n · n)`, the same size as the output.

### Interesting observations

- When all letters are different, the answer is exactly `2^n − 1`. When all letters are equal, it is exactly `n`.
- Repeats come only from repeated letters. Two picks give the same word when they keep the same letters at different positions.
- Every word starting with `a` comes before every word starting with `b`. Inside the `a` group, the word `a` alone comes first.
- Sorting at the end makes the order of the two recursive calls unimportant. In the first problem of this chapter it was the whole answer.
- A tree set (`set<string>`, `TreeSet<String>`) keeps its words sorted all the time, so it does the removing of repeats and the sorting in one structure. A hash set (`set` in Python, `Set` in JavaScript, `HashSet` in Java) only removes repeats, so you still sort.

### Common mistakes

- A list instead of a set: repeated words.
- Adding the empty word: a blank first line and a count one too big.
- Sorting by length first.
- In Java, adding the `StringBuilder` instead of `cur.toString()`.
- Counting the picks (`2^n − 1`) instead of the different words.
- Confusing subsequence with substring: `aa` is a subsequence of `aba` but not a substring.

### Edge cases our tests check

One letter, two equal letters (`aa`), two letters in falling order (`ba`), 14 equal letters (only 14 words), 14 different letters (16383 words, the longest output), 14 different letters in falling order, palindromes, long runs of one letter (`mississippi`, `zzza`), and random words over 2, 3 and 5 letters with many repeats.

### Interview follow-ups

- "Only count the different subsequences, `n` up to 10^5." Listing is impossible. There is a known counting method that handles repeats by remembering the last position of each letter; it uses dynamic programming, a later stage.
- "Skip the repeats while building, without a set." Make the choice "which letter comes next" at each level, and at one level never use the same letter twice. That is the duplicates-skip idea of this chapter.
- "Print only the subsequences that are palindromes." Check each word at the leaf before adding it.
- "Print the different subsequences of length exactly `k`." Add a check `len(cur) == k` at the leaf, or better, stop a branch as soon as `cur` is longer than `k`, or too short to reach `k` with the letters left: that is pruning.
- "Give the `k`-th word in dictionary order without listing them all." Count how many words start with each letter and walk down; again a counting problem for later.

**Reflection links a new idea to an old one: the pick-or-skip tree of this chapter makes every subset of positions, and when letters repeat, different subsets spell the same word, so "different" means removing repeats, first with a set at the end, and later in this chapter by skipping them while we build.**
