## Problem

**One line of lowercase words. Find the longest word that is a palindrome and print it with its length. On a tie, the first one wins. If no word is a palindrome, print `NONE`.**

```text
Input                       Output
naman ne madam se kaha      naman 5
```

`naman` and `madam` are both palindromes of length 5. `naman` comes first, so it wins. `ne`, `se` and `kaha` are not palindromes.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** This is a revision problem, so the statement does not name the tool. Two tools from the module meet here: splitting a line into words, and checking a palindrome with two indices. The extra work is in the rules: "first on a tie" and "one letter counts".

Let's break the statement into its **key parts**:

- The input is **one line**, read as a **whole line**, with **single spaces** between words.
- A word is a **palindrome** when it reads the same both ways. **One letter is a palindrome.**
- Among the palindrome words we want the **longest**.
- On a **tie**, the **first** one in the line wins.
- If there is **no** palindrome word, we print `NONE`.
- Otherwise we print **the word and its length**, with one space between.

We write the whole program ourselves, so let's write its shape first:

```cpp
bool isPalindrome(const string& w) {
    // two indices from both ends
}

int main() {
    // read the line, split it into words
    // best = "" (no palindrome seen yet)
    // for each word w: if isPalindrome(w) and w is longer than best, best = w
    // print best and its length, or NONE
    return 0;
}
```

We do not know the bodies yet, but we know the two jobs: one function says yes or no for a word, and the loop keeps the best answer so far.

Why a separate function for the check? Because it has its own small loop with its own indices `i` and `j`. If we wrote it inside the word loop, we would have two loops and four indices in one place, and it is easy to reset the wrong one. A function also lets us test the check alone on `a`, `ab`, `aba` and `abba` before we use it.

### Questions about the line

- Can it have capital letters or punctuation? **No**. Only `a` to `z` and single spaces.
- Can a word be one letter? **Yes**, and that word is a palindrome.
- How long can the line be? **Up to 2·10^5 characters**, so one word can also be very long.
- Can the line have only one word? **Yes**.

### Questions about the output

- Do we print the word or its position? **The word**, then its length.
- What if two palindromes have the same longest length? **The first one.**
- Can the answer be `NONE`? **Yes**, when every word has at least 2 letters and none is a palindrome.

> **Note:** "Which one on a tie?" is the question that most often changes one character of the code: `>` or `>=`. Ask it every time you keep a best value.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
naman ne madam se kaha       ->  naman 5
```

**Why this example?** It has two palindromes of the same length. It checks the tie rule.

```text
nitin ne ek kahaani suni     ->  nitin 5
```

**Why this example?** The longest word is `kahaani`, and it is not a palindrome. The answer is a shorter word. It breaks the idea "take the longest word and check it".

```text
a bc de                      ->  a 1
```

**Why this example?** The only palindrome is a single letter. Anyone who thinks "a palindrome needs at least two letters" gets `NONE` here.

```text
ab cd                        ->  NONE
```

**Why this example?** There is no palindrome at all. It checks that the code prints `NONE` and not an empty word with length 0.

```text
abcba abba                   ->  abcba 5
```

**Why this example?** One palindrome has an odd length and one an even length. In `abcba` the middle `c` is never compared with anything; in `abba` the two indices pass each other. A check that only works for one of the two shapes fails here.

We will use the first example for our hand run. It is short, it has a tie, and it has words that fail the check at different letters.

Some observations:

- Whether a word is a palindrome depends only on **that word**. The other words do not matter.
- So we can look at the words **one at a time**, from left to right, and keep the **best palindrome so far**.
- Because we walk from the left, the first palindrome of a length is seen before any later one. If we replace `best` only when the new word is **strictly longer**, the first one stays on a tie.
- The words together have fewer letters than the line. So if checking a word costs about its length, checking all of them costs about the length of the line.

What is the best time we can hope for? Any letter of the line could be the one that breaks a palindrome, so every correct program must look at every letter at least once. That is `O(L)` for a line of `L` characters. So we are looking for **one walk** over the line, with a constant amount of work per letter. Anything slower than that is wasting effort somewhere.

### Brute force

A natural first idea starts from the answer side: the answer is long, so try the longest possible length first. For `target` from the length of the longest word down to `1`, scan the words from the left and stop at the first word that has exactly `target` letters and is a palindrome.

```python
longest = max(len(w) for w in words)
for target in range(longest, 0, -1):
    for w in words:
        if len(w) == target and w == w[::-1]:
            print(w, target)
            sys.exit(0)
print("NONE")
```

Let's run it by hand on the first example, starting from the longest length:

- The longest word has `5` letters, so `target = 5`. Scan: `naman` has 5 letters, and `naman` reversed is `naman`. Found. Print `naman 5`.

That was quick, and it is correct: the first hit at the biggest length is the answer, and scanning from the left gives the first one on a tie.

Let's also run it on `nitin ne ek kahaani suni`. The longest word has `7` letters. `target = 7`: `kahaani` has 7 letters, but reversed it is `iniahak`, so no. `target = 6`: no word has 6 letters. `target = 5`: `nitin` has 5 letters and is a palindrome. Print `nitin 5`. Correct again, but notice that we scanned the whole line three times.

But think about a bad line: one word of `10^5` letters that is **not** a palindrome, and many short words. Then `target` starts at `10^5` and goes down one by one, and for **every** `target` we scan all the words again. That is up to `10^5` scans of the whole line: around `10^10` steps. Far too slow.

Where is the waste? Each scan looks at the same words again, only to ask about a different length. The palindrome question for a word has the same answer every time.

### Optimal

So let's look at each word **once**, decide once whether it is a palindrome, and keep the best one as we go.

First the check. We put one index at the start and one at the end, and walk them towards each other. If the letters ever differ, it is not a palindrome. If the indices meet or cross, every pair matched.

```python
def is_palindrome(w):
    i = 0
    j = len(w) - 1
    while i < j:
        if w[i] != w[j]:
            return False
        i += 1
        j -= 1
    return True
```

For a word of one letter, `i = 0` and `j = 0`, so the loop never runs and the answer is `True`. The one-letter rule needs no extra code.

Then the walk over the words:

```python
best = ""
for w in words:
    if is_palindrome(w) and len(w) > len(best):
        best = w
```

`best = ""` means "no palindrome yet". Its length is `0`, so the first palindrome of any length replaces it.

Let's run it by hand on `naman ne madam se kaha`, starting from word 0:

- Word 0, `naman`. `i = 0, j = 4`: `n` and `n` match. `i = 1, j = 3`: `a` and `a` match. `i = 2, j = 2`: the indices meet. Palindrome. `5 > 0`, so `best = naman`.
- Word 1, `ne`. `i = 0, j = 1`: `n` and `e` differ. Not a palindrome.
- Word 2, `madam`. `m` and `m`, `a` and `a`, then the indices meet. Palindrome. But `5 > 5` is false, so `best` stays `naman`.
- Word 3, `se`. `s` and `e` differ.
- Word 4, `kaha`. `k` and `a` differ at once.

`best` is `naman`, so we print `naman 5`. It matches the expected output.

How much work is it? The check on one word looks at each letter at most once, and often stops at the first pair. Summed over all words, that is at most the number of letters in the line: `O(L)` for a line of length `L`. Reading and splitting the line is `O(L)` too.

> **Note:** Two indices from both ends is the palindrome tool from the string patterns chapter. It needs no reversed copy of the word. That saves memory, and it can stop early on the first mismatch, which makes the common case fast.

A wrong turn worth seeing: "We want the longest palindrome, so let's find the longest word and check it." It sounds efficient: one check instead of many. It passes the first example, where the longest word `naman` is a palindrome. On `nitin ne ek kahaani suni` the longest word is `kahaani`, the check fails, and the code prints `NONE`, while `nitin` was the answer. **Lesson: "the longest X that is Y" means filter by Y first, then pick the longest. Picking the longest first and then filtering answers a different question.**

A second wrong turn is one character long. With `len(w) >= len(best)`, `madam` replaces `naman` on the tie, and the code prints `madam 5`. **Lesson: when you walk from the left and the first one must win, replace only on strictly better.**

Why two indices and not "reverse the word and compare"? Both are `O(len)` when the reverse is built well, for example with `string(w.rbegin(), w.rend())` in C++ or `new StringBuilder(w).reverse()` in Java. But a hand-written reverse with `r = r + c` copies the string for every letter, and on one word of `10^5` letters that is about `5·10^9` character copies. The two-index check builds nothing, so it has no such trap.

Three small issues are left before we write code:

1. **Reading the line.** The words are on one line, so we read it whole (`getline` or `nextLine()`) and split it. In C++ a `stringstream` gives the words with `>>`; in Java a `StringTokenizer` with `" "`; in Python `line.split(" ")`.
2. **Unsigned size in C++.** `w.size() - 1` is unsigned. Writing `(int)w.size() - 1` keeps `j` a normal `int`.
3. **The output format.** The word, one space, then the length, on one line. `NONE` is in capitals and has no length after it.

Let's recap what we found:

1. The palindrome question is about one word, so we walk the words once.
2. Two indices check a word in at most its length, and a single letter needs no special case.
3. Strict `>` keeps the first palindrome on a tie, and `best = ""` gives `NONE` at the end when nothing was found.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Do we read the line with `getline` (C++) or `nextLine()` (Java)? Yes. Splitting with `stringstream` or `StringTokenizer` then gives the words.
- In C++, is `j = (int)w.size() - 1`? Yes. Without the cast, `w.size() - 1` on an empty string would be a huge number. Our words are never empty, but the habit is safe.
- Do we compare with strict `>`? Yes.
- Do we print `NONE` when `best` is still empty? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, word by word: the palindrome check and the best word so far.

[[visual:longest-palindrome-word-in-line-dry-run]]

### What is the time complexity?

Each word is checked once, and the check looks at each letter at most once. The time complexity is `O(L)` for a line of `L` characters, plus `O(L)` to read and split it. The brute force was `O(maxLen · L)` in the worst case.

### What is the space complexity?

`O(L)` for the line and its words. The check itself needs only two indices.

### Interesting observations

- The brute force searched from the answer side, by length. The optimal walks the input once. When a property belongs to one item, one walk over the items is usually enough.
- The tie rule and the walking order work together: from the left plus strict `>` means first wins. From the right plus `>=` would also mean first wins.
- `best = ""` is a neat "nothing yet" value: its length `0` loses to any real word, and at the end it tells us to print `NONE`.
- The check stops at the first mismatch, so on real text most words cost only one or two comparisons.

### Common mistakes

- Taking the longest word first and checking only that one.
- Using `>=`, which prints the last longest palindrome.
- Treating a one-letter word as not a palindrome.
- Printing an empty word and `0` instead of `NONE`.
- Reversing every word into a new string with `s = s + c`, which is slow on a very long word.

### How the tests catch each wrong idea

- Checking only the longest word fails whenever the longest word is not a palindrome: the second sample, and the tests where long words are built to fail.
- `>=` fails on every tie for the longest length, such as the first sample and `abba noon deed`.
- Skipping one-letter words fails when single letters are the only palindromes, such as `a bc de`, and on the tests made of long non-palindromes with a few single letters.

### Edge cases our tests check

A line of one word, a single-letter word as the only palindrome, a line with no palindrome, ties for the longest, the longest word not a palindrome, one palindrome word of `10^5` letters, and lines of `2·10^5` characters.

### Interview follow-ups

- "What if case should not matter, so `Naman` counts?" Compare `tolower` of both letters inside the check.
- "What if you needed the longest palindrome **inside** a word, not a whole word?" That is a harder problem. One way is to try every centre and grow outwards with two indices: `O(L²)` in the worst case.
- "What if the input had `t` lines and you needed an answer for each?" Read `t`, eat the rest of its line, then for each line run the same walk with a fresh `best = ""`.
- "What if you had to print every palindrome word of the longest length, in order?" Walk once to find the longest length, then walk again and print each palindrome of that length.

**Reflection links a new idea to an old one: the two-index palindrome check and the running best from the arrays chapter, joined by one careful `>`.**
