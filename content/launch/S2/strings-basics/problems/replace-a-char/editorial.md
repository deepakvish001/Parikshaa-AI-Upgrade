## Problem

**You get a word `s` and two characters `x` and `y`. Print the word with every `x` replaced by `y`. Write the function `replaceChar(s, x, y)`: in C++ change `s` in place, in Java and Python build a new string.**

```text
Input          Output
malayalam      meleyelem
a e
```

The word has `a` at indexes 1, 3, 5 and 7. Each one becomes `e`; the `m` and `l` letters stay.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Here ask: "Should I change the string I got, or return a new one?" The answer depends on the language, and it is the real lesson of this problem.

Let's break the statement into its **key parts**:

- We get **one word** `s`, then **two characters** `x` and `y`.
- **Every** `x` becomes `y`, not only the first one.
- Every other character **stays as it is**, in its place.
- The match is **exact**: `a` and `A` are different characters.

Before any logic, let's write the shape of the code we will fill in:

```cpp
void replaceChar(string& s, char x, char y) {
    // change every x in s to y, in place
}
```

```java
static String replaceChar(String s, char x, char y) {
    // a String cannot change: build and return a new one
}
```

We don't know the body yet. But we know what goes in, what comes out, and that C++ and Java will look different, because a C++ `string` can change and a Java `String` cannot.

### Questions about the word

- Can the word be empty? **No**. At least 1 character.
- How long can it be? **Up to 2·10^5 characters.** We want one pass, with no copying inside the loop.
- Which characters? **Letters and digits.**

### Questions about `x` and `y`

- Can `x` be missing from the word? **Yes**. Then the word is printed unchanged.
- Can `x` and `y` be equal? **Yes**. Then nothing changes either.
- Can `y` already be in the word? **Yes**. Those characters stay; we only look for `x`.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
malayalam, x = a, y = e  ->  meleyelem
```

**Why this example?** `x` appears four times, spread out. It catches code that stops after the first change.

```text
banana, x = a, y = o     ->  bonono
```

**Why this example?** The last character is `x`. It catches a loop that stops one index too early.

```text
Banana, x = B, y = b     ->  banana
```

**Why this example?** Only the capital `B` matches. It checks that the match is exact.

Let's run `malayalam` by hand, starting from index 0:

- index 0: `m`. Not `a`. Stays.
- index 1: `a`. Match: it becomes `e`. Now `melayalam`.
- index 2: `l`. Stays.
- index 3: `a`. Becomes `e`. Now `meleyalam`.
- indexes 4 to 8: `y` stays, index 5 `a` becomes `e`, `l` stays, index 7 `a` becomes `e`, `m` stays.
- Final: `meleyelem`.

Some observations:

- We look at **every** index once. Any of them could be `x`.
- A change at one index never affects another index.
- The length of the word never changes, so the answer fits in the same boxes.

### Brute force

A direct idea: build the answer from an empty string, adding one character at a time.

```python
result = ""
for ch in s:
    if ch == x:
        result = result + y
    else:
        result = result + ch
```

This is correct. But `result + y` makes a **new** string each time, and in Java (or in some Python cases) that copies everything built so far. For 2·10^5 characters that can be about 2·10^10 character copies, far too slow.

### Optimal

Change the boxes, not the whole string:

- **C++**: a `string` can change, so `s[i] = y` directly. No copy at all.
- **Java**: copy once into `char[] chars = s.toCharArray()`, change `chars[i] = y`, then `new String(chars)`.
- **Python**: copy once into `chars = list(s)`, change it, then `"".join(chars)`.

```python
def replace_char(s, x, y):
    chars = list(s)
    for i in range(len(chars)):
        if chars[i] == x:
            chars[i] = y
    return "".join(chars)
```

Java also has `s.replace(x, y)`, which does the same work. A wrong turn worth seeing: writing `s.replace(x, y);` on its own line and then printing `s`. The program prints the **old** word, because a Java `String` never changes: `replace` builds a new string and returns it, and this code throws it away. The fix is `s = s.replace(x, y);`. **Lesson: in Java, every "change" to a String gives you a new String. If you do not keep it, it is lost.** Another common slip is a `break` after the first change, which stops the loop too early.

> **Note:** The same trap exists in Python: `s.replace("a", "e")` returns a new string and leaves `s` as it was. Strings in Java, Python and JavaScript are *immutable*.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does the loop run over **every** index, from 0 to `n - 1`? Yes.
- Is there no `break` after a change? Yes.
- In Java and Python, is the **new** string returned and printed? Yes.
- Is the comparison exact, with no case change? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: each `a` found and changed, and the new string at the end.

[[visual:replace-char-dry-run]]

### What is the time complexity?

One comparison per character, and at most one change, so the time complexity is `O(n)`.

### What is the space complexity?

In C++, `O(1)` extra, because we change `s` itself. In Java and Python, `O(n)` for the one copy (the char array or the list), which we need because the string cannot change.

### Interesting observations

- **Mutable** (C++ `string`) versus **immutable** (Java `String`, Python `str`) is a real design choice. Immutable strings are safe to share; mutable strings are cheap to change.
- Copying once into an array and changing it is the standard way to "edit" an immutable string. Java's `StringBuilder` is the same idea, and the chapter after next uses it a lot.
- Building a string with `+` inside a loop is the classic slow pattern. Count the copies before you use it.

### Common mistakes

- `break` after the first change.
- Calling `s.replace(x, y)` in Java or Python without keeping the result.
- A loop that stops at `n - 2`, missing the last index.
- Changing the case of `x` or `y`.

### Edge cases our tests check

A word of one character, the longest word of 2·10^5 characters where every character is `x`, `x` at the last index, `x` missing, `x` equal to `y`, a small `x` with the capital form in the word, digits, and a `y` that is already in the word.

### Interview follow-ups

- "Replace a whole substring, like every `ab` with `xy`." Now one match covers two boxes, so you must decide what happens when matches overlap.
- "Swap every `x` with `y` and every `y` with `x`." Change both in the same pass, deciding by the original character at each index.

**Reflection links a new idea to an old one: replacing characters is the array update loop `a[i] = new value`, and the new idea is that some languages give you an array to change while others make you build a new string.**
