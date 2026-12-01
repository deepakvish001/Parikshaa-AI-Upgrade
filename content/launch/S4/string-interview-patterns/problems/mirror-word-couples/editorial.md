## Problem

**Given `n` words (some may be empty), count the ordered pairs `(i, j)` with `i ≠ j` for which the glued word `w_i + w_j` is a palindrome: it reads the same from both ends. The words come 1 per line, and an empty line is the empty word.**

```
Input:
5
ram
mar
a
ma
ra

Output:
6
```

The 6 mirror boards are `ram + mar = rammar`, `mar + ram = marram`, `ma + ram = maram`, `ra + mar = ramar`, `a + ma = ama` and `a + ra = ara`. The strip `a` would give `aa` only with itself, and a strip never pairs with itself.

## Understand The Problem

Let's not jump to code. This is the last problem of the chapter, and it joins 3 ideas from it: reading lines where an empty line still means something, a hash map from a word to how many times it appears, and palindromes. Before any idea, let's pin down exactly what is counted.

- **A pair is ordered.** `(ram, mar)` and `(mar, ram)` are 2 different boards. Here both are mirror boards, so they add 2. For `(ma, ram)` only 1 order works: `maram` is a mirror board, `ramma` is not.
- **`i ≠ j`, but the words may be equal.** 3 strips that all say `pop` give `3 · 2 = 6` ordered pairs, and all 6 count. But a single strip `a` never pairs with itself, even though `aa` would be a mirror board.
- **A word can be empty.** A blank strip next to a mirror word `x` gives `x` itself, in both orders. 2 blank strips give the board with 0 letters, which reads the same both ways, so it counts.
- **The 2 words can have different lengths.** In `ma + ram`, the left word is shorter; in `dal + ad`, the left word is longer. Both are mirror boards.

> **Note:** In an interview, settle 3 things before you code: "ordered or unordered pairs?", "can a word pair with itself?", and "can a word be empty?". Each answer changes the count. For the words `a` and `a`, ordered pairs of different strips give 2, unordered give 1, and allowing a strip with itself gives 4. Say the small case out loud and let the interviewer pick.

The shape of the solution, before we know it:

```
read n and n lines -> count ordered pairs (i, j), i != j, with w_i + w_j a palindrome -> print the count
```

### Questions about the input

- How many words? **From 1 to `2 · 10^5`.** So all ordered pairs are up to about `4 · 10^10`: far too many to try one by one.
- How long is a word? **From 0 to 200 letters, and all words together have at most `2 · 10^5` letters.** So work of about (total letters) · 200 is fine, but (number of pairs) · anything is not.
- How are the words given? **1 per line, and an empty line is an empty word.** This decides how we read. `cin >> w`, `Scanner.next()`, `split()` and every token reader skip empty lines, so the blank strips silently disappear. We must read **lines**.
- Which characters? **Only `a` to `z`.** No spaces inside a word, so a line is exactly 1 word.

### Questions about the output

- What is printed? **1 integer: the number of ordered pairs.**
- How big can it be? If all `2 · 10^5` words are `a`, every ordered pair works: `2 · 10^5 · (2 · 10^5 - 1) = 39999800000`. That is far above `2^31 - 1 = 2147483647`. **Use `long long` or `long`.** The same happens when all words are empty.
- When is it 0? When no glued pair reads the same backwards, for example when `n = 1`, or for `ab` and `ab`.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's solve a few inputs by hand. Every idea below will be tested on them.

**Example 1:** Sample 1, `ram, mar, a, ma, ra` → `6`.

**Why this example?** It has couples of all 3 kinds: equal lengths (`ram + mar`), a longer word on the right (`ma + ram`) and a word that is a mirror word by itself (`a`), which must not pair with itself.

**Example 2:** Sample 2, `dal, lad, ad, (blank), a` → `6`.

**Why this example?** Line 5 of the input is empty: strip 4 is blank. The blank strip makes 2 couples with `a`. It also has a longer word on the left: `dal + ad = dalad`.

**Example 3:** Sample 3, `pop, pop, pop` → `6`.

**Why this example?** Equal words on different strips. Every ordered pair of different strips counts: 6. A solution that counts a word with itself prints 9.

**Example 4:** `aab, aa` → `1`.

**Why this example?** `aab + aa = aabaa` is a mirror board, but `aa + aab = aaaab` is not. The left word is the longer one, and its end `b` is the middle of the board.

**Example 5:** `baa, aa` → `1`.

**Why this example?** The mirror case of Example 4: `aa + baa = aabaa`. Now the right word is the longer one, and its start `b` is the middle.

Let's look closely at 1 couple, `dal + ad = dalad`. The board has 5 letters. Read it from both ends at once: the last 2 letters are the right word, `ad`. The first 2 letters must mirror them, so they must be `da`, which is `reverse(ad)`. And they are the first 2 letters of `dal`. What is left in the middle is `l`, the rest of `dal`, and the middle of a mirror board must be a mirror word itself.

So for a longer left word `w` and a shorter right word `v`, a mirror board needs exactly 2 things:

1. `w` starts with `reverse(v)`.
2. The rest of `w`, after those letters, is a mirror word.

Check it on Example 4: `w = aab`, `v = aa`. `reverse(v) = aa`, and `aab` starts with `aa`. The rest is `b`, a mirror word. So `aab + aa` is a mirror board. And with equal lengths, `ram + mar`: `reverse(mar) = ram`, so `ram` starts with it, and the rest is empty, which is a mirror word. So the rule covers equal lengths too.

The other side works the same way. For a longer right word `w` and a shorter left word `v`, like `ma + ram = maram`: `w` must **end** with `reverse(v)`, and the **front** part of `w` before those letters must be a mirror word. Here `ram` ends with `am = reverse(ma)`, and the front part is `r`, a mirror word.

### Why the rule is exactly right

The rule came from 1 example, so let's check it in both directions for a longer left word `w` and a right word `v` with `|v| ≤ |w|`. Write `w = x + rest`, where `x` is the first `|v|` letters of `w`.

**If the rule holds, the board is a mirror board.** Say `x = reverse(v)` and `rest` is a mirror word. The board is `x + rest + v = reverse(v) + rest + v`. Reverse the whole board: the reverse of a glued text is the reverses glued in the opposite order, so we get `reverse(v) + reverse(rest) + reverse(reverse(v))`, which is `reverse(v) + rest + v` again, because `rest` reads the same backwards. The board equals its reverse.

**If the board is a mirror board, the rule holds.** The board `w + v` has `|w| + |v|` letters. Its last `|v|` letters are `v`, and its first `|v|` letters are `x`. In a mirror board the first `|v|` letters are the reverse of the last `|v|` letters, so `x = reverse(v)`. Remove those 2 ends from the board: what is left is `rest`, and cutting the same number of letters off both ends of a mirror word leaves a mirror word. So `rest` is a mirror word.

So the rule is not a guess: it is an exact test. For each cut of `w` the test is "is `rest` a mirror word?" plus "does a strip with the word `reverse(x)` exist?", and the map answers the second part with a count. The same 2-way argument works for a longer right word, with "front part" in place of `rest`.

Observations:

- **The shorter word is mirrored inside the longer one.** The longer word must start (or end) with the reverse of the shorter word.
- **The leftover part of the longer word must be a mirror word,** because it is the middle of the board.
- **A word has at most 201 ways to be cut into a start and an end,** one for each cut position from 0 to its length. Each cut gives at most 1 possible partner word.
- **The partner is a whole word,** so "how many strips carry exactly this word?" is 1 hash map lookup.

### A wrong turn: only reversed twins

Earlier in this module, the problem `mirror-word-pairs` counted pairs where 1 word is the other reversed. It is tempting to reuse it: put the words in a map, and for each `w` add the count of `reverse(w)`.

Run it on Example 1. `ram` finds `mar`, `mar` finds `ram`: 2 couples. The single `a` finds `a`, itself, which we skip. The idea prints **2. But this gives the wrong answer!** It misses `maram`, `ramar`, `ama` and `ara`, where the 2 words have different lengths. The answer is 6.

**Lesson: equal lengths are only 1 case.** A mirror board can have its middle inside the longer word. The reversed-twin lookup is the cut at the very end of the longer word; we need every cut.

### A second wrong turn: read words as tokens

Reading `n` and then `n` words with `cin >> w`, `in.next()` or `split()` is a habit. Run that habit on Example 2. The input is the lines `5`, `dal`, `lad`, `ad`, an empty line, and `a`. A token reader sees only the 5 tokens `5 dal lad ad a`, so it reads 4 words, and the blank strip is gone. It finds `dallad`, `laddal`, `dalad` and `ada`, and prints **4. But this gives the wrong answer!** The blank strip with `a`, in both orders, adds 2 more: 6.

**Lesson: when an empty line is data, read lines.** Every reference here reads the first line as `n`, then exactly `n` more lines, and treats an empty line as the empty word. In C++ that is `getline`, in Java `BufferedReader.readLine()`, in Python `read().split("\n")` (not `split()`).

### A third wrong turn: an `int` counter

The count of a test where every word is `a` is `39999800000`. In an `int` it wraps around and comes out as `1345094336`, a wrong number that looks harmless. **Lesson: before you choose a type, find the input with the largest answer.** Here it is "every pair works", `n (n - 1)`.

### Brute force

The plainest correct idea: try every ordered pair, glue the 2 words and check.

```
total = 0
for i = 0 .. n - 1:
    for j = 0 .. n - 1:
        if i != j and w_i + w_j reads the same backwards:
            total += 1
print total
```

It is clearly correct: every ordered pair of different strips is checked once. We can even check without gluing, with 2 pointers that walk over the 2 words as if they were 1.

How slow is it? For `n = 2 · 10^5` there are about `4 · 10^10` ordered pairs. Even if each check stopped after 1 letter, that is 40 seconds at `10^9` steps per second. Our C++ version runs far beyond the 1-second limit on the tests with `2 · 10^5` short words.

So checking 1 pair is cheap, but there are too many pairs. We need to stop looking at pairs and look at each word once, asking a map which partners it has.

### Optimal

From the hand run, every couple has a longer word (or 2 equal lengths) and a shorter word, and the longer word "contains" the reverse of the shorter one. So let **the longer word find its partners**.

**Case 1: `w` on the left, the partner `v` not longer than `w`.** Cut `w` after `k` letters, for `k = 0, 1, ..., |w|`: `w = x + rest`, with `x = w[0..k-1]`. If `rest` is a mirror word, then every strip whose word equals `reverse(x)` is a partner on the right: `w + reverse(x) = x + rest + reverse(x)`, a mirror board. Add `count[reverse(x)]`.

**Case 2: `w` on the right, the partner `v` strictly shorter than `w`.** Cut `w` after `m` letters, for `m = 1, 2, ..., |w|`: `w = head + y`. If `head` is a mirror word, then every strip whose word equals `reverse(y)` is a partner on the left: `reverse(y) + head + y`, a mirror board. Add `count[reverse(y)]`.

**Then remove the self-pairs.** In case 1, the cut `k = |w|` gives `rest` empty and the partner `reverse(w)`. If `w` is a mirror word, `reverse(w) = w`, and the map's count includes this very strip. So for every `w` that is a mirror word, subtract 1.

Why does this count every ordered couple **exactly once**? Take any couple `(i, j)`, with `A = w_i` on the left and `B = w_j` on the right.

- If `|B| ≤ |A|`, then `A` starts with `reverse(B)` and the rest is a mirror word (we showed this by hand). So when the loop handles `A`, case 1 with `k = |B|` adds `count[B]`, which includes strip `j`. No other cut of `A` in case 1 can give `B`, because the partner of cut `k` has exactly `k` letters. Case 2 for `A` only counts boards where `A` is on the right, so not this one. Case 2 for `B` only counts partners strictly shorter than `B`, and `A` is not shorter. So the couple is counted once.
- If `|A| < |B|`, then `B` ends with `reverse(A)` and its front part of `|B| - |A| ≥ 1` letters is a mirror word. When the loop handles `B`, case 2 with `m = |B| - |A|` adds `count[A]`, which includes strip `i`. Case 1 for `A` only counts partners not longer than `A`, so not `B`. So again once.

**Why does case 2 start at `m = 1`, not `m = 0`?** The cut `m = 0` would look for a partner of the same length as `w`, `reverse(w)`, placed on the left. But equal lengths are already counted in case 1, by the other word of the couple. Starting at `m = 0` counts every equal-length couple twice: on Example 1 that prints 8 instead of 6.

**Why is the self-pair the only overcount?** In case 1, a partner equal to strip `i` itself must have `|w|` letters, so only the cut `k = |w|` can produce it, and only when `reverse(w) = w`. In case 2 every partner is strictly shorter than `w`, so it is never strip `i`. That is why we subtract exactly 1 for each mirror word, and nothing for the others.

**And the empty word?** Let `w` be empty. Case 1 has 1 cut, `k = 0`: `rest` is empty, a mirror word, and the partner is `reverse("") = ""`. So every blank strip counts every blank strip, including itself, and the empty word is a mirror word, so we subtract 1. Case 2 has no cut at all. A blank strip with a non-empty mirror word `x` is found by `x`: case 1 with `k = 0` (`rest = x`, partner empty) gives `x + blank`, and case 2 with `m = |x|` (`head = x`, partner `reverse("")`, empty) gives `blank + x`. No special code is needed, as long as the empty word is in the map.

Let's walk Example 1, `ram, mar, a, ma, ra`. The map is `{ram: 1, mar: 1, a: 1, ma: 1, ra: 1}`. For each word we list only the cuts whose mirror-word test passes and whose partner is in the map.

| word | case and cut | mirror part | partner | count | total |
|---|---|---|---|---|---|
| `ram` | case 1, `k = 3` | rest = empty | `mar` | 1 | 1 |
| `ram` | case 2, `m = 1` | head = `r` | `ma` | 1 | 2 |
| `mar` | case 1, `k = 3` | rest = empty | `ram` | 1 | 3 |
| `mar` | case 2, `m = 1` | head = `m` | `ra` | 1 | 4 |
| `a` | case 1, `k = 1` | rest = empty | `a` | 1 | 5 |
| `a` | itself a mirror word | - | - | -1 | 4 |
| `ma` | case 2, `m = 1` | head = `m` | `a` | 1 | 5 |
| `ra` | case 2, `m = 1` | head = `r` | `a` | 1 | 6 |

Some cuts pass the mirror test but find no partner: `ram` with `k = 2` has `rest = m` and would need the partner `ar`, which is not a strip. `a` with `k = 0` would need the empty word, which is not a strip in this test. The total is 6.

Now Example 2, `dal, lad, ad, (blank), a`, more briefly. `dal`: case 1 `k = 2` (rest `l`) finds `ad` → 1; `k = 3` finds `lad` → 2. `lad`: case 1 `k = 3` finds `dal` → 3. `ad`: case 1 `k = 1` (rest `d`) finds `a` → 4. The blank word: case 1 `k = 0` finds the blank word, itself → 5, then subtract 1 → 4. `a`: case 1 `k = 0` (rest `a`) finds the blank word → 5; `k = 1` finds `a`, itself → 6; case 2 `m = 1` (head `a`) finds the blank word → 7; subtract 1 for itself → 6. The answer is 6.

And Example 3, `pop` 3 times. The map is `{pop: 3}`. Each `pop` with case 1 `k = 3` adds 3, then subtracts 1: 2 per strip, 6 in all. Other cuts need partners like `p` or `op`, which are not strips.

**How much work is it?** For a word of length `L` there are `L + 1` cuts in case 1 and `L` cuts in case 2. Each cut checks a mirror part (up to `L` letters), and when it passes, builds the partner string (up to `L` letters) and looks it up (hashing up to `L` letters). So 1 word costs O(L^2). Over all words, that is at most (total letters + `n`) · (longest word + 1), about `2 · 10^5 · 200 = 4 · 10^7` letter steps in the worst case, plus O(n) for the map. With `n` up to `2 · 10^5` that is well inside 1 second in C++.

**C++.**

```cpp
unordered_map<string, long long> count;
count.reserve(2 * n + 2);
for (const string &w : words) count[w]++;
long long total = 0;
for (int i = 0; i < n; i++) {
    const string &w = words[i];
    int L = w.size();
    string back(w.rbegin(), w.rend());
    for (int k = 0; k <= L; k++) {
        if (is_mirror(w, k, L - 1)) {
            auto it = count.find(back.substr(L - k));
            if (it != count.end()) total += it->second;
        }
    }
    for (int m = 1; m <= L; m++) {
        if (is_mirror(w, 0, m - 1)) {
            auto it = count.find(back.substr(0, L - m));
            if (it != count.end()) total += it->second;
        }
    }
    if (w == back) total -= 1;
}
cout << total << '\n';
```

`back` is `w` reversed, built once per word. The reverse of the start `w[0..k-1]` is the **end** of `back`, `back.substr(L - k)`; the reverse of the end `w[m..L-1]` is the **start** of `back`, `back.substr(0, L - m)`. So we never reverse a piece again inside the loops. `is_mirror(w, a, b)` walks 2 pointers from `a` and `b` towards each other, and returns true at once when `a > b`, the empty part. We use `find`, not `count[key]`, because `count[key]` on a missing key would insert it with 0.

**Java.**

```java
HashMap<String, Long> count = new HashMap<>(4 * n + 4);
for (String w : words) count.merge(w, 1L, Long::sum);
long total = 0;
for (int i = 0; i < n; i++) {
    String w = words[i];
    int L = w.length();
    String back = new StringBuilder(w).reverse().toString();
    for (int k = 0; k <= L; k++) {
        if (isMirror(w, k, L - 1)) {
            Long c = count.get(back.substring(L - k));
            if (c != null) total += c;
        }
    }
    for (int m = 1; m <= L; m++) {
        if (isMirror(w, 0, m - 1)) {
            Long c = count.get(back.substring(0, L - m));
            if (c != null) total += c;
        }
    }
    if (w.equals(back)) total -= 1;
}
System.out.println(total);
```

The same program. `merge(w, 1L, Long::sum)` adds 1 to the count of `w`, starting from 1 when `w` is new. Compare words with `equals`, never with `==`: `==` asks whether 2 `String` objects are the same object, and `w == back` is false even when the letters match.

### Why not a trie?

Another well-known way puts all reversed words into a trie and walks each word down it. It reaches the same O(total · L) bound, but it needs a node structure, careful bookkeeping of "a word ends here" and "the rest below here is a mirror word", and much more code. The hash map version uses only what this module taught: a map from a string to its count, and 1 lookup per cut. With words of at most 200 letters it is fast enough.

> **Note:** The pattern of this problem is "**fix the bigger object, enumerate its few cuts, and ask a map for the matching small object**". Pairs are too many, but each word has only `L + 1` cuts, and each cut names exactly 1 partner. The same move solves many "count pairs whose combination has a property" problems: turn the property into "the partner must equal this exact string", then a hash map counts the partners in O(1) per cut.

**Complexity boxes.** The brute force is O(n^2 · L): about `4 · 10^10` pairs. Sorting the words does not help, because the partner of a word depends on its cuts, not on its order. The cut-and-lookup method is O((total + n) · L), at most about `4 · 10^7` letter steps here. With much longer words, the O(L^2) per word would matter; the follow-ups say how to remove it.

## Writing The Solution

If the 2 cases and the self-pair rule are clear, the code is short. Sanity checks first:

- Do we read the first line as `n` and then exactly `n` lines, keeping empty lines as empty words?
- Is every word in the count map, the empty word too?
- Does case 1 run `k` from 0 to `L`, both ends included?
- Does case 2 run `m` from 1 to `L`, so that equal lengths are not counted twice?
- Do we subtract 1 for each word that is itself a mirror word, including the empty word?
- Is the total a 64-bit integer?
- Do `a` alone, 2 blank lines, and `ab`, `ba` give 0, 2 and 2?

**Reading lines, language by language.** In C++, read the first line with `getline` and convert it with `stoi`; do not mix `cin >> n` with `getline` unless you skip the rest of that first line, or the first word comes out empty. Then call `getline` `n` times. If the file has Windows line ends, a word can end with `'\r'`; the reference removes it. In Java, `BufferedReader.readLine()` returns `""` for an empty line and `null` after the end of the input; the reference turns `null` into `""` so that a missing last blank line still counts as an empty word. In Python, `sys.stdin.read().split("\n")` keeps empty lines as empty strings, while `split()` would drop them. In JavaScript, `split("\n")` does the same. In C, `fgets` with a buffer larger than 200 letters reads 1 line, and the reference cuts off the `'\n'`.

**Building the partner keys.** Reversing a piece again for every cut costs extra work and invites mistakes with indices. Reversing `w` once into `back` and then taking a start or an end of `back` is both faster and easier to check. Test the 2 formulas on `w = ram`, `back = mar`: for `k = 3`, `back.substr(0)` is `mar`, the reverse of `ram`; for `m = 1`, `back.substr(0, 2)` is `ma`, the reverse of `am`. Both are right.

**The mirror check.** `is_mirror(w, a, b)` must return true when `a > b`. In case 1, `k = L` gives `a = L`, `b = L - 1`: the empty rest, which is a mirror word. Forgetting that makes the code miss every equal-length couple.

**Test it against the brute force.** A stress loop with up to 12 random words of length 0 to 5 over 2 letters, some of them empty, finds all the wrong turns within a few tries: the reversed-twin shortcut, the self-pair, the double count of equal lengths, and the token reading (if the stress loop feeds the same text to both programs). Few letters and short words matter: with 26 letters, random words almost never form a couple, and every program prints 0.

Here is what such a loop shows when it catches the double count. On the words `ab, ba` the brute force prints 2. The program with case 2 starting at `m = 0` prints 4: `ab` finds `ba` in case 1 (`k = 2`) and again in case 2 (`m = 0`), and `ba` does the same. The small input points straight at the loop bounds.

**Where the time goes.** The slowest tests for the cut method are not the ones with many words but the ones with long words where almost every cut passes. Take 1000 words of 200 letters, all `aaa...a`. Every cut of every word passes the mirror test, so each word does 401 checks of up to 200 letters, and 401 key builds and lookups of up to 200 letters: roughly `1000 · 401 · 400`, about `1.6 · 10^8` simple letter steps in the very worst case, and in practice much less, because most mirror checks and keys are shorter than 200. That still runs in well under 1 second in C++, and it is the reason the statement limits a word to 200 letters. Many short words are cheap: `2 · 10^5` words of 1 letter make only about `6 · 10^5` cuts.

**What the C version does differently.** C has no hash map, so the C reference builds one. All words go into 1 buffer; a key is a pointer and a length. The table size is a power of 2 at least `2 (n + 1)`, so it is at most half full, and collisions are resolved by walking to the next slot. To look up a partner, it hashes the letters of a piece of `back` with FNV and compares with `memcmp`. Nothing is copied for a lookup.

**What the Python version does.** Python's slices make the mirror check 1 line: `rest == rest[::-1]`. That copies the piece, but the copy runs in C and words are short. The `dict` gives the counts, and `partner in count` avoids a missing key. Python integers never overflow, so the 64-bit concern does not exist there; on the largest tests it runs in well under a second.

[[code-tabs]]

All 5 versions read lines, count the words in a hash map, and for each word try every cut in case 1 (`k = 0..L`) and case 2 (`m = 1..L`), then subtract 1 for each mirror word. The JavaScript version keeps the total in a normal number, which holds integers up to `2^53` exactly, far above `4 · 10^10`.

## Testing / Reflection

Let's run the code on Sample 1. We see every cut that finds a partner, and the 1 step where a word found itself.

[[visual:strip-couples-dry-run]]

`ram` and `mar` each find each other in case 1 and a shorter partner in case 2. The strip `a` finds itself in case 1, and the next step takes that back. `ma` and `ra` each find `a` on their left in case 2. The total is 6.

**Time complexity:** O((total + n) · L), where `L ≤ 200` is the longest word and total is the number of letters in all words. Each word of length `L` has `2L + 1` cuts, each with O(L) work for the mirror check, the key and the hash. At the limits that is at most about `4 · 10^7` letter steps, against about `4 · 10^10` pairs for the brute force.

**Space complexity:** O(total + n) for the words and the map, which holds at most `n` different words.

Interesting observations:

- **The longer word decides.** The middle of a mirror board always sits inside the longer word, so the longer word, with its few cuts, can find every partner.
- **Equal lengths belong to exactly 1 case.** Putting them in case 1 only (cut `k = L`) is what keeps the count exact.
- **The empty word needs no special code.** It is a mirror word, its only cut is `k = 0`, and it is found by others through the cuts `k = 0` and `m = L`.
- **The self-pair is predictable.** Only the cut `k = L` of a mirror word can find the strip itself, so 1 subtraction per mirror word fixes it.
- **The answer can be huge while the work is small.** All `a` gives about `4 · 10^10` couples, found in about `6 · 10^5` cuts, because 1 lookup adds a whole count at once.

How we tested it:

- The brute force, trying every ordered pair, checked every small test.
- Sample 1 and many random tests with short words over 2 letters catch the reversed-twin shortcut and the double count of equal lengths.
- `pop` 3 times, `level` twice, and every test with a single-letter word catch the self-pair.
- Sample 2, 2 or 3 blank strips, and random tests where some words are empty catch token reading.
- `2 · 10^5` strips of `a`, and `2 · 10^5` blank strips, give `39999800000` and catch an `int` total.
- `aab, aa` and `baa, aa` check that the longer word works on each side.
- 1000 words of 200 letters, all equal or all mirror words, push the O(L^2) per word to its limit.
- Tests with `2 · 10^5` words catch the O(n^2) brute force.

Common mistakes:

- Counting only reversed twins, and missing couples of different lengths.
- Reading tokens, so blank strips vanish.
- Forgetting to subtract the self-pair of a mirror word.
- Starting case 2 at `m = 0`, which counts equal-length couples twice.
- Keeping the total in a 32-bit `int`.
- A mirror check that returns false for the empty part, which loses every equal-length couple.
- In C++, testing presence with `count[key]`, which inserts missing keys; in Java, comparing strings with `==`.

Related problems in this chapter: `distinct-mirror-words` (different mirror words inside 1 string), `longest-mirror-chant` (the longest mirror word by expanding around centres), `front-letters-to-mirror` (the longest mirror word that starts at the first letter, the same "front part is a mirror word" test as case 2 here) and `anagram-roll-call` (a hash map from a key to how many words share it).

Interview follow-ups:

- **What if the pairs are unordered?** You cannot simply divide by 2. A couple of equal lengths always works in both orders: then `B = reverse(A)`, so `B + A` is a mirror word too. A couple of different lengths may work in 1 order (`ma`, `ram`) or in both (`a`, `aa`). So the number of unordered pairs is the ordered count minus the number of pairs that work both ways, and that second number needs its own counting. Ask which count the interviewer wants before you start.
- **What if a word can be `2 · 10^5` letters long?** Then O(L^2) per word is too slow. Mark, in O(L), which starts and which ends of `w` are mirror words (with Manacher's algorithm, or by comparing hashes of `w` and `back`), and build each partner key as a rolling hash of a piece of `back` in O(1). Then each word costs O(L).
- **What if we must print the couples?** Store, for each word, the list of strips that carry it, and print `(i, j)` for every strip `j` in the list of the partner. The output itself can be `4 · 10^10` lines, so ask for a limit first.
- **What if we want the longest mirror board, not the count?** Use the same cuts. Each cut that finds a partner gives a board of length `|w| + |partner|`, so keep the largest; skip the cut `k = |w|` of a mirror word when its count is 1, because then the only partner is the strip itself.
- **Can a trie replace the map?** Yes: insert reversed words into a trie and walk each word down it, checking at each node whether the rest of the word is a mirror word. It reaches the same bound with more code.

**Revision card:** map each word to its count; for each `w`, case 1: cuts `k = 0..L`, if `w[k..]` is a mirror word add `count[reverse(w[0..k-1])]`; case 2: cuts `m = 1..L`, if `w[0..m-1]` is a mirror word add `count[reverse(w[m..])]`; subtract 1 for each mirror word; 64-bit total; read lines so blank strips stay.

**When pairs are too many to try, fix 1 side, list the few ways it can combine, and turn each way into "the partner must be exactly this string": then a hash map counts all such partners at once, and the work follows the words, not the pairs.**
