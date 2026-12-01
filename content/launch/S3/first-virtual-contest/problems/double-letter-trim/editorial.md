## Problem

**There are `t` garlands. Each is a string `s` of `n` lowercase letters tied in a circle, so the last letter touches the first. Remove the fewest letters so that no 2 neighbouring letters of the circle that is left are equal, and print that number. 1 letter alone is always fine.**

```
Input:
4
7
aabbbca
5
abcde
6
abccba
8
ppqqqqrp

Output:
4
0
2
5
```

In `aabbbca` the last `a` touches the first `a`, so the circle has a block of 3 `a`s, a block of 3 `b`s and a single `c`. Keeping 1 flower of each block leaves `abc`: 4 removed. `abcde` is already fine. In `abccba` the 2 `c`s clash, and so do the 2 `a`s across the knot: 2 removed. In `ppqqqqrp` the 3 `p`s form 1 block across the knot: 2 + 3 = 5 removed.

## Understand The Problem

**Reading the statement.** This is A2: a little harder than A1, still a 10-minute problem. Its danger is 1 word that is easy to read past: **circle**. 4 phrases decide everything: **tied in a circle**, **fewest letters removed**, **neighbours of the circle that is left**, and **1 flower alone is fine**.

The story: a flower seller near the Meenakshi temple in Madurai ties garlands for the evening puja. Each flower has a colour, written as a letter. The priest does not want 2 flowers of the same colour next to each other, because they look like 1 big patch. The seller can pull flowers out and tie the garland again. Without the story: in a circular string, delete the fewest letters so that no 2 cyclic neighbours are equal.

The phrases, 1 by 1:

- **"Tied in a circle".** Letter `n` and letter 1 are neighbours. A garland `aba` has a clash: the last `a` touches the first `a`.
- **"Fewest letters removed".** We print a count, not the garland. Any letters may be removed, not only neighbours of a clash.
- **"Neighbours of the circle that is left".** After removals the garland is tied again. 2 flowers that were far apart can become neighbours.
- **"1 flower alone is fine".** A garland of 1 colour, like `aaaa`, keeps 1 flower: answer 3, not 4. With 2 flowers left, they are neighbours of each other, so they must differ.
- **`t` garlands, sum of `n` ≤ 2·10^5.** O(`n`) per garland, and nothing may be carried from 1 garland to the next.

Let's see the blocks of `aabbbca` by hand. A **block** is a maximal group of equal letters that stand next to each other in the circle.

| position | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| letter | a | a | b | b | b | c | a |
| block | 1 | 1 | 2 | 2 | 2 | 3 | 1 |

Position 7 belongs to block 1, because it touches position 1 across the knot. So there are 3 blocks, and the answer will be 7 − 3 = 4.

The misreadings behind the wrong solutions:

- Reading the garland as a straight string, so the knot is ignored.
- Joining the 2 ends even when the whole garland is 1 block, which removes every flower.
- Really deleting flowers 1 by 1 and scanning again from the start.

> **Note:** When a statement says "circle", "ring" or "the last is next to the first", write that pair down next to the samples. Then check every sample: does the pair `s_n, s_1` change the answer? Here it does in 3 samples out of 4.

The shape of the solution:

```
read t -> for each garland: read n and s -> count blocks in the circle -> print n - blocks
```

## Coming Up With The Solution

> **Note:** Set A, problem A2. Suggested time: 10 minutes. If you are still stuck when that time runs out, move on and come back after the set; read the hints only when you upsolve. If A1 took longer than planned, A2 is where you win the time back: the idea is 1 line once you see the blocks.

**Claim: the answer is `n` minus the number of blocks in the circle.** We prove 2 things: we cannot do better, and we can reach it.

**We cannot keep 2 flowers of 1 block.** Take any block and suppose 2 of its flowers stay. Look at 2 kept flowers of this block with no other kept flower of the block between them, walking inside the block. Every flower between them belongs to the same block, so it has the same colour, and it was removed. So after tying again these 2 flowers are neighbours of the same colour: a clash. So every block keeps at most 1 flower, and a block of length `L` loses at least `L − 1` flowers. Adding over all blocks: at least `n − blocks` removals.

**We can reach `n − blocks`.** Keep exactly 1 flower of every block. Going around the circle, the kept flowers come from block 1, block 2, block 3 and so on, and 2 blocks that follow each other have different colours, otherwise they would be 1 block. That includes the last block and the first block, which also follow each other in the circle. So no clash remains. If there is only 1 block, 1 flower remains, and that is allowed.

So the whole problem is: **count the blocks of the circle.**

**Example 1:** `aabbbca` → 4.

**Why this example?** The ends `a` and `a` are 1 block across the knot. A straight reading sees 4 blocks (`aa`, `bbb`, `c`, `a`) and prints 3. The circle has 3 blocks, so the answer is 7 − 3 = 4.

**Example 2:** `abcde` → 0.

**Why this example?** Every flower differs from both of its neighbours, including `e` and `a` across the knot. 5 blocks, 5 − 5 = 0.

**Example 3:** `aaaa` → 3.

**Why this example?** The whole garland is 1 block. We keep 1 flower and remove 3. A program that "joins the 2 ends" here would count 0 blocks and print 4, as if no flower could stay.

**Example 4:** `ab` → 0.

**Why this example?** In a circle of 2, the 2 flowers touch each other on both sides. They differ, so nothing is removed. The ends are different letters, so no joining happens: 2 blocks.

How do we count the blocks of a circle? First count the blocks of the straight string: 1, plus 1 for every position `i` where `s_i` differs from `s_{i−1}`. The straight blocks are the circle's blocks, with 1 exception: the last straight block and the first straight block touch across the knot. If they have the same colour, and they are not the same block, they are 1 block in the circle. "Not the same block" means the straight count is more than 1.

```
straight = 1 + number of i in 2..n with s[i] != s[i-1]
blocks = straight - 1   if straight > 1 and s[1] == s[n]
blocks = straight       otherwise
answer = n - blocks
```

Edge cases, before any code:

- `n = 1`: 1 block, answer 0.
- 1 colour, any `n`: 1 block, answer `n − 1`.
- 2 flowers of 1 colour, `aa`: answer 1.
- First and last letter equal, more than 1 block: subtract 1.

### Brute force

Try every set of flowers to keep. For `n` flowers there are 2^`n` sets. For each non-empty set, keep the flowers in their order and check the circle: 1 flower is fine; otherwise each kept flower must differ from the next one, and the last from the first. The answer is `n` minus the largest good set.

```
best = 0
for every non-empty subset K of positions:
    kept = letters of K in order
    if len(kept) == 1 or every kept[i] != kept[(i+1) mod len]:
        best = max(best, len(kept))
answer = n - best
```

This checks the statement itself and needs no proof, which is exactly why we use it to test the formula. But 2^`n` is hopeless beyond `n` ≈ 20.

### Optimal

The formula above, in 1 pass. Count the places where a letter differs from the previous 1, add 1, and fix the knot.

```
runs = 1
for i = 1 .. n-1:            (0-based)
    if s[i] != s[i-1]: runs = runs + 1
if runs > 1 and s[0] == s[n-1]: runs = runs - 1
print n - runs
```

On `abccba`: straight blocks `a`, `b`, `cc`, `b`, `a` give `runs` = 5. The ends are both `a` and `runs` > 1, so `runs` = 4. Answer 6 − 4 = 2: remove 1 `c` and 1 `a`.

On `ppqqqqrp`: straight blocks `pp`, `qqqq`, `r`, `p` give 4. The ends match, so 3 blocks. Answer 8 − 3 = 5.

**Wrong turn 1: the straight line.** Many people know the straight version of this task by heart: "the answer is the number of `i` with `s_i = s_{i−1}`". Use it here and the knot disappears. **But this gives the wrong answer!** On `aabbbca` it counts the pair at positions 1 and 2, and 2 pairs in `bbb`: 3. The garland has 1 more clash, the `a` at position 7 next to the `a` at position 1, so the answer is 4. It fails 3 of the 4 garlands in sample 1.

**Wrong turn 2: always join the ends.** After fixing wrong turn 1, it is tempting to write "if the first and last letter are equal, subtract 1 block" with no other condition. For `aaaa` the straight count is 1, the ends match, and the count becomes 0. The program prints 4 − 0 = 4: it removes every flower. But 1 flower alone is fine, so the answer is 3. This bug is dangerous because the samples do not contain a garland of 1 colour, so they all pass. Our hidden tests have hundreds of 1-colour garlands, including `n = 1`, where this code prints 1 instead of 0.

**Wrong turn 3: really remove flowers.** Another natural plan follows the story: find 2 equal neighbours, pull 1 flower out, and start looking again from the beginning. It gives the right number, because removing 1 flower of a clash never hurts. But each removal shifts the rest of the string, and each new search walks over the good part of the garland again. On a garland that starts with `abab...ab` for 10^5 flowers and ends with 10^5 equal letters, that is about 10^10 steps. We measured it: well over 1 second.

**Another correct way.** Count the positions `i` where `s_i` equals the next letter in the circle, `s_{(i+1) mod n}`. Each block of length `L` has `L − 1` such pairs inside it, so the count is `n − blocks`, the answer, whenever there are at least 2 blocks. With 1 block the count is `n`, because the knot pair is equal too, and you must print `n − 1` instead. So this way has the same special case, just in a different place. Whichever way you pick, the 1-colour garland is the test to type before you submit.

> **Note:** A formula proved for "the general case" often has 1 shape where its pieces overlap: here the first block and the last block are the same block. Ask "what if there is only 1 of them?" every time you merge, join or subtract 2 things.

**C++.** Read with `cin >> n >> s`. Use `s[0] == s[n - 1]` for the knot; for `n = 1` this compares a letter with itself, which is why the `runs > 1` check must come first in your thinking, even if `&&` order does not matter here. Every number fits in `int`. Collect answers in 1 `string`.

**Java.** `next().toCharArray()` gives a `char[]`; compare with `==`, which is correct for `char`. If you keep a `String`, use `s.charAt(i)`; never compare 1-letter `String`s with `==`. Use `BufferedReader` and 1 `StringBuilder`.

**Python.** Read all tokens with `sys.stdin.buffer.read().split()`. `s[0] == s[-1]` is a clean way to test the knot. A loop over 2·10^5 letters is fast enough; slicing and joining strings inside the loop is not needed and only costs time.

## Writing The Solution

Before typing, check:

- Does `runs` start at 1 for every garland?
- Is the knot handled only when `runs > 1`?
- Does `n = 1` give 0, and `aaaa` give 3?
- Is the answer `n - runs`, not `runs`?

[[code-tabs]]

All 5 versions do the same 3 things. They count the straight blocks in 1 loop. They join the last block with the first when both have the same letter and there is more than 1 block. They print `n` minus the number of blocks. The output is built in 1 string and printed once.

## Testing / Reflection

Let's watch the Python version on sample 2: `xyzx`, then `kkkmn`.

[[visual:garland-dry-run]]

In `xyzx` the loop finds a new block at `y`, at `z` and at the last `x`: `runs` = 4. The ends are both `x`, so the last block joins the first: `runs` = 3, and the answer is 4 − 3 = 1. In `kkkmn` new blocks start at `m` and `n`: `runs` = 3. The ends are `k` and `n`, different, so no join. The answer is 5 − 3 = 2.

The edge cases by hand:

- `q` (`n = 1`): `runs` = 1, no join, answer 0.
- `aaaa`: `runs` = 1, no join because `runs > 1` fails, answer 3.
- `aa`: `runs` = 1, answer 1: 2 flowers of 1 colour touch, 1 must go.
- `abab`: `runs` = 4, ends differ, answer 0.
- `aba`: `runs` = 3, ends match, `runs` = 2, answer 1.

Then a stress test against the brute force:

```
for i in $(seq 1 300); do
  echo "$i 0 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  ./ref < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; cat t.in; break; }
done
```

The small tests use only 1 to 3 colours, so blocks, matching ends and 1-colour garlands are common. Our solution agreed on all 300 inputs. The straight-line version differed on about a third of them; the "always join" version on most of them, every time because of a 1-colour garland.

> **Note:** Let a stress generator use very few letters. With 26 letters a random garland almost never has 1 colour, and the bug of wrong turn 2 survives thousands of random tests.

**Time complexity:** O(`n`) per garland, O(sum of `n`) in total: 1 pass over the letters.

**Space complexity:** O(`n`) for the string, O(1) besides it.

Interesting observations:

- **Blocks are the real objects.** Each block keeps exactly 1 flower; everything else follows from that.
- **A circle is a line plus 1 pair.** Solve the straight version, then ask what the pair `s_n, s_1` changes.
- **The special case hides where 2 things become 1.** Joining the first and the last block is wrong exactly when they are already the same block.

How we tested it:

- The brute force tries every set of kept flowers on tiny garlands.
- Garlands with equal ends catch the straight-line reading.
- Hundreds of 1-colour garlands, including `n = 1`, catch "always join".
- 1 garland of `abab...` followed by 10^5 equal letters catches the erase loop.
- Up to 10^4 short garlands check the per-garland reset and the I/O speed.

Common mistakes:

- Forgetting the knot between the last and the first flower.
- Joining the ends of a garland that has only 1 block.
- Printing the number of blocks instead of `n` minus it.
- Deleting characters from the string inside a loop.

In a live contest, the mistake most likely to cost a penalty here is wrong turn 2: you fix the knot, the samples pass, and a hidden test with `aaaa` or a single flower gives wrong answer. Before you submit, type `1`, `1`, `a` and expect 0; it takes 20 seconds.

Related problems in this chapter: `ticket-lead-changes` (another single walk where neighbours decide the count) and `run-length-check` (blocks of equal letters in a string).

Interview follow-ups:

- **What if we must print the garland that is left?** Keep the first flower of every straight block. If the ends were joined, drop the last kept flower. If only 1 block exists, keep 1 flower.
- **What if a flower can be recoloured instead of removed?** Then a block of length `L` needs `L / 2` recolourings (rounded down) in a line, and the circle again needs care with the knot and with a 1-colour garland. It is a different count, and a good exercise in the same "blocks" thinking.
- **What if the garland is not tied, but hangs as a straight string?** Drop the knot step: the answer is `n` minus the straight blocks, which equals the number of `i` with `s_i = s_{i−1}`.
- **What if no 3 flowers in a row may share a colour?** Then each block may keep up to 2 flowers, and the answer is the sum of `max(0, L − 2)` over the blocks of the circle. The 1-colour garland is again the special case to check by hand before you trust the formula.

**Revision card:** answer = `n` − blocks of the circle. Count straight blocks (1 + number of `s_i != s_{i−1}`); if there is more than 1 block and `s_1 = s_n`, subtract 1. Traps: the straight line (forgets the knot), joining the ends of a 1-colour garland (`aaaa` must give 3, `n = 1` must give 0), and really erasing letters in a loop (O(`n^2`)).

**See blocks, not letters: each block keeps 1 flower, and the knot joins the last block to the first only when they are 2 different blocks.**
