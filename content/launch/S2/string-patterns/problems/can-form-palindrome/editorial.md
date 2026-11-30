## Problem

**For each word, decide whether its letters can be rearranged into a palindrome. If yes, print `YES` and the smallest such palindrome in dictionary order; if no, print `NO`. Write the function `smallestPalindrome(w)`.**

```text
Input        Output
2            YES aalmymlaa
malayalam    NO
chai
```

`malayalam` has `a` 4 times, `l` and `m` twice each, and `y` once. Only `y` has an odd count, so it goes in the middle, and the smallest arrangement is `aalmymlaa`. In `chai` all four letters appear once, so no arrangement can read the same both ways.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. This problem has two questions hidden in one: **can** we make a palindrome at all, and **which** palindrome do we print when there are many? Say both out loud, because they need different ideas.

Let's break the statement into its **key parts**:

- We get `t` **words** of small letters.
- We may put the letters in **any order**, but we must use **every** letter **exactly once**.
- The result must be a **palindrome**: it reads the same from both ends.
- If no order works, we print `NO`.
- If some order works, there may be **many**. We print the **smallest in dictionary order**.

Before any logic, let's write the shape of the code we will fill in:

```cpp
string smallestPalindrome(const string& w) {
    // decide if a palindrome is possible;
    // if yes, build the smallest one, else return ""
    return "";
}
```

We don't know the body yet. But we know what goes in (one word), what comes out (a palindrome of the same length, or an empty string), and that the order of the input letters does not matter at all, only how many of each letter there are.

### Questions about the word

- Can a word be empty? **No**. It has at least 1 letter.
- Can a letter repeat? **Yes**, many times.
- How long can a word be? **Up to 5·10^5 letters**, all words together too.
- Does the given order of the letters matter? **No**. We may rearrange freely.

### Questions about "smallest"

- What does dictionary order compare? **The first place where two strings differ.** The string with the smaller letter there comes first.
- Are all candidates the same length? **Yes**, every candidate uses all the letters. So we never compare strings of different lengths.

> **Note:** "Smallest in dictionary order" turns a yes/no problem into a building problem. Whenever a problem asks for "any" answer, ask whether it really means any, or the smallest, or the first. The tests can only check one exact string here.

### Questions about the output

- `YES`, one space, the palindrome; or `NO` alone.
- How long is the palindrome? **Exactly as long as the word.**

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
malayalam   ->  YES aalmymlaa
```

**Why this example?** Four different letters, one of them odd. It shows the middle letter and the a-to-z left half. Notice that `malayalam` is already a palindrome, but not the smallest one.

```text
bbaa        ->  YES abba
```

**Why this example?** Two palindromes are possible, `abba` and `baab`. It tests "smallest".

```text
ab          ->  NO
```

**Why this example?** The shortest word with no answer: two letters, each once.

```text
zzzzaaa     ->  YES azzazza
```

**Why this example?** The odd letter `a` appears 3 times, so it is in the middle **and** has a pair on each side. A solution that thinks "an odd letter only goes in the middle" loses two of its tiles.

We will use `malayalam` for our hand run. It has an odd letter, several even letters, and a left half with more than one kind of letter, so every rule shows.

Some observations:

- In a palindrome of length `n`, position `i` and position `n − 1 − i` hold the **same letter**. So letters come in **mirror pairs**.
- If `n` is odd, the **middle** position pairs with itself. It is the only place for a letter without a twin.
- So a palindrome can exist only if **every letter count is even**, except **at most one** odd count, which goes in the middle.
- The right half is **decided** by the left half: it is its mirror. So to make the whole palindrome small, we only need to make the **left half** small.

### Brute force

The most direct idea: try every arrangement of the letters, check each one, and keep the smallest palindrome. Better still, try the arrangements **in dictionary order**: start from the letters sorted a to z, and the first palindrome we meet is the answer.

```python
for p in all_arrangements_in_order(sorted(w)):
    if p == p[::-1]:
        return p
return ""
```

Let's run it by hand on `bbaa`, starting from the first arrangement. In order, the arrangements are `aabb`, `abab`, `abba`, `baab`, `baba`, `bbaa`. `aabb` is not a palindrome (`a` against `b`). `abab` is not (`a` against `b`). `abba` is. Stop: the answer is `abba`.

On `ab` the arrangements are `ab` and `ba`, and neither is a palindrome, so `NO`.

This is correct. But count the work. A word of `n` different letters has `n!` arrangements, and each check costs `n`. For 10 letters that is `3628800` arrangements; for 20 letters it is more than `2·10^18`. Our words have up to `5·10^5` letters. This idea cannot even finish a word of 15 letters.

What does the brute force waste? It looks at **orders**, but our observations say the answer depends only on **counts**. Let's list the usual ways to be faster:

- `O(n log n)` would be sorting the letters. That would give the a-to-z order for free, but we have not learned sorting yet, and we will not need it.
- `O(n)` means one walk over the word with `O(1)` work per letter. Counting the letters in 26 boxes is exactly that.

So the target is: count once, decide from the counts, and build the answer from the counts.

### Optimal

**Step 1: count.** Walk the word once and add 1 to box `ch − 'a'` for each letter.

**Step 2: decide.** Count how many boxes hold an **odd** number. If more than one, return `""`: some letter has no mirror place.

**Step 3: build the smallest.** The answer is `left + mid + reverse(left)`.

- `left` is the left half. Each letter `c` gives `cnt[c] / 2` copies to it, because the other half of its copies goes to the mirror side.
- To make `left` as small as possible, the **small letters must come first**. So we write the letters from `a` to `z`: all the `a`s that belong to the left half, then all the `b`s, and so on.
- `mid` is the one letter with an odd count, or nothing when every count is even. Its pairs (if its count is 3, 5, ...) still go into the halves like any other letter's.

```python
def smallest_palindrome(w):
    cnt = [0] * 26
    for ch in w:
        cnt[ord(ch) - ord("a")] += 1
    odd = 0
    for c in range(26):
        if cnt[c] % 2 == 1:
            odd += 1
    if odd > 1:
        return ""
    left = ""
    mid = ""
    for c in range(26):
        if cnt[c] % 2 == 1:
            mid = chr(ord("a") + c)
        half = cnt[c] // 2
        if half > 0:
            left += chr(ord("a") + c) * half
    return left + mid + left[::-1]
```

Let's run it by hand on `malayalam`, starting from index 0:

- Count: `m a l a y a l a m` gives `a = 4`, `l = 2`, `m = 2`, `y = 1`, and every other box `0`.
- Odd counts: only `y`. `odd = 1`, which is allowed.
- Walk `c` from `a` to `z`:
  - `a`: count 4, even. `half = 2`. `left = "aa"`.
  - `b` to `k`: count 0. Nothing.
  - `l`: count 2. `half = 1`. `left = "aal"`.
  - `m`: count 2. `half = 1`. `left = "aalm"`.
  - `n` to `x`: count 0. Nothing.
  - `y`: count 1, odd. `mid = "y"`. `half = 0`, nothing for the left.
  - `z`: count 0.
- Result: `"aalm" + "y" + "mlaa" = "aalmymlaa"`.

Check it: 9 letters, the same counts as `malayalam`, reads the same both ways. Good.

Now `chai`: the counts are `a = 1`, `c = 1`, `h = 1`, `i = 1`. Four odd counts, `odd = 4 > 1`, so we return `""` and print `NO`. The building loop never runs.

And `zzzzaaa`: `a = 3`, `z = 4`. One odd count. At `a`: odd, so `mid = "a"`, and `half = 1`, so `left = "a"`. At `z`: `half = 2`, `left = "azz"`. Result: `"azz" + "a" + "zza" = "azzazza"`. All three `a`s are used: one on each side and one in the middle.

Last, `bbaa`, the example with two possible answers. The counts are `a = 2` and `b = 2`, no odd count, so `mid` stays empty. At `a`: `half = 1`, `left = "a"`. At `b`: `half = 1`, `left = "ab"`. Result: `"ab" + "" + "ba" = "abba"`. The brute force needed three arrangements to find this; the counts found it in one walk over 26 boxes, and they would find it just as fast for a word of `5·10^5` letters.

A quick way to check any answer by hand: read it backwards (it must be the same), count its letters (they must match the word), and look at its first half (the letters must never go down from left to right, like `a a l m`). If all three hold, it is the smallest palindrome.

> **Note:** Why is this the smallest? Compare any two palindromes made from these letters at their first difference. That first difference is in the left half (or in the middle, which has only one choice), because the right half is just the mirror. Our left half has, at every place, the smallest letter that is still available for the left half. No other left half can have a smaller letter at its first difference, so no other palindrome is smaller.

#### Why at most one odd count

Think of the palindrome as pairs of mirror places: (0, n − 1), (1, n − 2), and so on. Each pair holds two copies of one letter. If `n` is even, every place is in a pair, so every letter count is even. If `n` is odd, the middle place is alone, and exactly one letter has one copy without a twin: exactly one odd count. In both cases, two odd counts are impossible. And the other way round: if at most one count is odd, our building step always succeeds. So the rule is both needed and enough.

#### Three wrong turns

Let's collect the slips, because each one is a real habit.

- **Allowing two odd letters.** It is easy to write `odd > 2` or to forget the check and just build. On `ab` such code puts one of the letters in the middle, loses the other one, and prints `YES b`. **Lesson: a palindrome has one middle. Every other letter needs a twin.**
- **Putting the odd letter at the end.** The code builds `left + reverse(left) + mid`. On `nitin` that is `in + ni + t = innit`, which is not even a palindrome. **Lesson: the middle letter goes between the halves. Check your answer by reading it backwards.**
- **Building the left half from `z` down to `a`.** The result is a real palindrome with the right letters, so it looks correct. But `bbaa` gives `baab`, which is the **biggest**. **Lesson: when a problem asks for the smallest in dictionary order, put the smallest choice first at every place, and that means walking `a` to `z`.**

#### Recap

1. Count the letters in 26 boxes.
2. More than one odd count: `NO`.
3. Left half: each letter `a` to `z`, `cnt / 2` times. Middle: the odd letter, if any. Right half: the left half reversed.

As pseudocode:

```text
count cnt[0..25]
if number of odd cnt[c] > 1: return ""
left = "", mid = ""
for c = 0 .. 25:
    if cnt[c] is odd: mid = letter c
    append letter c, cnt[c] / 2 times, to left
return left + mid + reverse(left)
```

## Writing The Solution

If the examples and the pseudocode are done, this part is easy. Some sanity checks before we write:

- Are the 26 boxes fresh for **every** word?
- Is the check `odd > 1`, so that exactly one odd letter is still allowed?
- Does the left half walk from `a` to `z`?
- Does an odd letter with count 3 or more still put its pairs into the halves?
- Is the middle letter **between** the halves?
- In C++, is the right half made with `string(left.rbegin(), left.rend())`, and in Java with `new StringBuilder(left).reverse()`, so that `left` itself is not changed?

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample: each letter that gives copies to the left half, the middle letter, and the answer.

[[visual:form-palindrome-dry-run]]

### What is the time complexity?

Counting walks the word once: `O(n)`. Checking the odd counts and building walk the 26 boxes, and writing the answer writes `n` letters: `O(26 + n)`. The time complexity is `O(n)` per word and `O(total letters)` for all words. The brute force was `O(n! · n)`.

### What is the space complexity?

`O(1)` for the 26 boxes, plus `O(n)` for the answer we return. We cannot do better, because the answer itself has `n` letters.

### Interesting observations

- The given order of the letters never mattered. Only the counts did. When a problem lets you rearrange freely, the counts are usually the whole story.
- "Is it possible?" and "build the smallest" used the same counts. One walk gave us everything.
- Walking the boxes from `a` to `z` is a way to get sorted output without sorting, the same trick as in `common-letters-two-words`.
- The right half is fixed by the left half. Reducing a problem to "only half of it is free" is a common palindrome idea.

### Common mistakes

- Allowing two or more odd counts.
- Putting the odd letter at the start or the end instead of the middle.
- Building the left half from `z` to `a`, or in the order of the input.
- Dropping the pairs of an odd letter whose count is 3 or more.
- Reusing the boxes from the previous word without clearing them.

### Edge cases our tests check

Words of one letter and of two equal and two different letters, words with no odd count, words with one odd count of 1 and of 3, words with two and three odd counts, every letter twice, the odd letter being the smallest letter, a word of `5·10^5` letters, and `10^4` short words in one test.

### Interview follow-ups

- "Only say YES or NO." Steps 1 and 2 are enough: `O(n)` time and `O(1)` space.
- "Print the biggest palindrome." Walk the left half from `z` to `a`.
- "How many letters must be removed so that a palindrome is possible?" Every odd count but one must lose one letter: the answer is `max(0, odd − 1)`.
- "Count how many different palindromes are possible." That needs counting arrangements of the left half, a combinatorics question for later.

### Related problems

`anagram-check` also compares only the counts of letters. `palindrome-word` checks a fixed order; here the order is ours to choose. `almost-palindrome-pairs` keeps the order and changes letters instead.

**Reflection links a new idea to an old one: the 26 count boxes from anagrams answer whether a palindrome is possible, and walking them from a to z builds the smallest one.**
