## Problem

**Each line asks for one of two jobs. `E word`: write every run of equal letters as the letter plus its length, and a run of 1 as the bare letter. `D code`: turn such a code back into the word, where a count can have many digits and a bare letter means 1.**

```text
Input        Output
3            a3bc2
E aaabcc     aaabcc
D a3bc2      z
E z
```

`aaabcc` has the runs `aaa`, `b`, `cc`, so its code is `a3bc2`. Decoding `a3bc2` gives the word back. `z` is a single run of 1, so its code is just `z`.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** This is a revision problem, so the statement does not name the tool. "Run of the same letter next to each other" is the clue for encoding: it is the run-length idea from the string patterns chapter, with one twist for runs of 1. Decoding is new: it asks us to read numbers that are written inside a string.

Let's break the statement into its **key parts**:

- We get `t` **lines**. Each one starts with `E` or `D`, then one space, then a word or a code. No other spaces.
- **Encode**: a **run** is a block of equal letters next to each other. A run of length `r ≥ 2` becomes the letter followed by `r`. A run of length `1` becomes **only the letter**.
- **Decode**: a letter followed by digits means that many copies. The digits can be **many**: `p12` is twelve `p`s. A letter with **no digits** after it means **one** copy.
- Codes to decode are always **made by the same rule**, so every written count is at least `2`, and no two neighbouring runs share a letter.
- We print **one line per input line**, in the same order.

We write the whole program ourselves, so let's write its shape first:

```cpp
string encode(const string& word) {
    // for each run: write the letter, and its length if the length is 2 or more
}

string decode(const string& code) {
    // for each letter: read all the digits after it as one number (none means 1)
    // and write that many copies of the letter
}

int main() {
    // read t; for each line read op and text
    // print encode(text) or decode(text)
    return 0;
}
```

Two functions, two jobs, one simple `main`. The bodies come next.

### Questions about the words and codes

- Are words only lowercase letters? **Yes**. So in a code, every character is either a letter or a digit, never both.
- How long can a word be? **Up to 10^5 letters**, and all words together at most `6·10^5`. So the output is big, and both jobs must be `O(length)`.
- Can a run be longer than 9? **Yes**, up to `10^5`. So a count can have up to 6 digits.
- Can a code contain `a1`? **No**. A run of 1 is always written as a bare letter.

### Questions about the output

- One line per input line: the code for `E`, the word for `D`.
- Is the output ever empty? **No**. Every word has at least one letter, and so does every code.

> **Note:** Before writing a decoder, always ask "how many digits can a number have here?". If the answer is "more than one", a decoder that reads one character as the count is wrong, even if every small example works.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
E aaabcc        ->  a3bc2
```

**Why this example?** It has a run of 3, a run of 1 and a run of 2. The run of 1 is the special case: it must come out as `b`, not `b1`.

```text
D p12aq         ->  ppppppppppppaq
```

**Why this example?** The count `12` has two digits. Read one digit at a time and you get one `p`, then a "letter" `2`. Also `a` and `q` have no count, so each is one copy.

```text
E mississippi   ->  mis2is2ip2i
```

**Why this example?** It mixes runs of 1 and 2 many times. The same letter `s` appears in two different runs, and each run is written on its own. A run is about letters **next to each other**, not about all copies of a letter in the word.

```text
D z             ->  z
```

**Why this example?** The smallest code: one bare letter, no digits at all. A decoder whose digit loop never runs must still write one `z`.

We will use the first sample for our hand run: one encode, its decode, and the one-letter word.

Some observations:

- Encoding is a walk over **runs**: find where a run starts and where it ends. The run-length tool for this uses two indices, `i` at the start of a run and `j` moving to the first letter that is different.
- Decoding is a walk over **pieces**: a letter, then zero or more digits. The digits form a number by the rule `num = num · 10 + (c − '0')`, the same trick that turns a digit string into a number.
- Both walks move forward only. Each character is looked at a fixed number of times, so both jobs can be `O(length)`.
- The output is long, so building it must also be `O(length)`: `+=` in C++, a `StringBuilder` in Java, a list and `join` in Python.

### Brute force

A direct first idea: work with a list of `(letter, count)` pairs, and build the answer string the simplest way, one piece at a time with `s = s + piece`.

To encode, walk the word. If the letter equals the letter of the last pair, add one to its count; otherwise start a new pair with count `1`. Then write each pair: the letter, and the count only if it is more than `1`.

To decode, walk the code. A letter starts a new pair; a digit is added to the end of the count text of the last pair. Then, for each pair, add its letter to the word as many times as its count says, one letter at a time: `word = word + letter`.

```python
word = ""
for c, digits in pairs:
    for _ in range(int(digits) if digits else 1):
        word = word + c
```

Let's run the decode by hand on `a3bc2`, starting from index 0:

- `a` starts the pair `(a, "")`. `3` makes it `(a, "3")`.
- `b` starts `(b, "")`. `c` starts `(c, "")`. `2` makes it `(c, "2")`.
- Expand: `a` three times gives `aaa`; `b` with no count gives `aaab`; `c` twice gives `aaabcc`.

It is correct. The trouble is speed. In C++ with `s = s + c`, and in Java with `String +=`, every step makes a **new copy** of the whole string. Growing a word to `10^5` letters one letter at a time copies about `10^5 · 10^5 / 2 = 5·10^9` characters. That is the trap from the "building strings" chapter, and a long run like `a100000` hits it at once.

### Optimal

Keep the same two walks, but read the runs and pieces directly with indices, and build every answer with a fast append.

**Encode.** Put `i` at the start of a run. Move `j` from `i` while `word[j] == word[i]`. Now the run is `word[i..j−1]`, with length `run = j − i`. Write the letter, and if `run > 1`, write `run` as text. Then jump: `i = j`, the start of the next run.

```python
while i < len(word):
    j = i
    while j < len(word) and word[j] == word[i]:
        j += 1
    run = j - i
    piece = word[i] if run == 1 else word[i] + str(run)
    parts.append(piece)
    i = j
```

**Decode.** Read the letter at `i` and move on. Then, while the next character is a digit, grow the number: `num = num · 10 + (c − '0')`. If no digit came, `num` is still `0`, and that means one copy. Write `num` copies of the letter at once.

```python
while i < len(code):
    letter = code[i]
    i += 1
    num = 0
    while i < len(code) and "0" <= code[i] <= "9":
        num = num * 10 + (ord(code[i]) - ord("0"))
        i += 1
    if num == 0:
        num = 1
    parts.append(letter * num)
```

The `if num == 0` line is safe because a real count is never `0`: the statement says every count is at least `2`.

Let's run both by hand on the first sample, starting from index 0.

Encode `aaabcc`:

- `i = 0`, letter `a`. `j` moves to `3`, where `b` starts. `run = 3`. Write `a3`. `i = 3`.
- `i = 3`, letter `b`. `j` moves to `4`. `run = 1`. Write `b`. `i = 4`.
- `i = 4`, letter `c`. `j` moves to `6`, the end. `run = 2`. Write `c2`. `i = 6`, and we stop.

The code is `a3bc2`.

Decode `a3bc2`:

- `i = 0`: letter `a`, `i = 1`. Digit `3`: `num = 0 · 10 + 3 = 3`, `i = 2`. Write `aaa`.
- `i = 2`: letter `b`, `i = 3`. `c` is not a digit, so `num = 0`, which means `1`. Write `b`.
- `i = 3`: letter `c`, `i = 4`. Digit `2`: `num = 2`, `i = 5`, the end. Write `cc`.

The word is `aaabcc`. And `E z` gives `z`: one run of length 1.

For `p12`, the digit loop runs twice: `num = 1`, then `num = 1 · 10 + 2 = 12`. Twelve `p`s.

How much work is it? In encoding, `j` only moves forward, and `i` jumps to `j`, so every letter is passed once: `O(n)` for a word of `n` letters. In decoding, `i` moves forward over every character of the code once, and we write each letter of the word once: `O(n)` for the decoded length. Over all lines that is `O(total length)`.

> **Note:** In C++, `parts.append(num, letter)` adds `num` copies of `letter` in one call. In Java, a `StringBuilder` with a loop of `append(letter)` is fast too, because a `StringBuilder` grows without copying everything each time. In Python, `letter * num` makes the piece at once, and `"".join(parts)` glues the pieces in one pass.

A wrong turn worth seeing: "write every run as letter + count" is the run-length encoding many people remember, so `aaabcc` becomes `a3b1c2`. It is a perfectly good code, but not **this** code. **Lesson: when a problem changes a familiar rule, here "runs of 1 are bare", write the special case down before coding, and put a run of 1 in your first test.**

A second wrong turn, in decoding: `num = code[i] − '0'` for just the one character after the letter. Every example with runs below 10 works. `p12` breaks it: the count is `1`, and then `2` is treated as if it were a letter. **Lesson: a number inside a string ends where the digits end, not after one character. Loop while the next character is a digit.**

A third: forgetting that no digits means `1`. Starting `num` at `0` is right for the digit loop, but if we then write `num` copies straight away, every bare letter disappears and `a3bc2` decodes to `aaacc`. **Lesson: when a loop may run zero times, decide what its starting value means.**

Let's recap what we found:

1. Encoding is runs with `i` and `j`; a run of 1 writes only the letter.
2. Decoding is "letter, then all its digits", with `num = num · 10 + (c − '0')`, and no digits meaning `1`.
3. Every answer is built with a fast append, so both jobs are `O(length)`.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- In encoding, is the count written only when `run > 1`? Yes.
- In decoding, does the digit loop keep going while the next character is a digit? Yes, so `12` and `100000` are read whole.
- Is a missing count treated as `1`? Yes, with `if num == 0: num = 1`.
- Do we jump `i = j` after each run, so no letter is counted twice? Yes.
- Is every answer built with `+=`, `append` or `join`, and all output printed once? Yes.
- Do we read `op` and `text` as two tokens? Yes: there are no other spaces on the line.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample: each run as it is encoded, each piece as it is decoded.

[[visual:encode-and-decode-notes-dry-run]]

### What is the time complexity?

Encoding a word of `n` letters is `O(n)`, because `j` never moves back and `i` jumps to `j`. Decoding is `O(n)` for a word of `n` letters, because each code character is read once and each word letter is written once. Over all lines, the time complexity is `O(total length)`, at most about `6·10^5` letters. The brute force with `s = s + c` was `O(n²)` per word in C++ and Java.

### What is the space complexity?

`O(n)` for one answer, and `O(total length)` if all the output is collected before printing.

### Interesting observations

- Encoding and decoding are the same walk in two directions: runs to pieces, and pieces to runs.
- The bare letter for a run of 1 makes the code shorter, but it means the decoder must treat "no digits" as a real case.
- Reading a number digit by digit with `num · 10 + d` is the same idea as `stoll` or `Long.parseLong`, written out by hand so we know where the number stops.
- A code is never longer than its word: a run of 1 gives 1 character, and a run of `r ≥ 2` gives `1 + (digits of r)`, which is at most `r`.

### How the tests catch each wrong idea

- Writing `b1` fails on any encode line with a run of 1, which is almost every word.
- Reading one digit fails on any decode line with a run of 10 or more; the tests with long runs have many.
- Treating a bare letter as 0 fails on any decode line with a run of 1, starting with the first sample.

### Common mistakes

- Writing the count `1` for single letters.
- Reading only one digit of a count.
- Writing zero copies of a letter that has no count.
- Building the decoded word with `s = s + c` or Java `String +=`, which is too slow for long runs.
- Not jumping `i` to `j`, so the same run is written again from its second letter.

### Edge cases our tests check

A one-letter word and a one-letter code, runs of exactly 9, 10, 99 and 100, a single run of `10^5` letters (`a100000`), words where every run has length 1, words with many runs of 2, `E` and `D` lines mixed, and about `6·10^5` letters of output in one test.

### Interview follow-ups

- "Is the code always shorter than the word?" Never longer, as shown above; equal when every run has length 1 or 2.
- "What if words could contain digits?" Then `a12` would be ambiguous: is `1` part of the word? You would need a separator or an escape character. Ask before you design.
- "Can you check that a code is valid?" Check that it starts with a letter, that counts have no leading zero and are at least 2, and that neighbouring runs have different letters.

**Reflection links a new idea to an old one: encoding is the run-length walk with `i` and `j`, and decoding is the digit-by-digit number from the characters chapter, both made fast by the building rules from the last chapter.**
