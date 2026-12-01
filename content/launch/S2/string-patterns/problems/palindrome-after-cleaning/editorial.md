## Problem

**Each line has letters, digits, spaces and punctuation. Keep only the letters and digits, treat a capital and its small letter as equal, and say whether the line reads the same from both ends. Write the function `isCleanPalindrome(line)`, and try not to build a cleaned copy.**

```text
Input        Output
2            YES
Top spot!    NO
Rotor 2
```

`Top spot!` keeps `T o p s p o t`, which is `topspot` once `T` counts as `t`. That reads the same both ways, so `YES`. `Rotor 2` keeps `rotor2`. The first character is `r` and the last is `2`, so `NO`.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. A "cleaned" palindrome has three hidden rules: which characters are kept, whether case matters, and what happens when nothing is left. Get all three clear before you start, because each one is a different bug.

Let's break the statement into its **key parts**:

- We get `t` **lines**, and each one is a **whole line** with spaces inside. We must read full lines, not words.
- A line has **letters** (small and capital), **digits**, **spaces** and **punctuation**.
- We **keep** only the letters and the **digits**. Everything else is **ignored**: it is as if it were not there.
- A capital and its small letter are **equal**: `T` matches `t`.
- The kept characters must read the **same from both ends**.
- A line with **nothing kept** counts as a palindrome: `YES`.
- Lines are long, up to `10^5` characters, so we want **one walk** and, if we can, **no extra string**.

Before any logic, let's write the shape of the code we will fill in:

```cpp
bool isCleanPalindrome(const string& line) {
    // compare the kept characters from both ends,
    // skipping everything that is not a letter or a digit
    return true;
}
```

We don't know the body yet. But we know what goes in (one full line), what comes out (true or false), and that this is the palindrome check from the lesson with something extra: characters that must be stepped over.

### Questions about the line

- Can a line be empty? **No**. It has at least 1 character, and it does not start or end with a space.
- Can it have spaces in the middle? **Yes**, any number.
- Can it have capitals? **Yes**. They match their small letters.
- Can it have digits? **Yes**, and digits are **kept**. They must match other digits.
- Can it be only punctuation? **Yes**. Then nothing is kept.
- How long can it be? **Up to 10^5 characters**, and all lines together up to `5·10^5`.

### Questions about the characters

- Is `'` (an apostrophe) a letter? **No**. Only `a` to `z`, `A` to `Z` count as letters.
- Does a digit match a letter? **No**. `1` only matches `1`.
- Does `0` match `O`? **No**. One is a digit, the other a letter.

> **Note:** "Are digits kept?" looks like a small question, but it changes the answer for a line like `Rotor 2`. If you only keep letters you say `YES`; the rule says `NO`. Always ask which characters survive the cleaning.

### Questions about the output

- One word per line: `YES` or `NO`, in capitals.
- Is there always an answer? **Yes**. Even an empty cleaned text has one: `YES`.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
Top spot!        ->  YES
```

**Why this example?** A capital at one end, a space in the middle, and punctuation at the other end. All three must be handled, and the answer is `YES`, so a single slip turns it into `NO`.

```text
Rotor 2          ->  NO
```

**Why this example?** Without the digit it would be the palindrome `rotor`. It catches a solution that throws digits away with the punctuation.

```text
.,!?             ->  YES
```

**Why this example?** Nothing is kept. The pointers must step over everything without ever comparing, and the answer must be `YES`, not a crash or a `NO`.

```text
ab,ba.           ->  YES
```

**Why this example?** The punctuation is not mirrored: a comma in the middle and a dot only at the end. A solution that skips only spaces compares `a` with `.` and says `NO`.

We will use `Top spot!` for our hand run. It has every kind of character, and it is short enough to keep in our head.

Some observations:

- The kept characters are what matters. If we wrote them down, the problem would be the plain palindrome check from the lesson.
- The ignored characters can be **anywhere**: at the ends, in the middle, many in a row, and not in mirror places.
- Case only matters for letters. Turning a capital into its small letter, `ch − 'A' + 'a'`, makes `T` and `t` the same character.
- We must look at every character at least once, because any one of them could be a mismatching letter. So the best we can hope for is `O(n)`.

### Brute force

The most direct idea follows the first observation: **build the cleaned text**, then check it. Walk the line once and copy every letter and digit, turned small, into a new string. Then compare that string with its reverse.

```python
clean = ""
for ch in line:
    if is_alnum(ch):
        clean += to_lower(ch)
return clean == clean[::-1]
```

Let's run it by hand on `Top spot!`, starting from index 0. Index 0 is `T`, kept as `t`. Index 1 `o`, index 2 `p`, kept. Index 3 is a space, skipped. Index 4 `s`, index 5 `p`, index 6 `o`, index 7 `t`, kept. Index 8 is `!`, skipped. So `clean = "topspot"`. Its reverse is `"topspot"`, the same, so `YES`.

On `Rotor 2` the cleaned text is `"rotor2"`, and the reverse is `"2rotor"`. They differ at once, so `NO`.

This is correct, and its time is `O(n)`. So why look further? Two reasons:

- It builds **two new strings**, the cleaned copy and its reverse, each as long as the line. For a line of `10^5` characters that is a lot of extra memory just to answer yes or no.
- It always walks the **whole** line, even when the first kept letter and the last kept letter already differ.

Let's list the usual ways to do better:

- `O(n log n)` would mean sorting. Sorting destroys the order, and a palindrome is all about order. No.
- `O(n)` time is already reached. What we can still improve is **space**: `O(1)` extra, with no copy at all.
- The lesson gave us a tool that checks a palindrome with **no copy**: two indices moving inwards. Can it learn to skip characters?

### Optimal

Put `i` at the left end and `j` at the right end. While `i < j`, there are three cases:

1. `line[i]` is **not** a letter or digit. It does not exist for us. Move `i` one step right, and leave `j` alone.
2. Otherwise, `line[j]` is not a letter or digit. Move `j` one step left, and leave `i` alone.
3. Both stand on letters or digits. Turn both into small letters and compare. If they differ, the answer is `NO` right away. If they match, move **both** inwards.

When `i` and `j` meet or cross, every kept pair has matched, so the answer is `YES`.

```python
def is_clean_palindrome(line):
    i = 0
    j = len(line) - 1
    while i < j:
        if not is_alnum(line[i]):
            i += 1
        elif not is_alnum(line[j]):
            j -= 1
        else:
            a = to_lower(line[i])
            b = to_lower(line[j])
            if a != b:
                return False
            i += 1
            j -= 1
    return True
```

The two helpers are small. `is_alnum(ch)` is true for `a` to `z`, `A` to `Z` and `0` to `9`. `to_lower(ch)` turns a capital into its small letter and leaves everything else, digits included, as it is.

Let's run it by hand on `Top spot!`, starting from index 0. The characters are `T o p _ s p o t !` at indices 0 to 8, where `_` is the space.

- `i = 0`, `j = 8`: `line[0] = 'T'` is a letter, `line[8] = '!'` is not. Case 2: `j = 7`.
- `i = 0`, `j = 7`: `'T'` and `'t'`. Small forms `t` and `t`. Equal. `i = 1`, `j = 6`.
- `i = 1`, `j = 6`: `'o'` and `'o'`. Equal. `i = 2`, `j = 5`.
- `i = 2`, `j = 5`: `'p'` and `'p'`. Equal. `i = 3`, `j = 4`.
- `i = 3`, `j = 4`: `line[3]` is the space. Case 1: `i = 4`.
- `i = 4`, `j = 4`: `i < j` is false. The loop ends. Return `true`, so `YES`.

Three comparisons, and the `s` in the middle was never compared with anything. It does not need to be: a middle character always matches itself.

Now `Rotor 2`, characters `R o t o r _ 2` at 0 to 6:

- `i = 0`, `j = 6`: `'R'` and `'2'`, both kept. Small forms `r` and `2`. Different. Return `false`, so `NO`.

One comparison, and we are done. The brute force would still have built the whole cleaned text first.

And `.,!?`, characters at 0 to 3, none of them kept:

- `i = 0`, `j = 3`: `'.'` is not kept, `i = 1`. Then `','` is not kept, `i = 2`. Then `'!'` is not kept, `i = 3`.
- `i = 3 = j`: the loop ends. No comparison ever happened. Return `true`.

That is exactly the rule for a line with nothing kept. We did not need a special case: the loop handles it.

> **Note:** In each round of the loop **only one thing happens**: `i` moves, or `j` moves, or both move after a match. That is why the loop can never run past the other pointer, and why every round brings `i` and `j` closer. A loop that moves `i` in a `while` and then `j` in another `while` can work too, but each inner `while` needs its own `i < j` check, and it is easy to forget one.

#### Why only one side moves when it stands on junk

It may feel odd that `i` moves while `j` waits. Think of the cleaned text that the brute force built. Its first kept character must match its last kept character. If `line[i]` is junk, it is not the first kept character, so it pairs with nothing; we skip it. `j` stays, because `line[j]` may well be the last kept character, and we have not yet found its partner.

#### Three wrong turns

Let's collect the slips, because each one is a real habit.

- **Not folding the case.** We compare `line[i]` with `line[j]` as they are. On `Top spot!` the first comparison is `'T'` with `'t'`, which are different characters with codes 84 and 116, so the code says `NO`. **Lesson: when the rule says "ignore case", change both sides to one case before every comparison.**
- **Dropping the digits.** We keep only letters, perhaps with a test like `isalpha`. Then `Rotor 2` cleans to `rotor` and the code says `YES`. **Lesson: read exactly which characters are kept. "Letters and digits" is a different set from "letters".**
- **Skipping only spaces.** Spaces are the most visible junk, so we skip `' '` and nothing else. Then `ab,ba.` compares `a` with `.` and says `NO`, and `Top spot!` compares `T` with `!`. **Lesson: describe the kept set, not the thrown-away set. "Keep letters and digits" is short and complete; "throw away spaces, commas, dots, ..." is never complete.**

#### Recap

1. Two pointers, `i` from the left and `j` from the right, while `i < j`.
2. A pointer on a character that is not a letter or digit moves alone.
3. When both stand on letters or digits, compare their small forms: a mismatch is `NO`, a match moves both.
4. When they meet, it is `YES`. An empty cleaned text needs no special case.

As pseudocode:

```text
i = 0, j = n - 1
while i < j:
    if line[i] not letter/digit: i = i + 1
    else if line[j] not letter/digit: j = j - 1
    else:
        if lower(line[i]) != lower(line[j]): return NO
        i = i + 1, j = j - 1
return YES
```

## Writing The Solution

If the examples and the pseudocode are done, this part is easy. Some sanity checks before we write:

- Do we read each line **whole**, with `getline` in C++ (after one extra `getline` to finish the line with `t`) and `readLine` in Java?
- Does `isAlnum` accept small letters, capitals **and digits**, and nothing else?
- Does `toLower` change only `A` to `Z`, and leave digits alone?
- Does each round move exactly one pointer, or both after a match?
- Does the loop stop at `i < j`, so the middle character is never compared and the pointers never cross over each other's work?
- Is a line with nothing kept answered `YES`?

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: every comparison of two kept characters, and the answer for each line.

[[visual:clean-palindrome-dry-run]]

### What is the time complexity?

In every round of the loop, `i` goes up by one, or `j` goes down by one, or both. They start `n − 1` apart and stop when they meet, so there are at most `n − 1` rounds, each `O(1)`. The time complexity is `O(n)` per line and `O(total characters)` for all lines. A mismatch can stop it much earlier.

### What is the space complexity?

`O(1)` extra: `i`, `j` and two characters. The brute force needed `O(n)` for the cleaned copy and its reverse.

### Interesting observations

- The palindrome check from the lesson did not change; it only learned to **step over** characters. Many "cleaned" string problems work this way: keep the pattern, add a skip.
- Building the cleaned text and then checking it is a very good first idea. It turns a messy problem into a known one. The two-pointer version is that same idea with the copy removed.
- The middle character of the cleaned text is never compared, just as in the plain check.
- The answer for a line with nothing kept came out right by itself. When a loop handles an edge case without an `if`, that is a good sign the loop is shaped well.

### Common mistakes

- Comparing `'T'` with `'t'` without changing the case.
- Treating digits as junk, which turns `Rotor 2` into a palindrome.
- Skipping only spaces, so punctuation is compared like a letter.
- Using `cin >> s` or `StringTokenizer` and reading one word instead of the whole line.
- Two inner `while` loops without their own `i < j` check, which can run off the end on a line of only punctuation.
- Using a library letter test that also accepts letters from other alphabets. Here only `a` to `z`, `A` to `Z` and `0` to `9` are kept.

### Edge cases our tests check

A single letter, a single punctuation mark, two letters that differ only in case, lines of only digits and of only punctuation, digits that break an otherwise perfect palindrome, punctuation on one side only, a dot in the middle, very long lines of `10^5` characters that are palindromes and lines that differ in a single place, and many short random lines.

### Interview follow-ups

- "Do it with a cleaned copy first, then improve it." That is exactly the path above: `O(n)` space to `O(1)` space.
- "Return the first pair of positions that do not match." Return `i` and `j` instead of `false`.
- "Allow one kept character to be removed." Try skipping the left one or the right one at the first mismatch and check the rest each way, still in `O(n)`.
- "Unicode text." Then a letter test and a case change are harder, and you would use the language's library carefully.

### Related problems

`palindrome-word` is the same check without any skipping. `almost-palindrome-pairs` uses the same two pointers to count and fix the pairs that differ. `can-form-palindrome` asks a different question: not whether the order already reads the same, but whether some order could.

**Reflection links a new idea to an old one: a cleaned palindrome is the plain two-pointer palindrome check, where a pointer that stands on junk simply moves on alone.**
