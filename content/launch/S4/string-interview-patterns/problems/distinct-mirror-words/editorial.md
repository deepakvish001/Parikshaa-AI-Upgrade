## Problem

**Given a string `s` of `n` lowercase letters, count how many different strings are palindromic substrings of `s`. A palindromic substring (a "mirror word") is 1 or more consecutive letters that read the same in both directions. The same string found at 2 places counts once.**

```
Input:
6
abbaab

Output:
6
```

The mirror words of `abbaab` are `a`, `b`, `aa`, `bb`, `abba` and `baab`. The letter `a` stands at 3 places and `b` at 3 places, and there are 10 mirror pieces if we count by place, but only 6 different strings. So the answer is 6.

## Understand The Problem

Let's not jump to code. This is a ⭐ stretch problem, and its difficulty is not in finding the palindromes: the lesson already showed how to find all of them by expanding around every centre. The difficulty is the word **different**. Let's read the task slowly.

- **A mirror word is a piece of consecutive letters.** In `abbaab`, letters 1 to 4 form `abba`. Letters 1 and 4 alone do not form a piece.
- **It reads the same from both ends.** `abba` reversed is `abba`. `ab` reversed is `ba`, so `ab` is not a mirror word.
- **Every single letter is a mirror word.** A word of length 1 always reads the same backwards. So the answer is at least the number of different letters in `s`, and at least 1.
- **We count strings, not places.** If `a` stands at 3 places, it adds 1 to the answer, not 3. This is the whole difference from the chapter's problem `mirror-pieces-count`, which counts every place.
- **The empty piece does not count.** A word has at least 1 letter.

> **Note:** In an interview, the word "distinct" or "different" in a substring question changes the problem completely. Ask at once: "if `aba` appears twice, is it 1 or 2?" Then say what the 2 answers would be for a tiny input like `zzzz`: 10 pieces by place, but only 4 different words (`z`, `zz`, `zzz`, `zzzz`). Saying both numbers out loud shows the interviewer that you saw the trap.

The shape of the solution, before we know it:

```
read n and s -> find every different mirror word of s -> print how many there are
```

### Questions about the input

- How long is the line? **From 1 to 4000 letters.** So `n^2` is about `1.6 · 10^7`, which is fine, but `n^3` is about `6.4 · 10^10`, which is far too slow. We are aiming for about O(n^2).
- Which characters? **Only `a` to `z`, with no spaces.** The whole line is 1 token, so `cin >> s` or `next()` reads it.
- Can every letter be the same? **Yes,** and this is the most important input of all. In `aaa...a` every piece is a mirror word, so there are `n (n + 1) / 2 = 8002000` pieces by place for `n = 4000`, but only `n = 4000` different words.
- Can there be no long mirror word at all? **Yes.** In `abcabc` no 2 neighbours are equal and no letter has equal neighbours on both sides, so only the 3 single letters count.

### Questions about the output

- What is printed? **1 integer: the number of different mirror words.**
- How big can it be? **At most `n`.** This is a surprising fact, and we will prove it below. So an `int` is always enough. (The count by place can reach about `8 · 10^6` for `n = 4000`, which still fits in an `int`, but it is not what we print.)
- Do we print the words? **No,** only how many there are. So the order in which we find them does not matter.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's solve a few inputs by hand first. Every idea below will be tested on them.

**Example 1:** Sample 1, `s = abbaab` → `6`.

**Why this example?** It has mirror words of odd length (`a`, `b`) and of even length (`bb`, `aa`, `abba`, `baab`), and the same letter stands at several places. A solution that forgets the even words, or counts places instead of strings, prints the wrong number here.

**Example 2:** Sample 2, `s = papaya` → `6`.

**Why this example?** The word `apa` sits around the second `p`, and the single letter `p` inside it was found before. This catches a tempting shortcut: "stop as soon as you meet a word you already know". We will meet that shortcut below.

**Example 3:** Sample 3, `s = zzzz` → `4`.

**Why this example?** Every piece is a mirror word: 10 pieces by place. Only 4 strings are different. It is the small version of the worst input, `aaa...a`, where finding the words is easy but storing them naively is very slow.

**Example 4:** `s = abab` → `4`.

**Why this example?** The words are `a`, `b`, `aba` and `bab`. The word `bab` sits around the second `a`, an old word. It is the smallest input for the shortcut trap.

**Example 5:** `s = abcabc` → `3`.

**Why this example?** No mirror word is longer than 1 letter. Each letter appears twice, so counting by place gives 6, but the answer is 3.

Let's list the mirror words of Example 1 by hand, using the lesson's tool: every mirror word has a **centre**. A word of odd length has a middle letter; a word of even length has a middle gap between 2 letters. A line of `n` letters has `n` letters and `n - 1` gaps, so `2n - 1` centres. We number them `c = 0, 1, ..., 2n - 2`: an even `c` is the letter with index `c / 2`, an odd `c` is the gap after the letter with index `c / 2`.

For `abbaab` (indices 0 to 5) the centres give:

- `c = 0`, letter `a`: `a`. Its neighbours would be outside the line.
- `c = 1`, gap `a|b`: nothing, because `a ≠ b`.
- `c = 2`, letter `b`: `b`. Then `a` and `b` around it differ, so it stops.
- `c = 3`, gap `b|b`: `bb`, then `abba`. Then the line ends on the left.
- `c = 4`, letter `b`: `b`. Then `b` and `a` differ.
- `c = 5`, gap `b|a`: nothing.
- `c = 6`, letter `a`: `a`. Then `b` and `a` differ.
- `c = 7`, gap `a|a`: `aa`, then `baab`. Then the line ends on the right.
- `c = 8`, letter `a`: `a`.
- `c = 9`, gap `a|b`: nothing.
- `c = 10`, letter `b`: `b`.

That is 10 mirror pieces. Writing each different string once gives `a, b, bb, abba, aa, baab`: 6.

Let's collect what the hand run shows.

Observations:

- **Every mirror word has exactly 1 centre,** so expanding around all `2n - 1` centres finds every mirror piece exactly once.
- **At 1 centre the words are nested.** At `c = 3` we found `bb` and then `abba`: each word is the one before it with 1 letter added on each side. If the longest word at a centre has length `L`, the centre has about `L / 2` words, all inside each other.
- **The inside of a mirror word is a mirror word.** Cut the first and the last letter off `abba` and you get `bb`; cut them off `bab` and you get `a`. We will call this **trimming**.
- **The same string comes back again and again.** In `abbaab`, `a` and `b` come back 3 times each. In `aaa...a`, the word `aa...a` of length `k` comes back `n - k + 1` times.

### A wrong turn: count every piece

The lesson's loop finds every piece. So the first try is to count them:

```
total = 0
for every centre c:
    expand; each step that still matches: total += 1
print total
```

Run it on Example 3, `zzzz`. The 4 letters give 4 pieces, the 3 gaps give `zz` 3 times, `zzz` comes twice and `zzzz` once: total 10. The program prints **10. But this gives the wrong answer!** The answer is 4, because `zz` at 3 places is still 1 word.

**Lesson: read the question once more before reusing a loop.** This loop answers "how many mirror pieces", the chapter's `mirror-pieces-count`. Here 2 equal pieces are 1 word, so we need something that remembers which strings we have already met. That is a hash set, the main tool of this module.

### A second wrong turn: stop at the first old word

So we keep a set. Expanding around a centre gives the words from the shortest to the longest. A clever-looking shortcut: "if the current word is already in the set, the longer ones at this centre were probably seen too, so stop and save time."

Run it on Example 2, `papaya`. Centre `c = 2`, the first `a`, gives `a` (new) and `pap` (new). Centre `c = 4`, the second `p`, gives `p` first. `p` is already in the set, so the shortcut stops. But the next word at this centre is `apa`, and nobody has seen `apa` yet! The program finds `p, a, pap, aya, y` and prints **5. But this gives the wrong answer!** The answer is 6.

The same happens in Example 4, `abab`: the centre at the second `a` meets the old `a`, stops, and never sees `bab`.

**Lesson: "old" passes only inwards, never outwards.** If a long word is old, the word inside it is old too (we will prove this). But if a short word is old, the longer word around it can be brand new, because the letters around this copy of the short word can differ from the letters around its earlier copy. Keep this lesson; the optimal solution uses exactly the direction that works.

### A third wrong turn: only the letters as centres

Some learners expand only around the `n` letters. That finds every word of odd length. Run it on Example 1: it finds `a` and `b` and nothing else, because every longer mirror word of `abbaab` has even length. It prints **2. But this gives the wrong answer!** The answer is 6.

**Lesson: there are `2n - 1` centres, not `n`.** The gaps between letters are centres too, and they are where every even word lives.

### Brute force

The plainest correct idea: take every piece `s[i..j]`, check whether it equals its reverse, and if so, put the string into a set. At the end the size of the set is the answer.

```
seen = empty set of strings
for i = 0 .. n - 1:
    for j = i .. n - 1:
        t = s[i..j]
        if t == reverse(t):
            add t to seen
print size of seen
```

It is clearly correct: every piece is checked, and the set keeps each string once.

How slow is it? There are `n (n + 1) / 2 = 8002000` pieces for `n = 4000`. The average piece has about `n / 3`, roughly 1300, letters, and for each piece we copy it, build its reverse and compare: a few thousand letter steps each. That is more than `10^10` letter steps. Our C++ version of it takes more than 5 seconds on the large tests, against a limit of 1 second.

**A first improvement that is still too slow.** Use the centres: expand around every centre, and put every mirror word you meet into the set. Now we never look at pieces that are not mirror words. On random strings this is fast. But on `aaa...a` every piece is a mirror word, so we still put about `8 · 10^6` strings into the set, and their total length is `n (n + 1) (n + 2) / 6`, about `10^10` letters for `n = 4000`. Copying a string and hashing it costs time proportional to its length, so this is still more than `10^10` letter steps on that input. Finding the words was never the slow part. **Storing every copy of every word is the slow part.**

So the question becomes: can we put each different word into the set about once, and skip the thousands of copies?

### Optimal

Let's go back to the 2 lessons from the wrong turns. Old passes inwards. And at 1 centre, the words are nested. Let's make the first lesson exact.

**Claim 1: if a mirror word `w` of length 3 or more appears somewhere in `s`, then `trim(w)`, the word without its first and last letter, also appears in `s`, and it is a mirror word.** This one is easy: `trim(w)` sits inside `w`, so it sits inside every copy of `w`, and the inside of a mirror word reads the same backwards.

Now here is the trick. We keep the set `seen` **closed**: whenever a word `w` of length 3 or more is in `seen`, `trim(w)` is in `seen` too. And at each centre we walk in the direction that "old" passes:

1. **Expand** around the centre to find the **longest** mirror word there, `s[l..r]`.
2. **Walk inwards**: look at `s[l..r]`, then `s[l+1..r-1]`, then `s[l+2..r-2]`, and so on.
3. For each word: if it is **already in `seen`, stop** this centre. Otherwise add it and go 1 step further in.

Why is it safe to stop? Say we stop at the word `w`, because `w` is in `seen`. Since `seen` is closed, `trim(w)` is in `seen`, and then `trim(trim(w))`, and so on down to the shortest word at this centre. So **every word at this centre is in `seen` already, or was added just now.**

Why does `seen` stay closed? Look at the words we add at 1 centre: the longest `P_k`, then `P_(k-1)`, and so on, down to the word just outside the one where we stopped (or down to the shortest word, of length 1 or 2, if we never stopped). For every word we add, its trim is the next word inwards, and that word is either added in the same walk or is the old word where we stopped, which is already in `seen`. Words of length 1 or 2 have no trim to worry about. So after the centre, `seen` is still closed. At the start `seen` is empty, which is closed too.

So after the last centre, `seen` holds every mirror word at every centre, which is every mirror word of `s`, and it holds only mirror words of `s`. **Its size is the answer.**

Let's test the "stop" rule against the trap from the second wrong turn, Example 2, `papaya`, indices 0 to 5:

- `c = 0`, `p`: longest `p`. New, add. `seen = {p}`.
- `c = 2`, the first `a`: longest `pap` (indices 0 to 2). New, add. Inwards: `a`, new, add.
- `c = 4`, the second `p`: longest `apa` (indices 1 to 3). New, add! Inwards: `p`, old, stop.
- `c = 6`, the second `a`: longest `a`, because `p` and `y` differ. Old, stop.
- `c = 8`, `y`: longest `aya`. New, add. Inwards: `y`, new, add.
- `c = 10`, the last `a`: longest `a`. Old, stop.
- All odd centres (gaps): no 2 neighbours are equal, so nothing.

`seen = {p, pap, a, apa, aya, y}`, 6 words. Because we start from the **longest** word at each centre, the new `apa` is met before the old `p`.

**How much work is this?** Count the set operations. At each centre, every word we look at is either added (a new different word) or is the 1 old word where we stop. So the number of set operations is at most (the number of different mirror words) + (the number of centres) = answer + `2n - 1`. Each operation works on a word of at most `n` letters: building the string, hashing it, and comparing it with a stored word cost O(length) each. So all set work together is at most about `(answer + 2n) · n` letter steps. And the answer is at most `n` (proved next), so that is at most `3n · n`, about `5 · 10^7` letter steps for `n = 4000`, and much less in practice because most words are short.

The expanding costs O(length of the longest word) at each centre, at most `n`, so O(n^2) letter comparisons in all: about `8 · 10^6` comparisons on `aaa...a`. Together: **O(n^2)**.

**Claim 2: a string of `n` letters has at most `n` different mirror words.** Build the line 1 letter at a time. When the letter at index `r` arrives, the only words that can be new are the mirror words that **end** at `r`. Let `P` be the longest of them. Any shorter mirror word `Q` that ends at `r` is the end part of `P`. Because `P` reads the same backwards, the first `|Q|` letters of `P` are the reverse of its last `|Q|` letters, which is the reverse of `Q`, which is `Q` itself, because `Q` is a mirror word. So `Q` also appears at the start of `P`, which ends before index `r`. So `Q` is old. Only `P` can be new. So each letter adds at most 1 new word, and `n` letters add at most `n`.

Check it on `zzzz`: the letters add `z`, `zz`, `zzz` and `zzzz`, 1 each, and the answer is exactly `n = 4`. On `abcabc` the first 3 letters add 1 word each and the last 3 add nothing: 3.

Claim 2 is why the set never grows beyond `n` words, and why the number of set operations is linear in `n`.

Here is Example 1 once more, `abbaab`, as the program sees it. "Longest" is the word found by expanding.

| c | centre | longest | words looked at, outside in | action | size of `seen` |
|---|---|---|---|---|---|
| 0 | letter `a` | `a` | `a` | add | 1 |
| 1 | gap `a|b` | none | - | - | 1 |
| 2 | letter `b` | `b` | `b` | add | 2 |
| 3 | gap `b|b` | `abba` | `abba`, `bb` | add, add | 4 |
| 4 | letter `b` | `b` | `b` | old, stop | 4 |
| 5 | gap `b|a` | none | - | - | 4 |
| 6 | letter `a` | `a` | `a` | old, stop | 4 |
| 7 | gap `a|a` | `baab` | `baab`, `aa` | add, add | 6 |
| 8 | letter `a` | `a` | `a` | old, stop | 6 |
| 9 | gap `a|b` | none | - | - | 6 |
| 10 | letter `b` | `b` | `b` | old, stop | 6 |

10 set operations, 6 words, answer 6. On a tiny input like this, the saving is small. On `aaa...a` with `n = 4000` the difference is huge: the program adds the longest word at each new centre and stops 1 step inwards, so about `3n = 12000` set operations instead of `8 · 10^6`.

Let's see that on `zzzz`, `n = 4`. `c = 0`: `z`, add. `c = 1`: `zz`, add. `c = 2`: `zzz` (indices 0 to 2), add; then `z`, old, stop. `c = 3`: `zzzz`, add; then `zz`, old, stop. `c = 4`: `zzz` (indices 1 to 3), old, stop. `c = 5`: `zz`, old, stop. `c = 6`: `z`, old, stop. That is 4 adds and 5 stops, 9 set operations in all.

**C++.**

```cpp
unordered_set<string> seen;
seen.reserve(2 * n + 2);
for (int c = 0; c < 2 * n - 1; c++) {
    int l = c / 2;
    int r = l + c % 2;
    while (l >= 0 && r < n && s[l] == s[r]) {
        l--;
        r++;
    }
    l++;
    r--;
    while (l <= r) {
        string p = s.substr(l, r - l + 1);
        if (seen.count(p)) {
            break;
        }
        seen.insert(p);
        l++;
        r--;
    }
}
cout << seen.size() << '\n';
```

The first `while` expands until the 2 letters differ or the line ends, so after it `l` and `r` stand 1 step **outside** the longest word; `l++` and `r--` bring them back onto it. For a gap whose 2 letters differ, the first `while` does nothing, and after `l++` and `r--` we get `l = r + 1`, so the second `while` does not run: that centre has no word. `substr` takes a start and a **length**, so the length is `r - l + 1`.

**Java.**

```java
HashSet<String> seen = new HashSet<>(4 * n + 4);
for (int c = 0; c < 2 * n - 1; c++) {
    int l = c / 2;
    int r = l + c % 2;
    while (l >= 0 && r < n && s.charAt(l) == s.charAt(r)) {
        l--;
        r++;
    }
    l++;
    r--;
    while (l <= r) {
        String p = s.substring(l, r + 1);
        if (seen.contains(p)) {
            break;
        }
        seen.add(p);
        l++;
        r--;
    }
}
System.out.println(seen.size());
```

The same program. Java's `substring` takes a start and an **end that is not included**, so it is `substring(l, r + 1)`. Mixing up the C++ and Java meanings is a classic slip: `s.substring(l, r - l + 1)` in Java gives the wrong piece and usually a wrong count, not a crash.

### Why not hash numbers instead of strings?

A string key costs O(length) to hash and to compare. A common speed-up is a **rolling hash**: compute prefix hashes of `s` once, and then the hash of any piece `s[l..r]` is 1 formula, O(1). With that, you can even put every mirror piece into a set of 64-bit numbers, which is about `8 · 10^6` inserts on `aaa...a`: fast in C++, slow in Python. But 2 different words can have the same hash (a collision), and then the count comes out 1 too small. With a good 64-bit hash and 1 random base that chance is tiny, but it is not zero, and a test written against a fixed base can break it on purpose.

The closed-set walk needs no hashing trick: it uses ordinary string keys, it is always exact, and its total work is still O(n^2), because it only does about `3n` set operations. That is why we use it here. In an interview, mention the rolling hash as an alternative and say plainly that it is randomized.

> **Note:** The pattern to keep is "**stop early, but only in the safe direction**". Here, "this word is old" implies "the words inside it are old", so we must look at the outside first. Many speed-ups have this shape: a fact that passes in 1 direction only, and a loop order chosen so that the early stop follows that direction.

**Complexity boxes.** The brute force is O(n^3). Expanding around centres and storing every piece is also O(n^3) on `aaa...a`. The closed-set walk is O(n^2): O(n^2) letter comparisons to expand, plus about `3n` set operations of at most `n` letters each. There are faster methods (Manacher's algorithm finds every longest word in O(n), and a structure called a palindromic tree, or eertree, counts different mirror words in O(n)), but they are beyond this chapter, and for `n ≤ 4000` the O(n^2) walk is far below the time limit.

## Writing The Solution

If the centre numbering and the "walk inwards, stop at the first old word" rule are clear, the code is short. Sanity checks first:

- Are there `2n - 1` centres, from `c = 0` to `c = 2n - 2`?
- For centre `c`, is it `l = c / 2` and `r = l + c % 2`, so that even `c` is a letter and odd `c` is a gap?
- After the expanding loop, do we move `l` and `r` 1 step back inwards?
- Does the inner walk start at the **longest** word and move **inwards**?
- Do we stop at the first word that is already in the set, and add every word before it?
- Is the answer the size of the set, not a count of pieces?
- Do `q`, `ab` and `kk` give 1, 2 and 2?

**The 2 loops at 1 centre.** It helps to see them as 2 separate jobs. The first loop only finds where the longest word ends; it touches no set. The second loop only walks inwards along words we already know are mirror words; it never compares letters, because every trim of a mirror word is a mirror word. Do not merge them into 1 loop that adds while expanding: that is the outward walk, and with the early stop it is the second wrong turn.

**Strings as keys.** In C++, `unordered_set<string>` hashes the whole string; that is O(length), and it is fine here because we do few operations. `reserve` makes room once, so the table does not rebuild while it grows. In Java, `HashSet<String>` uses `String.hashCode`, which is also O(length) the first time; `substring` makes a new `String` each time. In both languages, building the key costs as much as hashing it, so the work bound above covers both.

**About the input.** The input is 1 number and 1 word of up to 4000 letters with no spaces. In C++, `cin >> n >> s` reads both. In Java, the `In` class's `next()` returns the whole word as 1 token. In Python, `sys.stdin.buffer.read().split()` gives the number and the word.

**Test it against the brute force.** A stress loop with random strings of length up to 15 over 2 or 3 letters finds all 3 wrong turns within a few tries: counting pieces, stopping at the first old word while walking outwards, and forgetting the gaps. Use few letters on purpose: with 26 letters, short random strings almost never have mirror words longer than 1 letter, and every program prints the number of different letters.

Here is what such a loop shows when it catches the outward walk. On `abab` the brute force prints 4. The outward program finds `a` (new), then at the next letter `b` (new) and `aba` (new); at the second `a` it meets `a` (old) and stops; at the last `b` it meets `b` (old) and stops. It prints 3. The missing word is `bab`. Writing out the centre where it went wrong, the second `a`, shows the reason at once.

**What the C version does differently.** C has no hash set, so the C reference builds a small one. A word is stored as 2 numbers: where it starts in `s` and its length. The table size `cap` is a power of 2 at least `2 (n + 1)`, and since there are at most `n` different words (Claim 2), the table is at most half full. To place a word, it computes an FNV hash over the word's letters, keeps the low bits, and walks forward slot by slot until it finds an empty slot or the same word (same length and `memcmp` equal). It never copies a word: a stored word is just a pointer into `s`. Its count is simply the number of words added.

**What the Python version does.** It slices `s[l:r + 1]` to get each word; slicing and hashing a string happen inside Python's C code, so they are fast. The expanding loop is plain Python and is the slowest part; on `aaa...a` with `n = 4000` it runs about `8 · 10^6` comparisons and finishes in well under 1 second.

[[code-tabs]]

All 5 versions follow the same 2 loops per centre: expand to the longest word, then walk inwards and add to a set until a word is already there. The C version stores each word as (start, length) in its own hash table and compares words with `memcmp`.

## Testing / Reflection

Let's run the code on Sample 1. We see every word that is added, and every centre that stops at an old word.

[[visual:chalk-mirror-dry-run]]

Centres 0 and 2 add `a` and `b`. Centre 3 adds `abba` and then `bb`. Centres 4 and 6 meet old single letters at once and stop. Centre 7 adds `baab` and then `aa`. Centres 8 and 10 stop at once. The gaps between different letters have no word at all. The set holds 6 words, and 6 is printed.

**Time complexity:** O(n^2). Expanding costs at most `n` letter comparisons per centre, so at most about `2n · n / 2`, roughly `1.6 · 10^7` for `n = 4000`. There are at most answer + `2n - 1` ≤ `3n - 1` set operations, each on a word of at most `n` letters, so at most about `3n · n` letter steps for keys, hashes and comparisons.

**Space complexity:** O(n^2) in the worst case for the set: at most `n` words, but their total length can be `1 + 2 + ... + n`, about `8 · 10^6` letters for `aaa...a` with `n = 4000`, about 8 MB. The C version stores 2 numbers per word, so O(n).

Interesting observations:

- **At most `n` different mirror words.** Each new letter can add only the longest mirror word that ends at it. Strings that reach exactly `n`, like `aaa...a`, `abacaba` or the Fibonacci word `abaababaabaab...`, are called rich.
- **"Old" passes inwards.** If a mirror word is old, so is its trim. The reverse is false: `p` is old in `papaya`, but `apa` around it is new.
- **The direction of a loop can be the whole idea.** The inward walk and the outward walk look at the same words. Only the inward one may stop early.
- **Finding is cheap, storing is expensive.** Expanding around centres finds all pieces in O(n^2) comparisons; it is storing millions of long copies that costs O(n^3).
- **The count by place and the count of strings answer different questions.** On `zzzz` they are 10 and 4; on `abcabc` they are 6 and 3.

How we tested it:

- The brute force, trying every piece with a set, checked every small test.
- `abbaab`, `aabbaa` and `abcddcba`, full of even words, catch a solution that uses only the letters as centres.
- `papaya`, `abab` and many random strings over 2 or 3 letters catch the outward walk that stops at the first old word.
- `zzzz`, `abcabc` and every string with repeated letters catch counting by place.
- `aaa...a` of length 4000, the Fibonacci word and the word `abacaba...` reach the largest answer, `n`.
- 26 letters in a cycle give the smallest answer for a long line, 26, and 3 letters in a cycle give 3.
- Long runs of `a` with single other letters between them, and blocks of 2 or 3 letters repeated, make thousands of long mirror pieces and catch the O(n^3) brute force.

Common mistakes:

- Counting every mirror piece instead of every different string.
- Forgetting the `n - 1` gaps, so no word of even length is found.
- Walking outwards and stopping at the first old word: the longer words around it can be new.
- Forgetting to move `l` and `r` back inwards after the expanding loop, so the first word looked at is 1 letter too wide on each side.
- Using C++ `substr(l, r)` as if its second argument were an end, or Java `substring(l, r)` as if its end were included.
- Putting every piece into the set, which is correct but O(n^3) on `aaa...a`.

Related problems in this chapter: `longest-mirror-chant` (the same expanding, keeping only the longest word), `mirror-pieces-count` (the same expanding, counting every piece by place), `front-letters-to-mirror` (the longest mirror word that starts at the first letter) and `mirror-word-couples` (mirror words made of 2 whole words, with a hash map of reversed words).

Interview follow-ups:

- **What if we want the different mirror words themselves?** Print the set. Its size is at most `n`, so the output is small, but the total length can be O(n^2).
- **What if `n` is `10^5`?** O(n^2) is too slow. Manacher's algorithm gives the longest word at every centre in O(n) in all, and a rolling hash makes each set operation O(1), so the closed-set walk then costs only O(n) on average, with the small risk of a hash collision. The exact O(n) method is the palindromic tree (eertree), which adds 1 letter at a time and uses Claim 2: each letter creates at most 1 new node.
- **What if the question is the number of different words that occur at least twice?** Keep a second closed set, `twice`. When a centre stops at an old word `w`, this copy of `w` sits at a new place, so `w` and every word inside it now occur at least twice: walk on inwards from `w`, adding to `twice`, and stop at the first word already in `twice`. The same argument as before shows the stop is safe and the work stays O(n^2).
- **What if only mirror words of length at least `k` count?** Run the same walk and count only the added words of length `k` or more.
- **Can you prove the answer is at most `n` on the board?** Yes: "a shorter mirror word that ends at the new letter is mirrored inside the longest one, so it appeared earlier".

**Revision card:** expand around all `2n - 1` centres to the longest mirror word; walk inwards and add each word to a hash set until one is already there; the set stays closed under trimming, so stopping is safe; at most `n` different words, about `3n` set operations, O(n^2) in all.

**When most of the work is storing repeats, look for a fact that tells you "everything after this point is already known", and order the loop so that point comes as early as possible: here, walking inwards from the longest word lets the first old word end the whole centre.**
