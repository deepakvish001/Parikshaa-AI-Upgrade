## Problem

**One full line with letters of both cases, digits, spaces and punctuation. Print `YES` if every letter `a` to `z` appears in it, else the number of missing letters. Write the function `countMissing(line)`.**

```text
Input           Output
Hello, Holi!    21
```

The letters in the line are `h`, `e`, `l`, `o`, `i`: 5 different letters. `H` and `h` are the same letter, and `l` counts once. So `26 − 5 = 21` letters are missing.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. With text, the first questions are always: does case matter, and what about characters that are not letters?

Let's break the statement into its **key parts**:

- We get **one whole line**, spaces included. We must read the full line, not one word.
- The line can have **small and capital** letters, **digits**, **spaces** and **punctuation**.
- A capital and its small letter are the **same letter**.
- We want to know which of the **26 letters** appear **at least once**.
- All 26 appear: print `YES`. Otherwise: print **how many are missing**.

Before any logic, let's write the shape of the code we will fill in:

```cpp
int countMissing(const string& line) {
    // remember which letters were seen,
    // and return 26 minus the number of different letters
}
```

We don't know the body yet. But we know what goes in (one line), what comes out (a number from 0 to 26), and that the program prints `YES` when the number is 0.

### Questions about the line

- Can it have spaces? **Yes**. So read it with `getline` in C++ and `readLine` in Java.
- Can it have capital letters? **Yes**, and they count.
- Can it have no letters at all? **Yes**. Then 26 are missing.
- How long? **Up to 10^5 characters.**

### Questions about the output

- Smallest answer? **0**, printed as `YES`. Biggest? **26**.
- Does a letter that appears 10 times count 10 times? **No**. Once.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
Hello, Holi!                      ->  21
```

**Why this example?** It has a capital and a small `h`, a letter repeated four times, and punctuation. All three rules show up in twelve characters.

```text
ABCDEFGHIJKLMNOPQRSTUVWXYZ        ->  YES
```

**Why this example?** Only capitals. A check that looks only for `a` to `z` says 26 are missing.

```text
aaaaaaaaaaaaaaaaaaaaaaaaaaaaaa    ->  25
```

**Why this example?** Thirty letters, but only one different letter. "At least 26 letters" is not the same as "all 26 letters".

We will hand run `Hello, Holi!`. It is short, and it has every trap.

Some observations:

- For each letter we only need **yes or no**: seen or not seen. So 26 boxes are enough, like the count arrays from before.
- We must count a letter **only the first time** its box is filled. Then the count is the number of **different** letters.
- Before using `ch − 'a'`, the character must be a small letter. A capital is first turned into its small letter, and anything else is skipped.

### Brute force

The first idea: make the whole line small, then ask for each of the 26 letters whether it is in the line.

```python
low = line.lower()
missing = sum(1 for ch in "abcdefghijklmnopqrstuvwxyz" if ch not in low)
```

This is correct. But each `in` walks the line, so we walk up to 26 times, and we keep a second copy of the line. In C++ or Java it would be two nested loops. One walk is enough.

### Optimal

Walk the line once with 26 boxes `seen`. For each character: if it is a capital, turn it into the small letter (`ch − 'A' + 'a'`); if it is now not a small letter, skip it; otherwise look at box `c = ch − 'a'`. If the box is still empty, fill it and add 1 to `found`. At the end, `26 − found` letters are missing.

```python
def count_missing(line):
    seen = [False] * 26
    found = 0
    for i in range(len(line)):
        ch = line[i]
        if "A" <= ch <= "Z":
            ch = chr(ord(ch) - ord("A") + ord("a"))
        if "a" <= ch <= "z":
            c = ord(ch) - ord("a")
            if not seen[c]:
                seen[c] = True
                found += 1
    return 26 - found
```

Let's run it by hand on `Hello, Holi!`, starting from index 0:

- `i = 0`: `'H'` becomes `'h'`, box 7 is empty. Fill it, `found = 1`.
- `i = 1`: `'e'`, box 4 empty. `found = 2`.
- `i = 2`: `'l'`, box 11 empty. `found = 3`. `i = 3`: `'l'` again, box 11 full. Nothing.
- `i = 4`: `'o'`, box 14 empty. `found = 4`.
- `i = 5`, `6`: `','` and `' '` are not letters. Skip.
- `i = 7`: `'H'` becomes `'h'`, box 7 is full. Nothing. `i = 8`: `'o'`, full. `i = 9`: `'l'`, full.
- `i = 10`: `'i'`, box 8 empty. `found = 5`. `i = 11`: `'!'`, skip.
- Return `26 − 5 = 21`.

> **Note:** The order of the checks matters. First turn a capital into a small letter, then ask "is it a small letter?". If you compute `ch − 'a'` for a space, you get `32 − 97 = −65`, and `seen[−65]` crashes in C++ or Java.

A wrong turn worth seeing: "count the letters, and if there are at least 26 of them, it is complete". On `aaaaaaaaaaaaaaaaaaaaaaaaaaaaaa` that says `YES` for a line with one letter. **Lesson: when the question is "how many different", count a thing only the first time you see it.**

Another slip: forgetting capitals. `Hello, Holi!` would then lose its `h` and print 22.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Do we read the **whole line**, with `getline` or `readLine`?
- Is a capital turned into a small letter **before** the letter check?
- Is every non-letter skipped before we index `seen`?
- Does `found` grow only when the box was empty?

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample: each time a new letter fills its box, and `found` growing.

[[visual:pangram-dry-run]]

### What is the time complexity?

We look at each character once and do `O(1)` work for it, so the time complexity is `O(n)` for a line of `n` characters.

### What is the space complexity?

`O(1)` extra: 26 boxes and a counter, however long the line is.

### Interesting observations

- The boxes are a tiny set of letters. "How many different?" is the number of boxes that got filled.
- Turning case first means one set of 26 boxes is enough for 52 kinds of letters.
- We could stop early once `found` reaches 26, but the walk is already `O(n)`.

### Common mistakes

- Treating `H` and `h` as different letters.
- Counting repeats, and checking the total against 26.
- Using `ch − 'a'` on spaces, digits or punctuation.
- Reading only the first word of the line with `cin >> s`.

### Edge cases our tests check

A line of one letter and of one punctuation mark, exactly the 26 letters, only capitals, one letter repeated 30 times, digits and punctuation only, mixed case with one letter missing, and lines of `10^5` characters with and without every letter.

### Interview follow-ups

- "Print the missing letters." Walk the boxes from 0 to 25 and print `'a' + c` where `seen[c]` is false.
- "Is it a pangram where each letter appears exactly once?" Count instead of marking, and check every count is 1.

**Reflection links a new idea to an old one: the 26 boxes from counting become a yes/no table, and two small steps before indexing, fold the case and skip non-letters, make it safe for any line.**
