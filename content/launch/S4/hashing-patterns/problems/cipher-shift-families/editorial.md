## Problem

**Given `n` lowercase words, put 2 words in the same family when 1 of them becomes the other by moving every letter forward by the same number of places in the alphabet, with `z` wrapping round to `a`. Print the number of families and the size of the largest family.**

```
Input:
6
abc
bcd
xyz
ace
zab
b

Output:
3 4
```

`abc` moved 1 place is `bcd`, moved 23 places is `xyz`, and moved 25 places is `zab` (`a → z`, `b → a`, `c → b`). So these 4 words form 1 family. `ace` cannot be made from `abc` with 1 fixed move, so it starts its own family, and so does the single letter `b`. 3 families, the largest has 4 words.

## Understand The Problem

Let's not jump to code. The whole problem is the word "shift", so let's make it precise.

### What a shift is

Number the letters `a = 0, b = 1, ..., z = 25`. **Shifting a word by `k`** replaces every letter `c` by the letter `(c + k) mod 26`. The `mod 26` is the wrap: shifting `y` by 3 gives `(24 + 3) mod 26 = 1`, which is `b`. Every letter of the word moves by the **same** `k`.

A few facts follow straight from this.

- **Shifting by 0 does nothing,** so every word is in its own family. A family is never empty.
- **A shift can be undone.** Shifting by `k` and then by `26 - k` moves each letter by 26 in total, which is a full lap. So if `u` becomes `v`, then `v` becomes `u`, and "same family" goes both ways.
- **Shifts chain.** If `u` becomes `v` by `k` and `v` becomes `w` by `m`, then `u` becomes `w` by `k + m`. So families really are groups: every word is in exactly 1 family.
- **A shift keeps the length.** Words of different lengths are never in the same family. `a` and `ab` are in different families, always.
- **All 1-letter words are 1 family.** Any letter becomes any other letter with the right `k`.
- **Equal words are in the same family** (with `k = 0`), and each copy counts as 1 member. The statement counts words, not different spellings.

The tricky part is the **wrap**. `zab` belongs to the family of `abc`, even though `z` comes after `a` and `a` comes before `b` in the alphabet. If you think "the letters go up by 1 each step", `zab` breaks that pattern on paper. On the 26-letter circle, though, `z → a → b` is exactly 2 steps of 1. The circle is the right picture.

To see a whole family at once, take `cat`, which is `2, 0, 19` as numbers. Shifting by 1 gives `3, 1, 20`, the word `dbu`. Shifting by 2 gives `ecv`. Shifting by 23 gives `25, 23, 16`, the word `zxq`, where the `t` has wrapped past `z`. Shifting by 24 gives `ayr` and by 25 gives `bzs`. All 26 shifts together are the family of `cat`: exactly 26 different spellings, because each shift sends the first letter `c` to a different letter, so no 2 shifts give the same word. Some of these spellings look nothing like `cat` on paper, and that is exactly why we need a reliable test instead of our eyes.

### What we print

2 numbers: how many different families there are, and how many words the biggest family has. In the example that is `3 4`.

The shape of the solution, before we know it:

```
read the words -> give every word a name that is the same for its whole family -> count words per name -> print the number of names and the largest count
```

> **Note:** "Same up to some move" is the cue for a **signature**: a fixed way to write each word so that 2 words are in 1 family exactly when their signatures are equal. Here the move is the shift, and the signature must forget it.

### Questions about the input

- How many words? **From 1 to 10^5.** With 1 word the answer is `1 1`.
- How long is a word? **From 1 to 20 letters,** and all words together have at most 7 · 10^5 letters.
- Which letters? **Only `a` to `z`.**
- Can words repeat? **Yes,** and every copy is a member.

### Questions about the output

- Is there always an answer? **Yes.** There is at least 1 word, so at least 1 family of size at least 1.
- How big can the numbers get? Both are at most `n = 10^5`, so `int` is enough.
- Is the answer unique? **Yes,** families are fixed by the words.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** `abc bcd xyz ace zab b` → `3 4`.

**Why this example?** It has a big family that includes a word with a wrap (`zab`), a word of the same length that is not in that family (`ace`), and a 1-letter word. Every rule from the list shows up.

**Example 2:** `a z ab ba` → `3 2`.

**Why this example?** It is about lengths and direction. `a` and `z` are 1 family: every 1-letter word is. `ab` and `ba` have the same length and the same letters, but `ab` goes up by 1 and `ba` goes down by 1 (up by 25 on the circle). No single shift turns 1 into the other: shifting `ab` by 1 gives `bc`, not `ba`. So 3 families: `{a, z}`, `{ab}` and `{ba}`.

**Example 3:** `cat cat dbu` → `1 3`.

**Why this example?** Repeated words count as separate members, and `dbu` is `cat` shifted by 1 (`c → d`, `a → b`, `t → u`). 1 family with 3 words.

Let's start from index 0 on Example 1 and group the words the way a person would. Word 1, `abc`, starts family A. Word 2, `bcd`: is it `abc` shifted? The first letters say the shift would have to be `b - a = 1`. Check the other letters: `b + 1 = c` yes, `c + 1 = d` yes. So it joins family A. Word 3, `xyz`: the shift from `abc` would be `x - a = 23`. Check: `b + 23 = y` yes, `c + 23 = z` yes. Family A. Word 4, `ace`: the shift from `abc` would be 0, but `b ≠ c`, so no. New family B. Word 5, `zab`: against `abc` the shift is `z - a = 25`, and `b + 25 = 26 mod 26 = 0 = a` yes, `c + 25 = 27 mod 26 = 1 = b` yes. Family A. Word 6, `b`: length 1, no family has length 1 yet. New family C. Families A, B, C with sizes 4, 1, 1: print `3 4`.

That is the brute force, and it already contains the key check: **the first letters decide the only possible shift, and the remaining letters confirm it**.

Observations:

- **2 words of the same length are in 1 family exactly when the shift that matches their first letters also matches every other letter.**
- **Comparing every word with every family is slow** when most words are in different families.
- **Every family has a natural representative:** the member that **starts with `a`**. Shift any word back by its own first letter and you land on it. Words in the same family land on the same word, because they differ only by a shift and shifting back by the first letter removes exactly that shift.
- **So the representative is a signature.** Once every word has its signature, families are just "equal signatures", and counting them is a frequency map.

### Brute force

```
reps = [], sizes = []
for each word w:
    for each family f:
        if reps[f] has the same length as w, and shifting reps[f] by (w[0] - reps[f][0]) mod 26 gives w:
            sizes[f] += 1, stop looking
    if no family matched:
        add w as a new family with size 1
print number of families, largest size
```

This is clearly correct: it compares each word with 1 member of every existing family, and because families are groups, matching 1 member means matching all of them.

How slow is it? In the worst case almost every word starts a new family, so word number `i` is compared with about `i` families. That is about `n^2 / 2 = 5 · 10^9` comparisons for `n = 10^5`. Most comparisons stop after the first 2 letters, but even at 1 nanosecond each that is several seconds against a 1 second limit, and our tests are built exactly like that: 10^5 random words of the same length. On small tests it is a fine checker, and it is our `brute.py`.

> **Note:** "Compare with 1 member of every group so far" is the grouping version of the O(n²) pair loop. It is fast when there are few groups and slow when there are many. A signature makes it fast in both cases.

### Optimal

For every word `w`, build its signature: shift every letter back by the first letter.

```
key[j] = (w[j] - w[0]) mod 26     for every position j
```

and write it as a word again, `'a' + key[j]`. The signature always starts with `a`, because `w[0] - w[0] = 0`. Then count signatures in a map. The number of families is the number of different keys, and the largest family is the largest count.

Let's build the signatures for Example 1.

- `abc`: offsets `0, 1, 2` → `abc`.
- `bcd`: `b - b = 0`, `c - b = 1`, `d - b = 2` → `abc`.
- `xyz`: `x - x = 0`, `y - x = 1`, `z - x = 2` → `abc`.
- `ace`: `0, 2, 4` → `ace`.
- `zab`: `z - z = 0`, `a - z = -25 → (-25) mod 26 = 1`, `b - z = -24 → 2` → `abc`.
- `b`: `0` → `a`.

The map ends as `{abc: 4, ace: 1, a: 1}`. 3 keys, the largest count is 4. Print `3 4`.

Now Example 2: `a → a`, `z → a`, `ab → ab`, `ba → b - b = 0, a - b = -1 → 25 → az`. The map is `{a: 2, ab: 1, az: 1}`: 3 families, the largest has 2. Notice that `ba` becomes `az`: down by 1 is the same as up by 25 on the circle.

And Example 3: `cat` has offsets `c - c = 0`, `a - c = -2 → 24`, `t - c = 17`, so its key is `ayr`. The second `cat` gives `ayr` again. `dbu` gives `d - d = 0`, `b - d = -2 → 24`, `u - d = 17`: `ayr` once more. The map is `{ayr: 3}`, 1 family of 3 words, so we print `1 3`. The key `ayr` is simply the member of this family that starts with `a`: `cat` shifted back by 2.

**Another signature that works.** Instead of "distance from the first letter", you can store the **steps between neighbours**: `(w[j] - w[j - 1]) mod 26` for `j = 1, 2, ...`. A shift adds the same `k` to both neighbours, so their difference does not change, and from the steps and the first letter you can rebuild the whole word, so different families give different step lists. For `abc` the steps are `1, 1`; for `zab` they are `a - z = -25 → 1` and `b - a = 1`, again `1, 1`. Both signatures are correct. The "shift back to `a`" form is a little easier to explain, because the key is itself a real word of the family.

**Why is it correct?** If `v` is `u` shifted by `k`, then every letter of `v` is `u[j] + k` and the first is `u[0] + k`, so `v[j] - v[0] = u[j] - u[0]` (mod 26) at every position: the signatures are equal. In the other direction, if `u` and `v` have equal signatures, they have the same length (the signature has the word's length), and `v[j] = u[j] + (v[0] - u[0])` (mod 26) at every position, which says that `v` is `u` shifted by `v[0] - u[0]`. So **equal signatures ⇔ same family**, and counting equal signatures counts families.

**Why does the length take care of itself?** The signature has exactly as many letters as the word, so words of different lengths can never share a signature. We do not need a separate length check, as long as the key is stored as a whole string.

**Could the key be a number instead of a string?** Each key letter is 1 of 26 values, so a key of length `L` is a number in base 26 with `L` digits. For short words that is a neat 64-bit key. But here a word can have 20 letters, and `26^20` is about `2 · 10^28`, far above `2^64`, about `1.8 · 10^19`. The number would overflow and different keys could collide. And the length must be part of the key too, because `a` and `aa` would both be 0. A string key has neither problem: its length is built in and it never overflows. That is why the references use strings. The cost is hashing up to 20 characters per word, which is still tiny.

Now the tempting wrong turns.

The first wrong turn is **the negative remainder**. In C, C++ and Java, the `%` operator keeps the sign of the left side: `(-25) % 26` is `-25`, not 1. So for `zab` the code `'a' + (w[j] - w[0]) % 26` computes `'a' - 25` for the second letter, a character below `a`, while `abc` gets `'a' + 1 = 'b'`. The keys differ and the family is split. On Example 1 such a program prints `4 3`. **But this gives the wrong answer!** The fix is the standard one: `((w[j] - w[0]) % 26 + 26) % 26`, which always lands in `0..25`. Python's `%` already returns a value with the sign of the divisor, so `(-25) % 26 == 1` there, and the trap does not exist in Python. The lesson: a remainder used as an index or a letter must be made non-negative in C, C++ and Java.

The second wrong turn is **gluing numbers into a key without a separator**. A natural idea is to write the offsets as numbers: `abm` has offsets `1, 12` and `alc` has offsets `11, 2`. Glue them as text and both give `"112"`. Worse, the 3-letter word `abb` (offsets `1, 1`) and the 2-letter word `al` (offset `11`) both give `"11"`. Different families, same key. The fix is either a separator (`"1,12"` vs `"11,2"`), or a fixed width per offset, or what the references do: write each offset as **1 letter**, so every offset takes exactly 1 character and the key cannot be cut in 2 ways. The lesson from `matching-domino-pairs` repeats here: a signature must be equal for matching objects **and different** for objects that do not match. Test both directions.

The third wrong turn is **comparing every word with every family**, the brute force above. It is correct and it passes small tests, which makes it tempting to submit. With 10^5 words in 10^5 families it takes seconds. The signature turns each word into O(length) work.

> **Note:** In C, C++ and Java, `a % m` can be negative when `a` is negative. Use `((a % m) + m) % m` whenever the result must be in `0..m - 1`. Python's `%` already does this for a positive `m`.

**C++: build the key as a `string`, count in an `unordered_map`.**

```cpp
unordered_map<string, int> groups;
groups.reserve(2 * n + 1);
string w;
for (int i = 0; i < n; i++) {
    cin >> w;
    string key(w.size(), 'a');
    for (size_t j = 0; j < w.size(); j++)
        key[j] = char('a' + ((w[j] - w[0]) % 26 + 26) % 26);
    groups[key]++;
}
int largest = 0;
for (auto &[k, c] : groups) largest = std::max(largest, c);
cout << groups.size() << " " << largest << "\n";
```

The key is a plain `string` of the same length as the word, so the standard hash for strings works with no extra code.

**Java: a `char[]` turned into a `String`.**

```java
HashMap<String, Integer> groups = new HashMap<>(2 * n + 1);
for (int i = 0; i < n; i++) {
    String w = in.next();
    char[] key = new char[w.length()];
    for (int j = 0; j < key.length; j++)
        key[j] = (char) ('a' + ((w.charAt(j) - w.charAt(0)) % 26 + 26) % 26);
    groups.merge(new String(key), 1, Integer::sum);
}
int largest = 0;
for (int c : groups.values()) largest = Math.max(largest, c);
System.out.println(groups.size() + " " + largest);
```

`new String(key)` copies the characters into a real `String`, which has `equals` and `hashCode` based on its content. Using the `char[]` itself as a key would not work: arrays in Java compare by identity, so 2 arrays with the same letters would be 2 different keys.

## Writing The Solution

Sanity checks before the full programs:

- Is the key built from **every** letter, including the first (which always becomes `a`)?
- Is every offset made non-negative before it becomes a letter?
- Is the key a whole string (so length is part of it), with 1 character per offset?
- Are repeated words counted as separate members?
- Does 1 word print `1 1`?

[[code-tabs]]

The Python, C++, Java and JavaScript programs build the signature of every word and count it in a map; the number of keys and the largest count are the answer. The C program has no map, so it stores the signatures in fixed-size records, sorts them with `strcmp`, and counts runs of equal signatures. The total work is proportional to the total number of letters, at most 7 · 10^5, plus the map operations.

Before you submit, try 4 small inputs by hand, because each one checks 1 piece of the key. `az ba` must print `1 2`: this checks the wrap (it fails with a negative remainder). `abm alc` must print `2 1`: this checks that the key cannot be cut in 2 ways. `a abb` must print `2 1`: this checks that different lengths never merge. And `q` alone must print `1 1`. If all 4 agree, the signature is right.

A word about speed in Java. Every word read by the `In` reader is already a `String`, and every key is a new `String` of at most 20 characters, so the program creates about 2 · 10^5 small strings. `String` caches its hash code after the first call, so each key is hashed once even though `merge` looks it up and may store it. That is comfortably inside the 2 second limit. The trap to avoid is building the key with `+=` on a `String` inside the inner loop, which creates a new string for every letter. A `char[]` filled in place, or a `StringBuilder`, avoids that.

## Testing / Reflection

Let's run the code on Example 1 and watch each word turn into its signature.

[[visual:shift-dry-run]]

`abc`, `bcd`, `xyz` and `zab` all become `abc`, so that key reaches 4. `ace` and `b` (as `a`) get their own keys. The map has 3 keys and the largest count is 4.

**Time complexity:** O(L) on average, where `L` is the total number of letters: each letter is turned into 1 key letter, and each key is hashed once. For `L = 7 · 10^5` that is a few million simple steps, against about 5 · 10^9 comparisons for the brute force. The sorting version in C is O(L log n).

**Space complexity:** O(L) for the keys stored in the map.

Interesting observations:

- **A shift is forgotten by moving the word to a fixed start.** "Shift back so the first letter is `a`" is the same trick as "sort the letters" for anagrams or "smaller number first" for dominoes: pick the 1 member of every family that you can always find.
- **Differences carry the pattern.** The signature only stores how far each letter is from the first, mod 26. That is exactly the information a shift does not change.
- **The circle needs a non-negative `mod`.** In C, C++ and Java, `%` can be negative; add 26 and take `% 26` again.
- **1 character per offset makes the key unambiguous.** Numbers glued without separators can be read in more than 1 way.
- **Length comes for free** when the key is a whole string of the word's length.

How we tested it:

- The brute force, which compares every word with 1 member of every family, checked every small test.
- Tests built from offset lists like `1, 12` and `11, 2`, or `1, 1` and `11`, catch a key glued from numbers.
- Tests whose words use letters at both ends of the alphabet, shifted so that they wrap, catch a negative remainder.
- Tests with 10^5 random words of the same length make the brute force compare billions of pairs.
- The trap tests are generated from short digit strings such as `1121`, cut in every possible way into numbers from 0 to 25: `1, 1, 2, 1`, `11, 21`, `1, 12, 1`, `11, 2, 1` and so on. Each cut becomes a word with those offsets, so many different families share the same glued digits, and a glued key merges them.
- Tests with 1 word, all words in 1 family, all 26 single letters, repeated words and mixed lengths cover the edges.

Common mistakes:

- `(w[j] - w[0]) % 26` without `+ 26` in C, C++ or Java.
- Building the key from numbers with no separator.
- Grouping by sorted letters (the anagram signature): `ab` and `ba` are anagrams but not shifts of each other.
- Using a `char[]` as a Java map key instead of a `String`.
- Counting different spellings instead of words, so repeated words are lost.

Related problems in this chapter: `same-route-groups` (a signature for a set of stops), `matching-domino-pairs` (a signature that forgets turning), and `mirror-word-pairs` (matching a word with its reverse).

Interview follow-ups:

- **What if a shift may also reverse the word?** Compute the signature of the word and of its reverse, and use the smaller of the 2 as the key.
- **What if the alphabet were all 256 byte values?** The same idea works with `mod 256`; only the wrap number changes.
- **What if you must print the words of each family together?** Store a list per key, with `computeIfAbsent(key, k -> new ArrayList<>())` in Java or `groups[key].push_back(w)` in C++, and print the lists.
- **What if words arrive 1 by 1 and you must print the number of families after each?** The map already gives it: the number of keys after each insertion.
- **What if you must count pairs of words in the same family, not families?** Keep the same map; a key with count `f` gives `f · (f - 1) / 2` pairs, and the sum needs 64 bits.
- **What if 2 words are in 1 family when 1 is a shift of the other with at most 1 letter wrong?** Equal signatures no longer capture that. You would need something like hashing each word with 1 position blanked, a different and harder pattern.

**Revision card:** signature = shift the word back by its first letter: `key[j] = 'a' + ((w[j] - w[0]) % 26 + 26) % 26`; count keys in a map; families = number of keys, largest = largest count; O(total letters); traps: negative `%`, glued numbers, anagram key.

**When objects are equal "up to a move", carry each one to the 1 member of its family you can always reach, check that the key tells different families apart, and count the keys.**
