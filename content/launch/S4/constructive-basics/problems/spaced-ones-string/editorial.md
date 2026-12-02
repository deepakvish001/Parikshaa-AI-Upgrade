## Problem

**For each test you get `n` parking slots in a row and `k` scooters. Print a row of `n` characters, `1` for a slot with a scooter and `0` for an empty slot, with exactly `k` scooters and no 2 scooters in neighbouring slots. Print `-1` if that is impossible.**

```
Input:
3
5 3
4 3
6 2

Output:
10101
-1
101000
```

In 5 slots, 3 scooters fit as `10101`: slots 1, 3 and 5, with an empty slot between each 2. In 4 slots, 3 scooters never fit, so `-1`. In 6 slots, 2 scooters can go in slots 1 and 3, and the rest stays empty.

A checker tests your row, so **any valid row is accepted**. `010010` would also be fine for the third test.

## Understand The Problem

Let's not jump to code. Let's first pin down what the row must look like.

The output for a test is a string `r` of length `n`. It must pass 3 tests:

- **Only `0` and `1`:** every character is a slot, empty or taken.
- **Exactly `k` ones:** all `k` scooters are parked, no more and no fewer.
- **No `11` anywhere:** for every `i`, `r[i]` and `r[i + 1]` are not both `1`.

The string is a single token with no spaces inside. A row of 5 slots is printed as `10101`, not as `1 0 1 0 1`.

The shape of the solution, before we know it:

```
read n, k -> if k scooters cannot fit: print -1 -> else build a row by a fixed rule -> print it
```

> **Note:** For "print any valid answer" problems the sample is one example of a valid answer. The judge does not compare your row with it. `101000`, `100100`, `010100` and `000101` are all correct for the third test; what matters is the 3 rules above.

### Questions about the input

- How many tests? **Up to 10^4.**
- How long is a row? **From 1 to 2 · 10^5 slots,** and all rows together have at most 5 · 10^5 slots.
- How many scooters? **From 0 to `n`.** `k = 0` is allowed: the row is all empty.

### Questions about the output

- Is the answer unique? **No,** except in a few cases, for example `k = 0` (all zeros) or `n = 5, k = 3` (only `10101`).
- What is printed for `-1`? **The 2 characters `-1` on their own line.**
- When is it `-1`? **When `k` is too large for `n` slots.** We have to find the exact limit.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Start with small rows by hand and ask: **what is the largest number of scooters that fits?**

**Example 1:** `n = 1, 2, 3, 4`.

**Why this example?** The first few sizes show the limit. With 1 slot, 1 scooter fits: `1`. With 2 slots, still only 1, because `11` is not allowed: `10`. With 3 slots, 2 fit: `101`. With 4 slots, still only 2: `1010` or `1001` or `0101`. The largest counts are 1, 1, 2, 2. That is `(n + 1) / 2`, rounded down.

**Example 2:** `n = 5, k = 3`.

**Why this example?** It is the tight case for an odd row. 3 scooters need 2 gaps between them, so at least `3 + 2 = 5` slots. 5 slots are exactly enough, and the only row is `10101`: a scooter at both ends. This example kills the guess "at most `n / 2` scooters", which gives 2 here.

**Example 3:** `n = 4, k = 3`.

**Why this example?** It is the first impossible case with `k` smaller than `n`. 3 scooters need 5 slots, and there are only 4. So the answer is `-1`.

Now the general rule. Put `k` scooters in a row with no 2 side by side. Between each 2 scooters that come one after the other there is at least 1 empty slot. There are `k - 1` such pairs, so the row needs at least `k` scooter slots plus `k - 1` empty slots: **`2k - 1` slots for `k ≥ 1`**. So `k` scooters fit only if `2k - 1 ≤ n`, that is `k ≤ (n + 1) / 2`. With whole numbers that is `k ≤ ⌈n / 2⌉`, which is `(n + 1) / 2` rounded down. And `k = 0` always fits.

Observations:

- **The limit is `(n + 1) / 2`, rounded down.** For even `n` that is `n / 2`; for odd `n` it is 1 more than `n / 2` rounded down.
- **The limit is reached** by putting scooters in slots 1, 3, 5, ..., which uses both ends when `n` is odd.
- **Fewer scooters are easier.** If `k` scooters fit in the first `2k - 1` slots, the rest of the row can just stay empty.
- **`k = 0` is not a special failure.** An empty row has no 2 scooters side by side.

There are usually many valid rows, and it helps to see how many. Take `n = 6, k = 2`. The rows are `101000`, `100100`, `100010`, `100001`, `010100`, `010010`, `010001`, `001010`, `001001` and `000101`: 10 rows. A neat way to count them: glue an empty slot to the right of every scooter except the last. Then `101000` becomes the blocks `[10] [1] 0 0 0`, and a row of `n` slots with `k` scooters turns into `n - k + 1` items, of which `k` are scooter blocks. Any arrangement of those items gives a valid row, and every valid row comes from exactly 1 arrangement. So the count is `C(n - k + 1, k)`, here `C(5, 2) = 10`. The count is 0 exactly when `k > n - k + 1`, that is `2k - 1 > n`: the same bound we found by counting gaps.

### Brute force

The plain way is to try every choice of `k` slots out of `n` and check the rule:

```
for every set of k slots, in dictionary order:
    if no 2 chosen slots are next to each other:
        print the row and stop
print -1
```

It is clearly correct, and it is our `brute.py`, which builds the row from the first good set. But there are `C(n, k)` sets. For `n = 40, k = 21` that is already about 1.3 · 10^11, and when no set works, all of them must be tried before printing `-1`. For `n = 2 · 10^5` the count is beyond astronomical. Even listing the `2^n` strings of 0s and 1s is hopeless for `n = 60`.

The brute force is still useful as a referee. On every row up to 16 slots and every `k` from 0 to `n`, it answers `-1` for exactly the pairs where `2k - 1 > n`, and finds a row for all the others. That is a quick, independent check of our bound: we did not use the formula to write the search, so if the formula were off by 1, for example `n / 2` instead of `(n + 1) / 2`, the 2 would disagree on rows like `n = 5, k = 3` at once.

> **Note:** For an exhaustive search, the case that hurts is the one with no answer: the search must look at every candidate before it may say `-1`. A construction with a proved bound says `-1` in 1 comparison.

### Optimal

Combine the bound and the observation "fill from the left":

```
if k > (n + 1) / 2: print -1
else:
    row = n zeros
    for j = 0 to k - 1: row[2j] = '1'      // slots 1, 3, 5, ...
    print row
```

In 0-based positions the scooters go to `0, 2, 4, ..., 2(k - 1)`.

Let's run the third sample from the start, `n = 6, k = 2`. The limit is `(6 + 1) / 2 = 3`, and 2 ≤ 3, so a row exists. Start with `000000`. `j = 0`: position 0 becomes `1`, `100000`. `j = 1`: position 2 becomes `1`, `101000`. Done: 2 scooters.

**Why is it valid?** Check the 3 rules when `k ≤ (n + 1) / 2`.

- **Inside the row:** the last scooter is at position `2(k - 1) = 2k - 2`. From `k ≤ (n + 1) / 2` we get `2k - 1 ≤ n`, so `2k - 2 ≤ n - 1`, the last position. Every scooter is inside the row.
- **Exactly `k` ones:** the positions `0, 2, ..., 2k - 2` are `k` different positions, and nothing else is set.
- **No `11`:** 2 scooters are at least 2 positions apart, so the slot between them stays `0`.

**Why is `-1` right when `k > (n + 1) / 2`?** By the counting argument, `k ≥ 1` scooters need at least `2k - 1` slots, and `k > (n + 1) / 2` means `2k - 1 > n`.

So the answer is `-1` **exactly** when `k > (n + 1) / 2`, and the checker uses the same test.

Now the wrong turns.

The first is the **bound `n / 2`**. It sounds natural, "1 scooter for every 2 slots", and it is right for even `n`. For `n = 5, k = 3` it prints `-1`. **This gives the wrong answer!** The row `10101` has 3 scooters. The lesson: a pattern like `10` repeated can end in the middle of a pair, and the half pair `1` at the end still holds a scooter. In C++ and Java, `(n + 1) / 2` with integers gives exactly `⌈n / 2⌉`.

The second is **filling from slot 2**, `0101...`. It looks the same as `1010...`, just shifted, and it is valid for most `k`. But it wastes slot 1. For odd `n` and the largest `k`, the last scooter would need slot `n + 1`, which does not exist. If the code builds `01` repeated `k` times and cuts it to `n` characters, the last scooter is silently lost: `n = 5, k = 3` prints `01010` with only 2 scooters. Starting from the very first slot is what makes the bound tight.

The third is **ignoring `k`** once the bound passes: printing the full alternating row `1010...`. It has the largest number of scooters, not `k` of them. For `n = 6, k = 2` it prints `101010` with 3. The construction must stop after `k` scooters and leave the rest empty.

The fourth is **printing `-1` for `k = 0`**, thinking "nothing to place, so no answer". The row of all zeros has exactly 0 scooters and no `11`, so it is a valid answer, and the only one.

**How would you write the checker?** Read `n` and `k`. If `k > (n + 1) / 2`, accept only `-1`. Otherwise read 1 token. Check that its length is exactly `n`, that it has only `0` and `1`, that it has exactly `k` ones, and that it does not contain `11`. Reject `-1` when a row exists, and reject leftover tokens at the end. Run the checker on your program for every `n` up to 50 and every `k` from 0 to `n`, and all 4 wrong turns above are caught within a second.

**C++: a row of zeros, then every second slot from the left.**

```cpp
int n, k;
cin >> n >> k;
if (k > (n + 1) / 2) {
    out += "-1\n";
    continue;
}
string s(n, '0');
for (int j = 0; j < k; j++) s[2 * j] = '1';
out += s;
out += '\n';
```

**Java: the same with a `char` array.**

```java
int n = in.nextInt(), k = in.nextInt();
if (k > (n + 1) / 2) {
    out.append("-1\n");
    continue;
}
char[] s = new char[n];
Arrays.fill(s, '0');
for (int j = 0; j < k; j++) s[2 * j] = '1';
out.append(s).append('\n');
```

`out.append(s)` with a `char[]` appends the characters, not the array's address, so the row is printed as text.

Fill-from-the-left is not the only correct construction. Filling from the right, `...0101` ending in slot `n`, is the mirror image and works for the same `k`. Spreading the scooters evenly also works when done carefully, but it needs division and rounding, and every rounding is a chance for 2 scooters to land side by side. In a contest, pick the construction that is easiest to prove: here, positions `0, 2, 4, ...`, where the proof is 3 lines.

On speed: the output can hold 5 · 10^5 characters. Building each row as a string and appending it to 1 big output is linear. Printing character by character with `cout << c` is also fine in C++ with `sync_with_stdio(false)`, but `System.out.print(c)` per character in Java would be very slow, because each call goes through a synchronised stream.

## Writing The Solution

Sanity checks first:

- Is the bound `(n + 1) / 2`, not `n / 2`?
- Does the first scooter go in slot 1, position 0?
- Does the loop stop after exactly `k` scooters?
- Does `k = 0` print a row of `n` zeros?
- Is the row printed as 1 string with no spaces?

[[code-tabs]]

All 5 programs check the bound, then start from a row of zeros and put a `1` at positions `0, 2, ..., 2k - 2`. JavaScript builds `"10"` repeated `k` times, adds zeros and cuts the string to `n` characters, which gives the same row.

## Testing / Reflection

Let's run the code on the first sample: `(5, 3)`, `(4, 3)` and `(6, 2)`.

[[visual:parking-dry-run]]

For 5 slots the limit is 3, and the scooters go to slots 1, 3 and 5. For 4 slots the limit is 2, so 3 scooters give `-1`. For 6 slots the 2 scooters go to slots 1 and 3, and slots 4 to 6 stay empty.

**Time complexity:** O(n) per test to build the row, so O(total of n) for the file, at most 5 · 10^5 steps.

**Space complexity:** O(n) for the row of 1 test and the output.

Interesting observations:

- **Counting gaps gives the bound.** `k` objects with a gap between each 2 need `2k - 1` places.
- **Rounding matters.** The limit is `⌈n / 2⌉`, not `⌊n / 2⌋`; odd rows hold 1 more.
- **Fill from one end.** Packing the scooters as far left as possible proves that every `k` up to the limit works.
- **Small `k` is not harder.** The same construction, stopped early, covers every `k` from 0 to the limit.

How we tested it:

- The exhaustive search `brute.py` checked every small test.
- Odd `n` with the largest `k` catches the bound `n / 2` and the fill from slot 2.
- `k` below the limit catches a row that ignores `k`.
- `k = 0` catches a program that treats an empty row as impossible.
- `k` just above the limit and `k = n` check the `-1` side.
- Rows of 2 · 10^5 slots and a total of 5 · 10^5 check speed and the largest output, about 500 KB.

Common mistakes:

- Using `n / 2` as the limit.
- Starting from slot 2 and losing a scooter on odd rows.
- Printing the full `1010...` row regardless of `k`.
- Printing `-1` for `k = 0`.
- Printing the row with spaces between the characters.

Related problems in this chapter: `far-apart-neighbours` (another "no 2 side by side" rule, on a permutation), `distinct-sum-target` (a bound, then a fill from one end) and `runs-binary-string` (a binary string with a given number of changes between neighbours).

Interview follow-ups:

- **What if 2 scooters need at least `g` empty slots between them?** The same counting: `k` scooters need `k + (k - 1)g` slots. Place them at positions `0, g + 1, 2(g + 1), ...`.
- **What if the slots form a circle?** Then slot 1 and slot `n` are neighbours too, and the limit drops to `n / 2` rounded down for `n ≥ 2`.
- **What if some slots are broken?** Split the row into stretches of good slots. A stretch of length `L` holds up to `(L + 1) / 2`, and the total is the sum over the stretches.
- **How many valid rows are there?** For `n` slots and `k` scooters it is `C(n - k + 1, k)`: choose `k` of the `n - k + 1` gaps around the empty slots.
- **What if you want the row that comes last in dictionary order?** Fill from the left as well; the row `1010...` with `k` ones, then zeros, is the largest, because a `1` early beats a `1` late.

**Revision card:** `k` ones in length `n`, no `11`: possible exactly when `k ≤ (n + 1) / 2` (counting `2k - 1` places); build `1` at positions `0, 2, ..., 2k - 2`, zeros elsewhere; traps: `n / 2`, starting at slot 2, ignoring `k`, `k = 0`.

**Count what a valid answer must use, turn the count into a bound, and then build the answer by packing from one end, so that the bound and the construction prove each other.**
