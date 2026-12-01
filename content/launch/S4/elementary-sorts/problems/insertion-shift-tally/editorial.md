## Problem

**A strip has `n` stamps with catalogue numbers `c_1 … c_n`. Sort it with insertion sort: for each stamp from the second on, pick it up, slide every stamp on its left with a strictly larger number one place right, and drop the stamp into the gap. One stamp moving one place is one shift. Print the total number of shifts.**

```
Input:
5
40 70 20 70 50

Output:
4
```

The 70 is already after 40, so 0 shifts. The 20 slides 70 and then 40 one place right: 2 shifts. The second 70 meets an equal 70 and stays. The 50 slides both 70s: 2 shifts. In all, 0 + 2 + 0 + 2 = 4.

## Understand The Problem

> **Note:** Insertion sort keeps a sorted part on the left that grows by one stamp at a time. Before stamp `i` is picked up, places 1 to `i − 1` are already in order. Keep that picture in mind and every step is easy to check.

Break the statement into parts:

- **The picked-up stamp is held aside.** The stamps on its left do not trade places with it. They slide right into the gap, one at a time.
- **Only strictly larger stamps slide.** The slide stops at the first stamp that is not larger, or at the left end.
- **A shift is one stamp moving one place.** If 3 stamps slide, that is 3 shifts, even though only 1 stamp was inserted.
- **We count shifts.** Not comparisons, and not how many stamps changed place.

The shape of the solution:

```
catalogue numbers -> one number, the shifts insertion sort makes
```

### Questions about the input

- How many stamps? **1 to 3000.** With 1 stamp there is nothing to insert.
- How big is a number? **Up to 10^9**, so an `int` holds it.
- Can numbers repeat? **Yes.** Duplicates never slide past each other.

### Questions about the output

- How big can the answer be? Each shift moves a larger stamp past a smaller one that started to its right, and such a pair never meets again. So there are at most as many shifts as pairs: `n(n − 1)/2 = 4498500` for `n = 3000`. That is far below 2147483647, so an `int` is enough.

## Coming Up With The Solution

Let's run some strips by hand.

**Example 1:** the sample, `40 70 20 70 50` → 4. Hand run from index 0:

- `i = 1`, key = 70. `a[0] = 40` is not larger. 0 shifts, 70 stays at index 1.
- `i = 2`, key = 20. `a[1] = 70` is larger: it moves to index 2 (shift 1). `a[0] = 40` is larger: it moves to index 1 (shift 2). The left end is reached, so 20 goes to index 0: `20 40 70 70 50`.
- `i = 3`, key = 70. `a[2] = 70` is not larger. 0 shifts.
- `i = 4`, key = 50. Both 70s slide (shifts 3 and 4), then `a[1] = 40` stops the slide. 50 goes to index 2: `20 40 50 70 70`.

**Why this example?** It has a slide to the left end, a slide that stops in the middle, and an equal stamp that must not slide.

**Example 2:** `10 20 30 40 60 50` → 1.

**Why this example?** The strip is nearly sorted. Each of the first 5 stamps costs only 1 comparison, and 50 costs 1 shift. This is where insertion sort shines.

**Example 3:** `8 8 3 8 3` → 5.

**Why this example?** Duplicates everywhere. The last 3 slides three 8s and must stop at the first 3. A program that also passes equal numbers counts many more shifts.

Observations:

- The work of insertion sort is about `n` comparisons that stop a slide, plus 1 step per shift. So the time is **O(n + shifts)**. A sorted strip costs O(n), a reversed one O(n²).
- Each shift fixes exactly one out-of-order pair (an **inversion**: a larger stamp before a smaller one). So the number of shifts equals the number of inversions at the start. Bubble sort makes the same number of swaps on the same strip.
- Because equal stamps never pass each other, insertion sort is **stable**.

### Brute force

The most direct picture: move the new stamp left by swapping it with its left neighbour while that neighbour is strictly larger. Each swap is one shift of the larger stamp.

```
for i in 1 .. n - 1:
    j = i
    while j > 0 and a[j - 1] > a[j]:
        swap a[j - 1], a[j]
        shifts = shifts + 1
        j = j - 1
```

It is correct and clear. Each swap is 3 writes, so it does about 3 times the memory work of the real insertion sort, but at most 4498500 swaps for `n = 3000` is still fast.

### Optimal

The lesson's insertion sort holds the key aside instead of swapping it along. Each step is one copy, `a[j + 1] = a[j]`, and the key is written once at the end. We add 1 to the counter at every copy. The time is O(n + shifts), which is O(n²) in the worst case, but there is no way to avoid that here if we simulate, and the limit `n ≤ 3000` is chosen so that O(n²) is fine.

To be honest about it: the brute force and the optimal have the same time complexity. The optimal is simply the real algorithm, with fewer writes per step, and it is the version you will use in later problems where the strip itself matters.

Now the tempting wrong turns.

**Wrong turn 1: `a[j] >= key`.** "Equal is fine to pass." **But this gives the wrong answer!** The key slides past stamps with the same number. On `6 6 6 6 6` it counts 10 shifts instead of 0, and the sort is no longer stable.

**Wrong turn 2: count once per insertion.** Some people add 1 when a stamp "moved". On the sample that gives 2, because 20 and 50 moved, but 4 stamps actually slid.

**Wrong turn 3: count the comparisons.** Putting `count++` before the test also counts the last comparison, the one that stops the slide. On a sorted strip that gives `n − 1` instead of 0.

> **Note:** Put the counter on the line that does the shift, `a[j + 1] = a[j]`, and nowhere else. Then the count means exactly what the statement says.

## Writing The Solution

Sanity checks first:

- Does `i` start at the second stamp (index 1)?
- Is the slide test `j >= 0 && a[j] > key`, checking `j >= 0` first?
- Is the counter increased once per copy?
- Is the key written to `a[j + 1]` after the loop?
- For `n = 1`, does the outer loop simply not run and print 0?

The C++ program:

```cpp
int shifts = 0;
for (int i = 1; i < n; i++) {
    int key = a[i];
    int j = i - 1;
    while (j >= 0 && a[j] > key) {
        a[j + 1] = a[j];
        shifts++;
        j--;
    }
    a[j + 1] = key;
}
cout << shifts << '\n';
```

The same in Java. No swap is needed at all, because insertion sort copies instead of swapping:

```java
int shifts = 0;
for (int i = 1; i < n; i++) {
    int key = a[i];
    int j = i - 1;
    while (j >= 0 && a[j] > key) {
        a[j + 1] = a[j];
        shifts++;
        j--;
    }
    a[j + 1] = key;
}
System.out.println(shifts);
```

[[code-tabs]]

The order inside the condition matters: `j >= 0` is tested first, so `a[-1]` is never read when the slide reaches the left end.

## Testing / Reflection

Let's run the code on sample 1 and watch each slide and each drop of the key.

[[visual:stamp-shift-dry-run]]

**Time complexity:** O(n + shifts): O(n) for a sorted strip, O(n²) in the worst case (4498500 shifts for a reversed strip of 3000).

**Space complexity:** O(n) for the strip; the key is one extra variable.

Edge cases the tests cover:

- 1 stamp, and 2 stamps in and out of order.
- All numbers equal, and pairs like `2 2 1 1`, where passing equals would count too many.
- The smallest stamp last (one long slide) and the largest first (many slides of 1).
- Nearly sorted strips of 3000 stamps, with only a few shifts.
- The reversed strip, the largest answer.

Common mistakes:

- `>=` instead of `>`.
- Counting stamps that moved, or comparisons, instead of shifts.
- Testing `a[j] > key` before `j >= 0`.
- Forgetting to put the key back with `a[j + 1] = key`.

Related problems in this chapter: `bubble-swap-tally` gets the same number for bubble sort's swaps, and `register-after-k-insertions` prints the strip after the first `k` insertions.

Interview follow-ups:

- **Why do bubble sort's swaps and insertion sort's shifts give the same count?** Both move one larger item past one smaller neighbour per step, which fixes exactly one inversion.
- **If each number is at most `k` places from its sorted place, how fast is insertion sort?** Each stamp slides at most `k` places, so O(n · k).

**Revision card:** key aside; slide while `j >= 0 && a[j] > key`; count 1 per copy; shifts = inversions, at most `n(n − 1)/2`; O(n + shifts).

**Insertion sort pays only for the disorder it finds: one step per shift, and almost nothing for a strip that is already in order.**
