## Problem

**Given `2n` parcel weights, decide whether they can be split into `n` pairs so that every pair has the same total. Print `YES` and that total, or `NO`.**

```
Input:
5
4 11 7 9 2 13 6 8 5 10

Output:
YES 15
```

There are 10 parcels and 5 handcarts. Sorted, the weights are `2 4 5 6 7 8 9 10 11 13`. Put the lightest with the heaviest: `2 + 13 = 15`. Then the next lightest with the next heaviest: `4 + 11 = 15`, `5 + 10 = 15`, `6 + 9 = 15`, `7 + 8 = 15`. Every cart carries 15, so we print `YES 15`.

## Understand The Problem

Let's not jump to a solution. Let's first pin down exactly what is being asked, because a pairing problem hides a lot of freedom.

> **Note:** In an interview, ask questions before you write any code. Ask about the input size, the limits of the numbers, and what to print when there is no answer. A 2 minute talk at the start saves a 20 minute rewrite at the end.

Let's break the statement into its parts.

We have **`2n` numbers**. These are the parcel weights. We must cut them into **`n` groups of exactly 2**. Every number is used **exactly once**. Among all the ways to do that, we ask: **is there a way where all `n` groups have the same sum?** If there is, we also print that sum.

Here is the shape of the function we need. We do not know the body yet, but we know what goes in and what comes out.

```
function solve(n, w) -> "YES T" or "NO"
    w is a list of 2n weights
    T is the total of 1 cart
```

We do not know the method yet. But we can already guess the work: we must read all `2n` numbers, and we must say something about all the pairs.

How many ways are there to pair `2n` items? Let's count for small cases.

- For 4 items there are 3 pairings.
- For 6 items there are 15 pairings.
- For 10 items there are 945 pairings.
- For 20 items there are 654729075 pairings, about `6.5 · 10^8`.

The count is `(2n - 1) · (2n - 3) · ... · 3 · 1`. It explodes. So "try every pairing" cannot work for `2 · 10^5` parcels. We need a reason why only **one** pairing is worth checking.

Now the details that decide the output.

- **The total of a cart is fixed if an answer exists.** All `n` carts carry the same total `T`. So `n · T` equals the sum of all weights. That means `T = (sum of all weights) / n`. We never have to choose `T`.
- **With `n = 1` the answer is always `YES`.** The 2 parcels share the only cart. One cart is always equal to itself.

### Questions about the input

Short questions, short answers. Each answer changes the code.

- Can the list be empty? **No.** `n ≥ 1`, so there are at least 2 parcels.
- How many carts? **From 1 to `10^5`.** So up to `2 · 10^5` parcels.
- Is the list sorted? **No.** The weights come in any order.
- Can a weight be 0 or negative? **No.** Every weight is from 1 to `2 · 10^9`.
- Can weights repeat? **Yes.** Any number of parcels can have the same weight.
- Can the numbers overflow? **Yes, the sums can.** One weight fits in a 32-bit `int`, because `2 · 10^9 < 2147483647`. But 2 weights added can reach `4 · 10^9`, and that does not fit.

### Questions about the output

- What does the output look like? **One line.** `YES T` or `NO`.
- How big can `T` be? **Up to `4 · 10^9`.** So `T` needs 64 bits: `long long` in C++, `long` in Java.
- Can there be several correct outputs? **No.** If a balanced pairing exists, its total is the sum divided by `n`. That number is unique.
- Do we ever have to print the pairs? **No.** Only `YES` and the total.

> **Note:** The questions look small, but one changed answer changes the program. If weights could be negative, or `n` could be 0, or the sums fit in 32 bits, we would write slightly different code. Ask, do not assume.

Now we know the task. We know the input, the output, and the one trap (the 64-bit sums). Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first. We ran each example through the reference solution and copied the real output, so every number below is true.

**Example 1:** `n = 5`, weights `4 11 7 9 2 13 6 8 5 10`. Output: `YES 15`.

**Why this example?** It is a clean YES with all weights different. The input is shuffled, so we see that the order of arrival tells us nothing. It is also the sample of the problem, so a learner can compare it with the statement. It is the first one to try, because it shows the pattern at once.

**Example 2:** `n = 2`, weights `1 2 3 6`. Output: `NO`.

**Why this example?** The total is 12, and 12 divides by 2. So the easy filter "does the total split evenly?" says yes. Yet the answer is NO: with `T = 6`, parcel 1 needs a partner of weight 5, and there is no 5. This example kills the idea "just check `sum % n == 0`". It is also a tiny case with no answer, and every problem needs one of those.

**Example 3:** `n = 3`, weights `6 2 6 4 4 2`. Output: `YES 8`.

**Why this example?** It has repeated weights: two 2s, two 4s, two 6s. Repeats are where bugs hide. It also tests our instinct. Sorted, the list is `2 2 4 4 6 6`. The two 2s sit side by side, and so do the two 4s. It is tempting to pair neighbours. That gives `4`, `8`, `12`, which is not balanced. The real answer pairs light with heavy.

**Example 4:** `n = 1`, weights `5 9`. Output: `YES 14`.

**Why this example?** It is the smallest possible input, an edge case. There is 1 cart, so there is nothing to compare. The answer must be `YES` and the sum of the 2 parcels. Many solutions that work on big inputs fail here, because they compare a pair with "the previous pair" and there is no previous pair.

**Example 5:** `n = 2`, weights `2000000000 1000000000 1500000000 1500000000`. Output: `YES 3000000000`.

**Why this example?** Here the total of 1 cart is `3 · 10^9`, above the largest 32-bit `int`. It is the example that checks the overflow trap we found in the input questions.

Which one do we choose to study? **Example 1.** It has a YES answer, so we can see the full pairing. It is shuffled, so sorting has something to do. It is not too small (5 carts) and not too big (10 parcels), so we can hold the whole thing in our head. Examples 2 and 3 are our test cases for wrong ideas. Examples 4 and 5 are edge cases that we will meet again in the code.

Let's hand run Example 1 from index 0. We sort first, because the order of arrival means nothing.

```
index:  0  1  2  3  4  5  6  7  8  9
w:      2  4  5  6  7  8  9 10 11 13
```

The total is `2 + 4 + 5 + 6 + 7 + 8 + 9 + 10 + 11 + 13 = 75`, and `75 / 5 = 15`. So if an answer exists, every cart weighs 15. Now we walk through the parcels.

- Index 0 holds 2. Its partner must weigh `15 - 2 = 13`. That is index 9, the heaviest.
- Index 1 holds 4. Its partner must weigh `15 - 4 = 11`. That is index 8.
- Index 2 holds 5. Its partner must weigh 10. That is index 7.
- Index 3 holds 6. Its partner must weigh 9. That is index 6.
- Index 4 holds 7. Its partner must weigh 8. That is index 5.

Every partner was found. And look at the pattern: the partner of index `i` is at index `9 - i`. In general it is **`w[i]` with `w[2n - 1 - i]`**. We can draw it as arrows over the sorted list. The outermost pair is 2 and 13. The next pair is 4 and 11, one step inside. The last pair is 7 and 8, in the middle. The arrows nest, like brackets.

Observations:

- **`T` is known in advance.** It is the total divided by `n`.
- **At least `O(n)` work is needed.** Every parcel can break the balance, so we must look at every parcel once.
- **The lightest parcel needs the heaviest partner.** The partner of `x` weighs `T - x`. That number is largest when `x` is smallest.
- **After one pair is removed, the same picture repeats** on the `2n - 2` parcels left.
- **Close weights are the wrong partners here.** Light goes with heavy, so the sums stay level.

Let's also ask what complexity we can hope for. We have `n ≤ 10^5`, so up to `2 · 10^5` parcels. Here is how to read a complexity box.

- `O(n^2)` means about `4 · 10^10` steps. That is far too slow for 1 second.
- `O(n log n)` means about `3.5 · 10^6` steps. That points to **sorting**.
- `O(n)` means about `2 · 10^5` steps. That points to **one pass with a hash map or a counting array**.

> **Note:** Do not decide yet which box is the right one. First list what each box could mean. The observations will tell us later which one fits.

### Brute force

The plain idea uses only the first observation. Compute `T = sum / n`. If `sum` does not divide by `n`, print `NO`. Then repeat: take the lightest parcel left, `x`, and look among the remaining parcels for one of weight `T - x`. If it is there, remove both and continue. If it is not there, print `NO`.

```
if sum % n != 0: print NO
T = sum / n
left = all weights
while left is not empty:
    x = the smallest in left, remove it
    if T - x is in left: remove it
    else: print NO and stop
print YES T
```

Let's run it on Example 3, `6 2 6 4 4 2`. The sum is 24, and `24 / 3 = 8`, so `T = 8`.

- `x = 2`. We need 6. A 6 is there, so we remove a 2 and a 6. Left: `6 4 4 2`.
- `x = 2`. We need 6. A 6 is there. Left: `4 4`.
- `x = 4`. We need 4. A 4 is there. Left: empty.
- Print `YES 8`.

It gives the same answer as the reference. Now Example 2, `1 2 3 6`. The sum is 12, so `T = 6`. `x = 1` needs 5. There is no 5. Print `NO`. Right again.

Why is the brute force correct? The parcel `x` has to go on some cart, and that cart must total `T`, so its partner **must** weigh `T - x`. If two parcels of that weight are left, it does not matter which one we take, because they are identical. So the search never makes a wrong choice. That is a strong point: we did not try all `(2n - 1) · (2n - 3) · ... · 1` pairings. We used the fact that the partner is forced **by weight**.

How slow is it? Finding the smallest scans the list, which is up to `2n` steps. Finding the partner scans it again. Removing from the middle of a list shifts the rest. So each round costs about `2n` steps, and there are `n` rounds. In total that is about `2n^2` steps. For `n = 10^5` this is about `2 · 10^10` steps. A computer does roughly `10^8` simple steps per second, so that is about 200 seconds. The limit is 1 second.

- **Time complexity of the brute force:** O(n^2).
- **Space complexity of the brute force:** O(n) for the list.

On small tests it is a perfect checker, and it is our `brute.py`.

> **Note:** The brute force here is not "try every pairing". Even the slow version already uses one insight: the partner of `x` is forced to be `T - x`. A good brute force is the simplest **correct** idea, not the dumbest one. Keep a correct slow solution next to the fast one: it is the best way to find bugs.

The brute force wastes its time on searching. Each round looks around for the smallest parcel and for its partner. Can we know **where** they are without looking? Sorting can tell us.

### Optimal

Sorting removes the search, because in sorted order we know **where** the partner sits.

**The key claim:** in the sorted list, if a balanced pairing exists, then `w[0]` (the lightest) is paired with `w[2n - 1]` (the heaviest).

Let's see why, step by step.

Suppose a balanced pairing exists with total `T`. Let the lightest weight be `a = w[0]` and the heaviest weight be `b = w[2n - 1]`. Let `p` be the weight of the partner of the lightest parcel, so `p = T - a`. Since `p` is the weight of a real parcel, `p ≤ b`.

Now suppose `p < b`, strictly. Look at the heaviest parcel. Its partner weighs `q = T - b`. Because `p < b`, we get `q = T - b < T - p = a`. So the partner of the heaviest parcel is **lighter than the lightest parcel**. That is impossible, because no parcel is lighter than `a`.

So `p = b`. The partner of the lightest parcel has the same weight as the heaviest parcel. If several parcels weigh `b`, they are identical, so we may take the heaviest one.

Now remove these 2 parcels. The `2n - 2` parcels left are still sorted, and they must still pair up with total `T`. The same argument says `w[1]` goes with `w[2n - 2]`. And so on. This is a proof by induction on `n`: the claim holds for 1 cart (the 2 parcels must go together), and if it holds for `n - 1` carts, the step above reduces `n` carts to `n - 1`. So **if any balanced pairing exists, the pairing `w[i]` with `w[2n - 1 - i]` is balanced.**

The other direction is trivial. If that pairing is balanced, then a balanced pairing exists, namely that one. So **one check decides the whole problem**: if the mirrored pairing is balanced the answer is YES, and if it is not, no pairing at all can be balanced. This is the proof sketch. We will meet a second, shorter proof later in Testing / Reflection.

The algorithm:

```
sort w
T = w[0] + w[2n - 1]
for i = 0 to n - 1:
    if w[i] + w[2n - 1 - i] != T: print NO and stop
print YES T
```

We do not even need to compute `sum / n`. The first pair gives `T`, and the loop checks all the others against it.

Let's walk Example 3 again with this algorithm. Sorted: `2 2 4 4 6 6`, so `2n - 1 = 5`.

- `i = 0`: `w[0] + w[5] = 2 + 6 = 8`. This sets `T = 8`.
- `i = 1`: `w[1] + w[4] = 2 + 6 = 8`. Equal to `T`.
- `i = 2`: `w[2] + w[3] = 4 + 4 = 8`. Equal to `T`.

Print `YES 8`. It matches the brute force.

Now Example 2: sorted `1 2 3 6`. `i = 0`: `1 + 6 = 7`, so `T = 7`. `i = 1`: `2 + 3 = 5`, which is not 7. Print `NO`. The hand reasoning agreed: 1 had no partner of weight 5.

And Example 4: `5 9` is already sorted. `i = 0`: `5 + 9 = 14`, so `T = 14`. The loop runs only for `i = 0`, because `n = 1`. Print `YES 14`. No special case is needed, because the first pair always sets `T`.

One more NO, where the quick filter `sum % n == 0` passes. Take `n = 3` and the weights `1 2 5 7 7 8`. The sum is 30 and `30 / 3 = 10`, so the filter passes. The list is already sorted. The mirrored sums are `1 + 8 = 9`, `2 + 7 = 9`, `5 + 7 = 12`. The first pair sets `T = 9`, which is not even `sum / n = 10`, and the loop fails at `i = 2`. The reference prints `NO`. The brute force also prints `NO`. The total-only check would print `YES 10`.

Here is the cost of the optimal solution.

- Sorting `2n` numbers costs `O(n log n)`.
- The check loop costs `O(n)`.
- Total: **O(n log n)** time and **O(n)** space.

For `2 · 10^5` parcels, `log2(2 · 10^5)` is about 17.6, so the sort needs about `2 · 10^5 · 17.6 ≈ 3.5 · 10^6` steps. Compare that with about `2 · 10^10` for the brute force. That is about 5,700 times fewer.

### Why the other ideas fail

Now the tempting wrong turns. Each one is a real mistake that learners make. For each, we ran a real program and copied the output.

**Wrong turn 1: pair neighbours after sorting.**

Sorting is the right first step, and in many problems neighbours are what matters, for example the closest pair or the smallest gap. So it feels natural to pair `w[0]` with `w[1]`, `w[2]` with `w[3]`, and so on.

Let's try it on Example 1. The sorted list is `2 4 5 6 7 8 9 10 11 13`. The neighbour sums are `6, 11, 15, 19, 24`. They are not equal, so this program prints `NO`. **But this gives the wrong answer!** The correct output is `YES 15`.

It also fails on Example 3. Sorted `2 2 4 4 6 6` gives the neighbour sums `4, 8, 12`, and the program prints `NO`, while the answer is `YES 8`.

Why does it fail? Neighbours have **close weights**, so pairing them makes the **difference** inside each pair small. But we want the **sums** to be level. A light parcel must be balanced by a heavy one. Ask which quantity you want equal before you choose the partners.

**Wrong turn 2: pair first with last, but skip the sort.**

The mirror idea is right, but only on the sorted list. If we pair `w[i]` with `w[2n - 1 - i]` in input order, the pairs depend on the order of arrival, which is random.

Take `n = 2` and the weights `4 1 3 2`. In input order the program computes `4 + 2 = 6` and `1 + 3 = 4`. They differ, so it prints `NO`. **But this gives the wrong answer!** Sorted, the list is `1 2 3 4`, and `1 + 4 = 5`, `2 + 3 = 5`. The correct output is `YES 5`.

On Example 3 (`6 2 6 4 4 2`) it also prints `NO`: the first pair is `6 + 2 = 8`, but the second is `2 + 4 = 6`. The correct output is `YES 8`.

A solution without the sort can pass by luck on a test that is already sorted. That is why the tests include shuffled inputs.

**Wrong turn 3: check only that the total divides by `n`.**

We proved that `T = sum / n`. So it is tempting to say: if `sum % n == 0`, print `YES` and `sum / n`.

On Example 2 (`1 2 3 6`) the sum is 12 and `12 % 2 = 0`. This program prints `YES 6`. **But this gives the wrong answer!** The correct output is `NO`. The weights `1 2 3 6` cannot make two carts of 6, because 1 would need a 5.

On `1 1 1 1 1 7` it prints `YES 4`. The correct output is `NO`.

The condition `sum % n == 0` is **necessary** but not **sufficient**. A necessary condition is a good quick filter. It is never a full answer.

**Wrong turn 4: keep the sums in an `int`.**

Each weight fits in an `int`, so `int w[]` looks fine. But 2 weights added do not always fit.

Run Example 5 (`2000000000 1000000000 1500000000 1500000000`) with an `int` version in Java. The sum `1000000000 + 2000000000 = 3000000000` is more than `2147483647`, so it wraps around. The program prints `YES -1294967296`. **But this gives the wrong answer!** The correct output is `YES 3000000000`. A negative total for weights that are all positive is a sure sign of overflow.

Notice the number is not random. `3000000000 - 2^32 = 3000000000 - 4294967296 = -1294967296`. In C++, signed overflow is worse: it is undefined behaviour, so the program may print anything.

> **Note:** A wrong answer that shows a negative number where only positive numbers can appear is almost always an overflow. The fix is to store the weights in `long long` (C++) or `long` (Java), not just the sums. If only the sum were 64-bit but the weights stayed 32-bit, an expression such as `w[i] + w[j]` would still be computed in 32 bits first.

**What we learn from these 4 turns.** Before we choose a pairing, say which quantity we want equal. Before we trust a short check, ask if it is necessary only, or also sufficient. Before we write a sum, count the bits.

**Recap.**

1. The total of a cart is `T`, and it is the same for all carts.
2. Sort, so we know where the partner of the lightest sits.
3. The lightest goes with the heaviest, the second lightest with the second heaviest, and so on.
4. All `n` mirrored sums must be equal. If so, print `YES T`. If not, print `NO`.
5. Keep every sum in 64 bits.

## Writing The Solution

If the proof is clear, the code is short. Sanity checks first:

- Do we sort before pairing?
- Is the partner of index `i` the index `2n - 1 - i`, not `i + 1`?
- Does the loop run exactly `n` times, from 0 to `n - 1`?
- Are the weights, the sums and `T` all 64-bit?
- Is the output `YES T` on one line, or exactly `NO`?
- With `n = 1`, does it print `YES` and the sum of the 2 parcels?
- Is the input read fast enough for `2 · 10^5` numbers?

### Input reading

Before the pairing loop, we must read the input fast. There are up to `2 · 10^5 + 1` numbers.

In C++, `cin` is slow by default, because it is tied to the C input functions and to `cout`. Two lines fix that: `ios::sync_with_stdio(false); cin.tie(nullptr);`. The weights go into a `vector<long long>`, and then we sort.

```cpp
ios::sync_with_stdio(false);
cin.tie(nullptr);
int n;
cin >> n;
vector<long long> w(2 * n);
for (auto& x : w) cin >> x;
sort(w.begin(), w.end());
```

In Java we use the `In` helper from the starter (a `BufferedReader` with a `StringTokenizer` inside). The weights go into a `long[]`. `Arrays.sort` on a primitive `long[]` is a fast dual-pivot quicksort; sorting a `Long[]` with a comparator would box every value and be several times slower.

```java
In in = new In();
int n = in.nextInt();
long[] w = new long[2 * n];
for (int i = 0; i < w.length; i++) w[i] = in.nextLong();
Arrays.sort(w);
```

> **Note:** Two small habits make input safe in both languages. First, read all `2n` numbers into one array, then work. Second, build the whole output and print it once. We print `"\n"` instead of `endl` in C++, because `endl` flushes every time.

[[code-tabs]]

All 5 programs sort, take `T` from the lightest and the heaviest parcel, and compare every mirrored pair with it. C++, Java and C use 64-bit integers. JavaScript stores the weights in a `Float64Array`, which sorts as numbers (a plain array's `sort()` would compare them as text, so 10 would come before 9), and sums up to `4 · 10^9` are exact in a JavaScript number. Python integers never overflow, so Python needs no special care.

Look how small this part is. The real work was in the thinking: seeing that the pairing is forced.

## Testing / Reflection

Let's run the code on Example 1 and watch each cart get its 2 parcels.

[[visual:cart-pairs-dry-run]]

After sorting, the first cart takes 2 and 13 and sets the target 15. Then `4 + 11`, `5 + 10`, `6 + 9` and `7 + 8` all match it, and the program prints `YES 15`.

Let's also dry run the overflow example by hand, to see where 64 bits matter. Example 5 is `2000000000 1000000000 1500000000 1500000000`. Sorted, it is `1000000000 1500000000 1500000000 2000000000`.

- `target = w[0] + w[3] = 1000000000 + 2000000000 = 3000000000`. With a 64-bit type this is exact. With an `int` it wraps to `-1294967296`.
- `i = 0`: `w[0] + w[3] = 3000000000`. It is equal to `target`.
- `i = 1`: `w[1] + w[2] = 1500000000 + 1500000000 = 3000000000`. Equal.

The program prints `YES 3000000000`.

And one more dry run on a NO, so that we see the loop stop early. Example 2, sorted `1 2 3 6`: `i = 0` gives `7` and sets `target`. `i = 1` gives `2 + 3 = 5`, which differs. The flag `ok` becomes false and the loop breaks. The program prints `NO`.

**Time complexity.** O(n log n) for the sort, plus O(n) for the check. The sort dominates. For `2 · 10^5` parcels that is about `3.5 · 10^6` steps, against about `2 · 10^10` for the brute force.

**Space complexity.** O(n) for the array of weights. For `2 · 10^5` values of 8 bytes this is about 1.6 MB. Sorting in place adds nothing big.

### A second view of the proof

The earlier proof compared the lightest and the heaviest parcel. There is a shorter view, and it is worth knowing.

Suppose a balanced pairing with total `T` exists. Each parcel of weight `x` has a partner of weight `T - x`. The parcel-to-partner map is a bijection, which means every parcel is somebody's partner exactly once. So the list of weights `w` and the list of numbers `T - w` contain the **same values** (the same multiset).

Now sort both lists. The sorted `w` is `w[0] ≤ w[1] ≤ ... ≤ w[2n - 1]`. The list `T - w`, sorted from smallest to largest, is `T - w[2n - 1], T - w[2n - 2], ..., T - w[0]`, because subtracting from `T` reverses the order. Two equal multisets give the same sorted list. So at every index `i` we get `w[i] = T - w[2n - 1 - i]`, which is `w[i] + w[2n - 1 - i] = T`.

That is the whole claim in 3 lines. The idea is: **the map `x -> T - x` flips the order, so the sorted list must be its own mirror image.** If you remember only one proof, remember this one.

Let's test the claim on Example 1 with `T = 15`. The list `T - w` is `13 11 10 9 8 7 6 5 4 2`. Sorted, it is `2 4 5 6 7 8 9 10 11 13`, the same as `w`. On Example 2 with `T = 6` the list `T - w` is `5 4 3 0`. Sorted it is `0 3 4 5`, which is not `1 2 3 6`. So the multisets differ, and the answer is NO. This also shows what the "forced" idea means: a wrong `T` or a wrong list breaks the mirror at once.

### Solved variants

**Variant A: minimise the heaviest cart.** Now the carts need not be equal. We want the pairing that makes the heaviest cart as light as possible. What is the best pairing?

The answer is the same pairing: the lightest with the heaviest, and so on. The argument is also an exchange. Say the heaviest parcel `b` is paired with some `y` that is not the lightest parcel `a`. Let `z` be the partner of `a`. Swap the partners: put `b` with `a`, and `y` with `z`. The new sum `a + b` is not more than `b + y`, because `a ≤ y`. The other new sum `y + z` is not more than `b + y`, because `z ≤ b`. So the largest sum never goes up. Repeat this for the next heaviest parcel, and so on.

Let's check with real numbers. For `1 2 3 6`, the mirror pairing has sums `7` and `5`, with a maximum of `7`. The neighbour pairing has sums `3` and `9`, with a maximum of `9`. So light-with-heavy is better: 7 instead of 9. For Example 1, the mirror maximum is 15 and the neighbour maximum is 24. For Example 3 it is 8 against 12.

Be careful here. For `1 1 1 1 1 7` both pairings have a maximum of 8, so they tie. The mirror pairing is never worse, but it is not always strictly better.

This is the classic "minimise the largest pair sum" idea. The code is the same sort, then the `max` of the mirrored sums instead of the `!=` check.

**Variant B: do it in O(n) with counts.** What if the weights are small, say at most `10^6`, and we want to avoid the sort? We can use a counting array, which is the idea of a counting sort.

1. Compute `sum` and `T = sum / n`. If `sum % n != 0`, print `NO`.
2. Count how many parcels have each weight: `cnt[x]`.
3. For every weight `x` that occurs, we need `cnt[x] == cnt[T - x]`. If `2x == T`, the weight pairs with itself, so `cnt[x]` must be even.
4. If all weights pass, print `YES T`. Otherwise print `NO`.

Let's run it on `3 9 5 7 3 9 5 7` (here `n = 4`). The sum is 48, so `T = 12`. The counts are `cnt[3] = 2`, `cnt[5] = 2`, `cnt[7] = 2`, `cnt[9] = 2`. Check: `cnt[3] = cnt[9] = 2`. `cnt[5] = cnt[7] = 2`. All pass, so the answer is `YES 12`. The reference prints `YES 12` too. Sorting also shows it: `3 3 5 5 7 7 9 9` has mirrored sums `12, 12, 12, 12`. The neighbour pairing gives `6, 10, 14, 18`, which is `NO`, so this input also catches the neighbour mistake.

And on `1 2 3 6`: `T = 6`, `cnt[1] = 1` but `cnt[5] = 0`. They differ, so it prints `NO`.

The time is `O(n + maxW)`, where `maxW` is the largest weight. With weights up to `2 · 10^9` the counting array is too big, so we use a hash map instead: `O(n)` expected time. But the sorted version is shorter, has no hash tricks, and runs fast enough. So we keep it as our main answer.

**Variant C: print the pairs.** Suppose we must also print which weights go on each cart. After the sort, the pairs are simply `(w[i], w[2n - 1 - i])` for `i = 0 ... n - 1`. For Example 3 they are `(2, 6)`, `(2, 6)`, `(4, 4)`. For Example 1 they are `(2, 13)`, `(4, 11)`, `(5, 10)`, `(6, 9)`, `(7, 8)`. Nothing else changes. If we had to print the original parcel numbers, we would sort pairs of `(weight, original index)`.

### Interesting observations

- **Sorting turns a search into a position.** In sorted order the partner of the lightest is not "somewhere", it is at the far end.
- **The proof is an exchange argument.** If the lightest were paired with anything lighter than the heaviest, the heaviest would need a partner lighter than the lightest. Contradiction.
- **Level sums need light with heavy; small differences need neighbours.** Two different goals, two different pairings after the same sort.
- **A necessary condition is not an answer.** `sum % n == 0` filters, but Example 2 passes it and is still NO.
- **The brute force already holds the key.** Both the slow and the fast solution rely on `T - x` being forced. Sorting only tells us where to find it.

### How we tested it

- The brute force, which searches for each partner `T - x`, checked every small test.
- Shuffled YES tests catch a solution that forgets to sort.
- YES tests where the neighbour sums are different catch neighbour pairing.
- Tests where 1 parcel goes up by 1 and another goes down by 1 keep `sum % n == 0` but break the pairing. They catch the total-only check.
- Tests with totals above `2^31 - 1` catch a 32-bit sum.
- Tests with `n = 10^5` check the speed, and tests with many repeated weights check that duplicates cause no trouble.
- The smallest test, `n = 1`, checks the edge case.

### Common mistakes

Each mistake below has its verdict.

- **Pairing neighbours after sorting.** On Example 1 it prints `NO` instead of `YES 15`. Verdict: wrong answer.
- **Pairing first with last without sorting.** On `4 1 3 2` it prints `NO` instead of `YES 5`. Verdict: wrong answer.
- **Checking only that the total divides by `n`.** On `1 2 3 6` it prints `YES 6` instead of `NO`. Verdict: wrong answer.
- **Adding two weights in an `int`.** On Example 5 it prints `YES -1294967296` instead of `YES 3000000000`. Verdict: wrong answer. In C++ the same code is undefined behaviour.
- **Using the quadratic brute force on the big tests.** It is correct, but it needs about `2 · 10^10` steps for `n = 10^5`. Verdict: time limit exceeded.
- **Running the loop to `2n` instead of `n`.** With the right index it checks every pair twice, which is harmless but wasteful. With a wrong index it reads outside the array. Verdict: accepted with `i < 2n` and partner `2n - 1 - i` (only twice the work); with `i <= 2n - 1` paired to `2n - i`, or `i <= 2n`, it reads outside the array: runtime error in Java, undefined behaviour in C++.
- **Using `Scanner` in Java, or `cin` without the fast-input lines in C++.** Correct on small tests and slower on the biggest. Verdict here: accepted (about 0.7 s of the 2 s Java limit), but a habit that gives time limit exceeded on bigger inputs.
- **Sorting a JavaScript array with the default `sort()`.** It compares as text, so `10` comes before `9`. Verdict: wrong answer. A `Float64Array` sorts as numbers.

### Related problems

Related problems in this chapter: `gaps-in-ticket-series` (sorting makes missing numbers sit between neighbours), `widest-gap-between-posts` (here neighbours are exactly what we want), and `meeting-point-on-road` (sorting finds the middle element). Put them side by side: the same sort gives 3 different uses of position. In one the answer is at the ends, in another between neighbours, in the last in the middle.

### Interview follow-ups

- **What if the parcels must be grouped in threes, all with the same sum?** The forced-pairing proof breaks, and the problem becomes much harder in general. The map `x -> T - x` was a bijection for pairs. For triples there is no such map. Ask for constraints before promising a sort.
- **Each cart holds at most 2 parcels and at most `K` kg. What is the fewest number of carts?** Sort, then use two pointers. The lightest rides with the heaviest if they fit under `K`. If they do not fit, the heaviest rides alone. Same sort, same ends, but now the ends decide a greedy choice, not a forced pair.
- **What if the weights arrive one by one and we must answer after each even count?** Keep a count map and the running sum. After each even count, `T` is the sum divided by the number of carts, and it changes with every new pair. Rechecking all counts costs O(n) per arrival. A faster check uses the second proof: the multiset `w` must equal the multiset `T - w`. Keep `H1 = sum of r^w` and `H2 = sum of r^(-w)` modulo a prime. The answer is YES exactly when the count is even, `sum % carts == 0` and `H1 == r^T · H2`. Each arrival costs O(log) (a hash, so a tiny chance of error).
- **`T` is given, and parcels may be left out. What is the most carts with sum exactly `T`?** Use a count map: for each weight `x < T - x`, take `min(cnt[x], cnt[T - x])` carts, and for `x = T / 2` (if `T` is even) take `cnt[x] / 2`. Or sort and use two pointers.
- **What if we want equal differences instead of equal sums?** The forced-partner argument changes. With sums, the partner of `x` is exactly `T - x`, so one value is forced. With differences `|a - b| = D`, the partner of `x` can be `x + D` or `x - D`, 2 choices, so sorting does not force a single pairing and the problem needs a different idea.
- **What if weights can be negative?** The proof still works, because it only used order and subtraction. The sums can then be negative, and 64 bits are still right.
- **How do you know you have tested enough?** Compare the fast solution with the slow one on thousands of small random inputs, and build the inputs so that both YES and NO appear.

**Revision card:** sort; `T = w[0] + w[2n - 1]`; check `w[i] + w[2n - 1 - i] == T` for `i < n`; `YES T` or `NO`; 64-bit sums; O(n log n).

**When a pairing must make sums equal, sort and let the lightest meet the heaviest: the exchange argument proves it is the only pairing worth checking.**
