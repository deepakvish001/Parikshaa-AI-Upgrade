## Problem

**For each pair of words, print the one that comes first in dictionary order by character codes, or `EQUAL` if they are the same text. Write the function `firstInOrder(a, b)`.**

```text
Input              Output
3                  Zoo
apple Zoo          car
car cart           EQUAL
mango mango
```

`Z` (code 90) is smaller than `a` (code 97), so `Zoo` comes first. `car` is the start of `cart`, so the shorter word comes first. The last pair is the same text.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. "Dictionary order" can mean the order of a printed dictionary or the order of character codes. Ask which one, because `Zoo` and `apple` swap places.

Let's break the statement into its **key parts**:

- We get `t` **pairs** of words.
- For each pair we print **one word**, the one that comes first, or the text `EQUAL`.
- The order is by **character codes**: every capital letter (65 to 90) comes **before** every small letter (97 to 122).
- If one word is the **start** of the other, the **shorter** word comes first.

Before any logic, let's write the shape of the code we will fill in:

```cpp
string firstInOrder(const string& a, const string& b) {
    // return a, b or "EQUAL"
}
```

We don't know the body yet. But we know what goes in (two words), what comes out (one of them, or `"EQUAL"`), and that the decision is made at the first index where they differ.

### Questions about the words

- Can a word be empty? **No**. At least 1 letter.
- How long? **Up to 30 letters.**
- Which characters? **Capital and small English letters.**
- Can the words have different lengths? **Yes.**

### Questions about the output

- One line per pair: the winning word **exactly as it was given**, or `EQUAL`.
- Can there be a tie between different words? **No**. Two different texts always have a first difference, or one is shorter.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
Kiran Kavya  ->  Kavya
```

**Why this example?** The first letters are equal, so the decision moves to index 1. It shows the step-by-step rule.

```text
apple Zoo    ->  Zoo
```

**Why this example?** It breaks the printed-dictionary habit. By codes, `Z` (90) is smaller than `a` (97).

```text
car cart     ->  car
```

**Why this example?** There is no different letter at all inside the shorter word. It checks the "runs out first" rule.

Let's compare `Kiran` and `Kavya` by hand, starting from index 0:

- index 0: `K` and `K`, equal codes 75 and 75, go on;
- index 1: `i` (105) and `a` (97), **different**. `97 < 105`, so `Kavya` comes first. Stop.

And `car` with `cart`:

- index 0, 1, 2: `c`, `a`, `r` are equal in both;
- index 3: `car` has no index 3. It ran out first, so `car` comes first.

Some observations:

- Only the **first difference** matters. Letters after it never change the answer: `Kavya` beats `Kiran` even though `y` is a late letter.
- The length matters only when one word is the start of the other.
- Equal text is the only case for `EQUAL`.

### Brute force

The hand run turns into code directly:

```python
def first_in_order(a, b):
    i = 0
    while i < len(a) and i < len(b):
        if ord(a[i]) < ord(b[i]):
            return a
        if ord(a[i]) > ord(b[i]):
            return b
        i += 1
    if len(a) < len(b):
        return a
    if len(b) < len(a):
        return b
    return "EQUAL"
```

This is correct, and its cost is `O(length)`. The loop stops at the shorter length, so no index is read past the end.

### Optimal

Every language has this rule built in:

- **C++**: `a.compare(b)` is negative if `a` comes first, `0` if equal, positive if `b` comes first. `a < b` also works.
- **Java**: `a.compareTo(b)`, with the same three signs. `<` does not compile for strings.
- **Python**: `a < b` does the same walk.
- **C**: `strcmp(a, b)`.

```python
def first_in_order(a, b):
    if a < b:
        return a
    if b < a:
        return b
    return "EQUAL"
```

A wrong turn worth seeing: many people lowercase both words "to be fair" and then compare. That gives a printed dictionary, where `apple` comes before `Zoo`. Here the order is by codes, so it is wrong, and it also calls `Ravi` and `ravi` `EQUAL`. **Lesson: read which order the problem asks for. Codes put capitals first.** A second slip is the sign: `a.compareTo(b) > 0` means `a` comes **after** `b`.

> **Note:** A quick way to remember the sign: `a.compareTo(b)` behaves like `a - b`. Negative means `a` is "smaller", so it comes first.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Negative returns `a`, positive returns `b`, zero returns `"EQUAL"`? Yes.
- No lowercasing? Yes.
- Do we print the word as given, with its own capitals? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: each pair and the word that comes back.

[[visual:which-first-dry-run]]

### What is the time complexity?

One comparison walks at most the shorter length, so it is `O(length)`. Over all pairs the time complexity is `O(t · |s|)`, the size of the input.

### What is the space complexity?

`O(1)` extra.

### Interesting observations

- `compare` is the general tool: `==` is just "compare gives 0".
- The order of numbers written as text is different: `"10"` comes before `"9"`, because `'1'` is smaller than `'9'`. That is the idea behind `version-compare` later in this chapter.
- Sorting a list of names uses exactly this comparison, again and again.

### Common mistakes

- Lowercasing both words when the order is by codes.
- Looking only at the first letter.
- Reading the sign of `compareTo` the wrong way round.
- Forgetting the "shorter word first" rule and printing `EQUAL` for `car` and `cart`.

### Edge cases our tests check

A capital word against a small word, words that differ only in case at different indexes, one word being the start of the other in both orders, the same first letter with a later difference, equal words, and the longest words of 30 letters that differ only at the end.

### Interview follow-ups

- "Ignore case, but if two words are equal without case, put the capital one first." Compare the lowercased words first, then the original words to break the tie.
- "Find the first word in a list of `n` words." Keep a running best and compare each new word with it, the same idea as a running maximum.

**Reflection links a new idea to an old one: dictionary order is a walk from index 0 that stops at the first difference, the same walk as checking equality, with a smaller-or-bigger decision at the end.**
