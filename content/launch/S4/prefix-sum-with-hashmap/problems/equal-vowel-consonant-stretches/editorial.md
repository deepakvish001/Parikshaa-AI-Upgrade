## Problem

**Given a line `s` of `n` lowercase letters, count the chunks `s[l..r]` (letters in a row) that have as many vowels as consonants. The vowels are `a`, `e`, `i`, `o`, `u`; every other letter, `y` too, is a consonant.**

```
Input:
7
chutney

Output:
5
```

The smooth chunks are `hu`, `ut`, `utne`, `ne` and `ey`. Each has as many vowels as consonants. Note `ey`: `y` is a consonant here, so it has 1 vowel and 1 consonant. No other chunk of `chutney` is smooth, so the answer is 5.

## Understand The Problem

Let's not jump to code. First let's pin down what we count and how big the count can get.

A **chunk** is a block of letters in a row, `s[l..r]` with `l ≤ r`. A line of `n` letters has `n (n + 1) / 2` chunks: `n` of length 1, `n - 1` of length 2, and so on down to 1 chunk of length `n`. We count the ones that are **smooth**: the number of vowels equals the number of consonants.

The details that decide the output:

- **Every chunk is counted by its place, not by its letters.** In `samosa`, the chunk `sa` appears twice (letters 1 to 2 and letters 5 to 6), and both count.
- **`y` is a consonant.** The statement says so, and the tests check it.
- **A smooth chunk always has even length.** If it has `v` vowels and `v` consonants, its length is `2v`. So a single letter is never smooth, and the shortest smooth chunk has 2 letters.
- **If nothing is smooth, print 0.** For example, a line of only vowels, or only consonants.

The shape of the solution, before we know it:

```
read s -> for every chunk: vowels == consonants? -> count them -> print the count
```

### Questions about the input

- How long is the line? **From 1 to 2 · 10^5 letters.**
- Which letters? **Only `a` to `z`, lowercase.** No spaces inside the line.
- Is `n` given? **Yes, on the first line,** and the string on the second line has exactly `n` letters.

### Questions about the output

- How big can the answer get? **Very big.** On `bababa...` (a consonant, then a vowel, again and again) every chunk of even length is smooth. For `n = 2 · 10^5` that is `n^2 / 4 = 10^10` chunks. A 32-bit `int` stops at about 2.1 · 10^9, so the count needs **`long long` in C++, `long` in Java**.
- Can the answer be 0? **Yes,** when no chunk is smooth.

> **Note:** A count of chunks can be about `n^2 / 4` even when every letter is tiny. When you count pairs or chunks, check the largest count first, not the largest input value. Here a short line of letters gives an answer of 10^10.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** `chutney` → `5`.

**Why this example?** It mixes vowels and consonants unevenly, has smooth chunks inside other smooth chunks (`ut` and `ne` are inside `utne`), and ends with `y`, which must be a consonant.

**Example 2:** `samosa` → `9`.

**Why this example?** The letters alternate, so every even-length chunk is smooth. 3 of the 9 chunks start at the very first letter: `sa`, `samo` and `samosa`. A solution that forgets the empty start counts only 6.

**Example 3:** `rhythm` → `0`.

**Why this example?** There is no vowel at all, so the answer is 0. It also checks that `y` is not treated as a vowel: if it were, `hy` and `yt` would wrongly count, and the answer would be 2.

Let's start from index 0 on Example 1 and check chunks by hand. Mark each vowel `V` and each consonant `C`:

```
letter:  c  h  u  t  n  e  y
kind:    C  C  V  C  C  V  C
```

Chunks starting at `c`: `c` (0 V, 1 C), `ch` (0, 2), `chu` (1, 2), `chut` (1, 3), `chutn` (1, 4), `chutne` (2, 4), `chutney` (2, 5). None is smooth: the consonants lead from the start and never fall back.

Chunks starting at `h`: `h`, `hu` (1, 1) is smooth. `hut` (1, 2), `hutn` (1, 3), `hutne` (2, 3), `hutney` (2, 4). Just 1.

Starting at `u`: `ut` (1, 1) smooth, `utn` (1, 2), `utne` (2, 2) smooth, `utney` (2, 3). That is 2.

Starting at `t`: `tn`, `tne` (1, 2), `tney` (1, 3). None. Starting at `n`: `ne` (1, 1) smooth, `ney` (1, 2). Starting at `e`: `ey` (1, 1) smooth. Starting at `y`: just `y`.

Total `1 + 2 + 1 + 1 = 5`. It works, but we looked at 28 chunks for a 7-letter line.

Observations:

- **There are about `n^2 / 2` chunks.** For `n = 2 · 10^5` that is 2 · 10^10, far too many to check one by one.
- **Turn the letters into numbers.** Let a vowel be +1 and a consonant -1. Then a chunk is smooth exactly when its numbers **add up to 0**. That is the transform this chapter keeps using: 2 kinds of things, +1 and -1, "equal counts" becomes "sum 0".
- **A sum of a chunk is a difference of running sums.** If `bal` after letter `r` equals `bal` before letter `l`, then letters `l` to `r` add up to 0.
- **So we count pairs of equal running sums.** Every pair of prefixes with the same balance is 1 smooth chunk.

### Brute force

The plain way tries every start and walks the end to the right, keeping the balance.

```
total = 0
for l = 0 to n - 1:
    b = 0
    for r = l to n - 1:
        b = b + (1 if s[r] is a vowel else -1)
        if b == 0: total = total + 1
print total
```

This is clearly correct: `b` is vowels minus consonants of `s[l..r]`, and it is 0 exactly when the chunk is smooth.

How slow is it? It checks every chunk once, `n (n + 1) / 2` of them. For `n = 2 · 10^5` that is about **2 · 10^10 steps**, around 20 seconds in fast C++, against a limit of 1 second. On small tests it is a fine checker, and it is our `brute.py`.

### Optimal

Let `bal` be the **running balance**: vowels minus consonants in the letters so far. Before any letter, `bal = 0`. For `chutney`:

```
position:  start  c   h   u   t   n   e   y
bal:         0   -1  -2  -1  -2  -3  -2  -3
```

The chunk from letter `l` to letter `r` has balance "bal after `r`" minus "bal before `l`". It is smooth when those 2 balances are **equal**. So: **every pair of equal balances in this row is exactly 1 smooth chunk.**

Count the pairs in the row above:

- Balance 0 appears once (the start). No pair.
- Balance -1 appears twice (after `c` and after `u`): 1 pair, the chunk `hu`.
- Balance -2 appears 3 times (after `h`, `t` and `e`): 3 pairs, the chunks `ut`, `utne` and `ne`.
- Balance -3 appears twice (after `n` and `y`): 1 pair, the chunk `ey`.

Total `1 + 3 + 1 = 5`. Same answer, and we never listed a chunk.

Now we can do it in one pass. Walk the letters, update `bal`, and keep a hash map `count` from each balance to **how many prefixes so far had it**. At each letter:

1. `bal` changes by +1 or -1.
2. Every earlier prefix with the same balance makes a smooth chunk that ends here. There are `count[bal]` of them, so add `count[bal]` to the answer.
3. Then this prefix joins the map: `count[bal] += 1`.

The map starts as **`{0: 1}`**: the empty prefix, before the first letter, has balance 0. Without it, chunks that start at the first letter have no partner.

Let's walk Example 1 with the map:

- Start: `count = {0: 1}`, `bal = 0`, `total = 0`.
- `c`: `bal = -1`. `count[-1]` is 0, add nothing. Now `count[-1] = 1`.
- `h`: `bal = -2`. Add 0. Now `count[-2] = 1`.
- `u`: `bal = -1`. `count[-1]` is 1: add 1, `total = 1` (the chunk `hu`). Now `count[-1] = 2`.
- `t`: `bal = -2`. `count[-2]` is 1: add 1, `total = 2` (`ut`). Now `count[-2] = 2`.
- `n`: `bal = -3`. Add 0. Now `count[-3] = 1`.
- `e`: `bal = -2`. `count[-2]` is 2: add 2, `total = 4` (`utne` and `ne`). Now `count[-2] = 3`.
- `y`: `bal = -3`. `count[-3]` is 1: add 1, `total = 5` (`ey`). Now `count[-3] = 2`.

We print 5. The same as by hand.

Example 2 shows the start entry at work. `samosa` gives balances `0, -1, 0, -1, 0, -1, 0`. The balance 0 shows up after `a` (letter 2), after `o` (letter 4) and after `a` (letter 6). At letter 2 it pairs with the start: that is `sa`. At letter 4 it pairs with the start and with letter 2: `samo` and `mo`. At letter 6 it pairs with 3 earlier zeros: `samosa`, `mosa` and `sa`. The pairs with the start are exactly the chunks that begin at the first letter.

**Why is it correct?** Every smooth chunk `s[l..r]` corresponds to exactly 1 pair (prefix before `l`, prefix after `r`) with equal balances, and every such pair is a smooth chunk. When the loop is at letter `r`, the map holds every prefix before it, including the empty one, so `count[bal]` is exactly the number of smooth chunks that end at `r`. Adding these over all `r` counts every smooth chunk once.

Now the tempting wrong turns.

The first is the order of the 2 map steps. It feels natural to "record the new prefix, then look it up": `count[bal] += 1` and then `total += count[bal]`. **But this gives the wrong answer!** The current prefix is now in the map, so it pairs with itself. That pair is the empty chunk, from letter `r + 1` to letter `r`, which is not a chunk at all. Each letter adds 1 too many, so the answer is off by exactly `n`: on `chutney` it prints 12 instead of 5. The lesson: **read the map first, then write to it.** The map must hold only the prefixes strictly before the current one.

The second wrong turn is to start the map empty. On `chutney` it still prints 5, because no balance there is 0 except the start. On `samosa` it prints 6 instead of 9: the chunks `sa`, `samo` and `samosa`, which start at the first letter, need the empty prefix as their partner.

The third wrong turn is an `int` answer. The sample answers are tiny, so it passes them. But on a line that alternates consonant and vowel for 2 · 10^5 letters, the answer is 10^10, and an `int` in Java wraps around and prints a strange, possibly negative, number. The map values (how many prefixes have a balance) fit in an `int`, since there are at most `n + 1` prefixes. It is the **sum** of them that overflows.

> **Note:** For "count the chunks with sum `k`", the map counts prefixes and starts with `{0: 1}`. For "the longest chunk with sum `k`", the map stores the first index and starts with `{0: -1}`. Same idea, different value in the map.

**C++: balance as an `int`, the map from balance to count, the answer in `long long`.**

```cpp
unordered_map<int, long long> count;
count[0] = 1;
int bal = 0;
long long total = 0;
for (int i = 0; i < n; i++) {
    char ch = s[i];
    if (ch == 'a' || ch == 'e' || ch == 'i' || ch == 'o' || ch == 'u') bal += 1;
    else bal -= 1;
    auto it = count.find(bal);
    long long c = (it == count.end()) ? 0 : it->second;
    total += c;
    count[bal] = c + 1;
}
cout << total << "\n";
```

The balance is between `-n` and `n`, so it fits in an `int`. Only `total` needs 64 bits.

**Java: the same with `HashMap<Integer, Long>`.**

```java
HashMap<Integer, Long> count = new HashMap<>();
count.put(0, 1L);
int bal = 0;
long total = 0;
for (int i = 0; i < n; i++) {
    char ch = s.charAt(i);
    if (ch == 'a' || ch == 'e' || ch == 'i' || ch == 'o' || ch == 'u') bal += 1;
    else bal -= 1;
    long c = count.getOrDefault(bal, 0L);
    total += c;
    count.put(bal, c + 1);
}
System.out.println(total);
```

`getOrDefault(bal, 0L)` returns 0 for a balance we have not seen. Read the string with `in.next()`; it is 1 token, since it has no spaces.

## Writing The Solution

If the balance row is clear, the code is short. Sanity checks first:

- Is `y` a consonant in your vowel test?
- Does the map start with balance 0 counted once?
- Do you add `count[bal]` to the answer **before** increasing `count[bal]`?
- Is the answer a 64-bit type?
- Do you read the line as 1 token, with exactly `n` letters?

[[code-tabs]]

Python, C++, Java and JavaScript use a hash map as above. The C program uses a plain array instead: the balance is always between `-n` and `n`, so it adds `n` to the balance and uses it as an index into an array of `2n + 1` counters. That is the same idea with a faster "map". JavaScript numbers are exact up to 2^53, so an answer of 10^10 is safe.

## Testing / Reflection

Let's run the code on Example 1 and watch each balance find its earlier partners.

[[visual:smooth-chunks-dry-run]]

The balances are -1, -2, -1, -2, -3, -2, -3. The second -1 finds 1 partner, the second -2 finds 1, the third -2 finds 2, and the second -3 finds 1. The total is 5.

**Time complexity:** O(n) on average. Each letter does a constant amount of work: 1 comparison chain, 1 map lookup, 1 map update. For `n = 2 · 10^5` that is a few hundred thousand operations, against 2 · 10^10 for the brute force.

**Space complexity:** O(n) for the map, which holds at most `n + 1` balances. The C array version uses `2n + 1` counters.

Interesting observations:

- **Equal counts of 2 kinds become sum 0.** +1 for one kind, -1 for the other, and "as many A as B" is "sum is 0".
- **Sum 0 becomes equal prefixes.** A chunk with sum 0 is a pair of equal running balances.
- **Counting chunks is counting pairs.** For each prefix, the number of earlier equal prefixes is the number of chunks that end there.
- **Read, then write.** The map must not contain the current prefix when you read it.
- **The count is big even when the input is small.** About `n^2 / 4` here.

How we tested it:

- The brute force, checking every chunk, checked every small test.
- Lines like `samosa`, where smooth chunks start at the first letter, catch a missing `{0: 1}`.
- Every test catches "store then read", because it adds `n` to the answer.
- Lines with `y` check that `y` is a consonant.
- A line that alternates consonant and vowel for 2 · 10^5 letters gives an answer of 10^10 and catches an `int` answer.
- Lines of only vowels or only consonants check the answer 0.
- Lines of 2 · 10^5 letters make the brute force do about 2 · 10^10 steps.

Common mistakes:

- Increasing `count[bal]` before adding it to the answer.
- Forgetting the start entry `{0: 1}`.
- Keeping the answer in an `int`.
- Counting `y` as a vowel.
- Writing `count[bal]` in C++ to read, which is fine for counting (a missing key becomes 0) but adds keys to the map; `find` is cleaner.
- Trying a sliding window: making a chunk longer can make it smooth, then not, then smooth again, so there is no rule for moving the window.

Related problems in this chapter: `longest-zero-total-stretch` (the same equal-prefix idea, but the farthest pair instead of all pairs), `longest-even-team-line` (the same +1/-1 transform on a line of `B` and `G`, asking for the longest), and `longest-target-stretch-signed` (sum `k` instead of 0).

Interview follow-ups:

- **What if you want the longest smooth chunk instead of the count?** Store the first index of each balance and start with `{0: -1}`, as in `longest-zero-total-stretch`.
- **What if you want chunks with exactly 1 more vowel than consonants?** The chunk sum must be 1, so at each letter add `count[bal - 1]` instead of `count[bal]`.
- **What if there are 3 kinds of letters (say `a`, `b`, `c`) and all 3 counts must be equal?** One number is not enough. Use the pair (count of `a` minus count of `b`, count of `b` minus count of `c`) as the map key.
- **What if you must answer many queries "how many smooth chunks inside `s[x..y]`"?** That is much harder; it needs offline techniques like Mo's algorithm, which come much later.
- **Can you avoid the hash map?** Yes. The balance is between `-n` and `n`, so an array of size `2n + 1` with an offset of `n` works, as in the C solution.

**Revision card:** vowel +1, consonant -1; running balance `bal`; map balance → number of prefixes, starting with `{0: 1}`; at each letter `total += count[bal]`, then `count[bal] += 1`; 64-bit total; O(n).

**When a problem asks for "as many of these as of those", turn one kind into +1 and the other into -1: equal counts become a zero sum, and a zero sum becomes 2 equal running totals that a map can count.**
