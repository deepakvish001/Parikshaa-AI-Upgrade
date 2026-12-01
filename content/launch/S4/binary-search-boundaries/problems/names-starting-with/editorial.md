## Problem

**A diary holds `n` names in dictionary order, and a name may repeat. For each of `q` typed prefixes `p`, print how many names in the diary start with `p`. A name equal to `p` counts too.**

```
Input:
8 5
aman amar amit anil anita bala ravi ravina
am ani ravi c amar

Output:
3
2
2
0
1
```

`aman`, `amar` and `amit` start with `am`: 3. `anil` and `anita` start with `ani`: 2. `ravi` and `ravina` start with `ravi`: 2, because `ravi` itself counts. No name starts with `c`: 0. Only `amar` starts with `amar`: 1.

## Understand The Problem

Let's slow down and say exactly what "starts with" means, because the whole solution hangs on it.

- **A name `w` starts with `p`** when the first `|p|` letters of `w` are exactly `p`. So `amar` starts with `a`, `am`, `ama` and `amar`, but not with `amr` or `amara`.
- **A name equal to `p` counts.** `ravi` starts with `ravi`.
- **A prefix longer than a name never matches it.** `omkara` has 6 letters, and `omkar` has only 5, so `omkar` does not start with `omkara`.
- **Repeats count once per line.** If the diary has `om om omkar`, the prefix `om` matches all 3 lines.

The diary is sorted in dictionary order. Compare letter by letter; the first letter where 2 names differ decides; if one name runs out first, it is the smaller one. So `am` < `aman` < `amar` < `amit` < `an`. This is the order of `<` on strings in C++, Python and JavaScript, and of `compareTo` in Java.

Now the key picture. In a sorted list, **all names that start with the same prefix stand together in 1 block**. Look at Sample 1 with 0-based indexes:

| index | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|---|
| name | aman | amar | amit | anil | anita | bala | ravi | ravina |
| starts with `am`? | yes | yes | yes | no | no | no | no | no |

The names that start with `am` are indexes 0 to 2. Every name before the block is smaller than `am`, and every name after it is bigger than all of them. So the count is "where the block ends" minus "where it starts", and both are boundary searches.

> **Note:** Ask early whether the diary is sorted and whether names repeat. If it were not sorted, we would sort it once, in O(n log n), and then answer every prefix the same way. If names were unique, nothing in the method would change: a block can have 1 name or many.

The shape of the solution, before we know it:

```
read n, q and the n names -> for each p: find where the block of p starts and where it ends -> print the difference
```

### Questions about the input

- How many names? **From 1 to 10^5.**
- How many prefixes? **From 1 to 10^5.**
- How long are names and prefixes? **1 to 10 lowercase letters.** A prefix can be longer than some names, or than all of them.
- Is the diary sorted? **Yes, in dictionary order,** and a name can repeat.
- Is every prefix the start of some name? **No.** Then the answer is 0.

### Questions about the output

- How many lines? **1 per prefix, `q` lines.**
- What is the smallest answer? **0,** when no name starts with `p`.
- What is the largest? **`n`,** for example when every name starts with the same letter and `p` is that letter.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's answer a few prefixes by hand.

**Example 1:** Sample 1, the diary `aman amar amit anil anita bala ravi ravina` with prefixes `am ani ravi c amar` → `3 2 2 0 1`.

**Why this example?** It has a block of 3 at the start, a block of 2 in the middle, a block that contains a name equal to the prefix (`ravi`), a prefix that matches nothing and falls between 2 blocks (`c`, between `bala` and `ravi`), and a prefix that is a whole name (`amar`). It is also the dry run of this page.

**Example 2:** Sample 2, the diary `kaz kaza kazi kb` with prefixes `kaz ka kaza` → `3 3 1`.

**Why this example?** Every name has a `z` right after a shorter prefix. The prefix `kaz` ends in `z`, and the prefix `ka` is followed by `z` in 3 names. These are exactly the places where the 2 usual tricks for "the end of the block" break, as we will see.

**Example 3:** Sample 3, the diary `om om omkar` with prefixes `om omkara o` → `3 0 3`.

**Why this example?** A name repeats, and the repeated name is equal to the prefix: both copies count. `omkara` is longer than every name, so it matches nothing, even though `omkar` starts like it. And the 1-letter prefix `o` takes the whole diary.

Let's start from index 0 and answer Example 1 by hand, the slow way: for each prefix, look at every name.

- `am`: `aman` yes, `amar` yes, `amit` yes, `anil` no (its second letter is `n`), and every later name starts with `an`, `b` or `r`. Count 3.
- `ani`: `aman`, `amar`, `amit` no; `anil` yes; `anita` yes; `bala`, `ravi`, `ravina` no. Count 2.
- `ravi`: only `ravi` and `ravina`. Count 2.
- `c`: no name starts with `c`. Count 0.
- `amar`: only `amar`. `aman` and `amit` share `am` but not `amar`. Count 1.

Observations:

- **The names that start with `p` form 1 block.** If `w` starts with `p` and `v` sits between 2 such names in the sorted list, `v` starts with `p` too: it is squeezed between 2 names whose first `|p|` letters are `p`.
- **The block starts at the first name `≥ p`.** Every name that starts with `p` is `≥ p` (a word is never smaller than its own prefix), and every name smaller than `p` comes before the block. So if the block is not empty, the first name `≥ p` is its first name. If the block is empty, the first name `≥ p` is the place where the block would be, and that works too, as we will see.
- **The block ends just before the first name that is bigger than every name starting with `p`.** We need a string that is bigger than every name starting with `p`, and not bigger than any name that comes after them. That is the whole puzzle.

**A wrong turn first.** "Bigger than every name that starts with `p`"... what about `p` followed by the largest letter, `p + 'z'`? For `am` that is `amz`, and indeed `aman`, `amar` and `amit` are all smaller than `amz`. So count the names from the first `≥ am` to the first `≥ amz`. On Example 2 with the prefix `ka`, that is the names from the first `≥ ka` (index 0, `kaz`) to the first `≥ kaz` (also index 0). It prints 0. **But this gives the wrong answer!** The answer is 3: `kaz`, `kaza` and `kazi` all start with `ka`. They are not smaller than `kaz`, they are equal to it or longer. **Lesson: the end of the block must be bigger than `p` followed by any letter, `z` included, and followed by anything after that. `p + 'z'` is not; we need a character that comes after every letter.**

**A second wrong turn.** "Then make the end by adding 1 to the last letter: `ka` becomes `kb`." That idea is good: every name that starts with `ka` is smaller than `kb`, and every name after the block is `≥ kb`. But what if the last letter is `z`? Someone decides "there is no letter after `z`, so the block runs to the end of the diary". On Example 2 with the prefix `kaz`, that counts from index 0 to index 4, the end: 4 names. **But this gives the wrong answer!** `kb` does not start with `kaz`. The right end for `kaz` would be `kb` too (carry the 1, like `19 + 1 = 20`), but writing the carry correctly is fiddly. **Lesson: an end key built by hand has a special case at `z`. A key that cannot have a special case is better.**

### Brute force

The plain way does what we did by hand: for each prefix, look at every name and count the ones that start with it.

```
for each prefix p:
    count = 0
    for each name w:
        if the first |p| letters of w equal p: count += 1
    print count
```

It is clearly correct: it checks the definition of "starts with" on every name. It does not even need the diary to be sorted.

How slow is it? Each prefix looks at all `n` names, and each check compares up to 10 letters. With `n = q = 10^5`, that is `10^10` checks. In our largest tests (10^5 names and 6 · 10^4 prefixes, close to the 900 KB input cap) it is `6 · 10^9` checks, and the C++ version runs for more than 10 seconds against a 1 second limit. It is a fine checker for small tests.

Where is the waste? The brute force never uses the order. In a sorted diary the matches form 1 block, so we only need its 2 ends, and each end is a binary search.

### Optimal

Let's find a clean end key. In ASCII, the lowercase letters `a` to `z` have the codes 97 to 122, and the next character, `{`, has the code 123. Make the key `end = p + '{'`.

- **Every name that starts with `p` is smaller than `end`.** Compare it with `end` letter by letter: the first `|p|` letters are equal, and at the next position the name has a letter, at most `z`, which is smaller than `{`, or it has ended, which also makes it smaller. Either way, the name is smaller than `end`.
- **Every name after the block is `≥ end`.** A name after the block is bigger than `p` but does not start with `p`, so at some position `j < |p|` it has a bigger letter than `p` has. `end` has `p`'s letter at `j`, so the name is bigger than `end`.
- **Every name before the block is smaller than `p`**, by the same kind of argument.

So the names that start with `p` are exactly the names `w` with `p ≤ w < end`. Their count is:

```
count = (first index with a[i] >= end) - (first index with a[i] >= p)
```

Both are "first true" searches with the chapter's template, each with the default `n`:

```
lo = 0, hi = n - 1, L = n
while lo <= hi:
    mid = lo + (hi - lo) / 2
    if a[mid] >= p: L = mid, hi = mid - 1
    else: lo = mid + 1

lo = 0, hi = n - 1, R = n
while lo <= hi:
    mid = lo + (hi - lo) / 2
    if a[mid] >= end: R = mid, hi = mid - 1
    else: lo = mid + 1

print R - L
```

No check for "not found" is needed. If no name starts with `p`, then no name lies in `[p, end)`, so the first name `≥ p` and the first name `≥ end` are the same name, or both are `n`, and `R - L = 0`.

Let's walk Example 1 with the prefix `am`, so `end = am{`.

- First search, `a[mid] >= am`: `mid = 3` (`anil`, true, `L = 3`, `hi = 2`), `mid = 1` (`amar`, true, `L = 1`, `hi = 0`), `mid = 0` (`aman`, true, `L = 0`, `hi = -1`). `L = 0`.
- Second search, `a[mid] >= am{`: `mid = 3` (`anil`: at the second letter `n` > `m`, true, `R = 3`, `hi = 2`), `mid = 1` (`amar`: at the third letter `a` < `{`, false, `lo = 2`), `mid = 2` (`amit`: `i` < `{`, false, `lo = 3`). `R = 3`.
- Count `3 - 0 = 3`.

The prefix `c`, `end = c{`: the first name `≥ c` is `ravi` at index 6, and the first name `≥ c{` is also `ravi`. Count `6 - 6 = 0`. The prefix `ravi`, `end = ravi{`: `L = 6` (`ravi` itself), and `R = 8 = n`, because `ravina` < `ravi{` (at the fifth letter `n` < `{`) and there is nothing after it. Count `8 - 6 = 2`.

And Example 2, where both wrong turns failed. Prefix `ka`, `end = ka{`: `L = 0` (`kaz`), and the first name `≥ ka{` is `kb` at index 3, because `kaz`, `kaza` and `kazi` all have `z` < `{` at the third letter. Count 3. Prefix `kaz`, `end = kaz{`: `L = 0`, and the first name `≥ kaz{` is again `kb` at index 3. Count 3. Prefix `kaza`, `end = kaza{`: `L = 1`, `R = 2` (`kazi` has `i` > `a` at the fourth letter). Count 1. All correct, and there was no special case for `z`.

Example 3 shows the 2 smaller cases. Prefix `om`, `end = om{`: the first name `≥ om` is index 0 (the first `om`), and the first name `≥ om{` is `n = 3`, because `om`, `om` and `omkar` are all smaller than `om{` (the copies of `om` run out first, and `omkar` has `k` < `{` at the third letter). Count `3 - 0 = 3`: both copies count, with no extra work. Prefix `omkara`, `end = omkara{`: every name is smaller than `omkara` (`omkar` runs out first), so both searches end with the default `3`, and the count is `3 - 3 = 0`. Prefix `o`, `end = o{`: `L = 0` and `R = 3`. Count 3.

**Why `{` and not some other character?** Any character that is bigger than `z` works, because all we need is "bigger than every letter that can follow `p`". `{` is simply the first one, and it prints like a normal character, which makes the dry run easy to read. A bigger character, such as `~` (code 126), works just as well. What does **not** work is anything smaller than or equal to `z`, which is the first wrong turn again. If names could contain any byte, there would be no safe sentinel at all, and the "last true" of the Note below is the clean way out.

**Why is it correct?** The 3 bullet points above show that the matching names are exactly the names in `[p, end)`, and that this range is 1 block in the sorted diary. The first search returns the start of that block (or the place where it would start), and the second returns the first index after it. Each search is the "first true" template on a test that is false-then-true along the sorted diary, because the names only grow.

> **Note:** Another correct end, without the `{` trick, is a "last true" on the test "the first `|p|` letters of `a[mid]` are `≤ p`" (in C++, `a[mid].compare(0, p.size(), p) <= 0`). It is monotone too and gives the last index of the block. The half-open search form `while (lo < hi)` with `hi = n` would also work for either key; we keep the closed form of the chapter, with `n` as the written default.

**C++.**

```cpp
string end = p + '{';
int lo = 0, hi = n - 1, L = n;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (a[mid] >= p) { L = mid; hi = mid - 1; }
    else lo = mid + 1;
}
lo = 0, hi = n - 1;
int R = n;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (a[mid] >= end) { R = mid; hi = mid - 1; }
    else lo = mid + 1;
}
int cnt = R - L;
```

In C++ the same 2 searches are `lower_bound(a.begin(), a.end(), p)` and `lower_bound(a.begin(), a.end(), p + '{')`, and their difference also passes. We write the loops so that both ends use the same template.

**Java.**

```java
String end = p + '{';
int lo = 0, hi = n - 1, L = n;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (a[mid].compareTo(p) >= 0) { L = mid; hi = mid - 1; }
    else lo = mid + 1;
}
lo = 0; hi = n - 1;
int R = n;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (a[mid].compareTo(end) >= 0) { R = mid; hi = mid - 1; }
    else lo = mid + 1;
}
int cnt = R - L;
```

In Java, `p + '{'` makes a new `String` with the character appended, and `compareTo` compares character codes, so `{` is bigger than every lowercase letter here too.

**Complexity boxes.** The brute force is O(n · q · L), with `L ≤ 10` letters per check. Each search is O(log n) comparisons of up to 11 letters, about 17 steps for `n = 10^5`, so each prefix costs about 34 comparisons. A trie (a tree of letters) could answer each prefix in O(L) by storing, at every node, how many names pass through it, but it needs much more memory and code, and the diary is already sorted, which is exactly what the 2 searches need.

## Writing The Solution

If the end key and the 2 searches are clear, the code is short. Sanity checks first:

- Is the end key `p + '{'`, not `p + 'z'`?
- Do both searches use the test `>=` and start with the default `n`?
- Is the answer `R - L`, with no `+ 1`? (`R` is the first index after the block, not the last index in it.)
- Does a prefix that matches nothing give 0 without any special case?
- In Java, is the comparison `compareTo`, and in C, `strcmp` with room for 1 extra character in the end key?
- Is the input read fast, and are the `q` answers collected in 1 output string?

**About the input size.** The largest tests have up to 10^5 names and 10^5 prefixes, close to 900 KB of input. So C++ uses `ios::sync_with_stdio(false)` and `cin.tie(nullptr)`, Java uses the small `In` class (a `BufferedReader` with a `StringTokenizer`), and both build the whole output in 1 string before printing. The C version stores the names in a fixed array `char a[100000][11]`, and its end key needs 12 characters: up to 10 letters, the `{`, and the closing `'\0'`.

**About Python and JavaScript.** Both compare strings by character codes, so `a[mid] >= p + "{"` works there without any change, and both build the end key with a plain `+`. In Python, reading the names with `sys.stdin.read().split()` gives a list of `str` objects that compare in dictionary order; reading bytes with `sys.stdin.buffer` would also work, as long as the end key is made as bytes too (`p + b"{"`), because Python refuses to compare `bytes` with `str`.

**Test it against the brute force.** A short stress loop is the best way to trust the end key: random diaries made from only the letters `a`, `y` and `z` (so that `z` follows a shared prefix very often), random prefixes taken from the diary's names and cut at random places, and a comparison with the brute force. It catches `p + 'z'` and the `z`-means-end bug at once.

[[code-tabs]]

All 5 programs do the same 2 "first true" searches with the end key `p + '{'`. C and JavaScript put the search in a small function and call it 2 times; C++, Java and Python write the 2 loops out, as in the walkthrough above.

## Testing / Reflection

Let's run the code on Sample 1. For each prefix we watch where the first search stops, then where the second stops, and the count is their difference.

[[visual:prefix-count-dry-run]]

The prefixes `am`, `ani`, `ravi`, `c` and `amar` give the blocks `[0, 3)`, `[3, 5)`, `[6, 8)`, `[6, 6)` and `[1, 2)`, so the counts are 3, 2, 2, 0 and 1.

**Time complexity:** O(n · L) to read the diary and O(L · log n) per prefix for the 2 searches, so O((n + q log n) · L) in all, with `L ≤ 11`. For `n = q = 10^5` that is about 3.4 · 10^6 string comparisons, against about `10^10` checks for the brute force.

**Space complexity:** O(n · L) for the diary. The searches use only a few variables and 1 short end key.

Interesting observations:

- **A prefix is a range.** "Starts with `p`" is the same as "lies in `[p, p + '{')`" in dictionary order. Many string questions become range questions this way.
- **A sentinel character removes special cases.** `{` is just "bigger than every letter we use". If names could use any character, we would need a character bigger than all of them, or the "last true" on the first `|p|` letters from the Note.
- **No presence check is needed for a count.** An empty block gives `R = L` by itself. Compare this with `register-span-between-names`, where a missing name must give 0 even though the 2 searches stop on real lines.
- **The same 2 searches answer "how many names from `x` to `y`".** Any query about a contiguous range of sorted keys is 2 boundary searches and 1 subtraction.

How we tested it:

- The brute force, checking every name for every prefix, checked every small test.
- Diaries made of the letters `a`, `y` and `z`, with prefixes that end in `z` or are followed by `z`, catch `p + 'z'` and the `z`-means-end idea.
- Prefixes equal to whole names, and repeated names, catch counting only the exact matches.
- Prefixes longer than every name, and prefixes that fall between blocks, check the empty block.
- A diary of 1 name repeated 10^5 times checks the largest answer.
- 10^5 names with 6 · 10^4 prefixes catch the O(n · q) scan.

Common mistakes:

- Ending the block at `p + 'z'`, which drops names with a `z` right after `p`.
- Using the bounds of `p` itself (first `≥ p` and first `> p`), which counts only names equal to `p`.
- Building the end by "adding 1 to the last letter" and getting the `z` case wrong.
- Printing `R - L + 1`, as if `R` were the last index of the block.
- In C, making the end key in a buffer of 11 characters, which overflows for a 10-letter prefix.

Related problems in this chapter: `register-span-between-names` (2 boundary searches on sorted names, there with a presence check), `first-and-last-roll-call` (the block of 1 value in a sorted list) and `admission-cutoff-ties` (blocks of equal values in a list sorted the other way).

Interview follow-ups:

- **What if names are added between prefixes?** A sorted array is slow to insert into. Use a trie with a counter at every node: each insert and each prefix query is O(L).
- **What if the shop wants the first 5 names that start with `p`, in order?** They are `a[L], a[L + 1], ...`, up to 5 of them and stopping at `R`. The same 2 searches give the slice.
- **What if names can have capital letters or digits?** Then `{` is not bigger than every character. Use the "last true" on the first `|p|` characters, or pick a sentinel above the largest character that can occur.
- **What if Sanjay types 1 letter at a time and wants the count after every letter?** Each new letter can only shrink the block, so the next 2 searches can run inside the previous block `[L, R)` instead of the whole diary. The answers stay the same, and the searches get shorter as the prefix grows.
- **What if the question is "names that end with `p`"?** Reverse every name, sort the reversed names once, reverse `p`, and it is a prefix question again.

**Revision card:** names starting with `p` are exactly the names in `[p, p + '{')`; count = first `≥ p + '{'` minus first `≥ p`, 2 "first true" searches with default `n`; O(L · log n) per prefix; not `p + 'z'`, not the bounds of `p` alone.

**When a question about strings asks "which ones start like this", turn the prefix into a range of the sorted list, and let 2 boundary searches and 1 subtraction do the rest.**
