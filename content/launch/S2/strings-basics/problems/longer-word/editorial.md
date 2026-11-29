## Problem

**For each pair of words, print the longer one. If both have the same length, print the one that comes first in dictionary order. Write the function `longerWord(a, b)`.**

```text
Input            Output
5                jalebi
laddoo jalebi    coffee
chai coffee      apple
mango apple      Zebra
Zebra apple      rice
rice rice
```

`laddoo` and `jalebi` have the same length, and `jalebi` comes first. `coffee` is longer than `chai`. `Zebra` beats `apple` because capital letters come before small letters.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. When a problem has a tie-break, ask exactly what decides the tie, and whether capitals and small letters are treated alike.

Let's break the statement into its **key parts**:

- We get `t` **rounds**, each with two words `a` and `b`.
- **First rule:** the longer word wins.
- **Second rule, only on equal length:** the word that comes **first in dictionary order** wins.
- Dictionary order uses **character codes**, so every capital letter comes before every small letter.
- If both words are the same, the answer is that word.

Before any logic, let's write the shape of the code we will fill in:

```cpp
string longerWord(const string& a, const string& b) {
    // compare lengths first;
    // only on a tie, compare the words in dictionary order
}
```

We don't know the body yet. But we know what goes in (two words), what comes out (one of them), and that the two rules have a fixed order.

### Questions about the words

- Can a word be empty? **No**. Each word has at least 1 letter.
- How long can a word be? **Up to 30 letters.**
- Which characters? **Capital and small English letters.** No digits.
- Can the two words be the same? **Yes.** Then either one is the answer.
- Does `Kite` equal `kite`? **No.** They are different words, and `Kite` comes first.

> **Note:** "Do capitals count?" changes the answer here. `Zebra` comes before `apple` because `'Z'` has code 90 and `'a'` has code 97. If the problem wanted to ignore case, it would have to say so.

### Questions about the output

- One word per round, written exactly as it was given.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
chai coffee     ->  coffee
```

**Why this example?** The simplest case: the lengths differ, so the first rule decides. Note that `chai` comes first in the dictionary, but that does not matter.

```text
laddoo jalebi   ->  jalebi
```

**Why this example?** Equal lengths, so the second rule decides, and the answer is the **second** word given. A solution that keeps the first word on a tie fails here.

```text
Zebra apple     ->  Zebra
```

**Why this example?** Equal lengths with a capital letter. It checks that we use real character codes, not the way a person reads a dictionary.

We will hand run `laddoo jalebi`, because the tie is where the thinking is.

Some observations:

- The length check is `O(1)`: both lengths are known.
- The dictionary check only runs on a tie, and it stops at the **first** position where the words differ.
- The two rules never fight: the first one decides whenever it can.

### Brute force

The most direct idea: compare the lengths, and on a tie walk both words from index `0` ourselves.

```python
def longer_word(a, b):
    if len(a) != len(b):
        return a if len(a) > len(b) else b
    for i in range(len(a)):
        if a[i] != b[i]:
            return a if a[i] < b[i] else b
    return a
```

This is correct. It is exactly what the built-in string compare does inside, so we can let the language do it.

### Optimal

The lesson gave us the compare: `a < b` in C++ (and Python), `a.compareTo(b)` in Java, which is **negative** when `a` comes first.

```python
def longer_word(a, b):
    if len(a) != len(b):
        if len(a) > len(b):
            return a
        return b
    if a < b:
        return a
    return b
```

Let's run it by hand on `laddoo jalebi`:

- `len(a) = 6`, `len(b) = 6`. Equal, so the first rule does not decide.
- `a < b`? Index `0`: `'l'` against `'j'`. They differ, and `'j'` (106) is smaller than `'l'` (108), so `jalebi` comes first. `a < b` is false.
- Return `b`, which is `jalebi`.

And `chai coffee`: lengths `4` and `6` differ, `6` is bigger, return `coffee`. The dictionary compare never runs.

> **Note:** In Java, `compareTo` returns the **difference** of the first two different characters (or of the lengths if one word is the start of the other). For `dosa` and `idli` it is `'d' − 'i' = −5`. So always test `< 0`, `== 0` or `> 0`, never `== −1`.

A wrong turn worth seeing: "dictionary order already puts things in order, so `return a < b ? a : b` is enough". On `chai coffee` it returns `chai`, the shorter word. **Lesson: when there are two rules, each one must get its own check, in the right order.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is the length compared **first**?
- On a tie, do we return the word that comes first, whichever position it was given in?
- In Java, do we use `compareTo(...) < 0`, and never `==` or `<` on Strings?
- Do equal words still return a word? Yes: `a < b` is false, so `b` is returned, and it is the same word.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: the two lengths of each round and the winner.

[[visual:longer-word-dry-run]]

### What is the time complexity?

The length check is `O(1)`. The dictionary compare reads at most the whole word, so one round is `O(length)`. The time complexity over all rounds is `O(total input size)`.

### What is the space complexity?

`O(1)` extra. We return one of the two words we already have.

### Interesting observations

- A tie-break is a second comparison that runs only when the first one says "equal". Many problems sort or choose by one key, then another.
- Dictionary order and "how a person reads a dictionary" are not the same once capitals appear.
- `compareTo` tells you more than "smaller or not": its value is a real difference. Only its sign is safe to use.

### Common mistakes

- On a tie, printing the first word given.
- Comparing only in dictionary order and forgetting the lengths.
- In Java, testing `a.compareTo(b) == -1`.
- In Java, comparing with `==`, which compares objects, not text.
- Thinking `Kite` and `kite` are the same word.

### Edge cases our tests check

Words where one is the start of the other, words that differ only at the last letter, capital and small forms of the same word, the same word twice, length 1 against length 30, ties where the winner is the second word, and 10,000 rounds.

### Interview follow-ups

- "Ignore case in the tie-break." Lowercase copies of both words, compare those, but return the original word.
- "Find the longest of `n` words, with the same tie-break." Keep a running best and call `longerWord(best, next)` for each new word.

**Reflection links a new idea to an old one: choosing the longer word with a tie-break is the same running-best idea as `maxOfTwo`, but the comparison now has two keys, length and then dictionary order.**
