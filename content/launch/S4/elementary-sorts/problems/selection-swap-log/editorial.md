## Problem

**Sort `n` lot numbers `w[1..n]` with selection sort. In pass `i` find the first place `j` of the smallest number among places `i..n`; if `j ≠ i`, swap places `i` and `j` and write `i j`. Print every written line, then the number of swaps.**

```
Input:
6
3 1 2 2 5 4

Output:
1 2
2 3
3 4
5 6
4
```

Pass 1 brings the 1 from place 2 to the front. Pass 2 brings a 2 from place 3, the first of the 2 twos. Pass 3 brings the other 2 from place 4. Pass 4 finds 3 already the smallest of `3 5 4`, so nothing is written. Pass 5 swaps 5 and 6. That is 4 swaps.

## Understand The Problem

Let's not jump to code. This task is a pure simulation, so every detail of the rule must be exact.

Break the statement into parts:

- **There are `n - 1` passes.** Pass `i` fixes place `i`. After pass `n - 1` the last crate is in place by itself.
- **The minimum is taken from places `i..n`,** the part not yet fixed, never from the whole rack.
- **On a tie, the first place wins.** If the smallest number appears at places 3 and 4, then `j = 3`.
- **A pass with `j = i` writes nothing.** It is not "swap `i` with `i`"; it is no swap at all.
- **Positions are 1-based,** and the count comes last.

The shape of the solution:

```
for each pass i: j = first minimum of i..n -> if j != i: swap, write "i j" -> finally write the count
```

> **Note:** In a simulation task, the output is a record of the steps, not just the final result. 2 programs can sort the rack correctly and still print different logs. So the tie rule and the skip rule matter as much as the sorting.

### Questions about the input

- How many crates? **From 1 to 2000.** With `n = 1` there is no pass.
- How big is a lot number? **From 1 to 10^9.** An `int` is enough; we only compare and move them.
- Can numbers repeat? **Yes.** That is exactly why the tie rule exists.

### Questions about the output

- How many lines? **The number of swaps plus 1.** At most `n - 1` swaps, because each pass makes at most 1.
- What if nothing moves? **Only the line `0`.**
- Is the log unique? **Yes.** The rule fixes every `j`.

## Coming Up With The Solution

Let's run some racks by hand.

**Example 1:** `3 1 2 2 5 4` → `1 2`, `2 3`, `3 4`, `5 6`, then 4.

**Why this example?** It has a repeated minimum (the 2s at places 3 and 4), so the first-place rule decides pass 2. It also has pass 4, where the crate is already in place and nothing is written.

**Example 2:** `5 5 7 9` → just 0.

**Why this example?** A sorted rack: every pass finds `j = i`. The equal 5s check that "already the smallest" includes the case where a later crate has the same number.

**Example 3:** `8 6 4 2` → `1 4`, `2 3`, then 2.

**Why this example?** A reversed rack looks like the worst case, but selection sort fixes 2 places with each of its first swaps here: after `1 4` the 8 is already at the end. It needs only 2 swaps, not 3.

Now the pass-by-pass state for Example 1:

- Pass 1, places 1..6 `3 1 2 2 5 4`: smallest 1 at place 2. Swap → `1 3 2 2 5 4`.
- Pass 2, places 2..6 `3 2 2 5 4`: smallest 2, first at place 3. Swap → `1 2 3 2 5 4`.
- Pass 3, places 3..6 `3 2 5 4`: smallest 2 at place 4. Swap → `1 2 2 3 5 4`.
- Pass 4, places 4..6 `3 5 4`: smallest 3 at place 4. Skip.
- Pass 5, places 5..6 `5 4`: smallest 4 at place 6. Swap → `1 2 2 3 4 5`.

### Brute force

The plainest program does each pass in 2 steps: copy the rest of the rack, take its minimum with a library call, then search again for the first place of that value.

```
for i = 1 to n - 1:
    m = min(w[i..n])
    j = first place of m in w[i..n]
    if j != i: swap w[i], w[j]; write "i j"
write the count
```

This is correct and easy to trust, because "first place" comes straight from a search that starts at the left. It costs about 2 scans per pass, about `n²` steps in all: 4 · 10^6 for `n = 2000`. That is fine here. For this task there is no faster idea to find: the log needs the state after every pass, so we must really run every pass.

### Optimal

The cleaner version finds the minimum and its first place in 1 scan. Start with `j = i`, walk `k = i + 1 .. n`, and move `j` only when `w[k] < w[j]`, **strictly smaller**. An equal value later does not move `j`, so `j` stays at the first minimum.

```cpp
for (int i = 1; i < n; i++) {
    int j = i;
    for (int k = i + 1; k <= n; k++)
        if (a[k] < a[j]) j = k;      // strict: the first minimum stays
    if (j == i) continue;            // already in place: write nothing
    swap(a[i], a[j]);
    swaps++;
    cout << i << " " << j << "\n";
}
cout << swaps << "\n";
```

```java
for (int i = 1; i < n; i++) {
    int j = i;
    for (int k = i + 1; k <= n; k++)
        if (a[k] < a[j]) j = k;      // strict: the first minimum stays
    if (j == i) continue;            // already in place: write nothing
    int t = a[i]; a[i] = a[j]; a[j] = t;
    swaps++;
    out.append(i).append(' ').append(j).append('\n');
}
out.append(swaps).append('\n');
```

Now the tempting wrong turn. "The minimum is the smallest, so `<=` or `<` should not matter." **But this gives the wrong answer!** With `<=`, `j` moves to every equal value it meets, so it ends at the **last** minimum. On `1 2 1`, pass 1 should find the 1 at place 1 and write nothing. With `<=`, `j` ends at place 3 and the log gets `1 3`, a swap of 2 equal crates that the porters are paid for and nobody needed.

> **Note:** Java has no `swap` for 2 elements of an `int[]`. A helper `static void swap(int x, int y)` compiles but swaps only its own copies, because Java passes an `int` by value. The array never changes, every later pass sees the old rack, and the log goes wrong from the second line. Write the 3 assignments in place, or pass the array and the 2 indices.

## Writing The Solution

Sanity checks first:

- Does pass `i` scan only places `i..n`?
- Is the comparison strict `<`, so the first minimum stays?
- Is a pass with `j == i` skipped without writing anything?
- Are the printed places 1-based, with the count on the last line?
- Is the swap a real swap of the array elements?

[[code-tabs]]

C++, Java and C use a 1-based array and print `i` and `j` directly. Python and JavaScript use a 0-based list and print `i + 1` and `j + 1`. C++ uses `swap(a[i], a[j])`; Python swaps with `a[i], a[j] = a[j], a[i]`; Java, C and JavaScript use a temporary variable. Every program collects the lines and prints them at the end.

## Testing / Reflection

Let's run the code on Example 1 and watch the 4 swaps and the 1 skipped pass.

[[visual:swap-log-dry-run]]

Pass 2 is the one to watch: the scan sees the 2 at place 3 first and keeps it, even though another 2 waits at place 4. Pass 4 shows a pass that writes nothing.

**Time complexity:** O(n²). Pass `i` makes `n - i` comparisons, so about `n² / 2` in all, 2 · 10^6 for `n = 2000`. There are at most `n - 1` swaps, which is the famous strength of selection sort: few moves, many comparisons.

**Space complexity:** O(n) for the rack and the log.

Interesting observations:

- **Selection sort makes at most `n - 1` swaps,** whatever the input. Bubble sort can make about `n² / 2`. That is why it suits heavy crates.
- **The comparisons do not depend on the input.** A sorted rack still costs `n² / 2` comparisons; selection sort has no early stop.
- **The tie rule decides stability.** Even with the first minimum, the long-distance swap can jump a crate over an equal one, so selection sort is not stable. The task `stable-result-check` asks exactly when a sorted order keeps equal keys in place.

Common mistakes:

- `<=` in the scan, which picks the last minimum.
- Writing `i i` for a pass with nothing to move.
- A Java `swap(int x, int y)` helper that changes nothing.
- Scanning from place 1 in every pass instead of from place `i`.
- Printing 0-based places.

Edge cases the tests cover: `n = 1`, 2 crates in both orders and equal, all equal, a repeated minimum, a crate in place with a later copy of its number, a rack turned by 1 (a swap in every pass, `n - 1` lines), racks with a single swap, and big racks with only 2 or 3 distinct numbers.

Interview follow-ups:

- **What if the rack must be sorted from largest to smallest?** Pick the first maximum with a strict `>`.
- **Can you get the same number of swaps without the log?** Yes: count the passes with `j ≠ i`; it is still O(n²) comparisons.

**In a simulation, the log is the answer: get the tie rule, the skip rule and the swap itself exactly right.**
