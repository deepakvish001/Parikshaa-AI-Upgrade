## Problem

**Given `n` ledger entries `a[1..n]`, you may choose at most 1 block of consecutive entries and change the sign of every entry in it, once. Print the largest possible total of all `n` entries.**

```
Input:
6
5 -3 -4 2 -6 1

Output:
17
```

The plain total is `5 - 3 - 4 + 2 - 6 + 1 = -5`. Turn over the 4 cards `-3 -4 2 -6`. They become `3 4 -2 6`, and the total becomes `5 + 3 + 4 - 2 + 6 + 1 = 17`. No other block does better.

## Understand The Problem

The lesson was about finding the block with the **largest** sum. This problem does not ask for a block sum at all. It asks for the total of the **whole** ledger, after 1 optional change. So before we look for any block, let's be clear about what the change does and what we print.

- **We print the total of all `n` entries.** Not the sum of the block we turn over. The entries outside the block count too, unchanged.
- **The block is consecutive.** We choose a start `l` and an end `r` and turn over every card from `l` to `r`. We cannot turn over cards 1 and 3 and leave card 2.
- **Every card in the block is turned over exactly once.** A card that showed `-4` now shows `4`. A card that showed `2` now shows `-2`. Positive cards inside the block get worse, and that is allowed.
- **Turning over is optional.** "At most 1 block" includes 0 blocks. If every card is positive, the best move is to touch nothing.

Here is Sample 1 as a table, with the 0-based indexes we will use in the code:

| index | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| a | 5 | -3 | -4 | 2 | -6 | 1 |

Some candidate moves and the totals they give:

- Turn over nothing: `-5`.
- Turn over index 4 only (`-6`): `-5 + 12 = 7`.
- Turn over indexes 1 and 2 (`-3 -4`): `-5 + 14 = 9`.
- Turn over indexes 1 to 4 (`-3 -4 2 -6`): `-5 + 22 = 17`.
- Turn over everything: the total becomes `5`, which is just `-(-5)`.

The best is 17. Notice that the winning block contains a positive card, the `2`, which gets worse. It is still worth it, because it lets the block reach the `-6` behind it.

> **Note:** When a problem lets you change part of an array once, do not reason about the new array directly. Write down **how much the answer changes** because of the move. Here that change has a very simple form, and the whole problem falls out of it.

The shape of the solution, before we know it:

```
read n and a[0..n-1] -> 1 pass over the array -> print 1 number
```

### Questions about the input

- How many entries? **From 1 to 2 · 10^5.**
- How big is an entry? **From -10^9 to 10^9.** It can be 0, and it can be negative.
- Can every entry be negative? **Yes.** Then the best block is the whole ledger.
- Can every entry be positive? **Yes.** Then the best move is no move.

### Questions about the output

- What do we print? **1 number, the largest total.** Not the block.
- Can the answer be negative? **No.** Turning over the whole ledger turns the total `T` into `-T`, so the answer is at least the larger of `T` and `-T`, which is never below 0. It is 0 only when no move can help, as on a ledger of zeros. The code does not need this fact, but it is a good check on your output.
- How big can it get? Every entry counts at most `10^9` towards the total, so the answer is at most `2 · 10^5 · 10^9 = 2 · 10^14`. **That needs 64 bits:** `long long` in C++, `long` in Java. An `int` holds only up to `2,147,483,647`, about `2.1 · 10^9`, so even 3 entries of `10^9` overflow it.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's solve a few small ledgers by hand.

**Example 1:** `5 -3 -4 2 -6 1` → `17`.

**Why this example?** The best block has a positive card inside it. The single most negative card, `-6`, gives only 7 on its own. The block `-3 -4 2 -6` gives 17. It shows that we must think about blocks, not about single cards.

**Example 2:** `4 1 3 2` → `10`.

**Why this example?** Every entry is positive. Any block we turn over lowers the total, so the answer is the plain total, 10. A solution that always turns over something would turn over the smallest card `1` and print `10 - 2 = 8`.

**Example 3:** `-2 -5 -1` → `8`.

**Why this example?** Every entry is negative. The best block is the whole ledger, and the answer is `2 + 5 + 1 = 8`. It checks that the block may cover every entry, from the first to the last.

**Example 4:** `6 -10 5 -4 -4 -4 7` → `30`.

**Why this example?** The single most negative entry is `-10`. Turning it over alone gives `-4 + 20 = 16`. But the block `-10 5 -4 -4 -4` has sum `-17`, and turning it over gives `-4 + 34 = 30`. The block even swallows a `5` to reach the three `-4` entries behind it.

Now let's look at the hand run for Example 1 from a different angle. Write `T` for the plain total and `s` for the sum of the block we turn over.

- Before the move, the block adds `s` to `T`.
- After the move, every card in the block is negated, so the block adds `-s`.
- Everything outside the block is the same.

So the new total is `T - s + (-s)`, which is

```
new total = T - 2 · s
```

Check it on the moves above: turning over `-3 -4 2 -6` has `s = -11`, so the new total is `-5 - 2 · (-11) = -5 + 22 = 17`. Turning over `-6` alone has `s = -6`, so `-5 + 12 = 7`. Turning over everything has `s = T = -5`, so `-5 + 10 = 5`. All three match the table.

Observations:

- **The new total depends on the block only through its sum `s`.** Where the block is, how long it is, and what is inside it do not matter beyond that one number.
- **`T - 2 · s` is largest when `s` is smallest.** So we want the block with the **smallest sum**, the "worst stretch" of the ledger.
- **Turning over a block with `s ≥ 0` never helps.** It changes the total by `-2 · s ≤ 0`. So if the smallest block sum is 0 or positive, we turn over nothing.
- **The smallest block sum is Kadane with `min` instead of `max`.** The lesson's rule "start fresh or extend" works in the other direction just as well.

**A wrong turn first.** It is tempting to think card by card: "a negative card gains when turned over, so turn over the most negative one". On Example 4, that turns over the `-10` and prints 16. **But this gives the wrong answer!** The answer is 30. Turning over 1 card is just turning over a block of length 1. The block `-10 5 -4 -4 -4` has a smaller sum than any single card, so it gains more. **Lesson: when the move acts on a block, compare blocks, not cards. The best block can be long, and it can even contain cards that get worse.**

**A second wrong turn.** Someone reads the observation "flip the block with the smallest sum" and codes exactly that, always: find the smallest block sum `w` and print `T - 2 · w`. On Example 2, the smallest block sum is the single card `1`, so it prints `10 - 2 = 8`. **But this gives the wrong answer!** The answer is 10. The smallest block sum here is positive, and turning over a positive block loses money. **Lesson: "at most 1" means 0 is a choice. Before you apply the best move, ask whether making no move is better.**

### Brute force

The plain way tries every block. For a fixed start `l`, move `r` to the right and keep the running sum `s` of `a[l..r]`. Each block gives the candidate `T - 2 · s`. Start the answer at `T`, which is the "turn over nothing" choice.

```
T = a[0] + a[1] + ... + a[n-1]
best = T
for l = 0 .. n-1:
    s = 0
    for r = l .. n-1:
        s += a[r]
        best = max(best, T - 2 * s)
print best
```

It is clearly correct: it looks at every legal move, including no move, and keeps the best total. The running sum makes each block O(1), so it is O(n^2) in all.

How slow is it? There are `n(n + 1) / 2` blocks, about `2 · 10^10` for `n = 2 · 10^5`. On our machine the C++ version takes about 13.7 seconds on a ledger of `2 · 10^5` entries, against a 1 second limit. It is still a good checker for small tests.

Where is the waste? Most blocks are hopeless. A block that starts with a big positive card is never the smallest, yet we try all of its extensions. We only need the smallest sum, and the lesson already gave us a 1-pass way to find an extreme block sum.

### Optimal

We need 2 numbers: the plain total `T` and the smallest block sum `w`.

**The smallest block sum.** Let `cur` be the smallest sum of a block that **ends at index `i`**. A block ending at `i` either starts fresh at `i`, with sum `a[i]`, or extends the best block ending at `i - 1`, with sum `cur + a[i]`. We want the smaller one:

```
cur = a[0], w = a[0]
for i = 1 .. n-1:
    cur = min(a[i], cur + a[i])
    w = min(w, cur)
```

This is the lesson's Kadane with every `max` turned into `min`. Start both values at the real first entry, `a[0]`, so the block is never empty.

**The answer.**

```
answer = T - 2 · w   if w < 0
answer = T           otherwise
```

Let's walk Example 1:

| i | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| a[i] | 5 | -3 | -4 | 2 | -6 | 1 |
| cur | 5 | -3 | -7 | -5 | -11 | -10 |
| w | 5 | -3 | -7 | -7 | -11 | -11 |

How each `cur` comes:

- `i = 1`: `min(-3, 5 - 3) = -3`. Start fresh: the `5` before would only make the sum bigger.
- `i = 2`: `min(-4, -3 - 4) = -7`. Extend.
- `i = 3`: `min(2, -7 + 2) = -5`. Extend, even though the card is positive: `-5` is still smaller than `2` alone.
- `i = 4`: `min(-6, -5 - 6) = -11`. Extend. This is the smallest sum, the block from index 1 to index 4.
- `i = 5`: `min(1, -11 + 1) = -10`. Extend, but `w` stays at `-11`.

`T = -5` and `w = -11 < 0`, so the answer is `-5 - 2 · (-11) = 17`.

Example 2, `4 1 3 2`: `cur = 4 1 3 2`, because every time starting fresh is smaller than extending a positive sum. So `w = 1`, which is not negative, and the answer is `T = 10`.

Example 3, `-2 -5 -1`: `cur = -2 -7 -8`, `w = -8 = T`. The answer is `-8 - 2 · (-8) = 8`. The smallest block is the whole ledger, and the formula needs no special case for it.

Example 4, `6 -10 5 -4 -4 -4 7`: `cur = 6 -10 -5 -9 -13 -17 -10`, so `w = -17`, and `T = -4`. The answer is `-4 + 34 = 30`.

> **Note:** The check `w < 0` is the whole "turning over is optional" rule. Without it, the code is wrong exactly on ledgers where every entry is positive. With it, the code is right on all of them. One line, and it is the line most people forget.

**Why is it correct?** Every move is either no move, giving `T`, or turning over some block with sum `s`, giving `T - 2 · s`. The largest of all `T - 2 · s` comes from the smallest `s`, which is `w`, and Kadane for the minimum finds `w` because every block ends at some index `i`, and `cur` at that index is at most the sum of that block. So the best move gives `max(T, T - 2 · w)`, and that is `T - 2 · w` exactly when `w < 0`.

**A picture that helps.** Draw the running total of the ledger as a line that goes up on income and down on expense. A block's sum is how much the line falls (or rises) across it. The smallest block sum is the **deepest drop** of the line: from a peak to a later valley. Turning over that block mirrors the drop into a climb of the same height, so the end of the line moves up by twice the depth. If the line never drops anywhere, there is nothing to mirror.

**Complexity boxes.** The brute force is O(n^2). Can sorting help? No: the block must be consecutive in the original order. Can prefix sums help? Yes, and they give the same idea in another dress: the block `l..r` has sum `P[r + 1] - P[l]`, so the smallest block sum is the smallest `P[r + 1] - P[l]` with `l ≤ r`, which you can find with a running maximum of `P` in 1 pass. Both ways are O(n), and we cannot do better, because we must read every entry.

**The prefix view, worked out.** Let's check the "deepest drop" picture on Example 1 with numbers. The prefix sums are `P[0] = 0` and `P[i + 1] = P[i] + a[i]`:

| k | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|---|
| P[k] | 0 | 5 | 2 | -2 | 0 | -6 | -5 |

The block from index `l` to index `r` has sum `P[r + 1] - P[l]`. To make that as small as possible, we want a high `P[l]` early and a low `P[r + 1]` later. The highest point before the lowest point is `P[1] = 5`, and the lowest point after it is `P[5] = -6`. Their difference is `-6 - 5 = -11`, the same `w` that Kadane found, and it belongs to the same block, index 1 to index 4. In code this is a second 1-pass method: walk `k` from 1 to `n`, keep the largest `P` seen before `k`, and keep the smallest `P[k] - best` where `best` is that largest value. Both methods are O(n). We use the Kadane form because it is the tool of this chapter and needs no extra array, but it is worth seeing that the 2 methods are the same idea: "the smallest block ending here" is "the current prefix minus the highest prefix before it".

**Ties do not matter.** In the Kadane step, when `a[i]` and `cur + a[i]` are equal, it does not matter which one we keep: the value of `cur` is the same either way, and only the value is used. The same goes for 2 different blocks with the same smallest sum, as in the ledger `-3 4 -3`, where the first `-3` alone and the last `-3` alone both have sum -3. Both give the same new total `T - 2 · w`, and the statement asks only for the total.

## Writing The Solution

The plan fits in a few lines. Sanity checks first:

- Is `T` 64-bit, and is it the sum of **all** entries?
- Do `cur` and `w` start at the real first entry `a[0]`, not at 0? Starting `w` at 0 would happen to give the same answer here, because an empty block means "turn over nothing". Starting `cur` at 0 and the loop at index 1 would skip `a[0]` and is plainly wrong. Real starting values are the safe habit for every Kadane variant.
- Is the update `cur = min(a[i], cur + a[i])`, with `min`, not `max`?
- Is there a `w < 0` check before turning anything over?
- Is `2 * w` computed in 64 bits? In C++ `2 * w` with `long long w` is 64-bit. In Java `2 * w` with `long w` is too.

Here is the C++ program, the same one as in the code tabs:

```cpp
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);
    long long total = 0;
    for (int i = 0; i < n; i++) {
        cin >> a[i];
        total += a[i];
    }
    long long cur = a[0], worst = a[0];
    for (int i = 1; i < n; i++) {
        cur = min(a[i], cur + a[i]);
        worst = min(worst, cur);
    }
    long long ans = worst < 0 ? total - 2 * worst : total;
    cout << ans << '\n';
    return 0;
}
```

In the code `w` is called `worst`. `min` here is `std::min` on 2 `long long` values. Both arguments must have the same type, which is one more reason to keep `a` as `long long`.

And the Java program, line for line the same:

```java
import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] a = new long[n];
        long total = 0;
        for (int i = 0; i < n; i++) {
            a[i] = in.nextLong();
            total += a[i];
        }
        long cur = a[0], worst = a[0];
        for (int i = 1; i < n; i++) {
            cur = Math.min(a[i], cur + a[i]);
            worst = Math.min(worst, cur);
        }
        long ans = worst < 0 ? total - 2 * worst : total;
        System.out.println(ans);
    }
}
```

The `In` class of the full program reads numbers with a `BufferedReader` and a `StringTokenizer`, because `2 · 10^5` numbers is enough input for a slow reader to matter.

**What overflow looks like here.** Take the edge test of 4 entries, all `-10^9`. The right answer is `4 · 10^9`: turn over everything. A Java version that keeps `total`, `cur` and `worst` in `int` prints 0. The total `-4 · 10^9` wraps to `294967296`, `2 * worst` wraps to the same number, and their difference is 0. Nothing crashes and nothing warns. On the test with 70000 entries of `-10^9`, the same code prints `-917977088` instead of `70000000000000`.

**Test it against the brute force.** A short stress script is worth the 5 minutes it takes to write: make random ledgers with `n` up to 8 and entries from -5 to 5, run the fast solution and the brute force on each, and stop at the first difference. Small values make ties and zeros common, which is where `w < 0` versus `w <= 0` and the empty-block questions live. Such a loop finds "always turn over" within a few tries, because random ledgers with only positive entries show up often at small `n`. It finds "turn over the most negative card" at once. It does not find the `int` overflow, because small values give small totals; that needs a test with entries near `10^9` on purpose, which is why the hidden tests have several.

[[code-tabs]]

All 5 versions make the same 1 pass. The Python one sums the list with `sum` and then runs the `min` loop; Python integers never overflow, so the type question does not come up there, but the `worst < 0` check does. The C version does not even store the array: it updates `total`, `cur` and `worst` as each number is read. The JavaScript version uses plain numbers, which are exact up to about `9 · 10^15`, safely above our largest totals of about `2 · 10^14`.

## Testing / Reflection

Let's run the code on Sample 1. We watch `cur`, the smallest block sum ending at each index, and `worst`, the smallest so far, and then the final formula.

[[visual:flip-block-dry-run]]

`cur` becomes -3, -7, -5, -11, -10 after the first entry, `worst` ends at -11, and the program prints `-5 - 2 · (-11) = 17`.

**Time complexity:** O(n). 1 pass to read and add up, 1 pass of Kadane, O(1) work per entry. For `n = 2 · 10^5` that is about `4 · 10^5` simple steps, against about `2 · 10^10` for the brute force.

**Space complexity:** O(n) for the array as written, and O(1) beyond the input if you fold the Kadane step into the reading loop, as the C version does.

Interesting observations:

- **The move changes the answer by `-2 · s`.** Turning a whole-array question into "what does the move change?" reduced the problem to 1 block sum.
- **Maximum total means minimum block.** The lesson's Kadane finds the best block; here we need its mirror, the worst block, with `min` in place of `max`.
- **"At most 1" means a check.** The optional move becomes the 1 line `if (w < 0)`.
- **The answer is never negative.** Turning over everything gives `-T`, so the answer is at least the larger of `T` and `-T`.
- **The block may contain cards that get worse.** A small positive card between 2 negative runs is worth sacrificing to join them.

How we tested it:

- The brute force, trying every block plus no move, checked every small test.
- Ledgers where every entry is positive, at small and at `2 · 10^5` entries, catch "always turn over".
- Ledgers with a long negative block that holds a few small positives, and 1 single very negative entry far from it, catch "turn over the most negative card".
- Entries of `10^9` and `-10^9`, up to 70000 of them, push the totals to about `7 · 10^13` and catch `int`.
- `2 · 10^5` entries with random small values catch the O(n^2) brute force: it runs about 13.7 seconds against the 1 second limit.
- 1-entry ledgers check that a block of 1 entry, or no block, works at the smallest size.

Common mistakes:

- Turning over the block with the smallest sum even when that sum is positive.
- Turning over only the most negative entry.
- Keeping the total or the block sums in a 32-bit `int`.
- Using `max` in the Kadane step by habit, which finds the best block instead of the worst one.
- Printing the sum of the turned-over block instead of the total of the whole ledger.

Related problems in this chapter: `worst-loss-stretch` (the smallest block sum on its own, the exact tool used here), `best-stretch-one-deletion` (a different 1-time change to a block, solved with Kadane from both ends) and `circular-ring-best-sum` (where "total minus the worst block" appears again, for a circle).

Interview follow-ups:

- **What if you must turn over exactly 1 block?** Then the `w < 0` check goes away, and the answer is always `T - 2 · w`. For an all-positive ledger it turns over the smallest card.
- **What if you may turn over up to 2 blocks that do not overlap?** You want the 2 disjoint blocks with the smallest total sum: run Kadane for the minimum from the left and from the right, and join a left block with a right block at every split point.
- **What if turning over a block costs a fee `c`?** Then turn over only when `-2 · w > c`, that is, when the gain beats the fee.
- **What if you must print the block?** Remember the index where the current `cur` block started, and save it with the end index each time `w` improves.
- **What if instead of turning over you may double the block?** Doubling a block with sum `s` adds `s`, so now you want the block with the **largest** sum, plain Kadane, and the move helps only when that sum is positive.

**Revision card:** turning over a block with sum `s` makes the total `T - 2 · s`; find the smallest block sum `w` with `cur = min(a[i], cur + a[i])`; answer `T - 2 · w` if `w < 0`, else `T`; O(n); 64-bit.

**When a move changes part of an array, write down what the move adds to the answer first: here it is `-2 · s`, and the best move is simply the block with the smallest sum, used only if it helps.**
