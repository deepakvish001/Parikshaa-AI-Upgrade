## Problem

**Given a tune `s` of `n` notes, each one of `S`, `R`, `G`, `M`, and a length `L`, count the different phrases (blocks of exactly `L` notes in a row) that start at 2 or more places in `s`. Copies may overlap.**

```
Input:
10 3
SRGRGSRGRM

Output:
2
```

The phrases of 3 notes, from each start, are `SRG`, `RGR`, `GRG`, `RGS`, `GSR`, `SRG`, `RGR`, `GRM`. `SRG` starts at notes 1 and 6, `RGR` at notes 2 and 7. Every other phrase starts once. So 2 different phrases repeat.

## Understand The Problem

Let's not jump to code. The words "phrase", "different" and "2 or more places" each carry a rule, so let's pin them down first.

- **A phrase is a block of `L` notes in a row.** It starts at some note `i` and ends at note `i + L - 1`. A tune of `n` notes has `n - L + 1` starts when `L ≤ n`, and none when `L > n`.
- **We count different phrases.** If `SRG` starts at 5 places, it adds 1 to the answer, not 4 and not 5.
- **A phrase counts if it starts at 2 or more places.** Once is not enough.
- **Copies may overlap.** In `MMMMM` with `L = 2`, the phrase `MM` starts at notes 1, 2, 3 and 4. Those copies share notes, and that is fine.
- **Only 4 letters can appear.** This small alphabet is a gift, and we will use it.

> **Note:** In an interview, ask "may 2 copies overlap?" for any "repeated block" question. The answer changes the algorithm: with overlaps allowed, every start is a candidate; without them, you must also track where the last copy ended.

The shape of the solution, before we know it:

```
read n, L and s -> look at every block of L notes -> count the blocks met 2 or more times -> print 1 number
```

### Questions about the input

- How long is the tune? **From 1 to 2 · 10^5 notes.**
- How long is a phrase? **From 1 to 20 notes.**
- Can `L` be larger than `n`? **Yes.** Then there is no phrase, and the answer is 0.
- Which letters can appear? **Only `S`, `R`, `G`, `M`,** with no spaces.
- Can a note repeat many times in a row? **Yes,** like `SSSSS`. Then the copies of a phrase overlap heavily.

### Questions about the output

- What do we print? **1 integer.**
- How big can it be? There are `n - L + 1` starts, and every counted phrase uses at least 2 of them, so the answer is at most `(n - L + 1) / 2`, **about 10^5.** It fits in an `int`.
- Is there a hidden big number? **Yes, in the middle of the work.** If we turn a phrase into a number (we will), a phrase of 20 notes needs 40 bits. That does not fit in an `int`. Keep it in mind.

We know what to count. Now let's find how to count it fast.

## Coming Up With The Solution

Let's look at a few tunes by hand.

**Example 1:** Sample 1, `s = SRGRGSRGRM`, `L = 3` → `2`.

**Why this example?** It has 2 different phrases that repeat, `SRG` and `RGR`, and their copies overlap each other: the first `SRG` (notes 1 to 3) and the first `RGR` (notes 2 to 4) share 2 notes. It also has phrases that appear once, so a solution that counts every phrase fails.

**Example 2:** Sample 2, `s = MMMMM`, `L = 2` → `1`.

**Why this example?** 1 phrase, `MM`, starts at 4 places, all overlapping. The answer is 1, not 3 ("3 repeats") and not 4 ("4 copies").

**Example 3:** Sample 3, `s = SRG`, `L = 5` → `0`.

**Why this example?** `L > n`, so there are no phrases at all. A solution that computes `n - L + 1` starts must not go negative or read past the end.

**Example 4:** `s = GMSGMSGMS`, `L = 3` → `3`.

**Why this example?** The tune is `GMS` 3 times. The phrases `GMS`, `MSG`, `SGM` each repeat (`GMS` 3 times, the others 2 times). There are 7 starts and 3 different phrases, so a solution that counts "every time a phrase is met again" gets `7 - 3 = 4`.

Let's start from note 0 (we index from 0 in code) and do Example 1 by hand, the way a person would: write down each phrase, and tick it if it was written before.

- Start 0: `SRG`. New. Written: {SRG}.
- Start 1: `RGR`. New. Written: {SRG, RGR}.
- Start 2: `GRG`. New.
- Start 3: `RGS`. New.
- Start 4: `GSR`. New.
- Start 5: `SRG`. **Written before.** Tick `SRG`. Ticked: {SRG}.
- Start 6: `RGR`. **Written before.** Tick `RGR`. Ticked: {SRG, RGR}.
- Start 7: `GRM`. New.

2 phrases are ticked, so the answer is 2.

Observations:

- **"Was this phrase met before?" is a set question.** Keep a set `seen` of the phrases met so far.
- **A repeated phrase must be counted once.** So the ticks also go in a set, `twice`. The answer is the size of `twice`, not the number of ticks.
- **Neighbouring phrases share `L - 1` notes.** `SRG` at start 0 and `RGR` at start 1 share `RG`. Rebuilding each phrase from scratch repeats almost all the work of the previous one.
- **The alphabet has 4 letters.** 4 letters fit in 2 bits each, so a phrase of up to 20 notes fits in 40 bits, which is 1 `long long`. This is the pair key idea of the lesson (`x * BIG + y`), stretched to a tuple of `L` small values.

- **Short phrases must repeat in long tunes.** There are only `4^L` different phrases of `L` notes: 4 for `L = 1`, 65,536 for `L = 8`. A tune of 2 · 10^5 notes has almost 2 · 10^5 starts, so for `L ≤ 8` some phrase is forced to repeat (more starts than possible phrases). For `L = 20` there are about 10^12 possible phrases, and a random tune almost never repeats one. So the answer swings from "nearly every phrase" to "nearly none" as `L` grows, and the tests must cover both ends.

Before we write anything fast, a quick count of the work. There are about 2 · 10^5 starts, and each phrase has up to 20 notes. Anything that touches each note of each phrase does about `4 · 10^6` steps; anything that compares each phrase with each other phrase does about `4 · 10^10`. The first is fine, the second is not. The question is whether we can even drop the factor `L`.

**A wrong turn first.** "Every time a phrase is already in `seen`, add 1 to the answer." On Example 1 that gives 2, which looks right. On Example 2, `MM` is met again at starts 1, 2 and 3: the answer becomes 3. **But this gives the wrong answer!** The answer is 1: there is only 1 different phrase. **Lesson: counting events ("met again") is not counting items ("phrases that were met again"). When the question says "different", the answer should be the size of a set.**

**A second wrong turn.** To make a number from a phrase, someone adds up the letter codes: `S = 0, R = 1, G = 2, M = 3`, so `SRG` gives 3. But `GRS` also gives 3, and so does `RRR`. **But this gives the wrong answer!** Different phrases share a key, and they are counted as one repeated phrase. **Lesson: a key must be one-to-one. A sum forgets the order. Placing each letter at its own position, as digits of a number, keeps it.**

### Brute force

The plain way compares phrases letter by letter. For each start `i`, check whether the same phrase starts at some earlier `j` (then it was already counted at `j`). If not, check whether it starts at some later `j`; if yes, count it.

```
answer = 0
for i = 0 .. n - L:
    if some j < i has s[j .. j + L - 1] == s[i .. i + L - 1]: skip i
    else if some j > i has s[j .. j + L - 1] == s[i .. i + L - 1]: answer += 1
print answer
```

It is clearly correct: each repeated phrase is counted exactly at its first start.

How slow is it? For a phrase that is not repeated, it compares against every other start. With `n = 2 · 10^5` that is about `n² = 4 · 10^10` phrase comparisons, each up to `L` letters. Our C++ version of it runs over 10 seconds on random tunes against a limit of 1 second.

### Better

Cut out every phrase as a string and use 2 sets of strings, `seen` and `twice`, exactly like the hand run.

```
for i = 0 .. n - L:
    p = s[i .. i + L - 1]
    if p in seen: add p to twice
    else: add p to seen
print size of twice
```

This is O(n · L): each of the `n - L + 1` phrases costs `L` letters to copy and hash. With `L ≤ 20` that is about `4 · 10^6` letter steps, so it passes. But it builds up to 2 · 10^5 small strings, each with its own memory, and it hashes all `L` letters of every phrase even though only 2 letters changed (1 in, 1 out) since the previous phrase. Our brute-force checker in Python is exactly this.

### Optimal

Turn each phrase into a number, and update the number in O(1) when the window slides by 1 note.

**Step 1: 2 bits per note.** `S = 0`, `R = 1`, `G = 2`, `M = 3`. In binary: `00`, `01`, `10`, `11`.

**Step 2: a phrase is a number in base 4.** Write the codes of the `L` notes one after another, the first note in the highest place. `SRG` is `00 01 10` in binary, which is `0 · 16 + 1 · 4 + 2 = 6`. Different phrases of the same length give different numbers, because a base-4 number has exactly 1 way to be written with `L` digits. That is why a leading `S` (a leading 0) is harmless here: every key has exactly `L` digits, so `SRG` (6) is not confused with `RG` (6) — `RG` is never a key, because it has only 2 notes.

**Step 3: slide.** When note `i` comes in:

```
key = ((key << 2) | code(s[i])) & mask,   mask = 2^(2L) - 1
```

- `key << 2` moves every note 1 place up, making room at the bottom.
- `| code(s[i])` writes the new note into the bottom 2 bits.
- `& mask` keeps only the lowest `2L` bits: the oldest note, which has just moved above them, is dropped.

Once `i ≥ L - 1`, the key holds exactly the notes `i - L + 1 .. i`, and we check it against the sets.

Let's walk Example 1, `L = 3`, `mask = 2^6 - 1 = 63`:

| i | note | key (bits) | key | full window? | action |
|---|---|---|---|---|---|
| 0 | S | 00 | 0 | no | |
| 1 | R | 00 01 | 1 | no | |
| 2 | G | 00 01 10 | 6 | yes, `SRG` | new: seen |
| 3 | R | 01 10 01 | 25 | yes, `RGR` | new: seen |
| 4 | G | 10 01 10 | 38 | yes, `GRG` | new: seen |
| 5 | S | 01 10 00 | 24 | yes, `RGS` | new: seen |
| 6 | R | 10 00 01 | 33 | yes, `GSR` | new: seen |
| 7 | G | 00 01 10 | 6 | yes, `SRG` | 6 in seen: twice |
| 8 | R | 01 10 01 | 25 | yes, `RGR` | 25 in seen: twice |
| 9 | M | 10 01 11 | 39 | yes, `GRM` | new: seen |

`twice` = {6, 25}, so the answer is 2. Look at row 3: the key before was `00 01 10`; shifting gives `00 01 10 00`, adding R gives `00 01 10 01`, and the mask cuts it to the last 6 bits, `01 10 01`. The `S` fell off the top.

The same slide in plain arithmetic, from row 6 to row 7: the key is 33. Shifting by 2 bits multiplies by 4: `33 · 4 = 132`. Adding `G` (code 2) gives 134. The mask keeps the remainder after dividing by `2^6 = 64`: `134 - 2 · 64 = 6`. So `<< 2`, `|` and `&` are just "times 4, plus the code, modulo 4^L", done with bits.

Now Example 2, `s = MMMMM`, `L = 2`, `mask = 15`. `M` is `11`, so after 2 notes the key is `11 11 = 15`, and it stays 15 at every later note: the shift brings in `11` and the mask drops the old `11`. Start 0 puts 15 into `seen`. Start 1 finds 15 in `seen` and puts it into `twice`. Starts 2 and 3 find 15 again and add it to `twice` again, which changes nothing, because a set holds each key once. The answer is 1, and the overlaps needed no special care: each start is its own window, whatever it shares with its neighbours.

And Example 4, `s = GMSGMSGMS`, `L = 3`. The keys are `GMS = 2 · 16 + 3 · 4 + 0 = 44`, `MSG = 3 · 16 + 0 + 2 = 50`, `SGM = 0 + 2 · 4 + 3 = 11`, and then the same 3 keys again, and once more `GMS = 44`. The first 3 starts fill `seen` with 44, 50 and 11. The next 3 starts put 44, 50 and 11 into `twice`. The last start meets 44 a third time, and `twice` does not grow. The answer is 3, while "count every repeat" would say 4.

**Why 2 sets and not a count map?** A map from key to count also works: count every key, then count the keys whose count is at least 2. That is 2 passes, or 1 pass plus a loop over the map. The 2 sets do it in 1 pass and store no counts. Another way with 1 set: add 1 to the answer exactly when a key is met for the **second** time, which needs to know "second", so it needs counts again. Any of these is fine; what matters is that each phrase adds at most 1.

**Why is it correct?** For every `i ≥ L - 1`, the key is exactly the base-4 number of the notes `i - L + 1 .. i`: by induction, each step appends 1 digit and the mask keeps the last `L` digits. Equal phrases give equal keys, and different phrases of length `L` give different keys, because the base-4 writing with `L` digits is one-to-one. So "key met before" means "phrase met before", and the 2 sets count exactly the different phrases met 2 or more times.

**A picture that helps.** Think of the key as a window on a conveyor belt of 2-bit tiles. Each step, the belt moves 1 tile: a new tile comes in at the right, and the tile at the far left falls off the edge (that is the mask). The window always shows exactly `L` tiles, and reading them as 1 number gives the key. The work per step does not depend on `L` at all.

> **Note:** The mask is `2^(2L) - 1`, and for `L = 20` it has 40 bits. Build it as `(1ULL << (2 * L)) - 1` in C++ and `(1L << (2 * L)) - 1` in Java. With an `int`, `1 << 40` does not give 2^40: Java shifts by `40 % 32 = 8`, and C++ calls it undefined behaviour.

**C++.**

```cpp
unsigned long long mask = (1ULL << (2 * L)) - 1, key = 0;
unordered_set<unsigned long long> seen, twice;
for (int i = 0; i < n; i++) {
    key = ((key << 2) | code(s[i])) & mask;
    if (i >= L - 1) {
        if (seen.count(key)) twice.insert(key);
        else seen.insert(key);
    }
}
cout << twice.size() << '\n';
```

`code` is a small lambda that maps `S, R, G, M` to `0, 1, 2, 3`. The key is `unsigned`, so the left shift is always well defined.

**Java.**

```java
long mask = (1L << (2 * L)) - 1, key = 0;
HashSet<Long> seen = new HashSet<>(), twice = new HashSet<>();
for (int i = 0; i < n; i++) {
    key = ((key << 2) | code(s.charAt(i))) & mask;
    if (i >= L - 1) {
        if (seen.contains(key)) twice.add(key);
        else seen.add(key);
    }
}
System.out.println(twice.size());
```

The `L` after the `1` in `1L` makes the shift happen in 64 bits. Without it, the shift happens in 32 bits and the mask is wrong for every `L ≥ 16`.

**Why not just hash the strings?** For this problem the "Better" way passes. The packed key still wins on 3 counts: it costs O(1) per note instead of O(L), it stores 8 bytes per phrase instead of a whole string object, and it turns a phrase into a plain number that can be sorted, compared or used as an array index. In C, where there is no built-in hash set, the packed keys can simply be sorted, and equal neighbours show the repeats; our C solution does exactly that.

**How far does it stretch?** With 2 bits per letter, a 64-bit key holds up to 32 letters. For longer phrases, or for a big alphabet like all 26 letters, an exact key no longer fits, and the standard tool is a **rolling hash**: the same slide, but the number is taken modulo a large prime, so 2 different phrases can (rarely) share a key. Here the alphabet and `L ≤ 20` are small enough that the key is exact, with no chance of a clash.

**Complexity boxes.** The brute force is O(n² · L). Sorting all phrases as strings would be O(n L log n), better but not best. The string set is O(n · L). O(n) needs O(1) work per note, and the sliding key gives exactly that. We cannot go below O(n), because every note has to be read.

## Writing The Solution

Sanity checks before the code:

- Is the mask `2^(2L) - 1` built in 64 bits?
- Is the key updated for **every** note, but checked only when `i ≥ L - 1`?
- Is the order "shift, add the new note, mask"?
- Is the answer the size of `twice`, and does each phrase go into `twice` at most once?
- When `L > n`, does the loop simply never check a key, so 0 is printed?
- Is the tune read as 1 string, not letter by letter with slow input?

**Test it against the brute force.** A short stress test catches nearly every slip here. Make random tunes of 1 to 30 notes over only 2 letters (so repeats are common), pick `L` from 1 to 6, and compare with the string-set solution. A forgotten mask fails at once, because the key then remembers notes from before the window. A test with `L` from 16 to 20 is needed for the `int` mask bug, because small `L` hides it.

[[code-tabs]]

The C++, Java and Python versions are the same loop. The C version stores all the keys, sorts them, and counts the groups of 2 or more equal keys, because C has no built-in hash set. JavaScript is the odd one: its bit operators `<<`, `|` and `&` work on 32-bit integers, so a 40-bit key would be cut. Our JavaScript version slides with arithmetic instead, `key = (key * 4 + code) % 4^L`, which stays exact because every value is below 2^53.

## Testing / Reflection

Let's run the code on Sample 1. Each frame shows one full window: its key, and whether the key is new or already in `seen`.

[[visual:repeated-tune-phrases-dry-run]]

The keys come out as 6, 25, 38, 24, 33, then 6 and 25 again, then 39. The repeats of 6 (`SRG`) and 25 (`RGR`) go into `twice`, and the program prints 2.

**Time complexity:** O(n) on average: every note costs 1 shift, 1 OR, 1 mask and at most 1 lookup and 1 insert in a hash set. For `n = 2 · 10^5` that is a few hundred thousand cheap steps, against about `4 · 10^10` comparisons for the brute force.

**Space complexity:** O(n) for the 2 sets of 64-bit keys, at most `n - L + 1` keys.

Interesting observations:

- **A small alphabet turns a string into a number.** 2 bits per letter, `L` letters, one 64-bit key.
- **Sliding a window costs O(1) when the key is built like a number.** Shift in the new digit, mask out the old one.
- **Fixed length makes leading zeros safe.** `SSR` and `SR` would both be 1, but only keys of exactly `L` notes are ever compared.
- **"Different" means a set.** The size of `twice`, not the number of repeats.
- **Bits need the right type.** 40 bits need a 64-bit integer, and the shifted constant must be 64-bit too.

How we tested it:

- The string-set checker ran on every test.
- `MMMMM` and other runs of 1 letter check overlapping copies and catch counting every repeat.
- Tunes with `L > n` and `L = n` check the "no phrase" and "1 phrase" cases.
- Tunes where a phrase repeats after different earlier notes catch a key without the mask.
- Tests with `L` from 16 to 20, including phrases that differ only in their first notes, catch an `int` key or mask.
- A tune made of a random half sung twice gives the largest answers, close to 10^5.
- Random tunes of 2 · 10^5 notes catch the O(n²) comparison of every pair of starts.

Common mistakes:

- Adding 1 for every repeat instead of counting different phrases.
- Forgetting the mask, so the key carries notes from before the window.
- Building the mask with an `int` shift.
- Checking the key before the window is full (`i < L - 1`).
- Turning a phrase into a sum of letter codes, which forgets the order.

Related problems in this chapter: `distinct-value-pairs-target` (a pair that can be named by 1 number), `close-readings-nearby` (a set that slides with a window) and `digit-square-loop` (a set of visited values that finds a repeat).

Interview follow-ups:

- **What if we must print the repeated phrases?** Decode each key in `twice`: read 2 bits at a time from the top, or keep the first start of each key and cut the phrase from `s`.
- **What if copies may not overlap?** For each key, store the end of its last counted copy, and count a new copy only if it starts after that end.
- **What if the alphabet is 26 letters?** Use 5 bits per letter, so 12 letters fit in 60 bits; for longer phrases switch to a rolling hash modulo a large prime, and confirm a match by comparing the letters when it matters.
- **What if we want the longest phrase that repeats?** Binary search on `L`: if a phrase of length `L` repeats, so does one of every shorter length. Each test is this O(n) solution with a rolling hash.
- **What if the tune arrives as a stream, too long to store?** The sliding key needs only the last `L` notes, which it already holds; only the sets grow.

**Revision card:** 2 bits per note; `key = ((key << 2) | code) & mask`, `mask = 2^(2L) - 1` in 64 bits; check only when `i ≥ L - 1`; `seen` and `twice` sets; print the size of `twice`. O(n). Traps: counting repeats, no mask, `int` mask, sum keys.

**When a window slides over a small alphabet, build its key like a number: shift the new letter in, mask the old one out, and let a set do the remembering.**
