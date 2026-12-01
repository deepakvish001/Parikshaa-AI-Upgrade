## Problem

**For each word, print how many letters are vowels (`a e i o u`, small or capital) and how many are consonants. `y` is a consonant. Write `isVowel(c)` and `countVowels(w)`.**

```text
Input     Output
3         2 3
Mango     0 3
SKY       2 2
Idli
```

`Mango` has `a` and `o`: 2 vowels, 3 consonants. `SKY` has no vowel at all, because `Y` is a consonant here. `Idli` starts with a capital `I`, and a capital vowel is still a vowel: 2 and 2.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask about letter case before you write code. "Can the input have capital letters?" is a one-word question, and the answer often decides whether your solution is right.

Let's break the statement into its **key parts**:

- We get `t` **words**, one per line.
- A word has **only letters**, and they can be **small or capital**, even mixed in one word.
- The vowels are **exactly five letters**: `a e i o u`. **`y` is not a vowel** in this problem.
- For each word we print **two numbers**: vowels first, then consonants.
- The problem asks for **two functions**: `isVowel` answers a question about one letter, and `countVowels` uses it on a whole word.

Before any logic, let's write the shape of the code we will fill in:

```cpp
bool isVowel(char c) {
    // true for a e i o u, small or capital
}

int countVowels(const string& w) {
    // walk the word and count the letters where isVowel says yes
}
```

We don't know the bodies yet. But we know what goes in (one letter, then one word), what comes out (true or false, then a count), and who calls whom.

### Questions about the words

- Can a word be empty? **No**. It has 1 to 60 letters.
- Can a word have digits or spaces? **No**. Only letters.
- Can a word mix cases, like `bAnAnA`? **Yes.**
- Is `y` a vowel? **No**, always a consonant here.
- How many words? **Up to 10^4.**

> **Note:** Every letter is either a vowel or a consonant. So we only need to count one group. The other group is the length of the word minus the first count.

### Questions about the output

- One line per word, in the input order.
- Two numbers with one space between them. A word with no vowel prints `0` first.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
Mango   ->  2 3
```

**Why this example?** The simplest case: a normal word with small vowels. It checks the basic count and the subtraction for consonants.

```text
SKY     ->  0 3
```

**Why this example?** No vowel at all, all capitals, and a `Y`. A solution that thinks `y` is a vowel prints `1 2`.

```text
Idli    ->  2 2
```

**Why this example?** The first letter is a **capital vowel**. A solution that only checks `a e i o u` in small letters counts `I` as a consonant and prints `1 3`.

We will hand run `Idli`, because the capital `I` is the trap that catches most people.

Some observations:

- We must look at **every** letter. A vowel can be anywhere.
- The case of a letter does not change whether it is a vowel. So we can **make the letter small first**, and then we only need five comparisons.
- Consonants need no work of their own: `consonants = length - vowels`.

### Brute force

The most direct idea: make a small copy of the word, then count each vowel with a separate pass, and add the five counts.

```python
def count_vowels(w):
    small = w.lower()
    return small.count("a") + small.count("e") + small.count("i") + small.count("o") + small.count("u")
```

This is correct. But it walks the word five times, it builds a new string, and it hides the helper idea we want to practise: one function that answers a question about one letter.

### Optimal

First the small question: is one letter a vowel? Make it small, then compare it with the five vowels.

```python
def is_vowel(c):
    return c.lower() in "aeiou"
```

In C++ this is `char lower = tolower(c);` followed by five `==` checks joined by `||`. In Java it is `Character.toLowerCase(c)`.

Now the word: walk it once, and add 1 each time `is_vowel` says yes.

```python
def count_vowels(w):
    v = 0
    for c in w:
        if is_vowel(c):
            v += 1
    return v
```

Let's run it by hand on `Idli`, starting from index 0:

- `w[0] = 'I'`. Small form `i`, which is in `aeiou`. So `v = 1`.
- `w[1] = 'd'`. Small form `d`, not a vowel. `v` stays 1.
- `w[2] = 'l'`. Not a vowel. `v` stays 1.
- `w[3] = 'i'`. A vowel. So `v = 2`.
- The word ends. `countVowels` returns 2, and the consonants are `4 - 2 = 2`. We print `2 2`.

> **Note:** We never wrote a check for capital vowels. Making the letter small first turned ten cases (`a`, `A`, `e`, `E`, ...) into five. Turning many cases into a few is a habit worth keeping.

A wrong turn worth seeing: many people first write `c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u'` and test it on `Mango`. It works, so they move on. Then `Idli` prints `1 3`. **Lesson: when the input can have both cases, test one word with a capital vowel before you trust the code.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does `isVowel` handle capital letters? Yes, it makes the letter small first.
- Is `y` left out of the vowel list? Yes, only five letters.
- Do we start `v` at 0 for every word? Yes, `v` is a local variable of `countVowels`.
- Do we print vowels first and consonants second? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: every vowel found, and what is printed for each word.

[[visual:vowels-dry-run]]

### What is the time complexity?

Each letter is checked once with at most five comparisons, so each word takes `O(length)` and the time complexity is `O(total length of all words)` overall.

### What is the space complexity?

`O(1)` extra: one counter. We also keep the output text.

### Interesting observations

- A tiny helper like `isVowel` makes the counting loop read like English: "if it is a vowel, add one".
- Counting one group and subtracting is a common trick. It also saves us from a second function that could disagree with the first.
- Making a letter small first is the same idea as `c - 'a'`: change the data into a simple form, then the logic is short.

### Common mistakes

- Checking only small vowels, so capital vowels are lost.
- Counting `y` as a vowel. In English class it sometimes sounds like one, but the rule here is clear.
- Counting consonants as "small letters that are not vowels", which loses every capital consonant.
- Forgetting to reset the count between words, when the counter is written outside the function.

### Edge cases our tests check

Words of only `y` and `Y`, words of only vowels in both cases, words that start with a capital vowel, one-letter words, words of the full 60 letters, and 10,000 words in one test.

### Interview follow-ups

- "What if the text also has digits and spaces?" Then consonants are no longer `length - vowels`; count letters that are not vowels with `isalpha`.
- "Which vowel appears most often?" Use a count array of 5 boxes, or of 26 boxes and look only at the vowels.

**Reflection links a new idea to an old one: `isVowel` is a question about one character, and `countVowels` is the old counter loop that asks it again and again.**
