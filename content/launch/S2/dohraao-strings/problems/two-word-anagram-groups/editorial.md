## Problem

**We get `n` lowercase words. Count the pairs `i < j` whose words are anagrams: the same letters, each the same number of times. Equal words count as a pair; a word never pairs with itself.**

```text
Input     Output
5         2
dil
lid
nadi
dina
din
```

`dil` and `lid` are one pair. `nadi` and `dina` are another. `din` has an `n` where `dil` has an `l`, so it pairs with nobody.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** This is a revision problem, so the statement does not name the tool. The phrase "every letter exactly as many times" is the clue: it is about **counting letters**, and the strings module had a tool for exactly that.

Let's break the statement into its **key parts**:

- We get `n` **words**, one per line, only **lowercase** letters.
- Two words are a jodi when they are **anagrams**: for every letter `a` to `z`, both words have the **same count** of it.
- We count **pairs** of chits. A pair is two **different** chits, and the order does not matter: `(1, 2)` and `(2, 1)` are one pair.
- **Equal words** are anagrams too, so two chits that both say `dil` are a pair.

The answer is one number. Let's write the shape of the program first:

```cpp
array<int, 26> letterCounts(const string& w) {
    // 26 boxes, one per letter, filled from w
}

long long countAnagramPairs(const vector<string>& words) {
    // for every pair i < j: are the words anagrams? if yes, pairs++
    return 0;
}
```

We do not know the bodies yet. But we know the two jobs: describe one word, and compare two descriptions.

### Questions about the words

- Can a word have capital letters or digits? **No**. Only `a` to `z`, so `c − 'a'` is always a box from `0` to `25`.
- How long can a word be? **1 to 20 letters**.
- Can two words be equal? **Yes**, and they count as a pair.
- Can words of different lengths be anagrams? **No**. Equal counts for every letter means equal total length.

### Questions about the count

- How many words? **Up to 2000**.
- How big can the answer be? If all 2000 words are anagrams of each other, every pair counts: `2000 · 1999 / 2 = 1999000`. That fits in an `int`, but we use `long long` / `long` to keep the habit safe.
- Can the answer be `0`? **Yes**, when no two words match.

> **Note:** "How many pairs at most?" is a question worth asking in every pair-counting problem. The answer `n · (n − 1) / 2` tells you both the type you need and how many comparisons a simple double loop makes.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
dil  lid           ->  1
```

**Why this example?** It is the smallest real pair: three letters, the same three, in a different order.

```text
ad  bc  da         ->  1
```

**Why this example?** `ad` and `bc` have the same length, and if we give each letter its position (`a = 0`, `b = 1`, ...), both add up to `3`. They still are not anagrams: `ad` has an `a` and `bc` has none. Only `ad` and `da` pair. This example breaks every "shortcut" that looks at a total instead of each letter.

```text
aa  aa  aa         ->  3
```

**Why this example?** Three equal words. Chits 1–2, 1–3 and 2–3 are three pairs. If we also counted chit 1 with itself, or counted 2–1 after 1–2, we would get a different number. This example checks how we count, not how we compare.

```text
abc  xyz           ->  0
```

**Why this example?** There is no pair at all. The program must still print a line with `0`, not an empty line. It also shows that two words of the same length may share no letter at all.

We will use the first sample for our hand run. It has two pairs, one word that matches nobody, and words of two lengths.

Some observations:

- Whether two words are anagrams depends only on **how many of each letter** they have. The order of the letters does not matter at all.
- So a word can be described by **26 numbers**: the count of `a`, of `b`, ..., of `z`. Two words are anagrams exactly when their 26 numbers are equal, position by position.
- The pairs are all `(i, j)` with `i < j`. A double loop with `j` starting at `i + 1` visits each pair exactly once.
- With `n = 2000` there are about `2·10^6` pairs. That is a small number for a computer, as long as each pair is cheap.

### Brute force

The most direct idea: for each pair `i < j`, check from scratch whether the two words are anagrams. First compare the lengths. If they are equal, then for each letter `a` to `z`, count it in both words and compare.

```python
for i in range(n):
    for j in range(i + 1, n):
        a, b = words[i], words[j]
        if len(a) != len(b):
            continue
        same = True
        for ch in "abcdefghijklmnopqrstuvwxyz":
            if a.count(ch) != b.count(ch):
                same = False
                break
        if same:
            pairs += 1
```

Let's run it by hand on the first sample, starting from `i = 0`:

- `i = 0` (`dil`) and `j = 1` (`lid`): lengths `3` and `3`. Letter by letter: `d` is 1 and 1, `i` is 1 and 1, `l` is 1 and 1, every other letter is 0 and 0. Anagrams. `pairs = 1`.
- `i = 0` and `j = 2` (`nadi`): lengths `3` and `4`. Not anagrams.
- `i = 0` and `j = 3` (`dina`): lengths differ again.
- `i = 0` and `j = 4` (`din`): lengths `3` and `3`. `d` is 1 and 1, `i` is 1 and 1, but `l` is 1 and 0. Not anagrams.
- `i = 1` (`lid`) gives the same answers as `dil`: no new pair.
- `i = 2` (`nadi`) and `j = 3` (`dina`): lengths `4` and `4`, every letter count equal. `pairs = 2`.
- `i = 2` with `j = 4`, and `i = 3` with `j = 4`: lengths differ.

The answer is `2`. The brute force is correct.

How much work is it? There are about `n² / 2 = 2·10^6` pairs. For one pair, `a.count(ch)` walks the whole word, and we do it for up to 26 letters and both words: up to `26 · 2 · 20 = 1040` steps. In total that is about `2·10^9` steps in the worst case, when many words have equal lengths. That is far too slow.

Where is the waste? Look at the word `dil`. We count its letters again for **every** pair it is in: almost 2000 times. But the letters of `dil` never change. We are recomputing the same 26 numbers again and again.

### Optimal

So let's compute the 26 numbers of each word **once**, keep them, and only **compare** them for each pair. The 26 numbers are the word's **signature**. This is the 26-box count array from the anagram lesson:

```python
def letter_counts(w):
    count = [0] * 26
    for c in w:
        count[ord(c) - ord("a")] += 1
    return count
```

Then the counting is a plain double loop over the signatures:

```python
sigs = [letter_counts(w) for w in words]
pairs = 0
for i in range(n):
    for j in range(i + 1, n):
        if sigs[i] == sigs[j]:
            pairs += 1
```

In Python, `sigs[i] == sigs[j]` compares two lists box by box. In C++, two `array<int, 26>` compare with `==` the same way. In Java we use `Arrays.equals(sigs[i], sigs[j])`, because `==` on two arrays only asks "is this the same array object?".

Let's run it by hand on the first sample. First the signatures, starting from word 0. We write only the boxes that are not zero:

- Word 0, `dil`: `d:1 i:1 l:1`.
- Word 1, `lid`: `d:1 i:1 l:1`.
- Word 2, `nadi`: `a:1 d:1 i:1 n:1`.
- Word 3, `dina`: `a:1 d:1 i:1 n:1`.
- Word 4, `din`: `d:1 i:1 n:1`.

Now the pairs. `sigs[0] == sigs[1]`: yes, `pairs = 1`. `sigs[0]` against `sigs[2]`, `sigs[3]`, `sigs[4]`: no, they differ in some box. `sigs[1]` against the rest: no. `sigs[2] == sigs[3]`: yes, `pairs = 2`. `sigs[2]` and `sigs[3]` against `sigs[4]`: no, box `a` is 1 against 0. The answer is `2`, the same as the brute force.

How much work is it now? Making the signatures is one walk over each word: at most `20 · n = 4·10^4` steps. Comparing is `n² / 2` pairs times at most 26 boxes: about `5·10^7` simple steps, and most comparisons stop at the first box that differs. That runs well within the time limit.

How do we know `5·10^7` is fine before we run it? A rough rule: a simple C++ or Java loop does about `10^8` easy steps per second, and Python about `10^7`. Python's `==` on two lists runs inside the interpreter's own fast code, so one comparison costs about one Python step, not 26. That gives about `2·10^6` Python steps for the pair loop: a fraction of a second. The brute force, at `2·10^9` steps, would need many seconds even in C++. Doing this estimate before writing code tells you whether a double loop over pairs is allowed. Here it is, because `n` is only `2000`. If `n` were `10^5`, there would be `5·10^9` pairs, and no comparison could be cheap enough: we would need the follow-up idea at the end of this editorial.

> **Note:** This is the same trade as in many array problems: spend a little memory (26 numbers per word, `52000` numbers in all) to stop doing the same work again. When the same value is computed inside a loop again and again, ask whether it can be computed once before the loop.

A wrong turn worth seeing: to save memory, some people describe a word by just two numbers, its length and the sum of its letters (`a = 0`, `b = 1`, ...). It feels clever, and it passes `dil` / `lid`. But `ad` and `bc` both have length `2` and sum `3`. So do `aad` and `abc`. Two numbers cannot hold the information of 26. **Lesson: a shortcut that squeezes many numbers into fewer can make different things look equal. Before you trust it, try to build two different inputs with the same shortcut value.**

A second wrong turn is in the counting, not the comparing. If the inner loop is `for j in range(n)` with only `j != i`, every pair is counted twice: once as `(i, j)` and once as `(j, i)`. If it is `for j in range(i, n)`, every word is also paired with itself, which adds `n`. **Lesson: for unordered pairs, start the inner loop at `i + 1`. Then each pair is seen exactly once, with the smaller index first.**

Three small issues are left before we write code:

1. **Resetting the boxes.** If one `count` array is reused for every word, the counts of the previous word stay inside it. A fresh array of zeros for each word avoids this.
2. **Comparing arrays in Java.** `sigs[i] == sigs[j]` compiles, but it compares references, so it is false for two different arrays even when every box is equal. `Arrays.equals` compares the boxes.
3. **The type of the answer.** At most `1999000` pairs fits in an `int`. We still use `long long` / `long`, because the same code with a bigger `n` would overflow.

Let's recap what we found:

1. Anagrams depend only on the letter counts, so a word becomes 26 numbers.
2. The 26 numbers of a word never change, so we compute them once, before the pair loop.
3. Each unordered pair is visited once with `j` from `i + 1`.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is every box reset to `0` for each new word? Yes: each call to `letterCounts` makes a fresh array.
- Is the box index `c − 'a'`, from `0` to `25`? Yes, and only lowercase letters come in.
- Does the inner loop start at `i + 1`? Yes.
- Do we compare arrays by value: `==` for C++ `array`, `Arrays.equals` in Java? Yes.
- Is the answer a `long long` / `long`? Yes, even though `1999000` fits in an `int`.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample: each signature as it is made, and each pair that matches.

[[visual:two-word-anagram-groups-dry-run]]

### What is the time complexity?

Building the signatures is `O(n · L)`, with `L ≤ 20` letters per word. Comparing is `O(n² · 26)` for the `n · (n − 1) / 2` pairs. So the time complexity is `O(n · L + 26 · n²)`. With `n = 2000` that is about `5·10^7` box checks at most. The brute force was `O(n² · 26 · L)`, about 20 to 40 times more.

### What is the space complexity?

`O(26 · n)` for the signatures, plus the words themselves.

### Interesting observations

- The brute force and the optimal compare the same pairs. The only change is **where** the counting happens: inside the pair loop, or once before it.
- Two words with different lengths always differ in some box, so we do not need a separate length check: the signature already holds the length.
- A signature is a way to turn "these two things look different but are the same" into "these two lists are equal". You will use that idea again and again.
- The estimate `n² / 2 · 26` before coding told us the double loop is safe. Make that estimate a habit for every pair loop.

### Common mistakes

- Comparing only the length and the letter sum, which calls `ad` and `bc` anagrams.
- Starting the inner loop at `0`, which counts each pair twice.
- Starting the inner loop at `i`, which pairs a word with itself.
- In Java, comparing two arrays with `==`, which is always false for two different arrays.
- Recounting the letters of both words inside the pair loop, which is far slower.

### How the tests catch each wrong idea

- The length-and-sum shortcut fails on the second sample and on the tests built from shifted letters, where words like `ad` and `bc` appear together.
- Counting both orders doubles every answer that is not `0`, so it fails on almost every test.
- Pairing a word with itself adds `n`, so it fails even on a single word: the answer `0` becomes `1`.

### Edge cases our tests check

A single word (answer `0`), two equal words, 2000 copies of the same 20-letter word (the biggest answer, `1999000`), many words that share length and letter sum but are not anagrams, groups of shuffled words, words from only the letters `a`, `b` and `c`, and 2000 words where no two are anagrams.

### Interview follow-ups

- "Can you avoid comparing every pair?" Yes. If equal signatures are put next to each other, a group of `g` equal words gives `g · (g − 1) / 2` pairs at once. Putting them next to each other needs **sorting** (stage S3) or a **hash map** (a later stage), and then the time is about `O(n log n)` or `O(n)`.
- "What if the words could have capital letters, and `Dil` and `lid` should match?" Lowercase each letter before you put it in a box. Ask first whether case should matter.
- "What if you had to list the groups, not count the pairs?" Walk the words, and give each word the group of the first earlier word with the same signature.

**Reflection links a new idea to an old one: the 26-box count from the anagram check now becomes a signature that we build once and compare many times.**
