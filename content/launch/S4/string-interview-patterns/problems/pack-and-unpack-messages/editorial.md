## Problem

**Pack a list of words into 1 line with no spaces, as `<length>#<word>` for each word, and unpack such a line back into the words. Each query is either `ENCODE k w1 ... wk` (print the packed line) or `DECODE s` (print the number of words and the words).**

```
Input:
3
ENCODE 3 Dadar 3#B 7.30am
DECODE 4#Thal2#9#
DECODE 11#Andheri#W/E1#5

Output:
5#Dadar3#3#B6#7.30am
2 Thal 9#
2 Andheri#W/E 5
```

`Dadar` has 5 characters, so its piece is `5#Dadar`. The word `3#B` has 3 characters, so its piece is `3#3#B`. The word `7.30am` has 6, so its piece is `6#7.30am`. Joined with nothing in between, they make the first output line. The other 2 queries go the other way: they read a packed line and get the words back.

## Understand The Problem

This is the lesson's **length-prefix encoding**, asked in both directions. Let's be clear about why it exists before we write a single line.

Suppose we want to send the words `Dadar`, `3#B`, `7.30am` over a channel that carries only 1 string. The first idea everyone has is a **separator**: join with `#` and get `Dadar#3#B#7.30am`. Now try to read it back. Is it 4 words, `Dadar`, `3`, `B`, `7.30am`? Or 3 words, with `3#B` as one of them? There is no way to know. Any separator fails the moment a word can contain that separator. You could pick a rarer separator, but the statement says a word can be any printable character from `!` to `~`, so every separator is possible inside a word.

The length prefix solves this. Before each word we write **how many characters it has**, then a `#` to mark where the number stops, then the word. When we read it back, we never search for the end of a word. We count. The `#` inside a word is never looked at as a sign, because by the time we reach it we already know it belongs to the word.

So the two directions are:

- **ENCODE:** for each word `w`, write `len(w)`, then `#`, then `w`. Join the pieces.
- **DECODE:** start at index 0. Read digits until the first `#`; that number is the length `L`. The next `L` characters are the word. Jump past them and repeat until the line ends.

Here is the third line of Sample 1, character by character:

| index | 0 | 1 | 2 | 3..13 | 14 | 15 | 16 |
|---|---|---|---|---|---|---|---|
| char | 1 | 1 | # | Andheri#W/E | 1 | # | 5 |

The first `#` from index 0 is at index 2, so the length is `11`. The word is the 11 characters at indexes 3 to 13: `Andheri#W/E`. The `#` at index 10 sits inside the word, and we never read it as a sign. The next piece starts at index 14: length `1`, word `5`.

> **Note:** The rule "read up to the **first** `#`" is safe only because a length is made of digits, and a digit is never `#`. So the first `#` after the start of a piece is always the sign that ends the length. Inside the word, anything goes, because we do not search there at all.

The shape of the solution, before we know the details:

```
read q -> for each query: ENCODE -> append pieces; DECODE -> walk an index through s -> print 1 line
```

### Questions about the input

- How do I read a query? **Token by token.** A word never has a space, and the parts of a query are separated by single spaces. So `cin >> s` in C++, a `StringTokenizer` in Java and `split()` in Python all work. This is different from problems where a line has spaces inside it.
- Which characters can a word have? **Any printable ASCII character from `!` (33) to `~` (126).** That includes letters, digits, `#`, `.`, `-`, `/` and so on.
- Can a word be empty? **No.** Every word has at least 1 character, and every length in a `DECODE` line is at least 1.
- Can a length have a leading zero, like `05#Dadar`? **No.** The `DECODE` lines are made by the rule, and the rule writes plain decimal.
- How long can things be? **The whole input has at most `4 · 10^5` characters**, and `q ≤ 3 · 10^4`. One query can hold almost the whole input: 1 word of about `4 · 10^5` characters, or about `2 · 10^5` words of 1 character each.
- Can the words be the same as the query names, like `ENCODE`? **Yes.** They are just words. We know which token is the query name by its position, not by its text.

### Questions about the output

- How many lines? **Exactly 1 per query.**
- What does a `DECODE` line look like? **The count, then the words, separated by single spaces:** `2 Thal 9#`. Since a word never has a space, the spaces in our output are always separators.
- Can an output line be empty? **No.** There is always at least 1 word.
- How long can an output line be? An `ENCODE` of `2 · 10^5` one-letter words prints `1#a` for each: about `6 · 10^5` characters. That is why we must build the output efficiently.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work some examples by hand, each one chosen to show a different trap.

**Example 1:** Sample 1. `ENCODE 3 Dadar 3#B 7.30am` → `5#Dadar3#3#B6#7.30am`. `DECODE 4#Thal2#9#` → `2 Thal 9#`. `DECODE 11#Andheri#W/E1#5` → `2 Andheri#W/E 5`.

**Why this example?** It has a word with `#` in the middle (`3#B`, `Andheri#W/E`), a word that ends with `#` (`9#`), and a length with 2 digits (`11`). A decoder that searches for `#` to find the end of a word fails on all three.

**Example 2:** `ENCODE 2 Churchgate-Virar x` → `16#Churchgate-Virar1#x`, and `DECODE` of that line gives back `2 Churchgate-Virar x`.

**Why this example?** It is the plainest possible round trip, with 1 twist: the word has 16 characters. A decoder that reads only 1 digit of the length takes `1` as the length, then expects `#` at index 1 and finds `6`. Everything after that is garbage. Many people test only with short words, so they never see this.

**Example 3:** `ENCODE 2 # 10#` → `1##3#10#`, and `DECODE 1##3#10#` → `2 # 10#`.

**Why this example?** The words are built to confuse. `#` alone becomes `1##`: a length, the sign, and the word, which is the same character as the sign. `10#` looks exactly like a length and a sign, but it is a word of 3 characters. The packed line `1##3#10#` has 4 `#` signs, and only 2 of them are signs.

**Example 4:** `ENCODE 3 x1 y22 z333` → `2#x13#y224#z333`.

**Why this example?** Every word ends in digits, and the next length starts right after it. In `2#x13#y22`, the characters `x13` run together: `x1` is the word and `3` is the next length. Only the length `2` tells you to stop after `x1`.

Let's decode Example 3 by hand from index 0, the way the program will. The line is `1##3#10#`, 8 characters, indexes 0 to 7.

- Start at `i = 0`. The first `#` at or after index 0 is at index 1. The digits from 0 to 0 are `1`, so `L = 1`. The word is the 1 character at index 2: `#`. Next piece at `i = 1 + 1 + 1 = 3`.
- At `i = 3`. The first `#` at or after index 3 is at index 4. The digits are `3`, so `L = 3`. The word is the 3 characters at indexes 5, 6, 7: `10#`. Next piece at `i = 4 + 1 + 3 = 8`.
- `i = 8` is the end of the line. We stop with 2 words: `#` and `10#`.

Notice what happened at index 2. The character there is `#`, but we never asked "is this a sign?" We had already decided, from the length, that index 2 is the word. That is the whole idea.

Observations:

- **The length decides where a word ends; the `#` only decides where the length ends.** We search for `#` only at the start of a piece, never inside a word.
- **The first `#` from the start of a piece is the sign.** Because the length is all digits, nothing before the sign can be `#`.
- **A length can have any number of digits.** We read all digits up to `#`, not a fixed count.
- **Packing is unique and unpacking is unique.** Each list of words gives exactly 1 line, and each valid line gives exactly 1 list. That is why `DECODE(ENCODE(words))` always gives the same words back.

**A wrong turn first.** The first idea for `DECODE` is often "split the line at `#`". On `4#Thal2#9#` that gives `4`, `Thal2`, `9` and an empty piece at the end. Then you think: each piece is a word followed by the next length, so strip the digits from the end. `Thal2` becomes `Thal`, good. But `9` should be the word `9#`, and the empty piece at the end is where its `#` went. **But this gives the wrong answer!** The output would be `2 Thal 9` or worse, while the answer is `2 Thal 9#`. And on Example 4 it is hopeless: `x13` stripped of its trailing digits becomes `x`, not `x1`. **Lesson: when the data can contain any character, no character can mark a boundary. Only a count can.** That is exactly why the format has lengths at all. If you split on `#`, you have thrown away the one thing the format gives you.

**A second wrong turn.** Someone reads the format, sees `5#Dadar`, and writes `L = s[i] - '0'`, then expects the sign at `i + 1`. On `16#Churchgate-Virar1#x` that gives `L = 1` and the "word" `#`, because index 1 is `6`, not `#`, and the code does not even check. **But this gives the wrong answer!** **Lesson: never assume a number has 1 digit just because the examples you looked at were short. Read digits in a loop until the sign.**

### Brute force

The plain way follows the words literally, and it is the way most people first write it in Python or C++.

To pack, start with an empty string and glue each piece on:

```
packed = ""
for each word w:
    packed = packed + str(len(w)) + "#" + w
```

To unpack, look at the front of the line, cut off the piece, and keep the rest:

```
rest = s
while rest is not empty:
    j = position of the first '#' in rest
    L = number(rest[0 .. j - 1])
    word = rest[j + 1 .. j + L]
    rest = rest[j + 1 + L ..]      // a new string: everything after this piece
```

Both are correct. The packed line is built in the right order, and cutting the front piece by piece reads each piece in turn. On small inputs they are fine.

How slow are they? The trouble is the line `packed = packed + piece`. In C++ and Java, and in most cases in Python, this makes a **new string** that holds a copy of everything packed so far, plus the new piece. When the packed line is already 3 · 10^5 characters long, adding a 3-character piece copies 3 · 10^5 characters. Over `W` words the copies add up to about `3W · W / 2` characters. With `W = 2 · 10^5` one-letter words, that is about `6 · 10^10` characters copied. The cutting in `DECODE` is the same story: `rest = rest.substr(...)` copies everything that is left, for every word. Our C++ version of this brute force takes more than 10 seconds on the largest test, against a 1 second limit. In C++, a big new string also asks the system for fresh memory each time, which costs even more than the copy.

Where is the waste? We copy the same characters again and again. The characters at the start of the packed line are copied once for every later word. The fix in both directions is the same: **never make a new string for something you already have**. Append to one growing buffer, and walk an index instead of cutting.

### Optimal

**Packing.** Use a string builder: `std::string` with `+=` in C++, `StringBuilder.append` in Java, a list and `"".join` in Python. `+=` on a C++ string and `append` on a Java `StringBuilder` add characters at the end of the same buffer. The buffer grows by doubling when it is full, so each character is copied only a constant number of times on average. Packing `W` words with `L` characters in all costs `O(L + W)`, which is `O(L)` since every word has at least 1 character.

**Unpacking.** Keep an index `i` into `s`, starting at 0. While `i` is less than the length of `s`:

1. Find `j`, the first `#` at or after `i`.
2. The length is the number written in `s[i .. j - 1]`.
3. The word is `s[j + 1 .. j + L]`.
4. Set `i = j + 1 + L`.

Each character of `s` is looked at a constant number of times: the digits once while finding `j` and once while turning them into a number, and the word characters once when we copy the word out. So unpacking costs `O(|s|)`.

Let's walk Sample 1's second query, `4#Thal2#9#`, indexes 0 to 9:

| step | i | j | digits | L | word | next i |
|---|---|---|---|---|---|---|
| 1 | 0 | 1 | `4` | 4 | `Thal` | 6 |
| 2 | 6 | 7 | `2` | 2 | `9#` | 10 |

At step 2 the word is `9#`, ending with the sign character. `i = 10` is the end, so we print `2 Thal 9#`. Notice we never searched after index 7. The `#` at index 9 was taken as part of the word purely by counting.

And the 2-digit case, `16#Churchgate-Virar1#x`:

| step | i | j | digits | L | word | next i |
|---|---|---|---|---|---|---|
| 1 | 0 | 2 | `16` | 16 | `Churchgate-Virar` | 19 |
| 2 | 19 | 20 | `1` | 1 | `x` | 22 |

The search for `#` from index 0 passes over `1` and `6` and stops at index 2, so the length is 16.

**C++.**

```cpp
// ENCODE: append each piece to one growing string
for (int t = 0; t < k; t++) {
    string w;
    cin >> w;
    string piece = to_string(w.size()) + "#" + w;
    out += piece;
}
// DECODE: walk an index through s
size_t i = 0;
while (i < s.size()) {
    size_t j = s.find('#', i);   // the first '#' after i ends the length
    size_t length = stoul(s.substr(i, j - i));
    string word = s.substr(j + 1, length);
    words.push_back(word);
    i = j + 1 + length;
}
```

`s.find('#', i)` searches from index `i`, not from 0. Forgetting the second argument finds the first `#` of the whole line every time, which loops forever or prints the first word again and again. `s.substr(i, j - i)` takes `j - i` characters starting at `i`: these are only the digits, so it is short. `s.substr(j + 1, length)` copies the word once, which we must do anyway to print it. Neither copy is the "copy the whole rest" mistake.

**Java.**

```java
// ENCODE: append each piece to one StringBuilder
for (int t = 0; t < k; t++) {
    String w = in.next();
    String piece = w.length() + "#" + w;
    out.append(piece);
}
// DECODE: walk an index through s
int i = 0;
while (i < s.length()) {
    int j = s.indexOf('#', i);   // the first '#' after i ends the length
    int length = Integer.parseInt(s.substring(i, j));
    String word = s.substring(j + 1, j + 1 + length);
    words.add(word);
    i = j + 1 + length;
}
```

Java's `substring(a, b)` takes the characters from `a` up to but **not including** `b`. So the word is `substring(j + 1, j + 1 + length)`, which is exactly `length` characters. In C++ `substr` takes a start and a **count**; in Java `substring` takes a start and an **end**. Mixing the two up is a classic slip when people move between the languages.

**Why is it correct?** By induction over the pieces. At the start, `i = 0` is the start of the first piece. Suppose `i` is the start of some piece `len#word`. The characters from `i` up to the sign are the digits of `len`, and none of them is `#`, so `s.find('#', i)` stops exactly at the sign. The number is `len`, the next `len` characters are exactly `word` (whatever they are), and `j + 1 + len` is the first index after the word, which is the start of the next piece or the end of the line. So the loop reads every piece in order and stops exactly at the end. Packing writes the pieces in the same format, so unpacking a packed line gives back the same words.

**Why the length must not start with a zero, and why it does not matter to us.** The statement says lengths have no leading zeros. For packing, `to_string(5)` gives `5`, never `05`, so we automatically follow the rule. For unpacking, a parser that reads `05` as 5 would still work; the rule only matters so that each list has exactly 1 packed line, which is what makes the `ENCODE` output unique and checkable.

**About the time of reading.** The input can have 4 · 10^5 characters in 1 token. `cin >> s` and Java's `StringTokenizer` handle that fine. In Java, the `In` class reads a whole line with `BufferedReader.readLine` and then splits it; a line of 4 · 10^5 characters is no problem for it.

## Writing The Solution

The idea is small, so the bugs live in the details. Sanity checks before you submit:

- Does `DECODE` search for `#` **from `i`**, not from 0?
- Are **all** digits before `#` read, so that lengths like 16 and 399975 work?
- Is the word taken by its length, even when it contains `#` or ends with digits?
- Is `i` moved to `j + 1 + L`, past the sign and the whole word?
- In Java, does `substring` get an end index; in C++, does `substr` get a count?
- Is the output built with `+=` / `append` / a list, never `packed = packed + piece`?
- Is the `DECODE` line printed as the count, then the words, with single spaces?

**About the output size.** One `ENCODE` query can print about `6 · 10^5` characters. Build all output lines in one buffer and print it once at the end. In C++ that is a `string out` with `out += ...`; in Java a `StringBuilder`; in Python a list of lines joined with `"\n"`.

**A note on `std::string` and `+`.** In C++, `out += piece` appends in place. But `out = out + piece` builds a temporary string that holds a full copy of `out`, then moves it into `out`. The two lines look almost the same and differ by a factor of `n` in time. The same holds in Java: `s += piece` on a `String` creates a new `String` every time, because Java strings are immutable. Use `StringBuilder` whenever you build a string in a loop.

**What about Python?** CPython sometimes makes `s += t` fast by growing `s` in place, but only when nothing else refers to `s`, and the rules are subtle. Do not rely on it. `parts.append(piece)` and one `"".join(parts)` at the end are always linear.

**Test it against the brute force.** A stress test is easy here: generate random words, pack them with your solution, unpack the result with your solution, and check that you get the same words back. Generate the words from a small alphabet like `#`, `1`, `0`, `a` so that the tricky cases come up all the time. A round trip test finds the split-on-`#` bug and the 1-digit bug in a few tries. It cannot find the slow copy, because small tests are fast; for that you need a test with very many short words, and the hidden tests have it.

[[code-tabs]]

The C++, Java and Python versions match step by step: read `q`, then for each query read the kind. For `ENCODE`, append each piece to the output; for `DECODE`, walk the index `i` and collect the words, then print the count and the words. The C version scans the `DECODE` line twice: once to count the words, so the count can be printed first, and once to print them. The JavaScript version reads all tokens at once and uses `indexOf("#", i)` and `slice`, which behave like Java's `indexOf` and `substring`.

## Testing / Reflection

Let's run the Python code on Sample 1 and watch each piece being packed and each word being unpacked.

[[visual:pager-pack-dry-run]]

The first query makes the pieces `5#Dadar`, `3#3#B` and `6#7.30am`. The second query finds the length 4 and the word `Thal`, then the length 2 and the word `9#`. The third finds the length 11 and the word `Andheri#W/E`, then the length 1 and the word `5`.

**Time complexity:** O(L), where L is the total number of characters in the input. Every character of a word is read once and written once; every character of a packed line is scanned a constant number of times. The brute force with `packed = packed + piece` and `rest = rest.substr(...)` is O(L^2) in the worst case: about `6 · 10^10` copied characters at the limits, against a few `10^6` steps for the index walk.

**Space complexity:** O(L) for the input token and the output buffer. The index walk itself needs only a few integers.

Interesting observations:

- **Counting beats searching.** A separator must be searched for, and it can be faked by the data. A length is counted, and the data cannot fake it.
- **The sign `#` is only needed because lengths have different numbers of digits.** If every length were written with exactly 6 digits (`000005Dadar`), we would not need any sign at all. The `#` is the cheap way to allow any number of digits.
- **Immutable strings make "append in a loop" a trap.** Java's `String`, Python's `str`, and C++'s `a = a + b` all build new strings. The fix is a builder that grows in place.
- **Cutting the front is the mirror trap.** `rest = rest.substr(...)` and Python's `rest = rest[k:]` copy the whole tail. An index into the original string costs nothing.
- **Round trip is the natural test.** `DECODE(ENCODE(words)) = words` for every list of words, and that property is easy to check automatically.

How we tested it:

- The brute force checked every small test.
- Words with `#` inside, words that end with `#`, and words that are only `#` catch splitting at `#`.
- Words that end with digits catch stripping the next length off the previous word.
- Lengths of 9, 10, 99 and 100, and a single word of 399975 characters, catch reading 1 digit (or a fixed number of digits) of the length.
- The words `ENCODE` and `DECODE` used as plain words catch a program that looks at the text instead of the position.
- 2 · 10^5 one-character words in 1 `ENCODE` query, and a `DECODE` line with 1.3 · 10^5 words, catch the quadratic copy.

Common mistakes:

- Splitting the packed line at `#`.
- Reading only the first digit of the length.
- Searching for `#` from index 0 every time instead of from `i`.
- Mixing up `substr(start, count)` in C++ with `substring(start, end)` in Java.
- `packed = packed + piece` or `rest = rest.substr(...)` in a loop, which is O(L^2).
- Printing the words without the count, or with the count on a separate line.

Related problems in this chapter: `parcel-label-decoder` (the same format, decoding only, with empty words allowed), `ledger-line-number-sum` (reading numbers out of mixed text) and `meter-reading-parser` (parsing a number digit by digit with care at the edges).

Interview follow-ups:

- **What if words may contain spaces, and the input gives one word per line?** The encoding does not change at all: a space is just another character, counted by the length. Only the reading changes: you read whole lines instead of tokens.
- **What if the channel is binary and the length should not be text?** Write the length as a fixed 4-byte number before each word. Then there is no sign and no digit parsing; you read 4 bytes, then that many bytes. This is how many network protocols frame messages.
- **What if you must encode a list of lists of words?** Encode each inner list into a string with this scheme, then encode the list of those strings with the same scheme again. Length prefixes nest without any escaping.
- **How would you detect a corrupted line?** Check that each piece starts with at least 1 digit, that there is a `#` after the digits, and that `j + 1 + L` never passes the end of the line. Our validator does exactly that.
- **Can you decode in place without building the words?** Yes: store each word as a pair `(start, length)` into the original line. Printing then copies straight from the line, and no word string is ever made.

**Revision card:** pack as `<length>#<word>`; unpack with an index: the first `#` from `i` ends the length, the word is the next `L` characters, then `i = j + 1 + L`; build output with a builder; O(L).

**When the data can contain any character, mark boundaries with a count, not a separator, and walk an index instead of cutting the string.**
