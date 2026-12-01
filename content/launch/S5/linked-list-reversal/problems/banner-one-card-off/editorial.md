## Problem

**A banner is a chain of letter cards: `h` hangs first and `next[i]` hangs after card `i` (`0` = none). Can the banner read the same both ways after taking off at most one card? Answer with `O(1)` extra memory and leave the links as you found them.**

```text
Input                 Output
3                     YES
5 4                   YES
aanny                 NO
3 5 0 2 1
6 6
aamdam
4 5 0 2 3 1
6 2
hmtiai
5 6 1 0 4 3
```

The letters line lists the letter of card `1`, card `2`, and so on, not the banner order. Following the chains, the three banners read `nayan`, `madaam` and `mithai`. The first already reads the same both ways. The second becomes `madam` when one middle `a` comes off. The third cannot be fixed: its ends `m` and `i` differ, and neither `ithai` nor `mitha` reads the same both ways.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** This problem has two parts that are each easy and together are not. "Is a linked list a palindrome with `O(1)` memory?" you met in the fast-and-slow chapter. "Can a string become a palindrome by deleting one character?" is a classic two-pointer question on arrays. Here you get both at once, on a chain, and you must leave the chain unchanged.

Let's break the statement into its **key parts**:

- The banner is a **chain of links** from `h`. The letters line is indexed by card number, not by position.
- "Reads the same both ways" means: the card at position `p` from the left has the same letter as the card at position `p` from the right, for every `p`.
- We may take off **at most one** card. Zero is allowed.
- The answer is only `YES` or `NO`. We do not need to say which card.
- **`O(1)` extra memory**: no copy of the letters. We may reverse parts of the chain while checking, but every link must be back in place when we return.

Before any logic, let's write the shape of the function we will fill in:

```cpp
bool canFixWithOne(vector<int>& nxt, const string& ch, int n, int head) {
    // find the first pair, from the outside in, whose letters differ
    // if there is none: true
    // otherwise try leaving out the left card of that pair, then the right card
    // every check reverses half of a window, compares, and reverses it back
}
```

What goes in: the links, the letters, the size and the first card. What comes out: `true` or `false`. The links may change during the call but must end exactly as they started.

### Questions about the input

- Can a banner have one card? **Yes.** It always reads the same both ways.
- Two cards? **Yes.** Always `YES`: take one off and one card is left.
- Can the banner already read the same both ways? **Yes.** Then it is `YES` with nothing taken off.
- Which letters? **Lowercase `a` to `z`.**
- How big? **Up to `10^5` cards in total, in up to `10^4` banners.**

### Questions about the output

- What do we print? **`YES` or `NO`**, one line per banner.
- Do we name the card? **No.**
- Can two outputs be right? **No.**

> **Note:** "Leave the links as you found them" is not checked by the output here, but it is part of the task, and it is what an interviewer listens for. A check that breaks the list it checks is a bug in any real program, because the caller still uses that list.

### Choosing what to store

The input is an **array pool**: card `i` is node `i`, `nxt[i]` is its arrow, `ch[i]` is its letter, and `0` is `null`. We will write three small functions:

- `reverseRun(start, k)`: reverse the `k` cards that begin at `start`, join the old `start` to the card after them, and return the new first card. This is the "reverse the first `k`" loop from earlier chapters.
- `firstMismatch(start, length)`: look at the window of `length` cards from `start`, and return the first offset `t` whose letter differs from the letter at offset `length − 1 − t`, or `−1` if the window reads the same both ways. It reverses the back half, compares, and restores.
- `canFixWithOne`: one full check, then at most two window checks.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
cbbcc   ->  YES   (take off the last c: cbbc)
```

**Why this example?** Compare from the outside in: `c` with `c` is fine, then `b` with `c` differs. The two suspects are that `b` (left) and that `c` (right). Taking off the `b` leaves `cbcc`, which fails. Taking off the `c` leaves `cbbc`, which works. So we must try **both** sides. A greedy rule that always drops the left card says `NO` here.

```text
tabbit  ->  NO
```

**Why this example?** Only one pair differs, `a` with `i`, and the pair `b` with `b` matches. It looks like "one bad pair, one card off". But taking off a card shifts all the cards after it, so the pairs change: `tbbit` and `tabbt` both fail. Counting bad pairs is not the same as fixing them.

```text
madaam  ->  YES   (take off one middle a: madam)
```

**Why this example?** The first mismatch is deep inside, at offset 2 (`d` against `a`). The outer pairs already match, and they stay matched whatever we take off between them. We will use the first sample for the hand run.

Some observations:

- The pairs **before** the first mismatch already match. Only what happens from the first mismatched pair inward is in question.
- At the first mismatched pair `(t, n − 1 − t)`, one of these two cards must come off. If we took off a card strictly between them, the pair would still be there, still different.
- Taking off a card **outside** them (in the matched outer part) can work, but only in a case where it gives the same banner as taking off card `t` or card `n − 1 − t`. We prove that below. So two checks are enough.

### Brute force

**Idea 1: try every card.** Read the letters in banner order into a string `s`. Check whether `s` reads the same both ways. If not, for every position `k`, check whether `s` without position `k` reads the same both ways.

```python
ok = s == s[::-1] or any((s[:k] + s[k + 1:]) == (s[:k] + s[k + 1:])[::-1] for k in range(n))
```

It is correct, and it is our **checker**. But there are `n` choices of `k`, and each check can walk `n` letters: `O(n^2)`. On a banner like `a…a b c d a…a` with `10^5` cards, every check runs all the way to the middle before it fails, and the answer is `NO`, so all `10^5` checks run: about `5 · 10^9` steps. Even in C++ that is several seconds. It also copies the letters, which the statement forbids.

**Idea 2: copy, then two pointers.** Copy the letters into a string `s`, and move `i` from the left and `j` from the right while `s[i] = s[j]`. At the first mismatch, check `s[i + 1 … j]` and `s[i … j − 1]`. That is `O(n)` time, and it is the right idea. But it uses `O(n)` extra memory for the copy. On a chain we cannot walk `j` backwards, so the copy is how arrays cheat. We want the same idea without the copy.

**Idea 3: recursion instead of a copy.** There is a well-known trick for walking a chain backwards: recurse to the last card, and on the way back out of the calls, compare each card with a "front" pointer that moves forward one step per return. It needs no copy of the letters, so it looks like `O(1)` memory. It is not. Every card is one stack frame, so the call stack holds `n` frames: `O(n)` memory, hidden. With `10^5` cards that is deeper than many judges allow for C++ and far deeper than Java's default. The statement's `O(1)` rule rules it out, and the stack limit would rule it out anyway.

Here is a complexity check. Can we do better?

- Every letter may matter, so we must read every card at least once: `O(n)` time is the least.
- Walking a singly linked chain backwards is impossible, but we already know a fix from the earlier chapter: **reverse the back half**, then walk both halves forwards together. That costs `O(n)` time and `O(1)` memory. Reversing again restores the chain.

So the plan is Idea 2's logic, with the back-half reversal in place of the copy.

### Optimal

**Step 1: compare a window with itself backwards.** Take a window of `length` cards starting at `start`. Let `half = length / 2` (rounded down). The back half is the last `half` cards of the window; the front part is the rest (one card longer when `length` is odd, and the middle card needs no partner).

1. Walk `pre` to the last card of the front part: `length − half − 1` steps from `start`.
2. `back = reverseRun(nxt[pre], half)`. Now `back` is the window's last card, and from it the arrows run towards the middle. The old first card of the back half was joined to the card after the window, so nothing outside the window is lost. And `nxt[pre]` still points at that old first card, because `reverseRun` never touched `pre`.
3. Walk `p` from `start` and `q` from `back` together for `half` steps. The first step where `ch[p] ≠ ch[q]` gives the offset `t`.
4. `reverseRun(back, half)` reverses the back half again. Its first card is the old first card, which `nxt[pre]` already points to, and its last card is joined to the card after the window. The window is exactly as before.

```python
def first_mismatch(nxt, ch, start, length):
    half = length // 2
    if half == 0:
        return -1
    pre = start
    for _ in range(length - half - 1):
        pre = nxt[pre]
    back = reverse_run(nxt, nxt[pre], half)
    res = -1
    p, q = start, back
    for t in range(half):
        if ch[p] != ch[q]:
            res = t
            break
        p = nxt[p]
        q = nxt[q]
    reverse_run(nxt, back, half)
    return res
```

Notice the `break` and then the restore **after** the loop. A version that returns from inside the loop would skip the restore. That is the single most important line in this function.

**Step 2: the whole answer.**

1. `t = firstMismatch(head, n)`. If `t = −1`, the banner already reads the same both ways: `YES`.
2. Walk to `nodeT`, the card at offset `t`. Let `m = n − 2t − 1`.
3. Left card off: the window from `nxt[nodeT]` (offset `t + 1`) of `m` cards, up to offset `n − 1 − t`.
4. Right card off: the window from `nodeT` (offset `t`) of `m` cards, up to offset `n − 2 − t`.
5. `YES` if either window has no mismatch.

Why do the windows not include the outer cards? Because the outer `t` pairs already match, and they stay paired the same way whichever of the two suspects comes off. Only the inside must be checked.

**Why two checks are enough.** Let `t` be the first mismatched pair, so `s[i] = s[n − 1 − i]` for every `i < t`, and `s[t] ≠ s[n − 1 − t]`.

- If we take off a card at position `k` with `t < k < n − 1 − t`, positions `t` and `n − 1 − t` still face each other in the new banner, and they still differ. So that never works.
- If we take off a card at position `k < t` and the result reads the same both ways, then for each `i` from `k` to `t − 1`, the new banner pairs `s[i + 1]` with `s[n − 1 − i]`, so `s[i + 1] = s[n − 1 − i]`. And `s[i] = s[n − 1 − i]` because those outer pairs matched. So `s[i] = s[i + 1]` for all those `i`: the cards from `k` to `t` all carry the same letter. Taking off card `k` or card `t` then leaves the **same** banner. So if `k` works, `t` works.
- The same argument, mirrored, covers `k > n − 1 − t`.

So if any single card works, card `t` or card `n − 1 − t` works. Checking those two windows is complete.

Let's run sample 1 by hand. The second banner is `madaam`. Its chain is `6 → 1 → 4 → 2 → 5 → 3`, with letters `m a d a a m`.

`firstMismatch(6, 6)`: `half = 3`, and `pre` walks `6 − 3 − 1 = 2` steps: `6 → 1 → 4`. So `pre = 4` (the `d`). The back half starts at `nxt[4] = 2` and is `2 → 5 → 3` (`a a m`). After `reverseRun`, it is `3 → 5 → 2`, and `back = 3`.

```text
step  p (front)  q (back)   letters   same?
0     6          3          m  m      yes
1     1          5          a  a      yes
2     4          2          d  a      no  -> t = 2
```

Then `reverseRun(3, 3)` turns the back half again: `2 → 5 → 3`, with `3` joined to `0`, and `nxt[4]` still `2`. The chain is back.

Now `t = 2`. `nodeT` is 2 steps from 6: card 4. `m = 6 − 4 − 1 = 1`. Both windows have one card, and a one-card window always reads the same both ways, so `okLeft = okRight = true`. `YES`.

The third banner is `mithai`, chain `2 → 6 → 3 → 1 → 5 → 4`. The full check meets `m` against `i` at once: `t = 0`. So `nodeT = 2`, and `m = 6 − 0 − 1 = 5`.

- Left card off: the window `ithai` from card 6. `half = 2`; compare `i` with `i` (same), `t` with `a` (different). Not a palindrome.
- Right card off: the window `mitha` from card 2. Compare `m` with `a`: different at once.

Both fail: `NO`. The first banner, `nayan`, has no mismatch in the full check, so it is `YES` after one call.

Now `cbbcc` from sample 2, the case that needs the right side. The full check gives `t = 1` (`b` against `c`). `m = 5 − 2 − 1 = 2`. Left card off: the window `bc` (offsets 2 and 3): different, so no. Right card off: the window `bb` (offsets 1 and 2): same, so yes. `YES`, and only because we tried both.

And `tabbit` from sample 2, the case that fools the pair count. The full check meets `t` against `t` (same), then `a` against `i` (different): `t = 1`, and `m = 6 − 2 − 1 = 3`. Left card off: the window `bbi`, where `b` meets `i`: no. Right card off: the window `abb`, where `a` meets `b`: no. `NO`. The pair `b` with `b` in the middle matched in the full check, but after either removal the middle cards move, and they no longer face each other.

> **Note:** Every call of `firstMismatch` restores its window before it returns. That is why the second and third calls can trust the chain. If the first call left the back half reversed, the second call would walk into reversed arrows and compare the wrong cards.

Now some wrong turns worth seeing.

**Wrong turn 1: drop only the left card.** At the first mismatch, a learner tries leaving out the left card and stops there. It passes `madaam` and `mithai`. It fails `cbbcc`, where only the right card works. **Lesson: a mismatched pair has two suspects. Unless you can prove one is enough, try both.**

**Wrong turn 2: count bad pairs.** A learner compares all pairs `(i, n − 1 − i)` and says `YES` when at most one differs. On `tabbit` exactly one pair differs, yet no single card fixes it: `NO`. On `axbcba` two pairs differ, yet taking off `x` gives `abcba`: `YES`. The count fails both ways, because taking off a card **shifts** every later card and changes all the pairs inside. **Lesson: when a removal shifts positions, reason about the new sequence, not the old pairs.**

**Wrong turn 3: forget to restore.** The learner reverses the back half, compares, and returns. The answer of the first check is right. But the chain is now broken in the middle, and the window checks that follow walk into reversed links. On `axbcba` it says `NO`. Even when the answer happens to be right, the caller gets back a damaged list. **Lesson: if you borrow a structure, give it back as you found it, on every path out of the function, including the early ones.**

**Wrong turn 4: try every card.** Idea 1 in C++, with the letters copied into a string. It is correct, but `O(n^2)`. On our test with `10^5` cards shaped `a…a b c d a…a`, every one of the `10^5` checks runs to the middle: **TLE**. **Lesson: when a brute force tries `n` options and checks each in `O(n)`, look for a reason why only a few options matter. Here the first mismatch leaves exactly two.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does `reverseRun` join its old first card to the card after the run? Yes.
- Does `firstMismatch` walk `pre` exactly `length − half − 1` steps? Yes.
- Does it restore on every path, including when a mismatch is found? Yes: `break`, then restore, then return.
- Does a window of one card (`half = 0`) return `−1` at once? Yes.
- Is `m = n − 2t − 1`, and do the two windows start at `nxt[nodeT]` and `nodeT`? Yes.
- Do we answer `YES` when the full check finds no mismatch? Yes.
- Is the letters string indexed by card number, with a dummy character at index `0`? Yes.

[[code-tabs]]

The three functions are short. The care went into the restore and into the proof that two windows are enough.

## Testing / Reflection

Let's watch the code on the first sample. Each banner shows the full check; the two banners with a mismatch then show the left window and the right window.

[[visual:banner-dry-run]]

### What is the time complexity?

`reverseRun` on `k` cards is `O(k)`. One `firstMismatch` on a window of `length` cards walks about `length / 2` cards to `pre`, reverses `length / 2` cards, compares up to `length / 2` pairs, and reverses them back: `O(length)`. We call it at most three times, on windows of at most `n` cards, and walk at most `t` steps to `nodeT`. So the time complexity is `O(n)` per banner, and `O(sum of n)`, at most `10^5`, for the whole input. The brute force was `O(n^2)`, about `5 · 10^9` on one long banner.

### What is the space complexity?

A fixed number of names: `O(1)` extra space. No copy of the letters, no stack, no recursion. The copy-and-two-pointers idea used `O(n)` for the copy.

### Interesting observations

- The middle card of an odd window never needs a partner. That is why the front part takes the extra card and only `length / 2` cards are reversed.
- Restoring is the same function as reversing. Reversal is its own undo, and that is what makes "reverse, use, reverse back" safe.
- In the proof, the cards from `k` to `t` all had the same letter. That is exactly the situation in `madaam`: both middle `a` cards give `madam`. Two different removals, one result.
- Why reverse the back half and not the front half? Either can work, but reversing the front half would move the window's first card to the middle for a while, and the card before the window would have to be patched as well. Reversing the back half keeps `start` and `pre` fixed, so the restore needs no extra stitch.
- The letters are never written. Only arrows change, and only for a moment, so the check is safe even if other code holds pointers to particular cards, as long as it does not walk the chain during the check.
- Only the first mismatch matters. After it, the two windows decide everything, so the full check can stop at the first difference.
- The two windows overlap almost completely: they differ only in their first and last card. A smarter check could share work between them, but `O(n)` is already the best possible.
- If the statement allowed taking off **two** cards, the same idea would branch again inside each window, and the number of windows would grow. With at most `k` cards off, the windows grow like `2^k`.

### Common mistakes

- Trying only the left card, or only the right card, at the first mismatch.
- Counting mismatched pairs instead of checking the new banner.
- Returning from inside the compare loop and skipping the restore.
- Reversing `length / 2` cards but walking `pre` the wrong number of steps on odd windows, so the middle card is compared with itself or skipped.
- Using `ch` in input order instead of following the chain: the letters line is indexed by card number.
- Starting a window one card off. The left window begins at offset `t + 1`, the right one at offset `t`, and both have `n − 2t − 1` cards.

### Testing against the brute force

The try-every-card brute force is the natural partner for a stress test. Use small alphabets, like `a` and `b`, so mismatches and near-palindromes are common. Build most banners from a palindrome with one or two extra cards put in at random places, so both `YES` and `NO` appear often, and so the extra card sometimes lands on the left and sometimes on the right of the first mismatch. That catches the one-side bug. Random banners alone are almost always `NO`, which hides it.

### Edge cases our tests check

One card, two different and two equal cards, three cards that cannot be fixed and three that can, ten equal letters, a banner where only the left card works, one where two pairs differ but one card fixes it, even and odd banners that already read the same, a mismatch in the middle pair, an extra card deep inside on either side, banners that need two cards off, the `a…a b c d a…a` banner of `10^5` cards, `10^4` tiny banners, and long near-palindromes over two letters.

### Interview follow-ups

- "Which card should come off?" Return `t` or `n − 1 − t`, whichever window worked; if the banner already reads the same both ways, say "none".
- "Do it on an array." Two indices `i`, `j` moving inward; at the first mismatch, check `s[i + 1 … j]` and `s[i … j − 1]`. Same proof, no reversal needed.
- "What if a doubly linked list is given?" Then you can walk backwards from the tail, and no reversal is needed at all.

**Reflection: a mismatch from the outside in leaves exactly two suspects, so check both windows, and on a singly linked chain compare by reversing half, walking both halves together, and reversing back, so the list ends as it began.**
