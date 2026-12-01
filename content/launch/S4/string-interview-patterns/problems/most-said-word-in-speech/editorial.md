## Problem

**Given a speech of `m` lines with spaces, digits and punctuation, a word is a longest run of letters, counted without case. Print the most said word in small letters with its count (the smallest word on a tie), and then the number of different words.**

```
Input:
2
The bus, the TRAIN and the
bus-stop!

Output:
the 3
5
```

The words, in order, are `the`, `bus`, `the`, `train`, `and`, `the`, `bus`, `stop`. `The`, `the` and `the` are the same word, said 3 times. The comma after `bus` and the dash in `bus-stop!` only separate words. The 5 different words are `the`, `bus`, `train`, `and` and `stop`.

## Understand The Problem

The task has **3 parts**, and each has its own trap.

- **Cutting:** turn each line into words. A word is a longest run of letters. Anything else ends it: a space, a digit, a comma, a dash, an apostrophe, the end of the line.
- **Counting:** count each word, with capital and small letters treated the same.
- **Choosing:** find the largest count; among the words with that count, take the smallest in dictionary order. Also report how many different words there are.

The cutting rule is stricter than "split at spaces". Look at the line `I said: I-I-I... mic test, I SAID it!` from Sample 3:

| piece of the line | words it gives |
|---|---|
| `I` | i |
| `said:` | said |
| `I-I-I...` | i, i, i |
| `mic` | mic |
| `test,` | test |
| `I` | i |
| `SAID` | said |
| `it!` | it |

So `i` is said 5 times. If we cut only at spaces, `I-I-I...` would be 1 strange word, `said:` and `SAID` would be 2 more, and the answer would be wrong.

**What about apostrophes and digits?** They are not letters, so they separate words too. `Lakshman's` gives `lakshman` and `s`, and `abc123def` gives `abc` and `def`. That may feel odd for English, but it is the rule of the statement, and it keeps the definition of a word to 1 line: letters only.

> **Note:** In an interview, "count the words" is never a complete task. Ask: what is a word (letters only? digits? apostrophes?), does case matter, and how are ties broken? The answers change the code, and here the statement fixes all 3.

The shape of the solution, before we know it:

```
read m -> for each line: read it whole -> cut into runs of letters -> lower them -> count in a map -> pick the best -> print 2 lines
```

### Questions about the input

- How is the speech given? **As `m` lines after the first line.** A line can contain spaces, so we read whole lines: `getline` in C++, `readLine` in Java, splitting the input on `\n` in Python and JavaScript.
- Can a line be empty? **Yes.** It is still 1 of the `m` lines, and it adds no words.
- Which characters can appear? **Any character with a code from 32 to 126:** letters, digits, spaces and punctuation. No tabs and no letters outside English.
- How long is the speech? **At most `8 · 10^5` characters in all,** and at most `10^5` in 1 line.
- Is there always a word? **Yes,** the speech has at least 1 letter.

### Questions about the output

- What is on the first line? **The most said word in small letters, a space, and its count.**
- What if several words share the largest count? **Print the smallest of them in dictionary order,** not the one said first.
- What is on the second line? **The number of different words,** counting `The` and `the` as 1.
- How big can a count get? At most about `4 · 10^5` (a 1-letter word with 1 separator, over `8 · 10^5` characters), so an `int` is enough.
- How long can the answer word be? Up to `10^5` letters, a whole line without a break. The map keys must be real strings, not short fixed arrays.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work a few speeches by hand.

**Example 1:** Sample 1, `The bus, the TRAIN and the` / `bus-stop!` → `the 3`, `5`.

**Why this example?** It has the same word in 2 cases (`The`, `the`), a comma glued to a word, a word in capitals, and a dash inside `bus-stop`. It also has a word that ends at the end of a line (`the` at the end of line 1), which checks that the last word of a line is counted.

**Example 2:** Sample 2, `Sita sita 2024 RAM,` / (empty line) / `ram! Lakshman's` → `ram 2`, `4`.

**Why this example?** It is the tie case: `sita` and `ram` are both said 2 times, and `sita` comes first in the speech, but `ram` is smaller in dictionary order, so `ram` wins. It also has an empty line, a number that is not a word, and an apostrophe that splits `Lakshman's`.

**Example 3:** Sample 3, `I said: I-I-I... mic test, I SAID it!` → `i 5`, `5`.

**Why this example?** It shows that a 1-letter word counts, and that dashes and dots between letters make separate words. A program that splits only at spaces sees `I-I-I...` as 1 piece.

**Example 4:** `be bee be bee` → `be 2`, `2`.

**Why this example?** A tie where 1 word is a prefix of the other. In dictionary order a prefix comes first, so `be` < `bee`. Every built-in string comparison does this.

Let's start from index 0 of line 1 in Example 1 and cut by hand. We keep the current run of letters, and when a non-letter comes, we count the run (if it is not empty) and start a new one:

- `T`, `h`, `e`: letters; the run is `the` (we lower each letter as we go).
- space: the run `the` ends. Count: `the` → 1.
- `b`, `u`, `s`: the run is `bus`.
- `,`: the run ends. `bus` → 1.
- space: nothing to end, the run is empty.
- `t`, `h`, `e`, space: `the` → 2.
- `T`, `R`, `A`, `I`, `N`, space: `train` → 1.
- `a`, `n`, `d`, space: `and` → 1.
- `t`, `h`, `e`, then the **end of the line**: `the` → 3.

Line 2: `bus` → 2 at the `-`, then `stop` → 1 at the `!`.

The counts are `the 3`, `bus 2`, `train 1`, `and 1`, `stop 1`. The largest is 3, held only by `the`. There are 5 different words.

Observations:

- **A word ends at the first non-letter or at the end of the line.** The end of the line is easy to forget, because no character marks it. Adding a space to the end of each line before the walk closes the last word for free.
- **Lower the case once, before counting.** Then the map sees only small letters, and `The` and `the` fall into 1 entry.
- **The number of different words is just the size of the map.** No extra work.
- **The tie rule needs a real comparison of words, not the order of first appearance.** A map that remembers insertion order gives the first-said word, which is wrong here.

**A wrong turn first.** The quickest code splits each line at spaces, lowers each piece and counts the pieces. On Sample 1 the pieces are `the`, `bus,`, `the`, `train`, `and`, `the`, `bus-stop!`. The output `the 3` and `5` comes out right, but only by luck: the 5 "different words" it counted are `the`, `bus,`, `train`, `and` and `bus-stop!`, and the real words `bus` and `stop` were never seen. On Sample 2 the luck runs out. The pieces are `sita`, `sita`, `2024`, `ram,`, `ram!` and `lakshman's`, so `sita` is said 2 times while `ram,` and `ram!` are 2 different pieces said once each. **But this gives the wrong answer!** It prints `sita 2`, and the right answer is `ram 2`. **Lesson: when a word is defined by its characters, cut by characters. Splitting at spaces is a shortcut that only works when spaces are the only separators.**

**A second wrong turn.** Someone counts correctly but picks the winner by walking the words in the order they were first said and keeping the first one with the largest count. On Sample 2 that is `sita`, said first with 2. **But this gives the wrong answer!** The statement asks for the smallest word on a tie, which is `ram`. **Lesson: a tie rule is part of the answer. Write the comparison exactly as the statement says: larger count wins; on equal counts, the smaller word wins.**

### Brute force

Before hash maps, a natural way is to keep a list of `(word, count)` pairs. For every word of the speech, walk the list; if the word is there, add 1 to its count; if not, add the pair `(word, 1)` at the end.

```
pairs = empty list
for each word w of the speech (cut and lowered):
    walk pairs; if some pair has word w: its count += 1
    else: append (w, 1)
best = the pair with the largest count, the smallest word on a tie
print best word and count, then len(pairs)
```

It is clearly correct: every word is counted in its own pair, and the final walk applies the tie rule.

How slow is it? Each word walks the list, and the list has 1 entry per different word. If almost every word is different, word number `i` walks about `i` entries. With about `1.3 · 10^5` words of 5 or 6 random letters (which fills `8 · 10^5` characters), that is about `8 · 10^9` string comparisons. Even if most of them stop at the first letter, that is far too many: our C++ version runs for more than 30 seconds on such a speech, against a 1 second limit. Sorting the list of all words and counting runs of equal neighbours would be fast, but walking the list for every word is not.

Where is the waste? Each lookup walks past thousands of words that have nothing to do with the word in hand. A hash map jumps to the right entry using the word itself.

### Optimal

**Step 1: read whole lines.** Read `m`, then `m` lines, each as a whole string with its spaces. An empty line is fine; it gives no words.

**Step 2: cut and lower.** Walk the line character by character. A letter is added, in small form, to the current word. Any other character closes the current word, if it is not empty: count it and clear it. At the end of the line, close the current word too. (We add 1 space to the end of the line so that this happens without a separate check.)

**Step 3: count.** A hash map from word to count: `count[w] += 1`.

**Step 4: choose.** Walk the map once and keep `best` and `best_count`. A word `w` with count `c` replaces the best when `c > best_count`, or when `c == best_count` and `w < best`. The order in which the map gives its entries does not matter, because this rule picks the same winner from any order.

**Step 5: print.** `best best_count` on the first line, the size of the map on the second.

Let's walk Example 2, `Sita sita 2024 RAM,` / (empty) / `ram! Lakshman's`. Cutting and lowering gives `sita`, `sita`, `ram` (at the comma), nothing from the empty line, then `ram`, `lakshman`, `s`. The digits `2024` close nothing, since no word was open after the space. The map is `sita 2`, `ram 2`, `lakshman 1`, `s 1`. Now the choice, in the order the map was filled:

| entry | rule | best after it |
|---|---|---|
| sita 2 | 2 > 0 | sita 2 |
| ram 2 | 2 = 2 and ram < sita | ram 2 |
| lakshman 1 | 1 < 2 | ram 2 |
| s 1 | 1 < 2 | ram 2 |

The output is `ram 2` and `4`. If the map gave `ram` first, `sita` would not replace it (equal count, larger word), and the answer would be the same.

**C++.**

```cpp
unordered_map<string, int> count;
string w;
for (int k = 0; k < m; k++) {
    if (!getline(cin, line)) line.clear();
    line += ' ';
    for (char ch : line) {
        if (isalpha((unsigned char)ch)) {
            w += (char)tolower((unsigned char)ch);
        } else if (!w.empty()) {
            count[w]++;
            w.clear();
        }
    }
}
string best;
int bestCount = 0;
for (const auto& kv : count) {
    if (kv.second > bestCount || (kv.second == bestCount && kv.first < best)) {
        best = kv.first;
        bestCount = kv.second;
    }
}
```

`getline` reads the whole line, spaces and all. The first line, `m`, is also read with `getline` and converted with `stoi`, so no newline is left behind for the first speech line. `isalpha` and `tolower` take an `int`; casting the `char` to `unsigned char` first is the safe habit, because a negative `char` passed to them is undefined behaviour (it cannot happen with codes 32 to 126, but the habit costs nothing). `count[w]++` creates the entry with 0 the first time and then adds 1.

**Java.**

```java
HashMap<String, Integer> count = new HashMap<>();
StringBuilder w = new StringBuilder();
for (int k = 0; k < m; k++) {
    String line = in.nextLine() + " ";
    for (int i = 0; i < line.length(); i++) {
        char ch = line.charAt(i);
        if ((ch >= 'a' && ch <= 'z') || (ch >= 'A' && ch <= 'Z')) {
            w.append(Character.toLowerCase(ch));
        } else if (w.length() > 0) {
            count.merge(w.toString(), 1, Integer::sum);
            w.setLength(0);
        }
    }
}
String best = "";
int bestCount = 0;
for (Map.Entry<String, Integer> e : count.entrySet()) {
    int c = e.getValue();
    if (c > bestCount || (c == bestCount && e.getKey().compareTo(best) < 0)) {
        best = e.getKey();
        bestCount = c;
    }
}
```

`String` is immutable in Java, so the word is built in a `StringBuilder` and turned into a `String` only when it is complete. `count.merge(key, 1, Integer::sum)` puts 1 for a new key and adds 1 to an existing one. We test the letters with explicit ranges instead of `Character.isLetter`, because `isLetter` also accepts letters of other alphabets; with codes 32 to 126 both give the same result, but the ranges say exactly what the statement says. Strings are compared with `compareTo`, never with `<` (which does not compile for strings) or `==` (which compares references).

**Why is it correct?** The walk closes a word exactly at each non-letter and at the end of each line, so it produces exactly the longest runs of letters, each in small letters. The map counts each such word once per appearance, so `count[w]` is the number of times `w` was said, and the number of keys is the number of different words. The final walk keeps the entry that is best under the order "larger count first, then smaller word", and that order has a single best entry, since 2 different words cannot be equal.

**Can the best be found while counting, without the final pass?** Yes, and it is a good question to think through. Each time a word's count goes up to `c`, compare `(c, w)` with the best so far by the same rule, and replace the best if `w` wins. Why does this end with the right word? Counts only grow. Let `C` be the final largest count and `w*` the smallest word that reaches it. At the moment `w*` reaches `C`, no word has more than `C`, and any word that already has `C` is larger than `w*`, so `w*` becomes the best. After that, no word can beat it: none passes `C`, and any word that later reaches `C` is larger. So the online rule works. It saves 1 pass over the map, which costs very little anyway, so the references keep the separate pass, which is easier to check. But if the speech arrives as a stream and the current favourite word must be shown after every word, the online rule is exactly what you need.

**Complexity boxes.** The brute force is O(W · D · L) for W words, D different words and words of length L. Could sorting help? Yes: sort all W words, and equal words become neighbours; then 1 walk over the runs gives every count, the number of runs is D, and the first longest run is the smallest word with the largest count. That is O(S log W) for total length S, and it is what the C reference does, since C has no built-in hash map. The hash map does the counting in O(S) expected time. We must read all S characters, so O(S) is the best possible.

## Writing The Solution

If the 3 parts are clear, the code is short. Sanity checks first:

- Are the lines read whole, and is the first line read so that no empty line is left behind?
- Is every non-letter a separator: spaces, digits, punctuation, apostrophes?
- Is the word that ends at the end of a line counted?
- Is each letter lowered before it goes into the word?
- Does the tie rule compare words (`w < best`), not the order of first appearance?
- Is the second line the size of the map?
- Are empty lines handled: no word, no crash?

**About reading.** The speech can be `8 · 10^5` characters long. `getline` with `ios::sync_with_stdio(false)` in C++, `BufferedReader.readLine` in Java and 1 call to `sys.stdin.read()` in Python all read that in a few milliseconds. In Java, `readLine` returns `null` at the end of the input; our small reader turns that into an empty line, which keeps a missing last newline from crashing the program.

**About the cutting in Python.** A Python loop over every character is fine at `8 · 10^5` characters, well under the limit. A shorter way is `re.findall("[a-z]+", text.lower())`, which finds every run of small letters after lowering, and the JavaScript reference uses the same regular expression. Both give exactly the words of the statement. The loop is in the reference because it shows each step of the dry run.

**Test it against the brute force.** The brute force here is the regular-expression version with a dictionary and `min` over `(-count, word)`. Random speeches with a small vocabulary, random cases and random punctuation catch case-sensitive counting and splitting at spaces at once. A test where the top words tie and the largest of them is said first catches the first-said tie rule.

[[code-tabs]]

The C++, Java and Python versions are the same walk and the same choice. The JavaScript version lowers each line and finds the runs with `/[a-z]+/g`, then counts in a `Map`. The C version stores every lowered word in 1 big buffer, sorts the list of words, and walks the runs of equal words: the number of runs is the number of different words, and the first longest run is the answer, because runs come in dictionary order.

## Testing / Reflection

Let's run the code on Sample 1. We watch each word close and its count go up in the map, and then the pass over the map that picks the best.

[[visual:speech-word-count-dry-run]]

The words close in the order `the`, `bus`, `the`, `train`, `and`, `the`, `bus`, `stop`. `the` reaches 3 and `bus` reaches 2. The pass over the map keeps `the` with 3, and the output is `the 3` and `5`.

**Time complexity:** each character is looked at once while cutting, and each word is hashed once, so the counting is O(S), where S ≤ `8 · 10^5` is the total length. The final pass over the map compares at most D words with the best, which is also O(S) in total. In all, O(S): a few million simple steps, against about `8 · 10^9` string comparisons for the list-walking brute force.

**Space complexity:** O(S) for the map, which holds each different word once.

Interesting observations:

- **The definition of a word is the heart of the task.** Once "a word is a run of letters" is coded as "a letter extends, anything else closes", every odd case (digits, apostrophes, dashes, empty lines) handles itself.
- **Normalise before you count.** Lowering the case turns 3 spellings into 1 key. The same idea removes accents, trims spaces, or sorts letters (for anagrams) before a word goes into a map.
- **Tie rules belong in the comparison.** "Larger count, then smaller word" is 1 condition. Writing it as 1 condition keeps the walk over the map order-free.
- **Distinct count is free with a map.** It is the map's size.
- **Sorting is the hash map's twin.** Sorted words put equal words side by side, so counting becomes a walk over runs, the way the C version works.

How we tested it:

- The brute force, with a regular expression and a dictionary, checked every small test.
- Mixed-case speeches (`The`, `tHe`, `THE`) catch counting with case.
- Words glued to commas, quotes, dashes, digits and apostrophes catch splitting at spaces.
- Ties where the largest tied word is said first catch the first-said rule.
- Empty lines and lines with only marks and digits check that no empty word is counted.
- `1.3 · 10^5` almost all different words catch the list-walking brute force: it runs more than 30 times over the limit.
- A giant word of `9 · 10^4` letters, repeated on every line, checks the longest possible answer line.

Common mistakes:

- Counting `The` and `the` as different words.
- Splitting only at spaces, so `bus,` and `bus` differ.
- Forgetting the word that ends at the end of a line.
- Taking the first-said word on a tie.
- Reading with `cin >> s` and then trying to find lines: here it would work for the words, but in many line tasks it breaks; reading lines is the safe habit.
- Printing the word with its original case instead of small letters.

Related problems in this chapter: `anagram-shelves` (another hash map whose key is a cleaned-up form of the word), `ledger-line-number-sum` (cutting a line into tokens by their characters) and `anagram-roll-call` (counting words under a key).

Interview follow-ups:

- **What if you need the top `k` words?** Count as before, then sort the entries by (count descending, word ascending) and take `k`, or keep a heap of size `k` for O(D log k).
- **What if apostrophes should stay inside words, so `don't` is 1 word?** Change the cutting rule: an apostrophe between 2 letters extends the word. Only step 2 changes.
- **What if the text is too big for memory, like a whole book collection?** Count in chunks and merge the maps, or hash each word to 1 of many files, count each file separately, and combine the answers.
- **What if common words like `the` and `and` must be ignored?** Put the stop words in a hash set and skip a word that is in it before counting.
- **What if the text can have letters outside English, like Hindi?** Then "letter" needs a Unicode-aware test and lowering, and the program must read the input as UTF-8 text, not single bytes.

**Revision card:** read whole lines; a letter extends the word, anything else and the line end close it; lower the case; `count[w] += 1`; best = larger count, then smaller word; distinct = map size; never split only at spaces, never count with case, never take the first-said word on a tie.

**Decide exactly what a word is, cut the text by that rule character by character, and let a hash map do the counting.**
