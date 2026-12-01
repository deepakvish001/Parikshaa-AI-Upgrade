## Problem

**For each word, find the fewest single-letter changes that make it a palindrome, and the smallest palindrome in dictionary order that those changes can give. Write `countChanges(w)` and `fixWord(w)`.**

```text
Input        Output
2            2 binib
binod        2 abba
dcba
```

In `binod` the mirror pairs are (`b`, `d`) and (`i`, `o`), and the middle `n` stands alone. Both pairs differ, so 2 changes. Making each pair equal to its smaller letter gives `binib`. In `dcba` the pairs (`d`, `a`) and (`c`, `b`) become `a a` and `b b`: `abba`.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. "Make it a palindrome" can mean many things: change letters, add letters, delete letters, or move them. Each one is a different problem. Ask which moves are allowed before you think about anything else.

Let's break the statement into its **key parts**:

- We get `t` **words** of small letters.
- One **change** replaces **one letter** with another letter. Letters are never added, removed or moved, so the length stays the same.
- We want the **fewest** changes that turn the word into a **palindrome**.
- There may be several palindromes with that fewest number. We print the **smallest in dictionary order**.
- The output is the **number**, a space, and the **palindrome**.

Before any logic, let's write the shape of the code we will fill in:

```cpp
int countChanges(const string& w) {
    // how many changes are needed at least?
}

string fixWord(const string& w) {
    // make those changes so the result is as small as possible
}
```

We don't know the bodies yet. But we know the inputs (one word each), the outputs (a number, and a word of the same length), and that both functions probably look at the word in the same way.

### Questions about the word

- Can a word be empty? **No**. It has at least 1 letter.
- Can it already be a palindrome? **Yes**. Then the answer is `0` and the word itself.
- Can it have odd length? **Yes**. Then it has a middle letter with no partner.
- How long can it be? **Up to 5·10^5 letters.**

### Questions about the changes

- Can a change make a letter into **any** letter? **Yes**, any of `a` to `z`.
- Does changing a letter cost more for some letters? **No**. Every change costs 1.
- Can we change the middle letter? **We can, but it never helps**: it already matches itself.

> **Note:** The second question looks unimportant, but it tells us that only the **number** of changes matters, not which letters we write. That freedom is what lets us pick the smallest letters later.

### Questions about the output

- How big can the count be? **At most n / 2**, one per pair.
- Is there always an answer? **Yes**. Any word can be made a palindrome by changing letters.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
binod   ->  2 binib
```

**Why this example?** Odd length, two bad pairs, and the smaller letter is on the left in both. It shows the middle letter staying as it is.

```text
dcba    ->  2 abba
```

**Why this example?** Even length, and the smaller letter is on the **right** in both pairs. A solution that always keeps the left letter gives `dccd`, a palindrome, but not the smallest.

```text
kayak   ->  0 kayak
```

**Why this example?** Already a palindrome. Nothing to count and nothing to change.

```text
ab      ->  1 aa
```

**Why this example?** The shortest word that needs a change, and two answers with one change, `aa` and `bb`. It tests "smallest".

We will use `binod` and `dcba` for our hand runs. Together they have both lengths, a middle letter, and the smaller letter on each side.

Some observations:

- A palindrome needs `w[i] == w[n − 1 − i]` for every `i`. So the word splits into **mirror pairs**: (0, n − 1), (1, n − 2), and so on, plus the middle letter when `n` is odd.
- The pairs are **separate**: each position belongs to exactly one pair. Changing a letter in one pair cannot spoil or fix another pair.
- A pair that already matches needs **no** change. A pair that differs needs **at least one** change, and **one is enough**: change one letter into the other.
- So the fewest changes is simply **the number of pairs that differ**.
- When we repair a pair with one change, we may keep **either** of its two letters. The smaller one makes the word smaller.

### Brute force

The most direct idea: try every palindrome of the same length, count how many places it differs from the word, and keep the best. A palindrome is fixed by its first half (and middle), so we can list palindromes by listing first halves. And since the answer only ever uses the word's own letters (each pair keeps one of its own letters), we can try only those letters.

```python
for half in all_halves_in_order(sorted_letters_of_w):
    p = half + mirror(half)
    diff = number of places where p and w differ
    keep p if diff is smaller than the best so far
```

Listing the halves in dictionary order and keeping only a **strictly** smaller `diff` means that on a tie the first, smallest palindrome stays.

Let's run it by hand on `ab`. Its letters are `a` and `b`, and a palindrome of length 2 is fixed by its first letter. Half `a` gives `aa`, which differs from `ab` in 1 place. Half `b` gives `bb`, which also differs in 1 place, not fewer, so `aa` stays. The answer is `1 aa`.

This is correct. But count the work. A word with `k` different letters and length `n` has `k^(n/2)` such palindromes. With 4 letters and 40 letters of length that is `4^20`, about `10^12`. Our words have up to `5·10^5` letters. This only works for tiny words.

What does the brute force waste? It tries whole palindromes, but our observations say the pairs are **separate**. We can decide each pair on its own. Let's list the usual ways to be faster:

- `O(n log n)` would mean sorting. Sorting would break the pairs, which depend on positions. No.
- `O(n)` means one walk, `O(1)` per pair. The two pointers from the palindrome check visit every pair exactly once.

So the target is one walk over the pairs.

### Optimal

**Counting.** Put `i` at the left end and `j` at the right end. While `i < j`, the letters `w[i]` and `w[j]` form one pair. If they differ, add 1. Move both inwards. When `i` and `j` meet (odd length) or cross (even length), every pair has been seen once.

```python
def count_changes(w):
    changes = 0
    i = 0
    j = len(w) - 1
    while i < j:
        if w[i] != w[j]:
            changes += 1
        i += 1
        j -= 1
    return changes
```

**Building.** The same walk on a copy `s` of the word. When `s[i]` and `s[j]` differ, set both to the smaller of the two. One of them already is that letter, so this is exactly one change.

```python
def fix_word(w):
    s = list(w)
    i = 0
    j = len(s) - 1
    while i < j:
        if s[i] != s[j]:
            small = min(s[i], s[j])
            s[i] = small
            s[j] = small
        i += 1
        j -= 1
    return "".join(s)
```

Let's run it by hand on `binod`, starting from index 0. The letters are `b i n o d` at 0 to 4.

- `i = 0`, `j = 4`: `b` and `d` differ. `small = b`. Both become `b`: `binob`. One change.
- `i = 1`, `j = 3`: `i` and `o` differ. `small = i`. Both become `i`: `binib`. Two changes.
- `i = 2`, `j = 2`: `i < j` is false. Stop. The middle `n` was never touched.
- Answer: `2 binib`.

Now `dcba`, letters `d c b a` at 0 to 3:

- `i = 0`, `j = 3`: `d` and `a` differ. `small = a`. Both become `a`: `acba`.
- `i = 1`, `j = 2`: `c` and `b` differ. `small = b`. Both become `b`: `abba`.
- `i = 2`, `j = 1`: they crossed. Stop.
- Answer: `2 abba`.

And `kayak`: `k`, `k` match; `a`, `a` match; the middle `y` is alone. No change at all, so `0 kayak`.

Two more quick runs from the second sample. On `ab`: `i = 0`, `j = 1`, `a` and `b` differ, `small = a`, both become `a`. Then `i = 1`, `j = 0`, and they have crossed. Answer: `1 aa`, the smaller of the two one-change answers. On `zzaz`: the outer pair `z`, `z` matches and costs nothing. The inner pair is `z` at index 1 and `a` at index 2; they differ, `small = a`, so the word becomes `zaaz`. Answer: `1 zaaz`. Notice that the outer `z`s stay, even though `a` is smaller: a pair that already matches is never touched, because changing it would cost two changes for nothing.

A quick way to check any answer by hand: read the result backwards (it must be the same), count the places where it differs from the word (that must be the printed number), and look at each repaired pair (it must hold the smaller of its two old letters).

> **Note:** Why is this the smallest palindrome? Look at the result from left to right. At position `i` of the left half, the pair (`i`, `n − 1 − i`) must hold one of its own two letters (any other letter would cost two changes), and we chose the smaller. Every earlier position was already as small as it could be. So no palindrome with the fewest changes can be smaller at its first difference.

#### Why one change per bad pair is the least

A pair that differs is broken until at least one of its two letters changes, and no change elsewhere touches it. So each bad pair needs its own change: at least as many changes as bad pairs. One change per bad pair is enough, so the fewest is exactly the number of bad pairs. This argument, "a lower bound and a matching way", is how we know a greedy answer is right.

#### Three wrong turns

Let's collect the slips, because each one is a real habit.

- **Counting each pair twice.** It is tempting to write `for i in 0..n-1: if w[i] != w[n-1-i]: count++`. But the pair (0, 4) is met at `i = 0` and again at `i = 4`. On `binod` this prints `4`. **Lesson: when two pointers meet in the middle, walk only while `i < j`, so every pair is seen once.**
- **Always copying one side.** The code sets `s[i] = s[j]` for every bad pair. The count is right and the result is a palindrome, so it looks correct. But on `binod` it gives `donod`, and on `ab` it gives `bb`. **Lesson: when you have a free choice and the problem asks for the smallest, make the choice that is smallest at that place.**
- **Fixing one pair, then starting over.** Another natural plan: while the word is not equal to its reverse, build the reverse, find the first place where they differ, repair that pair, and repeat. It gives the right answer, but each round builds the reversed word, which is `O(n)`, and there can be `n / 2` rounds. On a word of `4·10^5` letters where every pair is bad, that is about `8·10^10` steps. **Lesson: when each pair can be decided on its own, decide it once and move on; never re-check what you already fixed.**

#### Recap

1. The word is a set of separate mirror pairs, plus a middle letter when the length is odd.
2. The fewest changes is the number of pairs that differ.
3. Repair each such pair with its smaller letter to get the smallest palindrome.
4. Two pointers, `i < j`, visit every pair once.

As pseudocode:

```text
i = 0, j = n - 1, changes = 0
while i < j:
    if s[i] != s[j]:
        changes = changes + 1
        s[i] = s[j] = min(s[i], s[j])
    i = i + 1, j = j - 1
return changes, s
```

## Writing The Solution

If the examples and the pseudocode are done, this part is easy. Some sanity checks before we write:

- Does the loop run only while `i < j`, so each pair is seen once and the middle letter is skipped?
- Does a pair that matches cost nothing?
- Is the repair `min(s[i], s[j])` written into **both** places?
- In C++ and Java, do we work on a **copy** of the word (`string s = w;`, `char[] s = w.toCharArray();`), so `countChanges` and `fixWord` each see the original?
- Is the count an `int`? It is at most `n / 2`, so yes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample: every pair that differs, the letter it becomes, and the answer for each word.

[[visual:fix-pairs-dry-run]]

### What is the time complexity?

Each function walks `i` and `j` towards each other, about `n / 2` steps, with `O(1)` work per step. So the time complexity is `O(n)` per word and `O(total letters)` for all words. The brute force was exponential, and the "fix, reverse, repeat" plan was `O(n^2)`.

### What is the space complexity?

`O(n)` for the copy that becomes the answer. Counting alone needs only `O(1)`.

### Interesting observations

- The two pointers from the palindrome check did all the work. Here they do not stop at the first mismatch; they repair it and go on.
- The pairs do not affect each other. When a problem splits into independent parts, the best answer is just the best answer for each part, added up.
- The answer to "how many" and the answer to "which one" came from the same walk. The count told us how many choices we make, the `min` told us which.
- Proving a greedy answer has two halves: a lower bound (every bad pair needs a change) and a way that meets it (one change per bad pair).

### Common mistakes

- Looping `i` over the whole word and counting each pair twice.
- Always keeping the left letter, or always the right one.
- Changing the middle letter of an odd word.
- Changing the original word inside `countChanges` and then running `fixWord` on the changed word (or the other way round).
- Rebuilding the reverse after every fix, which is `O(n^2)`.

### Edge cases our tests check

One letter, two letters that match and that differ, words that are already palindromes of odd and even length, a bad pair only at the ends, the smaller letter on the left in some pairs and on the right in others, every pair bad, the alphabet backwards, a word of `5·10^5` letters where every pair is bad, and `10^4` short words in one test.

### Interview follow-ups

- "Each change has a cost: changing `x` to `y` costs `|x − y|`." A bad pair now costs `|s[i] − s[j]|`: move either letter to the other.
- "You may change at most `k` letters. Can you make a palindrome?" Count the bad pairs and compare with `k`.
- "Make the biggest palindrome instead." Use `max` instead of `min`.
- "You may also delete letters." That is a much harder problem about the longest palindromic subsequence, for a later stage.

### Related problems

`palindrome-word` is the same walk that stops at the first bad pair. `palindrome-after-cleaning` adds skipping to the same two pointers. `can-form-palindrome` lets you move letters instead of changing them, and so it uses counts, not pairs.

**Reflection links a new idea to an old one: the two pointers that check a palindrome also repair one, one independent mirror pair at a time, keeping the smaller letter of each.**
