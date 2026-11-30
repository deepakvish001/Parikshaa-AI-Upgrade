## Problem

**One line of text. Remove every vowel, small or capital, and keep every other character in its place. Print the new line and then the number of vowels removed.**

```text
Input          Output
Chai, yaar?    Ch, yr?
               4
```

The vowels `a`, `i`, `a`, `a` go. The `y`, the comma, the space and the `?` stay.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** This is a revision problem, so the statement does not name the tool. Three small words carry the rules here: "small and capital", "`y` stays" and "even two spaces in a row". Ask about each one before you code.

Let's break the statement into its **key parts**:

- The input is **one line**, read as a **whole line**. Spaces inside it are real characters.
- A vowel is one of **10 characters**: `a e i o u A E I O U`. Not `y`.
- Every other character is **kept in order**: letters, digits, punctuation and spaces.
- We print **two lines**: the new text, then the **count** of removed vowels.

We write the whole program ourselves, so let's write its shape first:

```cpp
int main() {
    // read the whole line with getline
    // kept = empty string, removed = 0
    // for each character c of the line:
    //     if c is one of the 10 vowels: removed++
    //     else: kept += c
    // print kept, then removed
    return 0;
}
```

### Questions about the input

- Can the line have capital letters? **Yes**. `A` is a vowel too.
- Is `y` a vowel here? **No**. The statement says so.
- Can there be two spaces in a row? **Yes**. Both must stay.
- How long can the line be? **Up to 2·10^5 characters**. So building the answer must be `O(n)`.

### Questions about the output

- Can the new line be empty? **No**. The first and last characters are never vowels or spaces.
- Can the count be `0`? **Yes**, when the tweet has no vowels.

## Coming Up With The Solution

Let's look at a few examples first.

```text
Chai, yaar?            ->  Ch, yr?        4
```

**Why this example?** It is short and has a `y` in it. A `y` looks like a vowel, but it must stay.

```text
GO INDIA, GO!          ->  G ND, G!       5
```

**Why this example?** Every vowel here is a capital. A check for only `a e i o u` would remove nothing.

```text
B  O  B                ->  B    B         1
```

**Why this example?** It has two spaces on each side of the `O`. When the `O` goes, four spaces stand together, and all four must be printed.

Some observations:

- Each character is decided **on its own**: vowel or not. No character depends on its neighbours.
- So this is one walk over the line, the **build** method from the module: start with an empty answer and append what we keep.
- The count of removed vowels is just `length of the line − length of the answer`, but counting while we walk is just as easy.

### Brute force

The most direct idea: for each of the 10 vowels, walk the line and cut out every copy of it, making a new string each time.

```python
for v in "aeiouAEIOU":
    rebuilt = ""
    for c in tweet:
        if c == v:
            removed += 1
        else:
            rebuilt = rebuilt + c
    tweet = rebuilt
```

This is correct. But it walks the line 10 times, and `rebuilt = rebuilt + c` can copy the whole string for every character. In Java or C++ with `s = s + c` that is about `n² / 2` copies, far too slow for `2·10^5`.

### Optimal

Walk the line **once**. For each character, ask one question: is it one of the 10 vowels? If yes, add one to `removed`. If no, append it to `kept`.

Let's run it by hand on `Chai, yaar?`, starting from index 0:

- Index 0 is `C`. Not a vowel. `kept = C`.
- Index 1 is `h`. Keep it. `kept = Ch`.
- Index 2 is `a`. A vowel. `removed = 1`.
- Index 3 is `i`. A vowel. `removed = 2`.
- Index 4 is `,` and index 5 is a space. Keep both. `kept = Ch, ` (with the space).
- Index 6 is `y`. Not a vowel here. `kept = Ch, y`.
- Indices 7 and 8 are `a`, `a`. `removed = 4`.
- Index 9 is `r` and index 10 is `?`. Keep both. `kept = Ch, yr?`.

We print `Ch, yr?` and then `4`, the expected output.

> **Note:** Append with `kept += c` in C++ or a `StringBuilder` in Java. Both add one character at the end without copying the whole string. Java's `String +=` in a loop makes a new string every time.

A wrong turn worth seeing: a quick way to check vowels is `c == 'a' || c == 'e' || ...` with only the small letters. It passes `Chai, yaar?`. On `GO INDIA, GO!` it prints the tweet unchanged and `0`. **Lesson: when the statement says "small and capital", put a capital letter in your own test before you submit.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Do we read the line with `getline` (C++) or `nextLine()` (Java), so spaces are kept? Yes.
- Does the vowel check cover all 10 characters, and not `y`? Yes. In C++ we lowercase first with `tolower` and compare with 5 letters.
- Do we build the answer with `+=` or a `StringBuilder`? Yes.
- Is `removed` printed on its own line, after the text? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, character by character: what is kept and what is counted.

[[visual:vowel-free-tweets-dry-run]]

### What is the time complexity?

Each character is looked at once, and the vowel check is a few comparisons, so the time complexity is `O(n)` for a line of `n` characters. Appending a character with `+=` or a `StringBuilder` is `O(1)` on average.

### What is the space complexity?

`O(n)` for the line and the answer.

### Interesting observations

- The method is "walk once and build": decide each character, append what stays.
- Case rules come from the statement. Here both cases count; in another problem only small letters might.
- The count can be checked a second way: `length of the input − length of the output`.

### Common mistakes

- Removing only the small vowels.
- Removing `y` as well.
- Reading the tweet word by word and joining with one space, which turns two spaces into one.
- Building the answer with Java `String +=` in a loop, which is too slow on a long line.

### Edge cases our tests check

A tweet of one character, a tweet with no vowels, a tweet where everything between the first and last character is a vowel, capital vowels only, many `y` and `Y`, two and three spaces in a row, and a line of `2·10^5` characters.

### Interview follow-ups

- "What if vowels had to be replaced by `*` instead of removed?" Same walk; append `*` instead of skipping.
- "What if you had to print the vowels you removed, in order?" Keep a second builder for them.

**Reflection links a new idea to an old one: this is the character-by-character walk from the first strings chapter, with the building rule from the last one.**
