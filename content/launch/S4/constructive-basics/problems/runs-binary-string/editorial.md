## Problem

**For each train you get `a`, `b` and `x`. Print any string of `a` zeros and `b` ones in which exactly `x` neighbouring pairs are different (a mixed coupling), or print -1 if no such string exists.**

```
Input:
3
3 2 3
2 4 5
1 4 2

Output:
00101
-1
11101
```

`00101` changes between positions 2 and 3, 3 and 4, 4 and 5: 3 changes. With 2 zeros and 4 ones no string has 5 changes. `11101` changes twice, around the single 0.

## Understand The Problem

This is a **construction** problem. The input of a train is just 3 numbers, and we must **build** a string with a property, or prove that none exists. Many strings can be right, and a checker accepts any of them.

Let's name the pieces. Cut the string wherever 2 neighbours differ. What is left are **blocks** (also called runs): maximal pieces of equal characters. `00101` has the blocks `00`, `1`, `0`, `1`. `11101` has `111`, `0`, `1`.

The 2 ways to count are tied together:

- **Every change ends 1 block and starts the next.** So `x` changes means exactly `x + 1` blocks.
- **Blocks alternate.** Next to a block of zeros there is always a block of ones, otherwise they would be 1 block. So the blocks go `0, 1, 0, 1, ...` or `1, 0, 1, 0, ...`.

So the question "exactly `x` changes" is really "exactly `x + 1` alternating blocks", and that is much easier to think about.

> **Note:** The sample shows **one** right answer for each train. For `1 4 2` the sample prints `11101`, but `10111` and `11011` have the same counts and the same 2 changes, and they are accepted too. Do not try to make your output equal the sample; make it correct.

The shape of the solution, before we know it:

```
read t -> for each train: read a, b, x -> test the bound -> build the blocks -> print the string or -1
```

### Questions about the input

- How many trains? **From 1 to 10^4.**
- How long is a train? **`a + b` is from 2 to `5 · 10^5`,** and the total over all trains is at most `5 · 10^5`.
- Can `a` or `b` be 0? **Yes.** Then every neighbour pair is equal, and since `x ≥ 1`, the answer is -1.
- How large is `x`? **From 1 to `a + b - 1`.** A train of `a + b` coaches has `a + b - 1` joints, so `x` never asks for more joints than exist.
- Do the numbers need 64 bits? **No.** Everything is at most `10^6`, so `int` is enough.

### Questions about the output

- What is printed? **1 line per train: a string of `0` and `1` with no spaces, or -1.**
- Must the string use every coach? **Yes:** exactly `a` zeros and exactly `b` ones.
- How big is the output? At most `5 · 10^5` characters in all, plus the line breaks. Build it in 1 buffer and print once.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

The chapter's first rule: **solve small cases by hand, and look for the pattern.** Take 2 zeros and 2 ones. There are only 6 strings:

| string | blocks | changes |
|---|---|---|
| 0011 | 00, 11 | 1 |
| 0101 | 0, 1, 0, 1 | 3 |
| 0110 | 0, 11, 0 | 2 |
| 1001 | 1, 00, 1 | 2 |
| 1010 | 1, 0, 1, 0 | 3 |
| 1100 | 11, 00 | 1 |

Every `x` from 1 to 3 appears. Now take 3 zeros and 1 one:

| string | changes |
|---|---|
| 0001 | 1 |
| 0010 | 2 |
| 0100 | 2 |
| 1000 | 1 |

Here the most is 2, although the train has 3 joints. A single 1 can create at most 2 changes, 1 on each side. That is the whole story of the bound.

**Example 1:** `3 2 3` → `00101`.

**Why this example?** It needs 4 blocks, 2 of each type, and 1 type has a spare coach. It shows where a spare coach can go: into a block that already exists, without adding a change.

**Example 2:** `2 4 5` → `-1`.

**Why this example?** It is impossible, and the reason is the smaller count. 5 changes need 6 blocks, so 3 blocks of zeros, but there are only 2 zeros. Even the best strings, like `101011` or `110101`, stop at 4 changes.

**Example 3:** `1 4 2` → `11101`.

**Why this example?** It needs 3 blocks. An odd number of blocks means 1 type gets 2 blocks and the other gets 1. The single 0 can only fill 1 block, so the ones must take the outside blocks: the string must **start with the more frequent letter**. Starting with 0 here leads nowhere.

**Example 4:** `3 4 6` → `1010101`.

**Why this example?** `x = 6 = 2 · min(a, b)`. It looks like too many changes until you notice that the string starts and ends with 1: 4 blocks of ones and 3 blocks of zeros, every block of length 1.

Observations:

- **`x` changes = `x + 1` alternating blocks.** We said this already; it is the key translation.
- **Each block needs at least 1 coach.** So the zeros cannot fill more blocks than there are zeros, and the same for the ones.
- **The 2 types share the blocks almost evenly.** With `x + 1` blocks alternating, 1 type has `⌈(x + 1)/2⌉` blocks and the other `⌊(x + 1)/2⌋`. They differ by at most 1, and the type that starts the string gets the bigger share.
- **Long blocks are free.** Making a block longer adds no change. So once the right number of blocks exists, every spare coach can be pushed into some block of its type.

**The invariant that proves -1.** Let `m = min(a, b)`, the smaller count. The letter with `m` copies fills at most `m` blocks. The other letter has at most 1 block more. So there are at most `2m + 1` blocks, which means at most `2m` changes. **If `x > 2 · min(a, b)`, no string works: print -1.** In particular, if `a = 0` or `b = 0`, then `m = 0` and every `x ≥ 1` is -1.

What about equal counts? If `a = b = m`, the letters must share the blocks equally only when the number of blocks is even, and an odd number like `2m + 1` would need `m + 1` blocks of 1 letter, which has only `m` copies. So with equal counts the most is `2m - 1`. But here the input already promises `x ≤ a + b - 1 = 2m - 1`, so this case never asks for too much. The single rule `x ≤ 2 · min(a, b)` covers everything the input can give.

**A wrong turn first.** The first idea many people write: start with 0, alternate `0101...` for `x + 1` characters, then put the spare zeros into the first block and the spare ones into the second. On `1 4 2` it plans 3 blocks starting with 0: blocks of zeros `0` and `0` (2 zeros needed), and a block of ones between them. But there is only 1 zero. The program either prints a string with too few characters or one with the wrong counts. **But this gives the wrong answer!** The bound said yes (`2 ≤ 2 · 1`), so the plan was wrong, not the bound. **Lesson: when the blocks are odd in number, the letter that starts gets 1 block more. Give that extra block to the letter you have more of.**

**A second wrong turn.** Someone remembers that `0101...01` with equal counts has `2m - 1` changes and writes "-1 when `x > 2 · min(a, b) - 1`". On Example 4, `3 4 6`, that prints -1. **But this gives the wrong answer!** `1010101` has 6 changes. The extra change appears because the more frequent letter can sit at both ends. **Lesson: check a bound on unequal counts too. A formula that is right for 1 shape of input is not proved.**

### Brute force

The plainest correct idea: try every string.

```
for each choice of the a places of the zeros among a + b places:
    build the string and count i with s[i] != s[i + 1]
    if the count is x: print the string and stop
print -1
```

It is correct because it looks at every string with the right counts. But there are `C(a + b, a)` of them: 924 for 6 zeros and 6 ones, and for 30 coaches already over `10^8`. For `5 · 10^5` coaches the number has more than 100000 digits. Our brute force uses this for trains of up to 12 coaches to check the fast solution.

There is also a slow way to **build** the right answer. Make the bare skeleton first, `x + 1` alternating blocks of length 1, starting with the more frequent letter. Then insert the missing coaches 1 at a time: a copy of the first letter at the very front, a copy of the other letter right after the first block. Each insert into the middle of a string shifts everything after it, and if you also recount the letters of the whole string before every insert to know when to stop, each step costs `O(a + b)`. With about `2.5 · 10^5` spare coaches on a train of `5 · 10^5`, that is around `10^11` character moves and comparisons. In C++ it runs more than 10 seconds against a 1 second limit.

Where is the waste? We know at the start exactly how long every block must be. There is no need to grow the blocks 1 coach at a time: compute the lengths, then write each block once.

### Optimal

Let `p` be the larger count and `q` the smaller one, and call their letters `big` and `small` (if `a = b`, pick 0 as `big`). Let `runs = x + 1`.

1. **Bound.** If `x > 2q`, print -1.
2. **Count the blocks.** The string starts with `big`, so `big` gets `nbig = ⌈runs / 2⌉` blocks and `small` gets `nsmall = ⌊runs / 2⌋` blocks.
3. **Lengths.** Every block has length 1, except the first block of each letter, which takes all the spare copies: the first `big` block has length `p - (nbig - 1)`, and the first `small` block has length `q - (nsmall - 1)`.
4. **Write the blocks** in order `big, small, big, small, ...`, `runs` blocks in all.

Let's run Example 1, `a = 3`, `b = 2`, `x = 3`. `big = 0` with `p = 3`, `small = 1` with `q = 2`, `runs = 4`, so `nbig = 2` and `nsmall = 2`.

| block | letter | length |
|---|---|---|
| 1 | 0 | 3 - (2 - 1) = 2 |
| 2 | 1 | 2 - (2 - 1) = 1 |
| 3 | 0 | 1 |
| 4 | 1 | 1 |

The string is `00101`: 3 zeros, 2 ones, 4 blocks, 3 changes.

Example 3, `a = 1`, `b = 4`, `x = 2`: now `big = 1` with `p = 4`, `small = 0` with `q = 1`, `runs = 3`, `nbig = 2`, `nsmall = 1`. The blocks are `1` of length `4 - 1 = 3`, `0` of length `1 - 0 = 1`, and `1` of length 1: `11101`.

Example 4, `a = 3`, `b = 4`, `x = 6`: `big = 1`, `p = 4`, `q = 3`, `runs = 7`, `nbig = 4`, `nsmall = 3`. Both first blocks get length `4 - 3 = 1` and `3 - 2 = 1`: every block has length 1, and the string is `1010101`.

And `a = 6`, `b = 2`, `x = 1`: `runs = 2`, 1 block each, of lengths 6 and 2: `00000011`.

**Other right answers.** The spare copies do not have to go into the first block. Any block of the same letter can take them, and they can even be shared between several blocks: for `3 2 3` let's see which strings work. The skeleton is `0101` (4 blocks, 2 of each) and there is 1 spare zero. It can join the first block (`00101`) or the third block (`01001`); both have 3 zeros, 2 ones and 3 changes. It cannot go at the very end (`01010`), because a zero after the last block of ones starts a **new** block and adds a change: that string has 4. This is why a checker is the right judge: there are several right strings, and some strings that look close are wrong. We choose "everything into the first block" only because it is the easiest to code and to prove.

**Why is it correct?** 3 things must hold.

- **The lengths are at least 1.** The first `small` block has length `q - nsmall + 1`, which is at least 1 when `nsmall ≤ q`. Since `nsmall = ⌊(x + 1)/2⌋` and `x ≤ 2q`, we get `nsmall ≤ ⌊(2q + 1)/2⌋ = q`. The first `big` block has length `p - nbig + 1`, so we need `nbig ≤ p`. If `p > q`, then `nbig = ⌈(x + 1)/2⌉ ≤ ⌈(2q + 1)/2⌉ = q + 1 ≤ p`. If `p = q`, then `x ≤ a + b - 1 = 2q - 1`, so `nbig ≤ ⌈2q / 2⌉ = q = p`. Either way `nbig ≤ p`.
- **The counts are right.** The `big` blocks hold `(p - nbig + 1) + (nbig - 1) = p` copies, and the `small` blocks hold `q`. So the string has exactly `a` zeros and `b` ones.
- **The changes are right.** The blocks alternate letters and none is empty, so neighbouring blocks really differ, and inside a block nothing changes. `runs` blocks give exactly `runs - 1 = x` changes.

Together with the invariant above, this proves the rule in both directions: **a string exists exactly when `x ≤ 2 · min(a, b)`**.

> **Note:** "Make the skeleton with the fewest pieces, then dump the extras into 1 place" is a standard construction move. The skeleton decides the property (here, the number of changes); the extras must be placed where they cannot change it (inside an existing block).

**C++.**

```cpp
if (x > 2 * min(a, b)) { out += "-1\n"; continue; }
char big = '0', small = '1';
int p = a, q = b;
if (a < b) { big = '1'; small = '0'; p = b; q = a; }
int runs = x + 1, nbig = (runs + 1) / 2, nsmall = runs / 2;
for (int j = 0; j < runs; j++) {
    if (j % 2 == 0) out.append(j == 0 ? p - (nbig - 1) : 1, big);
    else out.append(j == 1 ? q - (nsmall - 1) : 1, small);
}
out += '\n';
```

`out.append(count, ch)` writes `count` copies of `ch` at the end of the string in 1 call. The whole program writes each character exactly once.

**Java.**

```java
if (x > 2 * Math.min(a, b)) { out.append("-1\n"); continue; }
char big = '0', small = '1';
int p = a, q = b;
if (a < b) { big = '1'; small = '0'; p = b; q = a; }
int runs = x + 1, nbig = (runs + 1) / 2, nsmall = runs / 2;
for (int j = 0; j < runs; j++) {
    int length = (j == 0) ? p - (nbig - 1) : (j == 1) ? q - (nsmall - 1) : 1;
    char ch = (j % 2 == 0) ? big : small;
    for (int r = 0; r < length; r++) out.append(ch);
}
out.append('\n');
```

The `StringBuilder` grows at the end only, which is cheap. Never build the answer with `String s = s + ch` in a loop: every `+` copies the whole string, which is the same `O(n^2)` trap as inserting in the middle.

**How would you write the checker?** The chapter asks you to check your own constructions, so let's design it. For each train:

1. Decide by itself whether a string exists: `x ≤ 2 · min(a, b)`. Do not trust the expected answer for this.
2. If the output token is -1, accept only when no string exists.
3. Otherwise check the length is `a + b`, every character is `0` or `1`, and there are exactly `a` zeros (then the ones are right too).
4. Count the positions `i` with `s[i] ≠ s[i + 1]` and compare with `x`.
5. After the last train, reject any extra output.

All of this is `O(a + b)` per train. Our `checker.py` does exactly these steps.

**Complexity boxes.** The brute force is exponential, the insert build is `O((a + b)^2)`. The construction writes each character once: `O(a + b)` per train. We cannot do better, since the output itself has `a + b` characters.

## Writing The Solution

Sanity checks before the code:

- Is the -1 test `x > 2 · min(a, b)`, with `min`, not `max`, and without a `- 1`?
- Does the string start with the **more frequent** letter?
- Are there `x + 1` blocks, not `x`?
- Do the spare copies of each letter go into a block of that same letter?
- Is the first `small` block the 2nd block overall (index 1), and is it reached only when `runs ≥ 2`? (Always true here, because `x ≥ 1`.)
- Is the output built at the end of a buffer, never by inserting in the middle?

**Test against the brute force with the checker.** Since many strings are correct, the stress test compares the **verdict** (-1 or not) with the brute force and runs the **checker** on our string. Random trains of up to 10 coaches find the "always start with 0" bug within a handful of tries, because about half of the random trains have more ones than zeros and an even `x`.

[[code-tabs]]

The C++ and Java code match step by step: the bound, the choice of the starting letter, the 2 block counts, and 1 loop over the blocks. The C version writes into 1 big buffer, and the JavaScript version uses `repeat` for each block and joins them.

## Testing / Reflection

Let's run the code on Sample 1 and watch the blocks being written.

[[visual:coach-blocks-dry-run]]

The first train gets the blocks `00`, `1`, `0`, `1`; the second stops at the bound, because 2 zeros allow at most 4 changes; the third starts with the ones, `111`, `0`, `1`. The printed lines are `00101`, `-1` and `11101`.

Let's also check the first line the way the checker does, from index 0. `s = 00101`. Index 0 and 1: `0, 0`, equal. Index 1 and 2: `0, 1`, a change (1). Index 2 and 3: `1, 0`, a change (2). Index 3 and 4: `0, 1`, a change (3). The length is 5, there are 3 zeros, and the change count is 3, which is `x`. Accepted. For the third line, `11101`: the pairs are `1 1`, `1 1`, `1 0`, `0 1`, so 2 changes, 1 zero and 4 ones. Accepted too. Doing this by hand once makes it clear what a checker needs and why it never compares your string with the expected one.

**Time complexity:** `O(a + b)` per train, so `O(t + sum of (a + b))` in all, about `5 · 10^5` character writes at the limits. The insert build needs around `10^11` steps on the same input.

**Space complexity:** `O(a + b)` for the output buffer.

Interesting observations:

- **Changes and blocks are 2 views of 1 thing.** `x` changes is `x + 1` blocks. Many string problems get easy after this switch.
- **Only the smaller count limits the changes.** The larger count only decides how long the blocks are. A single 1 among a million zeros still allows only 2 changes.
- **The extra block goes to the majority.** With an odd number of blocks, the letter at both ends has 1 block more, so it must be the letter with more copies.
- **Spare copies are harmless inside a block.** Lengthening a block never adds a change, which is why the construction can put all of them in 1 place.
- **The input constraint hides a case.** With `a = b`, the true limit is `2a - 1`, but `x ≤ a + b - 1` already says so. Reading the constraints closely saved a special case.

How we tested it:

- The brute force, which tries every string, checked every small test (up to 12 coaches), with random splits and every kind of `x`.
- `x = 2 · min(a, b)` with unequal counts (like `3 4 6` and `4 3 6`) catches the `2 · min - 1` bound.
- `x = 2 · min(a, b) + 1` and trains with `a = 0` or `b = 0` check the -1 side, and catch `max` written for `min`.
- More ones than zeros with an even `x` (like `2 6 4` and `1 4 2`) catch "always start with 0".
- Every sample catches building `x` blocks instead of `x + 1`.
- Trains of `5 · 10^5` coaches with long first blocks make the insert build run far over the limit.
- `250000 250000 499999` prints the longest alternating string, and 10^4 short trains check the output format.

Common mistakes:

- Using `2 · min(a, b) - 1` as the limit.
- Writing `max` instead of `min` in the limit.
- Always starting with `0`.
- Confusing changes with blocks: `x` blocks give only `x - 1` changes.
- Putting spare zeros next to a 1 at the end of the string, which adds a new block and a new change.
- Building the string with inserts or with `s = s + ch`, which is `O(n^2)`.
- Forgetting that a train with only 1 type of coach can never have a mixed coupling, so printing a string of all zeros for `5 0 4`.

Related problems in this chapter: `spaced-ones-string` (a binary string where no 2 ones touch, with its own counting bound), `far-apart-neighbours` (a permutation where neighbours must differ by at least 2) and `k-inversions-order` (spending an exact budget, inversions instead of changes, with a greedy from one end).

Interview follow-ups:

- **Print the lexicographically smallest such string.** Then you want zeros early, so you would start with 0 when possible and put the spare zeros in the first block, but the spare ones in the **last** block of ones. Prove which start is possible first.
- **What if the train is a ring, so the last coach is coupled to the first?** On a ring the number of changes is always even, and `x` changes make exactly `x` blocks. The bound becomes `x ≤ 2 · min(a, b)` with `x` even.
- **What if there are 3 coach types?** The blocks no longer need to alternate between 2 letters, so the bound becomes "no type may fill more blocks than it has copies, and no 2 neighbouring blocks may share a type", a nice greedy of its own.
- **What if every block must have length at most `L`?** Then too few changes can also be impossible: `p` copies need at least `⌈p / L⌉` blocks. You get a lower bound as well as an upper bound.
- **What if a train is already coupled and you may only swap 2 coaches at a time?** Then each swap changes the number of changes by at most 4, and the question becomes how many swaps reach exactly `x`. Start again from small trains by hand: the bound you proved here still says which targets exist at all.
- **Count the strings with exactly `x` changes.** Choose how to split each letter into its blocks: with stars and bars, `C(p - 1, nbig - 1) · C(q - 1, nsmall - 1)` for each choice of the starting letter.

**Revision card:** `x` changes = `x + 1` alternating blocks; a string exists iff `x ≤ 2 · min(a, b)`; start with the more frequent letter, make every block 1 long, put the spare copies in the first block of each letter; `O(a + b)`.

**When a property counts changes, count blocks instead: build the skeleton with the fewest pieces that has the property, prove no smaller resource could fill it, and hide every spare piece where it cannot change the count.**
