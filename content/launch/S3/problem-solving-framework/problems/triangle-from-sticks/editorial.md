## Problem

**Given `n` rods with lengths up to 2·10^9, find out if 3 of them make a real triangle. If they do, print the triangle with the longest possible longest side, then the longest possible middle side, then the longest possible shortest side.**

```
Input:
7
4 15 6 3 9 30 5

Output:
YES
5 6 9
```

Sorted, the rods are 3 4 5 6 9 15 30. The rod of 30 is too long for any pair: even 9 + 15 = 24 does not reach it. The rod of 15 only meets 6 + 9 = 15 exactly, so those 3 rods lie flat. The rod of 9 works with 5 and 6, because 5 + 6 = 11 is more than 9.

## Understand The Problem

This chapter solves every problem in 4 steps: understand, plan, code, check. This is step 1. We do not write any code yet. We read the statement slowly, say it again in our own words, and read the limits.

**Restate it.** We have a bag of numbers. We must pick 3 of them, `x ≤ y ≤ z`, that pass a test, and among all passing picks we want the "largest" one, compared first by `z`, then by `y`, then by `x`. If nothing passes, we say `NO`.

**What is the test, exactly?** School geometry says 3 lengths make a triangle when each side is shorter than the sum of the other 2. That is 3 checks: `x + y > z`, `x + z > y` and `y + z > x`. But once we name the sides so that `x ≤ y ≤ z`, the last 2 checks are free. `x + z > y` holds because `z ≥ y` and `x ≥ 1`. `y + z > x` holds for the same reason. So only 1 check is left:

```
x <= y <= z   and   x + y > z
```

The statement also says the area must be above 0. That is the word "strictly". If `x + y = z`, the 2 short rods lie exactly along the long rod, like a closed umbrella. That is not a triangle.

> **Note:** Restating the test in the simplest form is real work, not decoration. 3 checks became 1, and that 1 check is the line our whole solution will be built on.

### Questions about the input

- How many rods? **`1 ≤ n ≤ 200000`.** So `n` can be 1 or 2, and then the answer is surely `NO`. Our loops must not read `a[-1]` for tiny `n`.
- How long is a rod? **`1 ≤ length ≤ 2·10^9`.** 1 length fits in a 32-bit `int`, whose largest value is 2147483647. But `x + y` can reach 4·10^9, and that does not fit. The sum needs `long long` in C++ and `long` in Java.
- Can lengths repeat? **Yes.** 2 rods of the same length are still 2 rods. 3 rods of length 5 make a fine triangle.

### Questions about the output

- What is printed? **`NO`, or `YES` and 3 lengths** from the shortest to the longest.
- Can 2 answers be right? **No.** The rule "longest `z`, then longest `y`, then longest `x`" picks exactly 1 set of 3 lengths. 2 different rods with the same length give the same printed line, so it does not matter which one we use.

Now we know what we must do. Time for step 2.

## Coming Up With The Solution

Step 2 is the plan. We work small examples by hand, list the edge cases, write a brute force, and look for an observation that makes it fast.

**Example 1:** the sample, `4 15 6 3 9 30 5` → `YES` and `5 6 9`.

**Why this example?** It has a rod that is far too long (30), a set of 3 rods that lie exactly flat (6, 9, 15), and only then a real triangle. If our idea is sloppy about "more than" versus "at least", this example shows it.

**Example 2:** `8 1 5 2 3` → `NO`.

**Why this example?** Each rod equals the sum of the 2 rods below it: 1 + 2 = 3, 2 + 3 = 5, 3 + 5 = 8. These are the numbers where every rod "just fails", so no triangle exists at all. A good plan must survive the case where the answer is `NO`.

**Example 3:** `2000000000 1500000000 1600000000` → `YES` and `1500000000 1600000000 2000000000`.

**Why this example?** Every length fits in an `int`, but 1500000000 + 1600000000 = 3100000000 does not. It checks that we did step 1 properly and read the limits.

**Edge cases from the limits.** Writing them down now saves time later:

- `n = 1` or `n = 2`: no 3 rods at all, so `NO`.
- 3 rods that lie flat, like `1 2 3`: `NO`.
- All rods equal, like 6 rods of length 5: `YES 5 5 5`.
- 2 longest rods of the same length, like `10 10` on top.
- A very thin triangle, like `2 1999999999 2000000000`: 2 + 1999999999 = 2000000001 is just 1 more than 2000000000.
- The largest lengths, where any sum of 2 passes 2147483647.

### Brute force

The first plan should be the one we are sure about. Try every set of 3 rods. Sort the 3 lengths, test `x + y > z`, and keep the best passing set, comparing by `z`, then `y`, then `x`.

```
best = none
for each i < j < k:
    x, y, z = the 3 lengths a[i], a[j], a[k] in sorted order
    if x + y > z and (z, y, x) is bigger than best:
        best = (x, y, z)
print NO if best is none, else YES and best
```

This is surely correct, because it looks at every possible choice. How fast is it? There are about `n^3 / 6` sets of 3. For `n = 200000` that is about 1.3·10^15 sets. A computer does around 10^8 to 10^9 simple steps per second, so this would take weeks. The brute force is our checker, not our answer.

> **Note:** Writing the brute force is not wasted time. It gives us a program that is certainly right, and in step 4 we will use it to test the fast program on thousands of small random inputs.

### Optimal

We need an observation. Let's sort the rods first, so that `a[0] ≤ a[1] ≤ ... ≤ a[n - 1]`, and ask a narrower question.

**Observation 1: fix the longest side.** Suppose the longest side of our triangle is the rod at position `i`. Which 2 other rods should we use? They must come from positions below `i`, and we want `x + y` to be as large as possible, so the test `x + y > a[i]` has the best chance. The 2 largest rods below `i` are `a[i - 1]` and `a[i - 2]`. If even they fail, every other pair below `i` has a smaller or equal sum and fails too.

So for a fixed longest side, only 1 test matters: `a[i - 2] + a[i - 1] > a[i]`.

**Observation 2: the same 2 rods are also the best choice.** We do not only want any triangle; we want the biggest one. Once `z = a[i]` is fixed, the largest possible middle side is `a[i - 1]`, and then the largest possible short side is `a[i - 2]`. These are exactly the 2 rods from observation 1. So if the test passes at `i`, the best triangle with longest side `a[i]` is `a[i - 2], a[i - 1], a[i]`.

**Observation 3: walk down from the top.** We want `z` as long as possible. So try `i = n - 1` first, then `i = n - 2`, and so on down to `i = 2`. The first `i` where the test passes gives the largest `z`, and observation 2 says its partners are already the best. If no `i` passes, no triangle exists anywhere, because by observation 1 every triangle with longest side `a[i]` would make the test at `i` pass.

```
sort a
for i from n - 1 down to 2:
    if a[i - 2] + a[i - 1] > a[i]:
        print YES and a[i - 2], a[i - 1], a[i]
        stop
print NO
```

Let's run it on Example 1. Sorted: 3 4 5 6 9 15 30. At `i = 6`: 9 + 15 = 24, not more than 30. At `i = 5`: 6 + 9 = 15, not more than 15. At `i = 4`: 5 + 6 = 11, more than 9. Answer: `5 6 9`. It matches.

On Example 2, sorted 1 2 3 5 8: 3 + 5 = 8, 2 + 3 = 5, 1 + 2 = 3. All 3 tests fail by exactly 0, so the answer is `NO`.

**Why is a `NO` from the walk safe?** Let's prove it, because "it worked on 2 examples" is not a proof. Suppose some triangle exists, with sides at positions `p < q < r` in the sorted array. Then `a[p] + a[q] > a[r]`. The 2 positions just below `r` are `r - 1` and `r - 2`, and they hold the 2 largest rods below `r`. So `a[r - 2] ≥ a[p]` and `a[r - 1] ≥ a[q]`, which gives `a[r - 2] + a[r - 1] ≥ a[p] + a[q] > a[r]`. The walk tests position `r`, so the walk would have found a triangle. In other words, if the walk finds nothing, there was nothing to find.

**Why is the first success the best answer?** The walk visits `z` values from the largest to the smallest. The first `i` that passes has the largest `z` of any triangle, by the same proof: a triangle with a larger longest side at position `r > i` would have made the test at `r` pass, and the walk saw `r` first. With `z` fixed, `a[i - 1]` and `a[i - 2]` are the largest possible `y` and `x`. If 2 rods have the same length, it does not matter which of them we call `z`: the printed numbers are the same.

Sorting costs O(n log n), and the walk is O(n). For `n = 200000` this is a few million steps.

Now the tempting wrong turns. Each one looks fine on a quick read.

**Wrong turn 1: "at least" instead of "more than".** It is easy to write `a[i - 2] + a[i - 1] >= a[i]`. **But this gives the wrong answer!** On Example 1 the test at `i = 5` becomes 6 + 9 >= 15, which is true, so it prints `YES 6 9 15`. Those 3 rods lie flat. On Example 2 it prints `YES 3 5 8` instead of `NO`. The fix is the strict `>`, straight from our restated test in step 1.

**Wrong turn 2: an `int` sum.** Every length fits in an `int`, so `int a[n]` looks safe. But `a[i - 2] + a[i - 1]` is then computed in `int` too. On Example 3, 1500000000 + 1600000000 = 3100000000 is past 2147483647. In Java the sum wraps to -1194967296, the test says "not more than 2000000000", and the program prints `NO`. In C++ a signed `int` overflow is undefined behaviour, which is even worse: the compiler may assume it never happens. The fix is `long long` in C++ and `long` in Java, for the array or at least for the sum.

**Wrong turn 3: the brute force, in C++.** Someone may hope that C++ is fast enough for 3 nested loops. For `n = 200000` it is not, by a factor of about a million. The verdict is Time Limit Exceeded.

> **Note:** All 3 wrong turns were visible in step 1 or step 2: the word "strictly" in the statement, the limit 2·10^9 next to the `int` range, and the count `n^3 / 6`. Reading the limits is the cheapest bug fix there is.

**C++.** Read into a `vector<long long>`, call `sort`, and walk `i` from `n - 1` down to 2. The loop does not run at all when `n < 3`, so `NO` comes out by itself.

**Java.** Read with `BufferedReader` and `StringTokenizer` into a `long[]`, and call `Arrays.sort`. For a `long[]` this sorts the numbers themselves, which is fast. Then the same walk.

**Python.** `sorted(map(int, ...))` and the same walk. Python integers never overflow, so wrong turn 2 cannot happen there.

**JavaScript.** Every sum is at most 4·10^9, far below 2^53, so plain numbers are exact. But `array.sort()` without a comparator sorts as text: "10" comes before "9". Use a `Float64Array`, whose `sort` compares numbers.

## Writing The Solution

Step 3 is the code. We already have the pseudocode, so we only translate it. Before we type, a short list of checks:

- Is the sum done in a 64-bit type (`long long`, `long`)?
- Is the test strict: `>` and not `>=`?
- Does the loop start at `i = n - 1` and stop at `i = 2`, so `a[i - 2]` is never outside the array?
- Do we stop at the first success, and print the 3 lengths from the shortest to the longest?
- Does `n < 3` print `NO` without touching the array?

[[code-tabs]]

The 3 references are the same 4 lines of logic. C++ keeps the rods in `long long`, Java in `long`, and Python needs nothing special. Each program builds its whole output first and prints it once.

## Testing / Reflection

Step 4 is the check. First the samples, then the edge cases from step 2, then a stress test against the brute force.

Let's watch the walk on 8 rods where the answer is deep: `18 4 47 2 29 7 11 3`.

[[visual:rods-dry-run]]

Sorted, the rods are 2 3 4 7 11 18 29 47. These are made so that each rod is the sum of the 2 rods below it, all the way from 7 up. At `i = 7`: 18 + 29 = 47, flat. At `i = 6`: 11 + 18 = 29, flat. At `i = 5`: 7 + 11 = 18, flat. At `i = 4`: 4 + 7 = 11, flat. At `i = 3`: 3 + 4 = 7, flat. At `i = 2`: 2 + 3 = 5, more than 4. The answer is `2 3 4`. A program with `>=` would stop at the very first test and print `18 29 47`.

Now the edge cases from step 2, worked by hand before we run them:

- `1` rod of length 7: the loop never runs, so `NO`.
- `1 2 3`: 1 + 2 = 3 is not more than 3, so `NO`. The `>=` version says `YES`.
- `1 1 2 1000000000`: 2 + 1 is far below 10^9, and 1 + 1 = 2 lies flat, so `NO`.
- 6 rods of length 5: 5 + 5 > 5 at once, so `YES 5 5 5`.
- `2000000000 1 1 1999999999 2`: sorted 1 1 2 1999999999 2000000000. At the top, 2 + 1999999999 = 2000000001 > 2000000000, so `YES 2 1999999999 2000000000`. A thin triangle, but a real one.
- `1000000000 1000000000 2000000000 2000000000`: at the top, 1000000000 + 2000000000 = 3000000000 > 2000000000, so `YES 1000000000 2000000000 2000000000`. In `int` that sum wraps to -1294967296, the test fails, the next triple 1000000000 + 1000000000 = 2000000000 lies flat, and the `int` version prints `NO`.

### A tiny stress test

The brute force from step 2 and our fast program must agree on many random small inputs. A short script does it:

```
for t in $(seq 1 500); do
  echo "$t 8 small" | python3 gen.py > in.txt
  python3 brute.py < in.txt > want.txt
  ./fast < in.txt > got.txt
  cmp -s want.txt got.txt || { echo "differs on test $t"; cat in.txt; break; }
done
```

With lengths from 1 to 12 and 8 rods, flat sets of 3 and repeated lengths come up all the time, so this loop finds a `>=` bug or a wrong tie order within a few tries. When it prints nothing, the 2 programs agreed 500 times.

> **Note:** A stress test is only as good as its inputs. Small lengths make flat triples and ties common. Tiny `n` like 3 to 8 makes every failure easy to read by hand.

**Time complexity:** O(n log n) for the sort, then O(n) for the walk.

**Space complexity:** O(n) for the rods.

Interesting observations:

- **Fixing 1 part of the answer** (here the longest side) turned a search over 3 rods into a search over 1 position. This trick works in many problems.
- **Sorting made the best partners neighbours.** After sorting, "the 2 largest rods below `z`" are simply the 2 positions just before it.
- **If no neighbour triple works, nothing works.** That is why a `NO` from the walk is a real `NO`, not a guess.

How we tested it:

- The brute force checked every sample, edge and small random test.
- Rods that grow like 1 2 3 5 8 make every top triple flat; they catch `>=` and push the answer far down.
- Lengths near 2·10^9 make every sum pass 2147483647; they catch the `int` sum.
- 200000 rods catch the 3 nested loops.

Common mistakes:

- Testing all 3 triangle checks but writing `>=` in 1 of them.
- Adding 2 `int` lengths and comparing the wrapped sum.
- Printing the 3 lengths in the wrong order, or printing the first triangle found from the bottom instead of from the top.
- Reading `a[i - 2]` when `n < 3`.

Related problems in this chapter: `handshake-count` (counting pairs with a formula instead of a loop) and `second-best-score` (another "sort or scan, and read the limits first" problem).

Interview follow-ups:

- **What if we want the triangle with the largest perimeter instead?** It is the same answer. The first passing `i` from the top has the largest `z`, and its partners are the largest possible, so no other triangle has a larger sum.
- **What if we only need YES or NO and must use O(1) extra memory?** Sort in place and walk; the walk itself needs no extra memory.
- **What if the lengths can be up to 10^18?** Then `x + y` can reach 2·10^18, still below 9.22·10^18, so `long long` still works.

**Revision card:** sort the rods, walk `i` from the top, and print the first `a[i - 2], a[i - 1], a[i]` with `a[i - 2] + a[i - 1] > a[i]`; else `NO`. The 2 rods just below `z` are its best partners. Use a strict `>` and a 64-bit sum.

**Restate the test, fix the longest side, and the 2 neighbours below it decide everything.**
