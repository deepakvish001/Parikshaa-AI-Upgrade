## Problem

**Two words of small letters. Delete as few letters as possible, from either word or both, so that what is left of the two words are anagrams. Print how many letters you deleted. Write `lettersToDelete(a, b)`.**

```text
Input        Output
3            2
chai chat    4
pen paper    0
abc abc
```

`chai` and `chat` share `c`, `h` and `a`. The `i` of `chai` and the `t` of `chat` have no partner, so both go: 2 deletions, and both words become `cha`. For `pen` and `paper`, the `n` of `pen` and the `a`, `p`, `r` of `paper` must go: 4 deletions, leaving `pe` and `pe`. `abc` and `abc` are already anagrams.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. In this problem one question changes everything: "Can I delete from both words, or only from one?" A wrong guess here gives a solution that passes the samples you tried and fails the judge.

Let's break the statement into its **key parts**:

- We get `t` **pairs** of words, two words per line.
- We may **delete letters** from `a`, from `b`, or from both.
- After the deletions, the two words must be **anagrams**: the same letters, each the same number of times, in any order.
- We want the **fewest deletions in total**, and we print only that number, not which letters.

Before any logic, let's write the shape of the code we will fill in:

```cpp
int lettersToDelete(const string& a, const string& b) {
    // decide, for every letter, how many copies can stay
    // and return how many copies must go
}
```

We don't know the body yet. But we know what goes in (two words), what comes out (one count), and that the order of the letters will not matter, because anagrams ignore order.

### Questions about the words

- Can a word be empty? **No**. Each word has at least 1 letter.
- Which characters? **Only small letters**, `a` to `z`, so 26 kinds.
- Can the two words have different lengths? **Yes.**
- Can letters repeat inside a word? **Yes**, many times.
- How long can a word be? **Up to 4·10^5 letters**, and all the words of the input together have at most `8·10^5` letters.

> **Note:** The size tells us the speed we need. Two words of 4·10^5 letters each means any idea that compares every letter of `a` with every letter of `b` does about `1.6·10^11` steps. That is far too slow. We need something close to one pass over each word.

### Questions about the deletions

- Can we delete from both words? **Yes.**
- Does the order of what is left matter? **No**, anagrams only care about counts.
- Can we delete everything? **Yes.** Two empty words are anagrams, so there is always an answer.
- Do we print which letters to delete? **No**, only how many.

### Questions about the output

- One number per pair, from 0 up to `|a| + |b|`.
- Many different sets of deletions can be equally good. That does not matter, because we print only the size, and the smallest size is a single number.

Now we understand the input and the output. Let's find the solution.

> **Note:** If one of your answers above was wrong when you checked the statement again, do not just fix the answer. Ask what made you guess wrong, and add that question to your own checklist for next time.

## Coming Up With The Solution

Let's look at a few examples first.

```text
a a        ->  0
```

**Why this example?** The simplest case: the words are already anagrams, so nothing goes. It reminds us that 0 is a valid answer.

```text
ab abc     ->  1
```

**Why this example?** One word is the other plus one letter. The only deletion is the `c`, and it comes from the longer word. Here the answer equals the difference in lengths, which can trick us into a wrong formula.

```text
xyz abc    ->  6
```

**Why this example?** The lengths are equal, but the words share no letter at all. Every letter must go. A formula based on lengths says 0 here.

```text
chai chat  ->  2
```

**Why this example?** The lengths are equal again, and most letters match. One letter must leave **each** word. Deleting only from one word cannot work.

We will use `pen paper` for the hand runs. It has a letter that appears twice in one word (`p` in `paper`), letters that only one word has (`n`, `a`, `r`), letters both words share (`p`, `e`), and different lengths. It is small enough to keep in our head.

Some observations:

- Order never matters. `paper` and `aeppr` are the same for this problem, because we only compare counts.
- A letter copy can **stay** only if the other word keeps a copy of the same letter for it. Think of it as making **pairs**: one copy from `a` with one copy from `b`.
- Every copy that is not in a pair must be deleted, and every copy in a pair can stay. So the answer is `|a| + |b| - 2 · (number of pairs)`.
- To delete as few as possible, we want **as many pairs as possible**.

### Brute force

The most direct way to make pairs: take the letters of `a` one by one. For each one, walk through `b` and look for an equal letter that is not used yet. If you find it, cross it out (mark it used) and count a pair.

```python
def letters_to_delete(a, b):
    used = [False] * len(b)
    matched = 0
    for c in a:
        for k in range(len(b)):
            if not used[k] and b[k] == c:
                used[k] = True
                matched += 1
                break
    return len(a) + len(b) - 2 * matched
```

Let's run it by hand on `pen paper`, starting from index 0 of `a`:

- `a[0] = p`. Walk `b`: `b[0] = p`, not used, equal. Cross it out. `matched = 1`.
- `a[1] = e`. Walk `b`: `b[0]` is used, `b[1] = a` no, `b[2] = p` no, `b[3] = e` yes. Cross it out. `matched = 2`.
- `a[2] = n`. Walk all of `b`: no `n` anywhere. No pair.
- The answer is `3 + 5 - 2 · 2 = 4`. Correct.

Is crossing out the first free equal letter always safe? Yes: any free copy of the same letter is as good as any other, so picking the first one never blocks a better pair later.

Now the cost. For each letter of `a`, the inner loop may walk all of `b`. That is `|a| · |b|` steps in the worst case, which happens when the words have few letters in common: every search runs to the end of `b` and finds nothing. With two words of 4·10^5 letters, that is `1.6·10^11` steps. **Correct, but much too slow.**

Let's think about which better box we could reach:

- `O(n log n)` usually means **sorting**. If both words were sorted, equal letters would sit together and we could match them with two indices. But sorting comes later in the course, and we can do better anyway.
- `O(n)` means **one pass** over each word with `O(1)` work per letter. For that we need to answer "does `b` still have a free `p`?" in `O(1)`, without walking through `b`.

> **Note:** At this point, do not decide too early which observation will win. List them all: order does not matter, pairs are what we keep, there are only 26 letters. The last one looks small, but it is the key.

### Better

The question "does `b` still have a free `p`?" only depends on **how many** `p` the word `b` has, not on where they are. So let's look at one letter at a time.

Take the letter `p` in `pen paper`. `a` has 1 copy, `b` has 2 copies. We can make `min(1, 2) = 1` pair of `p`. The other `2 - 1 = 1` copy has no partner and must go.

In general, for one letter:

```text
x = copies in a,  y = copies in b
pairs that stay  = min(x, y)
copies that go   = x + y - 2 · min(x, y) = |x - y|
```

So **each letter on its own** costs `|x - y|` deletions, and the letters do not affect each other: deleting a `p` never helps or hurts the `e`. The total is the sum over the 26 letters.

**Recap:**

1. Order does not matter, only counts.
2. For each letter, `min(x, y)` copies can stay as pairs, and `|x - y|` copies must go.
3. Letters are independent, so the answer is the sum of `|x - y|` over all 26 letters.

Why is this the minimum and not just one possible answer? Any way of deleting must leave the same number of each letter in both words. For a letter with `x` copies in `a` and `y` in `b`, at most `min(x, y)` copies can be left in each word, so at least `|x - y|` copies of that letter must be deleted. Our plan deletes exactly that many and no more, so nothing can beat it.

The first way to compute it: for each of the 26 letters, count it in `a` and in `b` with a full pass each.

```python
def letters_to_delete(a, b):
    total = 0
    for ch in "abcdefghijklmnopqrstuvwxyz":
        total += abs(a.count(ch) - b.count(ch))
    return total
```

This is correct and runs in `O(26 · (|a| + |b|))`, which is fast enough. But it walks both words 26 times, once per letter, when one walk is enough to learn all 26 counts.

Two wrong turns are worth seeing before we write the final version.

**Wrong turn 1: "the extra length must go".** On `ab abc` the answer is 1, which is `3 - 2`, exactly the difference of the lengths. It is tempting to print `|len(a) - len(b)|`. **But this is the wrong answer!** On `xyz abc` the lengths are equal, so the formula says 0, yet all 6 letters must go. **Lesson: equal lengths do not mean equal letters. The length difference is only the smallest possible answer, not the answer.**

**Wrong turn 2: "delete only from the longer word".** It feels natural to cut the longer word down until it fits. On `ab abc` that works. On `chai chat` the lengths are equal; whichever word we call "longer", we delete only its extra letter and get 1. But `chai` still has an `i` that `chat` lacks, and `chat` has a `t` that `chai` lacks. One letter must leave **each** word, so the answer is 2. **Lesson: a box where `a` has more and a box where `b` has more both cost deletions. Add the absolute value, not only the positive side.**

### Optimal

Now we put the counts in one array of 26 boxes, filled in **one pass over each word**. Go **up** for every letter of `a` and **down** for every letter of `b`. Then box `k` holds exactly `x - y` for the letter `'a' + k`, and its absolute value is the number of deletions for that letter.

Pseudocode:

```text
cnt = 26 zeros
for each letter c of a:  cnt[c - 'a'] += 1
for each letter c of b:  cnt[c - 'a'] -= 1
answer = sum of |cnt[k]| for k = 0 .. 25
```

In Python:

```python
def letters_to_delete(a, b):
    cnt = [0] * 26
    for c in a:
        cnt[ord(c) - ord("a")] += 1
    for c in b:
        cnt[ord(c) - ord("a")] -= 1
    total = 0
    for k in range(26):
        total += abs(cnt[k])
    return total
```

Let's run it by hand on `pen paper`, starting from the first letter of `a`:

- After `pen`: box 15 (`p`) is 1, box 4 (`e`) is 1, box 13 (`n`) is 1.
- After `paper`: `p` takes box 15 to 0, `a` takes box 0 to -1, `p` takes box 15 to -1, `e` takes box 4 to 0, `r` takes box 17 to -1.
- The boxes that are not 0: box 0 is -1, box 13 is 1, box 15 is -1, box 17 is -1.
- The answer is `1 + 1 + 1 + 1 = 4`. The same as the brute force.

Each box tells its own story. Box 13 is `+1`: one `n` in `a` has no partner. Box 15 is `-1`: `b` has one `p` more than `a`. The sign says **which** word deletes; the absolute value says **how many**.

> **Note:** This is the same array as in the anagram check, read in a new way. There we asked "are all boxes 0?". Here we ask "how far is each box from 0?". The anagram check is just this problem with the question "is the answer 0?".

## Writing The Solution

If the examples and the pseudocode are done, this part is easy. Some sanity checks before we write:

- Is the array exactly 26 boxes, all starting at 0, and new for every pair? Yes.
- Do we go up for `a` and down for `b`, using `c - 'a'` as the box? Yes.
- Do we add the **absolute value** of every box, the negative ones too? Yes. In C++ we can write `cnt[k] < 0 ? -cnt[k] : cnt[k]`, in Java `Math.abs`.
- Can the answer overflow an `int`? No: it is at most `|a| + |b| ≤ 8·10^5`.
- Do we read the words fast enough? Yes: `cin` with `sync_with_stdio(false)` in C++, the `In` reader in Java.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: after both words are counted, every box that is not 0 adds its deletions to the total.

[[visual:letters-to-delete-dry-run]]

### What is the time complexity?

One pass over `a`, one pass over `b`, and 26 boxes at the end: `O(|a| + |b| + 26)` per pair. Over the whole input the time complexity is `O(total length + 26 · t)`, at most about a million steps. The brute force was `O(|a| · |b|)` per pair, about `10^11` steps for two long words.

### What is the space complexity?

26 boxes, so `O(1)` extra, whatever the length of the words.

### Interesting observations

- The brute force made pairs one by one. The count array makes all the pairs of one letter at once, because only the **number** of copies matters, not where they sit.
- Splitting the problem **letter by letter** worked because the letters are independent: what we do with `p` never changes the cost of `e`. When parts of a problem do not affect each other, solve each part alone and add up.
- The sign of a box is extra information we got for free: it tells which word must lose that letter.
- The same array answers a family of questions: "are they anagrams?" (all boxes 0), "how many deletions?" (sum of absolute values), "how many letters are common?" (sum of the smaller counts).

### Related problems in our bank

- `anagram-check`: the yes/no version of this problem.
- `common-letters-two-words`: count what the two words share instead of what they do not.
- `can-form-palindrome`: the same 26 boxes, with a different rule about which counts are allowed.

### Common mistakes

- Printing `|len(a) - len(b)|`, which is right only when one word contains the other.
- Deleting only from the longer word, which forgets the letters that the shorter word has extra.
- Adding only the positive boxes, which is the same mistake written with the array.
- The cross-out loop, which gives the right answer but is `|a| · |b|`.
- Forgetting to reset the array between pairs, so counts from one pair leak into the next.

### Edge cases our tests check

Words that are already anagrams; one-letter words, equal and different; one word inside the other, in both orders; equal lengths with no common letter; equal lengths with one letter different; a letter repeated many times; two words of 4·10^5 letters with no common letter (answer 800000); two long anagrams (answer 0); and 10,000 short pairs in one test.

### Interview follow-ups

- "Print which letters to delete, not only how many." Walk the 26 boxes: a positive box `k` means delete `cnt[k]` copies of letter `k` from `a`, a negative box means delete from `b`.
- "You may delete only from `b`. Can you make `b` an anagram of `a`?" Only if no box is positive; then the answer is the sum of the negative boxes.
- "The words can have any character, not just small letters." Use 256 boxes for all character codes, or a map from character to count.

**Reflection links a new idea to an old one: the minimum deletions are the anagram count array read with absolute values, and the jump from `10^11` steps to one pass came from noticing that only the number of copies of each letter matters.**
