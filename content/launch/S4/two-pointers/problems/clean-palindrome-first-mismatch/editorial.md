## Problem

**Given `t` lines of text, check each one: keep only the letters and digits, ignore case, and see if what is left reads the same both ways. Print `YES`, or `NO i j` with the 1-based places of the first pair, from the outside in, that does not match.**

```
Input:
2
Dad, 1 dad!
Raja, jam!

Output:
YES
NO 1 9
```

`Dad, 1 dad!` keeps `dad1dad`, a palindrome. `Raja, jam!` keeps `rajajam`. Its outermost kept pair is `R` at place 1 and `m` at place 9; the `!` at place 10 is not kept. `r` and `m` differ, so we print `NO 1 9`.

## Understand The Problem

Let's not jump to code. A palindrome check sounds easy, so the traps are all in the details. Let's list them.

The line has 4 kinds of characters: small letters, capital letters, digits, and the rest (spaces and punctuation). The rule says:

- **Letters are kept, and their case is ignored.** `T` and `t` are the same.
- **Digits are kept.** `1` must meet `1`. A digit never equals a letter.
- **Spaces and punctuation are thrown away.** They do not take part in any pair.

Then the kept characters are paired from the outside in, and **the first pair that differs decides the output**. The 2 numbers we print are places in the **original** line, counted from 1, where spaces and punctuation still count. That is the twist compared with a plain palindrome check: we must not lose track of where each kept character lives.

The shape of the solution before we know it:

```
read t -> for each line: find the first bad pair of kept characters -> print YES or NO i j
```

> **Note:** When the output is a position, settle 3 things before coding: counted from 0 or 1, counted in the original data or in a cleaned copy, and which one when several are possible. Here: from 1, in the original line, the first pair from the outside.

### Questions about the input

- How many lines? **From 1 to 10^4.**
- How long is a line? **From 1 to 10^5 characters, at most 5 · 10^5 in all.**
- Which characters? **Codes 32 to 126:** letters, digits, space and punctuation.
- Can a line have nothing to keep? **Yes,** like `.,!?`. Then the answer is `YES`.
- Can a line start or end with a space? **No.** That makes reading lines safe in every language.

### Questions about the output

- How many lines? **Exactly `t`,** 1 per slogan, in order.
- Is `i < j` always? **Yes.** `i` is the left member of the pair, `j` the right one.
- Can there be more than 1 right answer? **No.** Only the first bad pair is printed.

Short questions, but each one is a bug somewhere: forgetting digits, comparing with case, skipping only spaces, printing places in the cleaned copy.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few lines by hand first.

**Example 1:** `Dad, 1 dad!` → `YES`, and `Raja, jam!` → `NO 1 9`.

**Why this example?** The first line has a capital at the front, a digit in the middle, and junk on both sides of the digit. The second line fails on its very first pair, but only after the pointer on the right skips the `!`. It shows that places are counted in the original line.

**Example 2:** `.,!?` → `YES`, `Car 12 31 rac` → `NO 6 8`, `Bus 12 21 sub` → `YES`.

**Why this example?** A line with nothing to keep; a line where every letter pairs up and only 2 digits fail; and a line where digits pair up correctly. A program that throws away digits answers `YES` on the middle line.

**Example 3:** `TaT-tat` → `YES`, `Raja, jar!` → `YES`, `Rotor? Motor.` → `NO 5 8`.

**Why this example?** The first line only works if case is ignored. The second only works if punctuation is skipped. The third fails deep inside, after 4 good pairs, with a capital `M` on the right.

Let's start from index 0 on `Car 12 31 rac` and do it the slow way. Write the line with its places:

```
place: 1 2 3 4 5 6 7 8 9 10 11 12 13
char:  C a r _ 1 2 _ 3 1 _  r  a  c
```

(`_` is a space.) The kept characters, with their places, are `c@1 a@2 r@3 1@5 2@6 3@8 1@9 r@11 a@12 c@13`. That is 10 of them. Pair them from the outside: `c@1` with `c@13`, same; `a@2` with `a@12`, same; `r@3` with `r@11`, same; `1@5` with `1@9`, same; `2@6` with `3@8`, different. So the answer is `NO 6 8`.

Observations:

- **Only kept characters form pairs.** Junk is invisible to the pairing.
- **The k-th kept character from the left pairs with the k-th kept character from the right.** Exactly like reversing, but over kept characters only.
- **The answer needs the original place of each kept character.** A cleaned copy alone forgets it.
- **We can stop at the first bad pair.** Nothing after it changes the answer.
- **Every character may need a look,** so no method beats O(length) per line.

### Brute force

The hand method is a program: build the kept list with places, then compare from both ends of the list.

```
kept = []                      // pairs (character in small case, place)
for p = 0 to len(s) - 1:
    if s[p] is a letter or digit: kept.append((lower(s[p]), p))
m = len(kept)
for k = 0 to m / 2 - 1:
    if kept[k].char != kept[m - 1 - k].char:
        print NO kept[k].place + 1, kept[m - 1 - k].place + 1
        stop
print YES (if no pair failed)
```

It is correct by construction. Is it slow? No: 1 pass to build, at most half a pass to compare, so O(length) per line and O(5 · 10^5) in all. It needs an extra list as long as the line, O(length) memory. This is `brute.py`.

As in the previous problem, the brute force is fine on time. What two pointers buy us is the **memory**: no copy at all. And they give something more: the original places come for free, because the pointers walk the original line. No list of pairs `(char, place)` is needed.

> **Note:** If a cleaned copy makes you also store "where did this character come from", that is a hint that two pointers on the original data will be simpler.

### Optimal

Put `l` at place 0 and `r` at the last place. Each step does exactly 1 of 3 things:

- `s[l]` is not a letter or digit: it cannot be in a pair. Move `l` right.
- Else, `s[r]` is not a letter or digit: move `r` left.
- Else both are kept. Compare them in small case. If they differ, this is the first bad pair: answer `NO l+1 r+1`. If they match, move both inward.

When `l < r` stops being true, every pair matched: answer `YES`.

```
l = 0, r = len(s) - 1
while l < r:
    if s[l] is not a letter or digit: l = l + 1
    else if s[r] is not a letter or digit: r = r - 1
    else if lower(s[l]) != lower(s[r]): return NO l + 1, r + 1
    else: l = l + 1, r = r - 1
return YES
```

Let's walk `Dad, 1 dad!`, indexes 0 to 10:

```
index: 0 1 2 3 4 5 6 7 8 9 10
char:  D a d , _ 1 _ d a d !
```

- `l = 0, r = 10`: `!` at `r` is not kept. `r = 9`.
- `l = 0, r = 9`: `D` and `d`, both `d` in small case. Match. `l = 1, r = 8`.
- `l = 1, r = 8`: `a` and `a`. Match. `l = 2, r = 7`.
- `l = 2, r = 7`: `d` and `d`. Match. `l = 3, r = 6`.
- `l = 3`: `,` is not kept. `l = 4`.
- `l = 4`: a space. `l = 5`.
- `l = 5, r = 6`: `s[l]` is `1`, kept; `s[r]` is a space. `r = 5`.
- `l = 5, r = 5`: `l < r` is false. Stop. `YES`.

The digit `1` in the middle never needed a partner: with an odd number of kept characters, the middle one pairs with itself.

Now `Raja, jam!`, indexes 0 to 9: `R a j a , _ j a m !`.

- `l = 0, r = 9`: `!` is not kept. `r = 8`.
- `l = 0, r = 8`: `R` and `m`, that is `r` and `m`. Different. Answer `NO 1 9`.

The places are `l + 1` and `r + 1`, so 1 and 9. They are places in the original line, because `l` and `r` are indexes in the original line. Nothing extra was stored.

**Why is it correct?** The same argument as for reversing only some letters. `l` moves right only past a character that is not kept, or past a kept character that was just matched. So the first kept character `l` stops on is kept character 1, the next one after a match is kept character 2, and so on. The same holds for `r` from the right. So the k-th comparison is exactly kept character `k` against kept character `m - k + 1`, which is the k-th pair of the brute force. The first comparison that fails is the first bad pair, with its original indexes. If none fails before `l` and `r` meet, every pair matched.

Now the tempting wrong turns.

The first is comparing with case. On most test lines written in small letters it works. **But this gives the wrong answer!** `TaT-tat` keeps `T a T t a t`; the first pair is `T` and `t`, which differ as characters, so it prints `NO 1 7`. The rule says case is ignored. The lesson: when the statement says 2 things count as the same, turn both into one form before comparing, here small letters.

The second is to keep only letters, for example with `isalpha` in C++ or `Character.isLetter` in Java. It feels natural because "palindrome" sounds like a word game. On `Car 12 31 rac` the digits disappear, the line looks like `carrac`, and the program says `YES`. The digits `2` and `3` really do differ. The right test is "letter **or digit**": `isalnum` in C++ and C, `Character.isLetterOrDigit` in Java (careful: it also accepts non-English letters, but our input is plain ASCII), `str.isalnum` in Python.

The third is to skip only spaces. Then `Raja, jar!` compares `R` with `!`, and the answer is `NO 1 10`. Punctuation must be skipped as well. Write the test as "is it kept?", not as "is it a space?". There are 32 punctuation marks and 1 space; listing what to skip is how bugs creep in.

The fourth is the subtle one, the skip loop that runs past the other pointer. Many people write the loop like this:

```
while l < r:
    while l < len(s) - 1 and s[l] is not kept: l = l + 1
    while r > 0 and s[r] is not kept: r = r - 1
    compare s[l] and s[r] ...
```

The inner loops stop at the ends of the line, not at the other pointer. On `?!`, there is nothing to keep: `l` runs to index 1, `r` runs to index 0, they have crossed, and the program compares `!` with `?` and prints `NO 2 1`. The answer is `YES`. The 3-branch loop above never has this problem, because every move happens inside the single `while l < r`. If you prefer inner loops, give them the bound `l < r` too.

> **Note:** In a two-pointer loop, every place that moves a pointer must also check that the pointers have not crossed. An inner `while` that forgets it is the most common off-by-one in this pattern.

**C++: `isalnum` and `tolower`, with an `unsigned char` cast.**

```cpp
bool keep(char c) {
    return isalnum((unsigned char)c) != 0;
}

string check(const string& s) {
    int l = 0, r = (int)s.size() - 1;
    while (l < r) {
        if (!keep(s[l])) l++;
        else if (!keep(s[r])) r--;
        else if (tolower((unsigned char)s[l]) != tolower((unsigned char)s[r]))
            return "NO " + to_string(l + 1) + " " + to_string(r + 1);
        else { l++; r--; }
    }
    return "YES";
}
```

2 C++ details. `r` is `(int)s.size() - 1`: `s.size()` is unsigned, and on an empty string `s.size() - 1` would wrap to a huge number. Our lines are never empty, but the cast is a good habit. And `isalnum` and `tolower` must get an `unsigned char` value; a plain `char` above 127 is negative on many compilers, which is undefined behaviour for these functions. Reading the lines: `getline(cin, line)` reads a whole line with its spaces; read `t` with `getline` too, so the rest of the first line does not end up as an empty slogan.

**Java: `charAt` on the original `String`, no copy.**

```java
static boolean keep(char c) {
    return (c >= 'a' && c <= 'z') || (c >= 'A' && c <= 'Z') || (c >= '0' && c <= '9');
}

static String check(String s) {
    int l = 0, r = s.length() - 1;
    while (l < r) {
        if (!keep(s.charAt(l))) l++;
        else if (!keep(s.charAt(r))) r--;
        else if (Character.toLowerCase(s.charAt(l)) != Character.toLowerCase(s.charAt(r)))
            return "NO " + (l + 1) + " " + (r + 1);
        else { l++; r--; }
    }
    return "YES";
}
```

Here the line is only read, never changed, so `charAt` on the `String` is enough. Read each line whole with `in.nextLine()`; a token reader would split the slogan at its spaces. Collect the answers in a `StringBuilder` and print once: 10^4 separate `println` calls are slow.

## Writing The Solution

If the walk-through is clear, the code is short. Sanity checks first:

- Does the keep test accept all letters and all digits, and nothing else?
- Is the comparison done in 1 case, small or capital?
- Does every pointer move happen under `l < r`?
- Are the printed places `l + 1` and `r + 1`, in the original line?
- Does a line with nothing to keep print `YES`?
- Is each line read whole, spaces included, and are there exactly `t` output lines?

[[code-tabs]]

All 5 programs use the same 3-branch loop on the original line and print the 2 places at the first mismatch. C reads each line with `fgets` into a buffer of `10^5 + 10` characters and removes the line break. Python, JavaScript and C++ also drop a stray `\r` at the end of a line, in case the input file uses Windows line endings.

## Testing / Reflection

Let's run the code on Example 1 and watch the pointers skip, compare, and stop.

[[visual:slogan-check-dry-run]]

On the first slogan, `r` skips the `!`, 3 pairs match, `l` skips the comma and the space, `r` skips a space, and the pointers meet on the digit `1`. On the second slogan, `r` skips the `!` and the very first comparison fails.

**Time complexity:** O(length) per line, O(5 · 10^5) for the whole input. Each loop step moves `l` right or `r` left, and the gap starts at `length - 1`, so a line takes fewer steps than its length. Reading the input is the biggest cost.

**Space complexity:** O(1) extra besides the line itself. The brute force keeps a list as long as the line.

Interesting observations:

- **The pointers already hold the original places.** That is why the `NO i j` output costs nothing extra here, while the brute force has to store them.
- **Skipping is the same pattern as in `reverse-vowels-only`.** Only the action changed: compare instead of swap.
- **Stop at the first failure.** The loop can return as soon as a pair differs.
- **An odd number of kept characters leaves a middle one.** It pairs with itself and never needs a check.
- **"What to keep" is safer than "what to skip".** A keep test of 3 ranges is complete; a skip list of punctuation is easy to get wrong.

How we tested it:

- The brute force, the kept list with places, checked every small test.
- Lines that are palindromes only when case is ignored catch a case-sensitive compare.
- Lines where only 2 digits differ catch keeping letters only.
- Lines full of punctuation between matching letters catch skipping only spaces.
- Lines with nothing to keep and different marks at the 2 ends catch skip loops that cross.
- Lines of 10^5 characters, and 10^4 short lines, check speed and line reading.

Common mistakes:

- Comparing with case.
- Dropping digits.
- Skipping only spaces.
- Inner skip loops without the `l < r` bound.
- Printing 0-based places, or places in a cleaned copy.
- Reading the slogan with a token reader, which stops at the first space.

Related problems in this chapter: `reverse-vowels-only` (the same skip loop, with a swap instead of a compare), `is-subsequence-word` (two pointers that move in the same direction), and `two-strings-backspace-compare` (two pointers that walk 2 strings from the back and skip deleted characters).

Interview follow-ups:

- **What if 1 character may be deleted to make it a palindrome?** At the first bad pair, try skipping `l` or skipping `r`, and check the rest with the same loop. That is still O(length).
- **What if you must print how many pairs fail, not just the first?** Do not return at the first mismatch; count it and move both pointers inward.
- **What if the text is Unicode?** "Letter" and "case" become harder: some letters change length when their case changes. Use a library that knows the rules.
- **What if the line is too long to keep in memory, but you can read it from both ends, like a file?** The two-pointer loop works with 2 file positions, since it never needs more than 1 character at each end.
- **What if many questions ask "is the part from place a to place b a clean palindrome"?** One loop per question costs O(length) each. With many questions, hashing of the cleaned text answers each in O(1), but that is a later chapter.

**Revision card:** `l = 0`, `r = len - 1`; while `l < r`: skip a non-kept `s[l]`; else skip a non-kept `s[r]`; else compare in small case: different → `NO l+1 r+1`, same → move both. End → `YES`. Keep letters and digits; ignore case.

**Two pointers walking the original line keep both the pairing and the places: let each pointer skip what does not count, keep every move under `l < r`, and stop at the first pair that differs.**
