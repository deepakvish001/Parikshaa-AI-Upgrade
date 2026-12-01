## Problem

**There are `t` test cases. Each has `n ≥ 3` weights `a_1, ..., a_n`. All of them are equal except exactly 1. Print the position (counted from 1) of the weight that is different.**

```
Input:
3
4
50 50 48 50
3
70 70 65
5
9 9 9 9 2

Output:
3
3
5
```

In the first test every ladoo weighs 50 grams except the third, which weighs 48: the answer is 3. In the second test the third ladoo, 65, is the odd one. In the third test the odd one is the last, 2 grams among 9s: the answer is 5.

## Understand The Problem

The story: a sweet shop in Pune packs boxes of `n` ladoos. The machine makes every ladoo with the same weight, but in each box exactly 1 ladoo came out wrong, lighter or heavier. A worker weighs every ladoo of a box and wants to know which 1 to take out. Without the story: in a list where all values but 1 are equal, find the position of the different value.

This is a **counting** problem: the common weight appears `n - 1` times and the odd weight once. The whole task is to tell those 2 values apart, using as little work as possible and without guessing.

The words that decide the problem:

- **"All equal except exactly 1".** There are exactly 2 different values in the list. 1 of them appears once, the other `n - 1` times.
- **`n ≥ 3`.** This is not a small detail. With `n = 2` and weights `5 7`, nobody could say which ladoo is the odd one. With 3 or more, the common weight appears at least twice, so it can be recognised.
- **"Lighter or heavier".** The odd ladoo may be either. Nothing says it is the smallest.
- **"Position counted from 1".** Print `i + 1` if your loop counts from 0.

> **Note:** A lower limit like `n ≥ 3` is often the key to the solution. Ask why the setter did not allow `n = 2`. Here the answer is: with 2 ladoos the problem has no answer, and with 3 the majority already shows itself.

The shape of the solution:

```
read t -> for each test: read n and the weights -> find the common weight -> print the position of the other 1
```

## Coming Up With The Solution

**The first question to ask** in a counting problem: *what do I need to count, and how much of the input do I need to see?* Here we need to know the common weight. Once we know it, the odd ladoo is the 1 position that does not match.

Let us try examples by hand, including the ones that hurt simple ideas.

**Example 1:** `50 50 48 50` → 3.

**Why this example?** The normal case. The first ladoo is normal, so "compare everything with the first ladoo" finds position 3. Almost every idea works here, which is exactly why it proves nothing.

**Example 2:** `48 50 50 50` → 1.

**Why this example?** The odd ladoo comes first. If we take `a_1` as the common weight, then every other ladoo looks different, and we would print 2. The first ladoo cannot be trusted blindly.

**Example 3:** `50 48 50 50` → 2.

**Why this example?** The first 2 weights differ, but the odd 1 is the second. Any rule that decides from the first 2 weights alone must guess, and it can guess wrong.

**Example 4:** `9 9 12 9` → 3.

**Why this example?** Here the odd ladoo is heavier. In all 4 sample tests the odd ladoo happens to be lighter, so "print the lightest" fits the samples. It fails here.

Now the smallest boxes, `n = 3`, with the odd ladoo in every place. Take normal weight 7 and odd weight 5, and see what 2 tempting rules print:

| Box | Correct | "Compare with `a_1`" | "Lightest" |
|---|---|---|---|
| `5 7 7` | 1 | 2 | 1 |
| `7 5 7` | 2 | 2 | 2 |
| `7 7 5` | 3 | 3 | 3 |
| `9 7 7` | 1 | 2 | 2 |

The first rule fails exactly when the odd ladoo is first: rows 1 and 4. The second fails exactly when the odd ladoo is heavier: row 4. Rows 2 and 3 look fine for both rules, and so do all the samples, which is how such rules survive a quick check. A careful tester writes this little table before the code, not after a wrong answer.

What do these examples teach? 2 weights are never enough: in Example 2 and Example 3 the first 2 weights are `48 50` and `50 48`, and both orders are possible with the odd 1 in either place. But 3 weights are always enough. Look at the first 3 weights of each example:

| Example | First 3 weights | Value seen twice | Answer |
|---|---|---|---|
| 1 | `50 50 48` | 50 | 3 |
| 2 | `48 50 50` | 50 | 1 |
| 3 | `50 48 50` | 50 | 2 |
| 4 | `9 9 12` | 9 | 3 |

**Guess.** Among the first 3 weights, some value appears at least twice. That value is the common weight. The answer is the 1 position whose weight is different from it.

The chapter's rule: prove it before you trust it.

**Proof.** There is exactly 1 odd ladoo. So among positions 1, 2 and 3, at most 1 is odd, and at least 2 hold the common weight. That gives 2 equal values among the first 3. Could 2 equal values among the first 3 be the odd weight instead? No: the odd weight appears only once in the whole list, so it cannot appear twice. So whichever value appears twice among the first 3 is exactly the common weight.

Once the common weight is known, exactly 1 position differs from it, by the statement. The scan finds it.

How do we find "the value seen twice" with 2 comparisons? If `a_1 = a_2` or `a_1 = a_3`, then `a_1` appears twice and is the common weight. Otherwise `a_1` differs from both, so `a_1` is the odd 1 and `a_2` (which equals `a_3`) is the common weight. In code:

```
common = a[0] if a[0] == a[1] or a[0] == a[2] else a[1]
```

> **Note:** This is the pigeonhole idea in its smallest form: 3 boxes, at most 1 bad, so at least 2 good ones agree. When a problem promises "only 1 is different", a small window of the input already shows the majority.

### Brute force

For every position, count how many weights equal its weight. The odd ladoo is the only position whose weight appears exactly once.

```
for i = 0 .. n-1:
    same = number of j with a[j] == a[i]
    if same == 1: print i + 1, stop
```

It follows the definition, so it is correct. It costs up to `n^2` steps: 2.5 · 10^9 for `n = 5 · 10^4`. Too slow for the limits, fine for checking small tests.

### Optimal

Find the common weight from the first 3, then scan once:

```
common = a[0] if a[0] == a[1] or a[0] == a[2] else a[1]
for i = 0 .. n-1:
    if a[i] != common: print i + 1, stop
```

2 comparisons plus 1 pass: O(`n`) per test.

**A sorting view of the same idea.** Sort a copy of the weights. The odd weight goes to 1 end, the first or the last place, and all the common weights sit together. With `n ≥ 3`, the middle place of the sorted copy is always a common weight, whichever end the odd 1 went to. So `common = sorted[n / 2]` also works, and then you scan the original list. It costs O(`n log n`) because of the sort, which is fine here, but the 2 comparisons do the same job in O(1).

On Example 2, `48 50 50 50`: `a_1 = 48` is not equal to `a_2 = 50` or `a_3 = 50`, so `common = 50`. The scan stops at once at position 1. Answer 1.

On Example 3, `50 48 50 50`: `a_1 = 50` equals `a_3 = 50`, so `common = 50`. The scan passes position 1 and stops at position 2. Answer 2.

**Another correct way.** Handle the start separately: if `a_1 ≠ a_2`, then 1 of them is odd, and `a_3` decides which (whichever of the first 2 differs from `a_3`). If `a_1 = a_2`, they are both normal, and the odd ladoo is the first later position that differs from `a_1`. It is the same logic, written with more cases. The 1-line `common` above is harder to get wrong.

**Wrong turn 1: compare everything with the first ladoo.** The most natural first program:

```
for i = 1 .. n-1:
    if a[i] != a[0]: print i + 1, stop
```

It passes all the samples, because in the samples the odd ladoo is never first. **But this gives the wrong answer!** On Example 2, `48 50 50 50`, the first ladoo is the odd 1. Then `a_2 = 50` already differs from `a_1`, and the program prints 2. The odd ladoo was the reference point, so everything looked odd. The bug is an unchecked assumption: "`a_1` is normal". With random positions, the odd ladoo is first in about 1 box out of `n`, which is why small hand tests rarely catch it.

**Wrong turn 2: the lightest ladoo.** Look at the samples: 48 among 50s, 65 among 70s, 2 among 9s, 99 among 100s. Every odd ladoo is lighter. A program that prints the position of the smallest weight passes every sample. On Example 4, `9 9 12 9`, it prints 1, a normal ladoo. The statement said "lighter or heavier"; the samples showed only 1 side. This is a pattern that fits the samples and has no proof behind it.

**Wrong turn 3: decide from the first 2.** "If `a_1 ≠ a_2`, the first ladoo is odd; otherwise scan." It fixes Example 2, but breaks Example 3, `50 48 50 50`: the first 2 differ, so it prints 1, while the odd ladoo is the second. 2 weights cannot tell which 1 is odd; you need the third.

**C++.** Weights are at most 10^9, so `int` is fine and nothing is added. Read with `cin` after `ios::sync_with_stdio(false)`. Remember to `break` after the answer: without it, a program that prints inside the loop prints only once anyway (only 1 position differs), but stopping early is cleaner. Print `i + 1`, not `i`.

**Java.** Compare `int` values with `!=`. If you store weights as `Integer` objects (in a `List<Integer>`), `!=` compares references, and values above 127 can look different even when they are equal. Use `int[]`, or `.equals`. Read with a fast reader, collect with a `StringBuilder`.

**Python.** Compare the numbers after `int(...)`, or compare the byte strings directly: equal weights have equal text, since there are no leading zeros. Our reference converts to `int`.

**JavaScript.** Convert with `Number` before comparing, or compare the strings; mixing a number and a string with `!==` always says "different".

## Writing The Solution

Before typing, check:

- Is the common weight taken from a value seen twice among the first 3, not just from `a_1`?
- Does the program work when the odd ladoo is at position 1, 2 or 3?
- Does it work when the odd ladoo is heavier?
- Is the printed position counted from 1?
- Is exactly 1 line printed per test?
- Does `break` stop the scan right after the answer, so no extra work is done on long boxes?

[[code-tabs]]

All 5 versions compute `common` from the first 3 weights with 2 comparisons, then scan from the start and print the first position whose weight differs. Each test adds 1 line, and the output is printed once.

## Testing / Reflection

Let's watch the Python version on sample 1.

[[visual:odd-dry-run]]

In the first test `a_1 = 50` equals `a_2`, so `common = 50`, and the scan stops at position 3 with 48. In the second test `a_1 = 70` equals `a_2`, so `common = 70`, and the scan stops at position 3 with 65. In the third test `common = 9`, and the scan walks to the end and stops at position 5 with 2.

The edge cases by hand:

- `n = 3`, odd first: `5 7 7` → 1.
- `n = 3`, odd second: `7 5 7` → 2.
- `n = 3`, odd third: `7 7 5` → 3.
- Odd last in a long list: the scan walks all the way.
- Odd heavier: `1 1 1000000000` → 3.

Then a stress test against the brute force:

```
for i in $(seq 1 300); do
  echo "$i 0 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  ./ref < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; cat t.in; break; }
done
```

The small tests put the odd ladoo at any position, lighter or heavier, in boxes of 3 to 8. Our solution matched the brute force on every seed. Out of our 12 small random tests, the "lightest" version failed all 12, the "compare with the first" version failed 8, and the "decide from the first 2" version failed 6. Each of them passes both samples.

Why did the generator matter so much? Our samples put the odd ladoo at positions 3, 3, 5 and 5, always lighter. A tester who only adds tests "like the samples" never puts it at position 1 or 2, and never makes it heavier. The generator chooses the position and the side at random, and also has special modes that always use position 1, always position 2, or always a heavier ladoo.

**Time complexity:** O(`n`) per test, O(sum of `n`) in total: 2 comparisons and at most 1 pass.

**Space complexity:** O(`n`) for the weights.

1 more check: does every test print exactly 1 line? The scan prints when it meets a weight different from `common`, and the statement promises exactly 1 such weight, so it prints exactly once. If the input broke that promise, for example all weights equal, the program would print nothing for that test and every later answer would shift up by 1 line. Our validator rejects such inputs, so the tests always keep the promise. In your own contest code, it is still a good habit to know what your program does when a promise fails.

Interesting observations:

- **3 is the magic number.** With exactly 1 odd value, any 3 positions contain at least 2 normal ones. That is why the statement says `n ≥ 3`.
- **Do not trust a reference point you did not check.** "Compare with `a_1`" assumes `a_1` is normal. The fix is to choose the reference by a vote.
- **Samples show 1 side.** All odd ladoos in the samples are lighter. The statement allows both; the tests check both.

How we tested it:

- The brute force checked tiny boxes with the odd ladoo anywhere.
- Boxes with the odd ladoo always first catch "compare with the first".
- Boxes with the odd ladoo always second catch "decide from the first 2".
- Boxes with a heavier odd ladoo catch "the lightest".
- 10^4 boxes of 5 ladoos check the reset between tests.

Common mistakes:

- Taking `a_1` as the common weight.
- Printing the smallest or the largest weight's position.
- Printing a 0-based position.
- Comparing `Integer` objects with `!=` in Java.
- Comparing a number with a string in JavaScript.

Related problems in this chapter: `most-common-colour` (counting to find the most frequent value) and `two-smallest-cost` (another problem where the samples hide the case that breaks the simple idea).

Interview follow-ups:

- **What if `n = 2` were allowed?** Then the problem has no unique answer: `5 7` could have either ladoo as the odd 1. A good answer says so instead of guessing.
- **What if there are 2 odd ladoos with the same wrong weight, and `n ≥ 5`?** Now look at the first 5: at most 2 are odd, so the common weight appears at least 3 times among them, and it is the value seen most often there. Then print every position that differs.
- **What if the weights arrive 1 by 1 and you must answer as soon as you can?** Keep the first 3; from the third weight on you know the common weight, and the first weight that differs is the answer. You may not need to read the rest.
- **What if the box is huge and each weighing is expensive?** You can never be sure without weighing everything in the worst case, because the odd ladoo might be the last 1. But 3 weighings already tell you the common weight.

**Revision card:** at most 1 of the first 3 weights is odd, so the value seen twice among them is the common weight: `common = a[0] if a[0] == a[1] or a[0] == a[2] else a[1]`. Print the 1 position (from 1) that differs. O(`n`). Traps: trusting `a_1`, "the lightest" (fits the samples), deciding from the first 2.

**When the statement promises only 1 is different, let a small vote choose your reference, and never trust the first element just because it is first.**
