## Problem

**One line of small-letter words with any spacing. Print the words from the last to the first, one space between words, no spaces at the ends. Write `reverseWords(line)`.**

```text
Input:  "  rain  stops   play at lunch "
Output: "lunch at play stops rain"
```

The quotes only show the ends of the lines. The five words come out in the other order, and every word keeps its own spelling. The messy spaces of the input are gone.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, when the output is a line of text, ask exactly how it must be spaced. "One space between words, none at the ends" is a rule the judge checks character by character.

Let's break the statement into its **key parts**:

- We get **one whole line** with spaces inside, so we read the full line.
- The input can have **extra spaces** anywhere: between words, at the start, at the end.
- We reverse the **order of the words**, not the letters. `stops` stays `stops`.
- The output has **exactly one space** between two words and **none at the ends**.

Before any logic, let's write the shape of the code we will fill in:

```cpp
string reverseWords(const string& line) {
    // 1) collect the words
    // 2) build the answer from the last word to the first
}
```

We don't know the body yet. But we already see two separate jobs, and doing them one after the other keeps each one simple.

### Questions about the line

- Can the line be only spaces? **No**. At least 1 word.
- Several spaces between words? **Yes.**
- Spaces at the start or the end? **Yes.**
- Only small letters in words? **Yes.**
- How long? **Up to 10^5 characters.**

> **Note:** The input spacing and the output spacing are two different things. We throw the input spaces away completely and write our own spaces, one between each pair of words.

### Questions about the output

- One line. With one word, just that word.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
"hi there"        ->  "there hi"
```

**Why this example?** The simplest case: two words, one space. The words swap places.

```text
"one two  three"  ->  "three two one"
```

**Why this example?** It shows that the letters stay in order inside each word. Reversing the whole line would give `eerht  owt eno`, with the double space too.

```text
"  ab   cd  "     ->  "cd ab"
```

**Why this example?** Spaces at both ends and a wide gap in the middle. The output must still have exactly one space and nothing at the ends.

We will hand run `"  ab   cd  "`, the messiest of the three.

Some observations:

- We need the **last word first**, but we read the line from the start. So we must **store** the words before we can print them.
- Once the words are in a list, this is the **reverse loop** from arrays: index from `size - 1` down to `0`.
- The spacing rule is easy if we think of it as: **a space comes before every word except the first one we print**.

### Brute force

Use the language's ready-made tools: split into a list, reverse the list, join with single spaces.

```python
words = line.split()
words.reverse()
print(" ".join(words))
```

This is correct and short. But it hides both things we want to practise here: the reverse loop over a list, and getting the spaces exactly right by hand. In C++ and Java there is no one-line `join`, so we need the loop anyway.

### Optimal

Step 1: read the words into a list with a word reader, which skips any number of spaces. Step 2: walk the list from the end and add each word to the answer, with a space before it only if the answer is not empty.

```python
def reverse_words(line):
    words = line.split()
    r = ""
    for k in range(len(words) - 1, -1, -1):
        if r != "":
            r += " "
        r += words[k]
    return r
```

Let's run it by hand on `"  ab   cd  "`:

- The word reader skips the two spaces, reads `ab`, skips three spaces, reads `cd`, and skips the last spaces. `words = [ab, cd]`.
- `k = 1`: `r` is empty, so no space. `r = cd`.
- `k = 0`: `r` is not empty, so add a space, then `ab`. `r = cd ab`.
- The loop ends. We print `cd ab`: one space, nothing at the ends.

> **Note:** "Add a space before every word except the first" and "add a space after every word except the last" are both correct. Pick one and check it with a one-word line: the answer must be the word alone.

A wrong turn worth seeing: in Java, `line.split(" ")` on `"a  b"` gives `["a", "", "b"]`. If we join those pieces back with spaces, the empty piece turns into an extra space and we print `b  a`. **Lesson: when the input spacing is messy, never copy it into the output. Collect only the real words, then write your own spaces.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Do we collect only real words, with no empty pieces? Yes, the word reader skips spaces.
- Does the loop include index 0? Yes, `k >= 0`.
- Is there a space before every word except the first one printed? Yes.
- Do we keep each word's letters as they are? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: the stored words, and the answer growing from the last word.

[[visual:reverse-words-dry-run]]

### What is the time complexity?

Reading the words looks at each character once, and building the answer copies each letter once, so the time complexity is `O(length of the line)`.

### What is the space complexity?

`O(length)`: the list of words and the answer string.

### Interesting observations

- The problem is two old patterns in a row: "split a line into words" and "reverse loop over a list".
- Storing first and printing later is the general answer whenever the output order is not the input order.
- Writing our own spaces made all the messy input cases the same case.

### Common mistakes

- Reversing the characters of the whole line, so words come out spelled backwards.
- Keeping the extra spaces by splitting on single spaces.
- Stopping the reverse loop at `k > 0`, which loses the first word.
- Printing a space after every word, which leaves a space at the end of the line.

### Edge cases our tests check

One word after spaces, two spaces between every pair, equal words, spaces at both ends, one-letter words (where reversing letters looks right), 50,000 one-letter words, one word of 10^5 letters, and a short word in the middle of about 49,000 spaces on each side.

### Interview follow-ups

- "Do it in place in a char array." Reverse the whole array, then reverse each word back.
- "Keep the original spaces between words, only swap the words." Then store the gaps too, and print them in reverse order between the words.

**Reflection links a new idea to an old one: reversing the words of a line is the array reverse loop, run over words that a reader collected for us.**
