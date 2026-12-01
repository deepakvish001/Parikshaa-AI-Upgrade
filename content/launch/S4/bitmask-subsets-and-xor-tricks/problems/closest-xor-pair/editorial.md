## Problem

**Given `n` lamp board codes `a[1..n]`, each below `2^30`, print the smallest `a[i] ^ a[j]` over all pairs `i < j`. Flipping bulb `b` costs `2^b` paise, so `a[i] ^ a[j]` is the cost of making 2 boards look the same.**

```
Input:
7
13 6 25 9 30 3 20

Output:
4
```

The cheapest pair is the boards with codes 9 and 13. In binary they are `01001` and `01101`: they differ only in bit 2, so the electrician flips 1 bulb, and it costs `2^2 = 4` paise. No other pair is that cheap.

## Understand The Problem

Let's not jump to code. Let's first be sure what the cost of a pair means, because it decides everything else.

**What does `a[i] ^ a[j]` count?** XOR puts a 1 in every bit where the 2 codes differ, and a 0 where they agree. A 1 in bit `b` of the XOR means "bulb `b` must be flipped", and it adds `2^b` to the value. So the XOR of 2 codes is exactly the sum of `2^b` over the bulbs that differ. That is the cost in the story.

**Which bulb matters most?** The highest one that differs. Bit `b` alone is worth `2^b`, and all the bits below it together are worth at most `2^0 + 2^1 + ... + 2^(b - 1) = 2^b - 1`, which is less. So:

- **Rule 1:** an XOR whose highest 1 is bit `b` lies between `2^b` and `2^(b + 1) - 1`.
- **Rule 2:** to compare 2 XOR values, compare their highest 1 bits first. The one with the lower highest bit is smaller, whatever the lower bits say.

Rule 2 is the whole problem in a nutshell. 2 boards are cheap to pair when they agree on all the high bulbs and differ only low down.

> **Note:** In an interview, ask early: "Can 2 codes be equal, and is a pair 2 positions or 2 different values?" Here codes can repeat, and a pair is 2 different boards `i < j`. So 2 boards with the same code are a real pair, and their cost is 0. That 1 answer changes what the code must do.

The shape of the solution, before we know it:

```
read n and a[1..n] -> find the cheapest pair, faster than trying all pairs -> print 1 number
```

We do not know the middle step yet, but we know the input, the output, and that "all pairs" will be too slow.

### Questions about the input

- How many boards? **From 2 to 2 · 10^5.** So there is always at least 1 pair.
- How big is a code? **From 0 to 2^30 - 1, that is 1073741823.** 30 bits, bits 0 to 29.
- Can a code be 0? **Yes:** a board with every bulb off.
- Can codes repeat? **Yes.** That is the case where the answer is 0.
- Are the codes sorted? **No.** They come in any order.

### Questions about the output

- How many numbers? **Exactly 1.**
- How big can it be? **At most 2^30 - 1,** when the only 2 boards are `0` and `1073741823`. That fits in a 32-bit `int`, which holds up to `2147483647`. No 64-bit type is needed here, because an XOR never has a bit higher than the highest bit of its inputs.
- Can it be 0? **Yes,** exactly when 2 boards have the same code.
- Do we print which pair? **No,** only the cost. If several pairs tie, the output is the same.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work some examples by hand first.

**Example 1:** Sample 1, `13 6 25 9 30 3 20` → `4`.

**Why this example?** It has 7 codes in a random order, and the best pair (9 and 13) is not next to each other in the input. It also has a pair of close numbers, 3 and 6, that is not the best pair. It is small enough to keep in the head.

**Example 2:** `7 8 10` → `2`.

**Why this example?** It is the trap in its cleanest form. 7 and 8 are only 1 apart, but `7 = 0111` and `8 = 1000` differ in all 4 low bits, so `7 ^ 8 = 15`. 8 and 10 are 2 apart, yet `8 = 1000` and `10 = 1010` differ only in bit 1: `8 ^ 10 = 2`. Close numbers are not always cheap.

**Example 3:** `17 5 17 40` → `0`.

**Why this example?** It has a repeated code. 2 boards that already match cost 0, and nothing can beat 0. A solution that throws away repeats misses this pair.

**Example 4:** `0 1073741823` → `1073741823`.

**Why this example?** It is the edge where `n = 2`, there is only 1 pair, and the cost is the largest possible: the 2 boards differ in all 30 bulbs. It checks that the starting value of "best so far" is large enough and that nothing overflows.

Let's start from index 0 and solve Example 1 the plain way, trying every pair. We write the codes 0-based as `a[0..6] = 13 6 25 9 30 3 20`.

- `a[0] ^ a[1] = 13 ^ 6 = 1101 ^ 0110 = 1011 = 11`. Best so far: 11.
- `a[0] ^ a[2] = 13 ^ 25 = 01101 ^ 11001 = 10100 = 20`. Still 11.
- `a[0] ^ a[3] = 13 ^ 9 = 1101 ^ 1001 = 0100 = 4`. Best so far: 4.
- `a[0] ^ a[4] = 13 ^ 30 = 19`, `a[0] ^ a[5] = 13 ^ 3 = 14`, `a[0] ^ a[6] = 13 ^ 20 = 25`. Still 4.
- From `a[1] = 6`: `6 ^ 25 = 31`, `6 ^ 9 = 15`, `6 ^ 30 = 24`, `6 ^ 3 = 5`, `6 ^ 20 = 18`. Still 4.
- From `a[2] = 25`: `25 ^ 9 = 16`, `25 ^ 30 = 7`, `25 ^ 3 = 26`, `25 ^ 20 = 13`. Still 4.
- From `a[3] = 9`: `9 ^ 30 = 23`, `9 ^ 3 = 10`, `9 ^ 20 = 29`. Still 4.
- The last 3 pairs: `30 ^ 3 = 29`, `30 ^ 20 = 10`, `3 ^ 20 = 23`. The answer is 4.

That is 21 pairs for 7 boards, `7 · 6 / 2`. It works, and it is our brute force.

Observations:

- **The answer is decided by the highest bulb that differs.** 9 and 13 agree on bits 4, 3, 1 and 0, and differ only in bit 2. Every other pair differs somewhere at bit 3 or higher, or in more bits.
- **Equal codes give 0 at once.** No pair can beat 0.
- **The answer is at least 0 and at most `2^30 - 1`.** So "best so far" can start at `2^30 - 1`.
- **We need something better than all pairs.** With 2 · 10^5 boards there are about 2 · 10^10 pairs.

**A wrong turn first.** "Cheap pair" sounds like "similar codes", and "similar" sounds like "close numbers". So a natural plan is: sort, find the 2 neighbours with the smallest difference, and print their XOR. On Example 2 the smallest difference is `8 - 7 = 1`, and the plan prints `7 ^ 8 = 15`. **But this gives the wrong answer!** The answer is `8 ^ 10 = 2`. On Example 1 the same plan picks 3 and 6 (difference 3) and prints 5, while the answer is 4. Numbers that are close can sit on 2 sides of a power of 2, like 7 and 8, or `2^29 - 1` and `2^29`, which are 1 apart and differ in all 30 bits. **Lesson: the size of a difference and the size of an XOR are different things. XOR cares about the highest differing bit, not about the distance.**

There is a true link, though, and it is worth knowing: `x ^ y ≥ |x - y|` for all non-negative `x` and `y`. XOR is subtraction without borrowing, and a borrow can only make a number smaller. So a small XOR forces a small difference, but a small difference does not force a small XOR.

**A second wrong turn.** Someone guesses "the best pair is next to each other" and checks only neighbours in the input order: `13 ^ 6`, `6 ^ 25`, and so on. On Example 1 those XORs are 11, 31, 16, 23, 29, 23, and the plan prints 11. **But this gives the wrong answer!** 9 and 13 are 3 places apart in the input. **Lesson: "next to each other" only means something after we put the codes in an order that matches the question. The order in which the input arrives carries no information.**

### Brute force

Try every pair:

```
best = 2^30 - 1
for i = 0 .. n - 1:
    for j = i + 1 .. n - 1:
        best = min(best, a[i] ^ a[j])
print best
```

It is clearly correct: it looks at every pair `i < j` exactly once. It also handles repeats, because 2 equal codes give 0 and 0 wins.

How slow is it? There are `n(n - 1)/2` pairs. For `n = 2 · 10^5` that is about `2 · 10^10` XORs and comparisons. Even at 10^9 simple steps per second, that is 20 seconds against a 1 second limit. In our tests the C++ version takes about 5 seconds on 1.2 · 10^5 boards and about 14 seconds on 2 · 10^5 boards. It is a fine checker for small tests.

Where is the waste? Most pairs are hopeless. In Example 1, 13 and 30 already differ in bit 4, so their XOR is at least 16, while a pair like 9 and 13 agrees on all bits above bit 2. If we could look only at pairs that agree on as many high bits as possible, we would skip almost everything.

### Optimal

**Idea: sort the codes.** Sorting puts codes that share their high bits next to each other. Think of the codes as words in a dictionary: words that share a long beginning sit together. In binary, with every code written with 30 digits, the "beginning" is the high bits, and sorted order is dictionary order.

**The key claim.** Take any 3 codes in sorted order, `x ≤ y ≤ z`. Then

```
x ^ z ≥ min(x ^ y, y ^ z)
```

In words: the outer pair is never cheaper than both inner pairs.

**Proof, from the highest differing bit.** If `x = z`, then `x = y = z` and all 3 XORs are 0, so the claim holds. Otherwise let `b` be the highest bit where `x` and `z` differ. Because `x < z`, bit `b` is 0 in `x` and 1 in `z`, and above bit `b` they agree. Call that shared top part `P`.

- **`y` also starts with `P`.** All numbers that start with `P` and then a 0 at bit `b` form 1 block of consecutive numbers, and those with `P` and then a 1 form the next block. `x` is in the first block and `z` in the second, and `y` lies between them, so `y` is in one of those 2 blocks too. So `y` agrees with both on every bit above `b`.
- **Case 1: bit `b` of `y` is 0.** Then `x` and `y` agree on bit `b` and everything above it. They can differ only below bit `b`, so `x ^ y ≤ 2^b - 1 < 2^b ≤ x ^ z`.
- **Case 2: bit `b` of `y` is 1.** Then `y` and `z` agree on bit `b` and above, and the same argument gives `y ^ z < 2^b ≤ x ^ z`.

Either way one inner pair is strictly cheaper than `x ^ z`, which is even stronger than the claim.

**Let's check the proof on real codes from Example 1.** Take `x = 6`, `y = 9`, `z = 13`, in 5 bits `00110`, `01001`, `01101`. The highest bit where 6 and 13 differ is bit 3: 6 has a 0 there and 13 has a 1. Above bit 3 both have `0`. The middle code 9 also starts with `0`, as the proof says, and its bit 3 is 1, so we are in Case 2: `9 ^ 13 = 4`, which is below `2^3 = 8`, while `6 ^ 13 = 11` is at least 8. Now take `x = 3`, `y = 6`, `z = 9`, that is `00011`, `00110`, `01001`. The highest bit where 3 and 9 differ is again bit 3, and this time the middle code 6 has a 0 there: Case 1, and `3 ^ 6 = 5` is below 8, while `3 ^ 9 = 10` is not. In both cases the outer pair loses to a neighbour pair, by the bit the proof points at.

**From the claim to the answer.** Sort the codes into `s[0] ≤ s[1] ≤ ... ≤ s[n - 1]`. Take a cheapest pair `s[i]`, `s[j]` with `i < j`. If `j = i + 1`, they are neighbours. If not, pick any `k` between them. By the claim, `s[i] ^ s[k]` or `s[k] ^ s[j]` is at most `s[i] ^ s[j]`, so that pair is also a cheapest pair, and its 2 positions are closer together. Repeat, and the gap shrinks every time until it is 1. So **some cheapest pair is a pair of sorted neighbours**, and the answer is

```
answer = min over i = 1 .. n - 1 of s[i - 1] ^ s[i]
```

Only `n - 1` pairs to check instead of `n(n - 1)/2`.

**Repeats need no special care.** Equal codes land next to each other after sorting, and their XOR is 0. So the formula finds the 0 by itself.

Let's walk Example 1. Sorted, the codes are 3, 6, 9, 13, 20, 25, 30. In 5 bits:

| i | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|---|
| s[i] | 3 | 6 | 9 | 13 | 20 | 25 | 30 |
| binary | 00011 | 00110 | 01001 | 01101 | 10100 | 11001 | 11110 |
| s[i - 1] ^ s[i] | - | 5 | 15 | 4 | 25 | 13 | 7 |

The smallest neighbour XOR is 4, from 9 and 13. Look at the binary column: 9 and 13 share the top part `01` and then bit 2 splits them. The pair 6 and 9 is close in value but splits already at bit 3, so it costs 15.

And Example 2, sorted `7 8 10`: the neighbours give `7 ^ 8 = 15` and `8 ^ 10 = 2`, so the answer is 2. The outer pair is `7 ^ 10 = 13`. The claim says it cannot beat both neighbours, and indeed `13 > 2`.

Example 3, sorted `5 17 17 40`: the neighbours give `5 ^ 17 = 20`, `17 ^ 17 = 0`, `17 ^ 40 = 57`. The answer is 0, found with no extra code.

> **Note:** The claim is about the outer pair of 3 sorted codes. It does not say the neighbour XORs are sorted or small in general. In Example 1 the neighbour XORs go 5, 15, 4, 25, 13, 7, up and down. We still need the minimum over all `n - 1` of them.

**C++.**

```cpp
sort(a.begin(), a.end());
int best = (1 << 30) - 1;
for (int i = 1; i < n; i++) {
    int x = a[i - 1] ^ a[i];
    best = min(best, x);
}
cout << best << '\n';
```

`best` starts at `2^30 - 1`, the largest XOR 2 codes can have, so the first neighbour pair always replaces it or ties it. `int` is enough, because every code and every XOR stays below `2^30`.

**Java.**

```java
Arrays.sort(a);
int best = (1 << 30) - 1;
for (int i = 1; i < n; i++) {
    int x = a[i - 1] ^ a[i];
    best = Math.min(best, x);
}
System.out.println(best);
```

`Arrays.sort` on an `int[]` sorts the numbers in place in O(n log n). It is a dual-pivot quicksort for primitive arrays; on our tests it is fast, and it needs no boxing into `Integer`.

**Why is it correct, in 1 paragraph?** Every pair the code checks is a real pair of boards, so the printed value is a real cost, and it is at least the true answer. And by the claim there is a cheapest pair among sorted neighbours, which the code checks, so the printed value is at most the true answer. Both together give equality.

**Complexity boxes.** The brute force is O(n^2). What could be better? A single pass with a hash map does not help, because "smallest XOR" is not a lookup of 1 exact value. O(n log n) is what sorting gives, and sorting is exactly what makes the cheap pairs neighbours. After the sort, the scan is O(n). A binary trie of the bits would also give O(30 · n), but we do not need it here: the sort is simpler and fast enough.

## Writing The Solution

If the claim is clear, the code is 4 lines after reading. Sanity checks first:

- Is the array sorted before the scan?
- Does the scan start at `i = 1` and compare `a[i - 1]` with `a[i]`, so it never reads past the end?
- Does `best` start at `2^30 - 1` (or at the first neighbour XOR), not at 0?
- Are repeats kept? No set, no "skip equal values".
- Does `^` stand inside parentheses when mixed with other operators? In C++, Java and JavaScript `^` binds more weakly than `==`, `<` and `+`, so `a[i - 1] ^ a[i] < best` means `a[i - 1] ^ (a[i] < best)`. Store the XOR in a variable first, as the code does.

**About the input size.** The largest tests have up to 2 · 10^5 codes, close to 900 KB of input. C++ uses `ios::sync_with_stdio(false)` and `cin.tie(nullptr)`, and Java uses the small `In` class with a `BufferedReader`, as always. The output is 1 number, so printing is not an issue.

**Test it against the brute force.** A proof is good, a stress test is a second witness. Write a small script that makes random inputs with `n` up to 8 and codes up to 31, runs the fast solution and the all-pairs brute force on each, and stops at the first difference. Small codes give many repeats and many pairs on 2 sides of a power of 2, which are exactly the cases that break the wrong ideas. The "closest numbers" plan fails within a few tries, and so does "neighbours in input order". The sorted scan never fails, which is what the proof promised.

[[code-tabs]]

The 5 references are the same program: read, sort, scan neighbours, print. The Python version uses `sorted` on the parsed integers. The C version uses `qsort` with a comparator that returns `(x > y) - (x < y)`, which avoids the overflow of `x - y` for large values. In JavaScript, `^` works on 32-bit integers, which is exact for codes below `2^30`. Be careful with sorting there: a plain array's `sort()` with no comparator sorts as text, so `[10, 9]` stays `[10, 9]`. The reference puts the codes in an `Int32Array`, whose `sort()` compares numbers.

## Testing / Reflection

Let's run the code on Sample 1. We watch the sorted array and each neighbour pair, with the smallest XOR so far.

[[visual:twin-boards-dry-run]]

After sorting, the neighbour XORs are 5, 15, 4, 25, 13, 7, and the smallest so far goes 5, 5, 4, 4, 4, 4. The code prints 4.

**Time complexity:** O(n log n) for the sort and O(n) for the scan, so O(n log n) in all. For `n = 2 · 10^5` that is about `3.5 · 10^6` comparisons for the sort, against about `2 · 10^10` pairs for the brute force.

**Space complexity:** O(n) for the array of codes. The scan itself needs only `best` and `x`.

Interesting observations:

- **The highest differing bit decides an XOR.** Bit `b` outweighs all lower bits together. Many bit problems turn on this 1 fact.
- **Sorted order is dictionary order on the bits.** Codes with a long shared top part are neighbours, which is why sorting groups the cheap pairs.
- **The outer pair never wins.** For `x ≤ y ≤ z`, `x ^ z` is never smaller than both `x ^ y` and `y ^ z`. This "the middle one is at least as good" pattern also shows up for the smallest difference, the smallest `|x - y|`, which is a special case of the same idea.
- **`x ^ y ≥ |x - y|`.** A small XOR forces close numbers, but close numbers do not force a small XOR (7 and 8).
- **The largest XOR pair is a different problem.** The neighbour trick does not work for the largest XOR: there you want the 2 codes to differ as high as possible, and the standard tool is a binary trie, which comes in a later stage.

How we tested it:

- The brute force, trying all pairs, checked every small test.
- The samples and a special trap test catch "closest numbers = cheapest pair": in that test every pair 1 apart has XOR at least 7, and 1 pair 2 apart has XOR 2.
- Codes that sit on 2 sides of a power of 2, like `1023 1024` and `2^29 - 1`, `2^29`, check the same trap at the edge.
- Tests where the best pair is far apart in the input catch "neighbours in input order".
- Tests with repeated codes among other codes catch "drop repeats first".
- `n = 2` tests, all codes equal, all codes 0, and the pair `0` and `2^30 - 1` check the smallest inputs and the largest answer.
- 1.2 · 10^5 different codes and 2 · 10^5 short codes catch the O(n^2) pair loop.

Common mistakes:

- Taking the pair with the smallest difference and printing its XOR.
- Forgetting to sort, or sorting a JavaScript array as text.
- Removing repeated codes, so 2 equal boards are never paired.
- Starting `best` at 0, so it never changes.
- Writing `a[i - 1] ^ a[i] < best` without parentheses.

Related problems in this chapter: `xor-pair-sum-total` (the sum of `a[i] ^ a[j]` over all pairs, counted bit by bit), `best-and-of-k-picks` (a greedy from the top bit for AND) and `stretches-with-even-xor-bits` (prefix parities of the XOR with a count map).

Interview follow-ups:

- **What if you must also print the pair?** Keep the index of the neighbour pair that set `best`. Sort pairs of (code, original position) so the positions survive the sort.
- **What if you must count the pairs that reach the minimum?** If the minimum is 0, count, for each group of equal codes of size `c`, `c(c - 1)/2` pairs, in 64 bits. If it is not 0, all codes are different; any 2 codes with XOR `m` differ first at the highest bit of `m`, and the same blocks argument shows such a pair is again adjacent, so count the neighbour pairs equal to `m`.
- **What if boards arrive 1 at a time, and after each new board you must print the current answer?** Keep the codes in a balanced search tree (`std::set` / `TreeSet`). A new code only creates new neighbour pairs with its predecessor and successor, so each update costs O(log n).
- **What if the codes are 64-bit?** The proof never used the width, so the same sort and scan work with `long long` / `long`. In Java, compare as unsigned if the top bit can be set.
- **What about the largest XOR of a pair?** Then sorted neighbours are useless, as 0 and 1 next to `2^29` show. A binary trie answers it in O(30 · n), a later-stage topic.

**Revision card:** sort; answer = smallest `a[i - 1] ^ a[i]`; proof by the highest bit where the outer pair differs; repeats give 0 for free; `int` is enough; O(n log n).

**When a pair problem is ruled by the highest differing bit, sort first: the codes that share the longest top part become neighbours, and only neighbours need checking.**
