## Problem

**A strip of text holds words written as `<length>#<word>`, glued together. Words can contain `#` and digits, and can be empty. Decode it: print the number of words, then each word on its own line (an empty word is an empty line).**

```
Input:
4#Pune4#B-120#2##7

Output:
4
Pune
B-12

#7
```

Read the length `4`, skip the `#`, take 4 characters: `Pune`. Read `4`, take `B-12`. Read `0`, take nothing: an empty word. Read `2`, take 2 characters: `#7`. That is 4 words, and the third line of words is empty.

## Understand The Problem

Let's not jump to code. This encoding is the one from the lesson, and the whole point of it is a property we must understand before we decode.

Each word is stored as **3 parts**:

1. its **length**, written in decimal (`4`, `13`, `0`), with no leading zeros,
2. the character **`#`**,
3. the **word itself**, exactly that many characters.

The pieces are glued together with **nothing between them**. So after one word ends, the next piece's length starts immediately.

Now the important part: **the word can contain any printable character except the space, including `#` and digits.** In the example, the last word is `#7`. If we tried to find words by looking for `#` characters, `#7` would confuse us completely. The length is what makes this safe: once we know the length is 2, we take 2 characters and do not care what they are.

So where does the length end? The length is made **only of digits**, and it is followed by `#`. So, starting at the beginning of a piece, **the first `#` we meet is always the separator**. The `#` characters inside the word come after it, so we never mistake them for the separator, as long as we start reading at the right place.

Two more details decide the output:

- **The length can have several digits.** A word of 13 characters is stored as `13#...`. Reading only 1 digit breaks everything after it.
- **A word can be empty.** It is stored as `0#`: a length of 0, a `#`, and no characters. It still counts as a word, and we print it as an empty line.

The output is the **count** on the first line, then the words, 1 per line, in order.

The shape of the solution, before we know it:

```
i = 0
while i < length of s: read the digits up to '#' -> L; word = next L characters; save it; i = just after the word
print the count, then every word on its own line
```

> **Note:** When data can contain your separator, a separator alone cannot mark where things end. A length prefix fixes that: you never search inside the data, you count. Remember the pair "search for the separator" (fragile) and "count by the length" (safe).

### Questions about the input

- How long is the strip? **From 2 to 3 · 10^5 characters.** The shortest valid strip is `0#`.
- Which characters? **Printable ASCII, codes 33 to 126.** No spaces, so the strip is 1 line with no spaces in it. We still read it as a whole line, which is the safe habit for text.
- Is the strip always valid? **Yes.** It was made by the rule, so every length is followed by `#` and enough characters.
- How many words? **At least 1.** At most `3 · 10^5 / 2 = 1.5 · 10^5`, when every word is empty (`0#` is 2 characters).
- How long can 1 word be? **Up to almost 3 · 10^5 characters,** so its length can have 6 digits.

### Questions about the output

- How is an empty word printed? **As an empty line.** It still adds 1 to the count.
- Do we change the words? **No.** Every character is copied as it is, `#` and digits included.
- Can several outputs be right? **No.** The encoding gives exactly 1 way to cut the strip.

Short questions, but each one changes the code: several digits in the length, `#` inside words, and the empty word.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** `4#Pune4#B-120#2##7` → 4 words: `Pune`, `B-12`, an empty word, `#7`.

**Why this example?** In 18 characters it has a normal word, a word that ends with digits (`B-12`, so the next length `4` sits right after the digits `12`), an empty word, and a word that starts with `#`. Each one breaks a different wrong idea.

**Example 2:** `13#Nagpur#4400013#3#x` → 2 words: `Nagpur#440001`, `3#x`.

**Why this example?** The first length has 2 digits. The first word holds a `#` and 6 digits, and right after it comes the next length `3`. Without the length, nobody could tell where `Nagpur#440001` ends and `3#x` begins: the strip contains `...0013#3#x`.

**Example 3:** `0#` → 1 word, empty.

**Why this example?** It is the smallest strip. The count is 1, and the only word is an empty line. A program that skips empty words prints 0 here.

Let's start from index 0 on Example 1 and walk it by hand. The strip, with indices:

```
index: 0 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17
char:  4 # P u n e 4 # B - 1  2  0  #  2  #  #  7
```

- `i = 0`. Digits from index 0: `4`, then `#` at index 1. Length 4. The word is indices 2 to 5: `Pune`. Next `i = 1 + 1 + 4 = 6`.
- `i = 6`. Digit `4`, then `#` at index 7. Length 4. The word is indices 8 to 11: `B-12`. Next `i = 7 + 1 + 4 = 12`.
- `i = 12`. Digit `0`, then `#` at index 13. Length 0. The word is empty. Next `i = 13 + 1 + 0 = 14`.
- `i = 14`. Digit `2`, then `#` at index 15. Length 2. The word is indices 16 to 17: `#7`. Next `i = 15 + 1 + 2 = 18`, the end.

4 words. Notice the last step: the word starts with `#`, at index 16, but we never looked at it as a separator, because after reading the length 2 we simply took 2 characters.

Observations:

- **Each piece tells us where it ends.** After the `#` at index `j`, the word ends at `j + L`, and the next piece starts at `j + 1 + L`.
- **From the start of a piece, the first `#` is the separator.** The length has no `#` in it.
- **We never need to look inside a word.** We copy it as a block.
- **The cost is 1 pass.** Every character is either a length digit, a separator, or part of a word, and each is visited once.

### Brute force

A plain way, close to how one would do it on paper: look at what is left of the strip, match "digits then `#`" at its front, cut off the word by its length, and **make the rest a new string** for the next round.

```
rest = s
while rest is not empty:
    match digits then '#' at the front of rest -> L, and the position p after the '#'
    word = rest[p .. p + L - 1]
    save word
    rest = rest[p + L ..]          // a new copy of everything after the word
print the count and the words
```

This is correct: each round cuts exactly 1 piece by its length, the same as our hand walk. It is our `brute.py`.

How slow is it? The decoding itself is fine, but `rest = rest[p + L ..]` **copies the whole remaining strip** each round. With 1.5 · 10^5 empty words, the rounds copy about `3 · 10^5`, then `3 · 10^5 - 2`, and so on: about `(3 · 10^5)^2 / 4 ≈ 2 · 10^10` characters in total. That is far too slow. On the small tests it is a fine checker.

> **Note:** "Cut off the front and keep the rest" looks harmless, but in most languages taking a substring copies it. A loop that copies the rest of the input every round is O(n^2). Move an index instead of shortening the string.

### Optimal

Keep the strip as it is and move **1 index** `i` along it.

```
i = 0
while i < n:
    j = i
    while s[j] != '#': j = j + 1     // the length's digits are s[i .. j-1]
    L = number(s[i .. j-1])
    word = s[j+1 .. j+L]             // exactly L characters, maybe none
    save word
    i = j + 1 + L
```

**Why is it correct?** At the start of each round, `i` points to the first digit of a piece. This is true at `i = 0`, and each round moves `i` to just after the word, which is where the next piece starts. From there, the digits run up to the separator, and since a length is only digits, the first `#` is the separator. Then the word is exactly the `L` characters after it. So each round decodes exactly 1 piece correctly, and the loop ends exactly at the end of the strip.

Let's check the hard case, Example 2, `13#Nagpur#4400013#3#x`, with the same steps:

- `i = 0`. Digits `1` and `3`, then `#` at index 2. Length 13. The word is indices 3 to 15: `Nagpur#440001`. The `#` at index 9 is inside the word, and we never looked at it. Next `i = 2 + 1 + 13 = 16`.
- `i = 16`. Digit `3`, then `#` at index 17. Length 3. The word is indices 18 to 20: `3#x`. Next `i = 17 + 1 + 3 = 21`, the end.

2 words, exactly as expected. Look at index 16: the `3` there sits right after the digits `0001` of the first word. A human reading the strip sees `...00013#...` and cannot tell where the first word stops. The decoder does not need to tell: the length 13 already said that the first word ends at index 15.

Now the tempting wrong turns.

**Wrong turn 1: split at every `#`.** It feels natural: "the `#` separates things". Split `4#Pune4#B-120#2##7` at `#` and you get `4`, `Pune4`, `B-120`, `2`, an empty piece, `7`. Each piece after the first is "a word, then the next length", so a learner strips the digits from its end. **But this gives the wrong answer!** `B-120` loses all its digits and becomes `B-` (the word was `B-12`, the length `0` was glued after it). And `#7` was cut in two by the split. The program prints 5 words, most of them wrong. The lesson: once data can contain the separator, splitting is wrong in principle, not just in rare cases.

**Wrong turn 2: the length is 1 digit.** `L = s[i] - '0'`, and the `#` is at `i + 1`. It works while every word is shorter than 10. On Example 2 it reads the length `1`, expects a `#` where the `3` is, and cuts everything after that in the wrong places. Read digits **until** the `#`, however many there are.

**Wrong turn 3, Java: `s.indexOf('#')` with no start index.** It finds the first `#` **of the whole strip**, not the first one after `i`. For the first word that is right. For the second word it finds the same `#` again, at index 1, which is behind `i`, and `s.substring(i, j)` with `j < i` throws an exception. Always pass the start: `s.indexOf('#', i)`. In C++, `s.find('#', i)` has the same trap.

**Wrong turn 4: skipping empty words.** A loop like "while there is a word, print it" or a check `if (!word.empty())` loses the empty words. Example 3 then prints `0` instead of `1`. An empty word is a word.

> **Note:** Every search function (`find`, `indexOf`, `strchr`) has a "start from here" form. When you walk a string with an index, always search from your index, never from 0.

**C++: 1 index, `substr` for the length and the word.**

```cpp
string s;
getline(cin, s);
int n = s.size();
vector<string> words;
int i = 0;
while (i < n) {
    int j = i;
    while (s[j] != '#') j++;
    int length = stoi(s.substr(i, j - i));
    words.push_back(s.substr(j + 1, length));
    i = j + 1 + length;
}
string out = to_string(words.size()) + "\n";
for (const string& w : words) {
    out += w;
    out += '\n';
}
cout << out;
```

`stoi` is safe here: the piece `s[i .. j-1]` is only digits and has at most 6 of them. `s.substr(j + 1, 0)` is an empty string, so the empty word needs no special case.

**Java: the same with `substring` and `Integer.parseInt`.**

```java
String s = br.readLine();
int n = s.length();
List<String> words = new ArrayList<>();
int i = 0;
while (i < n) {
    int j = i;
    while (s.charAt(j) != '#') j++;
    int length = Integer.parseInt(s.substring(i, j));
    words.add(s.substring(j + 1, j + 1 + length));
    i = j + 1 + length;
}
StringBuilder out = new StringBuilder();
out.append(words.size()).append('\n');
for (String w : words) out.append(w).append('\n');
System.out.print(out);
```

Java's `substring(a, b)` takes an end index, not a length, so the word is `substring(j + 1, j + 1 + length)`. C++'s `substr(pos, len)` takes a length. Mixing these 2 conventions is a classic off-by-a-lot bug when you switch languages.

## Writing The Solution

If the hand walk is clear, this part is short. Sanity checks first:

- Do we read the strip as 1 whole line?
- Do we read all the digits of the length, up to the `#`?
- Do we search for the `#` starting at `i`, not at 0?
- Do we take the word by its length, never by searching?
- Does `i` jump to `j + 1 + L`, just after the word?
- Does an empty word count, and print an empty line?
- Is the output built once, since there can be 1.5 · 10^5 lines?

[[code-tabs]]

All 5 programs walk the strip with 1 index and cut each word by its length. Python and JavaScript slice the string; C++ and Java use `substr` and `substring`. C does not store the words: it walks the strip twice, first to count the words and then to print each word straight from the strip with `fwrite`, which also works for words that contain any character.

## Testing / Reflection

Let's run the code on Example 1 and watch the index jump from piece to piece.

[[visual:parcel-label-dry-run]]

The lengths 4, 4, 0 and 2 are read in turn. The third word is empty, and the fourth starts with a `#` that the code never treats as a separator.

**Time complexity:** O(|s|). Each character is read once: as a length digit, as a separator, or as part of a word that is copied once. For `|s| = 3 · 10^5` that is under 10^6 steps.

**Space complexity:** O(|s|) for the words we store and the output. The C version prints straight from the strip and stores no words.

Interesting observations:

- **A length prefix makes every character safe.** The decoder never looks inside a word, so a word can hold anything.
- **The first `#` after a piece starts is the separator,** because a length is only digits. That is the 1 search the decoder does.
- **Move an index, do not shorten the string.** Shortening copies, and the copies add up to O(n^2).
- **Empty words are real.** `0#` must give a count of 1 and an empty line.
- **The 2 substring conventions differ:** C++ takes a length, Java takes an end index.

How we tested it:

- The brute force, cutting the front off a copy each round, checked every small test.
- Words full of `#` and digits, like `3#` and `12#ab`, catch splitting at `#`.
- Words that end with digits (`B-12`, `Delhi110001`) catch stripping digits after a split.
- Words of 10 or more characters catch a 1-digit length.
- Strips with 2 or more words catch `indexOf('#')` without a start index.
- Empty words at the start, in the middle and at the end; a strip that is only `0#`.
- 1 word of almost 3 · 10^5 characters, 1.5 · 10^5 empty words, and 10^5 one-character words.

Common mistakes:

- Splitting the strip at `#`.
- Reading the length as 1 digit.
- Searching for `#` from index 0 instead of from `i`.
- Jumping to `j + L` instead of `j + 1 + L`, which lands on the last character of the word.
- Dropping empty words, or printing nothing for them.
- Reading the input token by token in a version where words can hold spaces.

Related problems in this chapter: `pack-and-unpack-messages` (encode and decode both, with many queries), `ledger-line-number-sum` (cutting a line into tokens by spaces, where spaces are not data), and `meter-reading-parser` (reading digits from a string with care for overflow).

Interview follow-ups:

- **Write the encoder too.** For each word, append its length, `#`, and the word. That is the other half of `pack-and-unpack-messages`.
- **What if the strip may be corrupted?** Check each step: there must be at least 1 digit, then a `#`, the length must not run past the end, and it must not overflow while you read it. Reject the strip otherwise.
- **What if words can contain spaces?** The encoding still works. Only the reading changes: you must read the whole line, because token-by-token reading would split at the spaces.
- **Why not escape the `#` instead, like `\#`?** That also works, but then the escape character needs escaping too, and the decoder must look at every character. A length prefix is simpler and lets you copy a word as 1 block.
- **What if the lengths were fixed-width, like 4 digits each?** Then you would not even need the `#`. Many binary formats store a 4-byte length before each record for exactly this reason.

**Revision card:** index `i` at a piece; read digits up to the first `#` (the separator) → `L`; word = next `L` characters; `i = j + 1 + L`; lengths can have many digits; `0#` is an empty word that counts; never split at `#`; O(|s|).

**When the data can contain the separator, stop searching and start counting: a length tells you where each piece ends, whatever is inside it.**
