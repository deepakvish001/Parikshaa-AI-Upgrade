## Problem

**A strip `s` and a word `p` are given, both in lowercase letters. Count the windows of `s` of length `|p|` whose letters are a rearrangement of `p`, and print the position (from 1) where the first one starts, or `0 -1` if there is none.**

```
Input:
rtaarttar
tar

Output:
3 1
```

The word `tar` has 3 letters, so we look at every block of 3 consecutive letters in the strip. There are 7 of them: `rta`, `taa`, `aar`, `art`, `rtt`, `tta` and `tar`. A block is a jumble of `tar` when it has exactly 1 `t`, 1 `a` and 1 `r`. That is true for `rta` at position 1, `art` at position 4 and `tar` at position 7. So there are 3 windows, and the first one starts at position 1.

## Understand The Problem

Let's not jump to code. First let's be sure what is asked.

Break the statement into parts:

- **A window is `|p|` consecutive letters of `s`.** Write `n = |s|` and `m = |p|`. The windows start at positions 1, 2, ..., `n − m + 1`. Windows overlap: the window at position 1 and the window at position 2 share `m − 1` letters.
- **A jumble means the same letters, the same number of times.** The order does not matter. `art` is a jumble of `tar`. `taa` is not: it has 2 `a`s and no `r`.
- **We count windows, not different words.** If the same jumble appears at 3 positions, that is 3 windows.
- **We also print the first start.** Positions are counted from 1.
- **If there is no window at all, print `0 -1`.** That includes the case `m > n`, when there is no window of length `m`.

So 2 words are jumbles of each other exactly when **every letter appears the same number of times in both**. This is the key fact. It turns a question about order into a question about counts.

The shape of the solution, before we know it:

```
count the letters of p -> slide a window of length m along s, keeping its letter counts -> each time the counts are equal, count the window -> print count and first start
```

> **Note:** "Jumble", "rearrangement" and "anagram" all mean the same thing here: the 2 words have the same letter counts. Whenever a problem says "in any order", think of counts. Counting letters is what a hash map, or for 26 letters a small array, does best.

### Questions about the input

- How long are the strings? **Each from 1 to 2 · 10^5.** If `m` is about `n / 2`, there are about 10^5 windows of about 10^5 letters each. Looking at every letter of every window is about 10^10 steps. That is too slow. We need something close to O(n + m).
- Which letters? **Only `a` to `z`.** So there are only 26 possible letters, and the letter counts of a window fit in an array of 26 numbers.
- Can `p` be longer than `s`? **Yes.** Then there is no window, and the answer is `0 -1`.
- How big can the count get? At most `n − m + 1`, so at most 2 · 10^5. It fits in an `int`, but we keep it in a 64-bit variable out of habit.

### Questions about the output

- What do we print? **2 numbers**: the count and the first start, or `0 -1`.
- Is it unique? **Yes.** The count is 1 number, and the first start is fixed.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's look at small cases by hand first.

**Example 1:** `s = rtaarttar`, `p = tar` → `3 1`.

**Why this example?** The 3 matching windows are spread out: at the start, in the middle and at the end. Between them, the windows `taa`, `aar`, `rtt` and `tta` have the right letters in the wrong amounts. A method that only checks "does the window use the letters of `p`?" would count them too. Counts are what matter.

**Example 2:** `s = adbcda`, `p = bc` → `1 3`.

**Why this example?** It shows a tempting shortcut that fails. The windows `ad` and `da` have the same **sum** of letter codes as `bc`: `a + d = 97 + 100 = 197` and `b + c = 98 + 99 = 197`. A method that compares sums thinks they match. But `ad` is not a jumble of `bc`. Only the window at position 3 is.

**Example 3:** `s = ab`, `p = abc` → `0 -1`.

**Why this example?** The word is longer than the strip. There are no windows at all. The program must print `0 -1` and must not crash by reading past the end of `s`.

### Brute force

The direct way: for every start, count the letters of the window from scratch and compare the 26 counts with the counts of `p`.

```
need = letter counts of p
count = 0, first = -1
for start in 1 .. n - m + 1:
    have = letter counts of s[start .. start + m - 1]
    if have == need:
        count += 1
        if first == -1: first = start
print count, first
```

Why is it correct? It looks at every window exactly once, and 2 words are jumbles exactly when their counts are equal. So it counts exactly the right windows, and the first one it finds has the smallest start.

How fast is it? Counting a window takes `m` steps, and there are `n − m + 1` windows. That is `(n − m + 1) · m`, which is largest when `m` is about `n / 2`: about 10^5 · 10^5 = 10^10 steps for `n = 2 · 10^5`. Far too slow. Another brute force sorts each window and compares it with the sorted word. That is even slower: `m log m` per window. We keep the counting brute force to check small tests.

### Optimal

**Step 1: an array of 26 counts is a map.** In this chapter we use hash maps from a key to a count. Here the keys are letters, and there are only 26 of them. So we can use an array `have[26]`, where `have[0]` is the count of `a`, `have[1]` the count of `b`, and so on. The letter `ch` goes to index `ch − 'a'`. This array is a **perfect hash map**: every key has its own slot, there are no collisions, and every lookup is 1 step. A `unordered_map<char, int>` would also work, but it is slower and needs more care, as we will see.

**Step 2: slide the window.** 2 neighbouring windows are almost the same. The window from position `l + 1` to `l + m` is the window from `l` to `l + m − 1`, minus the letter `s[l]` on the left, plus the letter `s[l + m]` on the right. So we do not count each window from scratch. We keep `have` for the current window and update it with 2 changes per step: 1 letter comes in, 1 letter goes out.

Let `r` be the index (from 0) of the letter that comes in. Then:

- The window after adding `s[r]` should be `s[r − m + 1 .. r]`, which has length `m`.
- So the letter that must go out is `s[r − m]`, and only when `r ≥ m`. For `r < m` the window is still filling up.
- We can check the window when `r ≥ m − 1`, that is, when it has `m` letters.
- The window ends at index `r` and starts at index `r − m + 1`, which is position `r − m + 2` when we count from 1.

**Step 3: compare in O(1) with a counter.** After each slide we must ask: "is `have` equal to `need`?" Comparing 2 arrays of 26 numbers takes 26 steps. That is fine here: 26 · 2 · 10^5 is about 5 · 10^6 steps. But there is a neat way to make it 1 step, and it is worth learning, because with a big alphabet the 26 becomes thousands.

Keep a counter `match` = the number of letters `x` (out of 26) with `have[x] == need[x]`. The window is a jumble exactly when `match == 26`. When 1 count changes, only that letter's status can change. So:

```
change(x, delta):
    if have[x] == need[x]: match -= 1   # x was right; after the change it may not be
    have[x] += delta
    if have[x] == need[x]: match += 1   # x is right now
```

Before the change, if `x` was right, we take it out of `match`. After the change, if `x` is right, we put it back. In every case `match` ends up correct for `x`, and no other letter changed. At the start, `have` is all zeros, so `match` is the number of letters that do not appear in `p` at all.

Putting it together:

```
need = letter counts of p, have = 26 zeros
match = number of letters x with need[x] == 0
count = 0, first = -1
for r in 0 .. n-1:
    change(s[r], +1)
    if r >= m: change(s[r - m], -1)
    if r >= m - 1 and match == 26:
        count += 1
        if first == -1: first = r - m + 2
print count, first
```

Let's run it on Example 1, `s = rtaarttar`, `p = tar`. `need` has `t = 1`, `a = 1`, `r = 1`, and 0 for the other 23 letters. So at the start `match = 23`.

- `r = 0`, in `r`: `have[r]` goes 0 → 1, now right. `match = 24`. Window not full.
- `r = 1`, in `t`: right. `match = 25`. Window not full.
- `r = 2`, in `a`: right. `match = 26`. The window `rta` is full and `match == 26`: count 1, and `first = r − m + 2 = 2 − 3 + 2 = 1`.
- `r = 3`, in `a`: `have[a]` goes 1 → 2, no longer right. `match = 25`. Out `s[0] = r`: `have[r]` goes 1 → 0, no longer right. `match = 24`. Window `taa`: no.
- `r = 4`, in `r`: `have[r]` 0 → 1, right. `match = 25`. Out `s[1] = t`: `have[t]` 1 → 0, wrong. `match = 24`. Window `aar`: no.
- `r = 5`, in `t`: right. `match = 25`. Out `s[2] = a`: `have[a]` 2 → 1, right again. `match = 26`. Window `art`: yes, count 2.
- `r = 6`, in `t`: `have[t]` 1 → 2, wrong. `match = 25`. Out `s[3] = a`: `have[a]` 1 → 0, wrong. `match = 24`. Window `rtt`: no.
- `r = 7`, in `a`: right. `match = 25`. Out `s[4] = r`: wrong. `match = 24`. Window `tta`: no.
- `r = 8`, in `r`: right. `match = 25`. Out `s[5] = t`: `have[t]` 2 → 1, right. `match = 26`. Window `tar`: yes, count 3.

We print `3 1`. Correct.

Now Example 2, `s = adbcda`, `p = bc`, to see why counts are safe where sums are not. `need` has `b = 1` and `c = 1`, so `match` starts at 24. The first window `ad` brings in `a` and `d`. Both had `need = 0` and were right; now both have the count 1 and are wrong. `match` drops to 22, far from 26. The counts see that `ad` has the wrong letters, even though its sum is the same as for `bc`. The window `db` makes `a` and `b` right, but `d` is still extra and `c` is missing: `match = 24`, no. The window `bc` has every count right: `match = 26`, count 1 at position 3. The windows `cd` and `da` miss `b` again. We print `1 3`.

**Why is it correct?** We prove an invariant: after the updates for index `r`, `have` holds the letter counts of the window `s[max(0, r − m + 1) .. r]`, and `match` is the number of letters `x` with `have[x] == need[x]`.

- Before the loop, the window is empty, `have` is all zeros, and `match` counts the letters with `need[x] = 0`. True.
- At step `r`, we add `s[r]`. If `r ≥ m`, we remove `s[r − m]`, which is exactly the letter that was at the left end of the window `s[r − m .. r − 1]` before. So `have` becomes the counts of `s[r − m + 1 .. r]`. Each change keeps `match` right, as shown above.

When `r ≥ m − 1`, the window has exactly `m` letters. It is a jumble of `p` exactly when `have == need`, which is exactly when all 26 letters are right, which is `match == 26`. So the loop counts every jumble window exactly once, at the moment its last letter comes in. The windows are met in order of their start, so the first one found has the smallest start.

If `m > n`, then `r ≥ m − 1` is never true, nothing is counted, and we print `0 -1` with no special case.

> **Note:** Remove the letter at `r − m`, not at `r − m + 1`. After the addition the window should be `s[r − m + 1 .. r]`, so the letter just outside it, `s[r − m]`, is the one to remove. Writing 1 small example by hand, like `m = 3` and `r = 3`, settles this kind of question in a minute.

**How fast is it?** Counting `p` takes `m` steps. The loop takes `n` steps, each with at most 2 changes of O(1). So the time is O(n + m), about 4 · 10^5 steps for the largest test. The space is 2 arrays of 26 numbers, O(1).

**C++: `array<int, 26>`.**

```cpp
array<int, 26> need{}, have{};
for (char ch : p) need[ch - 'a']++;
int c = s[r] - 'a';
if (have[c] == need[c]) match--;
have[c]++;
if (have[c] == need[c]) match++;
```

`array<int, 26>` with `{}` starts at all zeros. A `std::array` can also be compared with `==`, so `have == need` would be the simple 26-step check. The counter replaces it with 1 comparison. Reading with `cin >> s >> p` into `std::string` is fast enough after `ios::sync_with_stdio(false)`.

**Java: `int[26]`.**

```java
int[] need = new int[26], have = new int[26];
for (int i = 0; i < m; i++) need[p.charAt(i) - 'a']++;
int c = s.charAt(r) - 'a';
if (have[c] == need[c]) match--;
have[c]++;
if (have[c] == need[c]) match++;
```

New `int` arrays in Java start at 0. `Arrays.equals(have, need)` would be the 26-step check. We read the 2 lines with `BufferedReader.readLine()`, which handles 2 · 10^5 letters easily.

**What if you use a real map?** With `unordered_map<char, int>` in C++ or `HashMap<Character, Integer>` in Java, the counter method works the same way: read with `count`/`find` or `getOrDefault`, never with `m[key]` when you only want to look. But if you compare 2 whole maps with `==` or `equals`, there is a trap. When a letter leaves the window, its count can drop to 0. The map then holds the key with value 0, while `need` does not have that key at all. The maps look different even though the counts are the same. So with whole-map comparison you must erase a key when its count reaches 0. The array has no such problem: a missing letter is just a 0 in its slot. In Java, every `Character` key and `Integer` count is boxed, which is slower than an `int[26]`, though fine for 2 · 10^5 steps.

**Python and JavaScript.** Python reads the strings as bytes, so `s[r]` is already a number and `s[r] − 97` is the index. JavaScript uses `charCodeAt`. Both use plain lists of 26 counts.

**C.** The same 26 counts and counter in plain arrays, with the strings in fixed buffers of 200005 characters.

### The tempting wrong turns

**Wrong turn 1: forget to remove the letter that leaves.** It is easy to write the adding part and forget the removing part:

```java
have[s.charAt(r) - 'a']++;
if (r >= m - 1 && Arrays.equals(have, need)) count++;
```

**But this gives the wrong answer!** After the first window, `have` keeps growing. It holds the counts of the whole prefix `s[0 .. r]`, not of the window. On Example 1 the first window `rta` matches, but from then on `have` has more than `m` letters and never equals `need` again. The program prints `1 1` instead of `3 1`.

**Wrong turn 2: remove 1 step too late.** Another small slip: writing `if (r > m)` instead of `if (r >= m)` for the removal. At `r = m` nothing is removed, so the window holds `m + 1` letters, and it stays 1 letter too long for the rest of the walk. Only the very first window, checked at `r = m − 1`, can ever match. On Example 1 it prints `1 1`. On Example 2 it prints `0 -1`, because there the first window `ad` does not match.

**Wrong turn 3: compare a weak "hash" such as the letter sum.** A tempting shortcut is to keep 1 number per window, the sum of its letter codes, and compare it with the sum for `p`. It is O(1) per step and very short. It is also wrong. On Example 2, `ad`, `bc` and `da` all have the sum 197, so it prints `3 1` instead of `1 3`. A sum is a **hash** of the window: a number that is equal for equal multisets of letters. But different multisets can have the same hash. That is a collision, and here collisions are easy to hit. A product, an XOR, or a sum of squares all have collisions too. The 26 counts are the full information, and comparing them is exact. Later chapters show hashes with very few collisions, and how to handle the ones that remain.

**Wrong turn 4: sort every window.** Sorting gives an exact check: 2 words are jumbles when their sorted forms are equal. But sorting each window costs `m log m`, and there are `n − m + 1` windows. For `n = 2 · 10^5` and `m = 10^5`, that is about 10^5 · 10^5 · 17 steps. It gives TLE.

> **Note:** A fixed-size window has 2 bookkeeping rules: add on the right every step, and remove on the left once the window is full. Write the 2 conditions, `r >= m` for removing and `r >= m - 1` for checking, and test them on a tiny example before you trust them.

## Writing The Solution

The plan is clear, so the code is short. Sanity checks first:

- Are `need` and `have` 26 counts, starting at 0?
- Does `match` start as the number of letters with `need[x] == 0`?
- Does each change do "if right, `match −= 1`; change; if right, `match += 1`"?
- Is the letter removed `s[r − m]`, only when `r ≥ m`?
- Is a window checked only when `r ≥ m − 1`?
- Is the start printed as `r − m + 2`, counting from 1?
- Does `m > n` give `0 -1` with no reading past the end?

[[code-tabs]]

The C++ and Java code match line by line: count `p`, set `match`, then 1 loop that adds the new letter, removes the old one when the window is full, and counts a match. C++ uses `array<int, 26>` and Java `int[26]`. Python reads bytes, JavaScript uses `charCodeAt`, and C uses plain arrays.

> **Note:** An array of 26 is the best map when the keys are a small known range, like lowercase letters or digits. When the keys are big or unknown, like ids up to 10^9 or any Unicode text, use `unordered_map` or `HashMap`.

## Testing / Reflection

Let's run the code on `s = cbabca`, `p = abc`. Watch the counts change by 1 letter at a time, and `match` reach 26 three times.

[[visual:jumble-dry-run]]

The first 3 letters fill the window `cba`, and `match` reaches 26: count 1, at position 1. Then `a` comes in and `c` goes out: `bab` has 2 `b`s, no. Then `c` comes in and `b` goes out: `abc`, yes, count 2. Then `a` comes in and `a` goes out: `bca`, yes, count 3. We print `3 1`.

**Time complexity:** O(n + m). Counting `p` is `m` steps, and the walk is `n` steps with at most 2 O(1) changes each. For the largest test that is about 4 · 10^5 steps. The brute force needs up to about 10^10.

**Space complexity:** O(1): 2 arrays of 26 counts and a few numbers.

Interesting observations:

- **Order problems become count problems.** "Same letters in any order" is a statement about counts. Once you count, the order disappears.
- **A small array is a perfect map.** For 26 keys there is no need to hash: the letter itself is the index.
- **Slide, don't recount.** Neighbouring windows differ by 2 letters, so 2 updates replace `m` steps of work.
- **Track a summary, not the whole state.** The counter `match` turns a 26-step comparison into 1 step. The same trick works for any alphabet size.
- **A hash can lie.** Equal sums do not mean equal letters. Compare the real counts, or understand exactly how often your hash can collide.

How we tested it:

- The brute force, which counts each window from scratch with a `Counter`, checked every small test.
- Small strips over 2, 3 or 4 letters have many windows that are almost jumbles, with 1 count off. They catch wrong updates of `match`.
- "Sumtrap" tests have the word `bbb...b` and strips made of `a`, `b` and `c` in blocks like `ac`, `ca` and `bb`. Many windows have the same letter sum as the word but are not jumbles. They catch the letter-sum method.
- Strips of 1 repeated letter and strips that repeat the word make every window match. They catch the code that forgets to remove a letter, and the code whose window is 1 letter too long, because those only count the first window.
- Planted tests with `m = 10^5` and `n = 2 · 10^5`, and tests with `m = 1000` that repeat the word, make sorting every window far too slow. They catch it with TLE.
- Tests where `p` is longer than `s`, where `p` is the whole of `s`, and where `m = 1`, check the edges of the window rules.

Common mistakes:

- Forgetting to remove the letter that leaves the window.
- Removing `s[r − m + 1]` or removing only when `r > m`.
- Checking the window before it is full.
- Printing the start from 0, or printing the last start instead of the first.
- Comparing sums, products or XORs of letters instead of counts.
- Comparing whole maps without erasing keys whose count dropped to 0.
- Crashing when `p` is longer than `s`.

Related problems in this chapter: `anagram-groups-count` (group words by their letter counts, the same "jumble means equal counts" idea) and `distinct-in-windows` (a fixed-size window with a count map, the same add-and-remove bookkeeping).

Interview follow-ups:

- **What if the text can have any characters, not just `a` to `z`?** Use an array of 256 counts for bytes, or `unordered_map` or `HashMap` for a bigger alphabet. The counter method stays the same. With an array of size `A`, the window matches when `match` reaches `A` instead of 26.
- **What if you must print every start, not just the first?** Collect `r − m + 2` in a list each time `match` reaches 26, and print the list at the end, in 1 output string.
- **What if a window may differ from a jumble in at most `k` letters?** Keep the sum of `|have[x] − need[x]|` over all letters instead of `match`. It changes by 1 per update, and the window is close enough when the sum is at most `2k`.
- **What if there are many words to look for, all of the same length?** Turn each word's 26 counts into a key, for example a string or a tuple, and put them in a hash set. Then turn each window's counts into the same kind of key and look it up in the set. Building a key costs 26 steps per window, which is fine.
- **What if someone builds the input to break a hash?** That is the anti-hash topic of a later chapter. Here the array of 26 counts has no hash and no collisions at all.

**Revision card:** 2 words are jumbles when their letter counts are equal; keep `have[26]` for a window of length `m`; each step add `s[r]`, and when `r ≥ m` remove `s[r − m]`; keep `match` = letters with the right count, updated as "if right, −1; change; if right, +1"; count when `r ≥ m − 1` and `match == 26`; start = `r − m + 2`; O(n + m).

**Turn "any order" into counts, slide the window with 1 letter in and 1 letter out, and let a counter tell you when all 26 counts agree.**
