## Problem

**Given the weights `w[1..n]` of parcels on a shelf, choose the `k` lightest (on equal weight, the smaller position counts as lighter) and print their positions in increasing order.**

```
Input:
7 4
12 5 9 5 20 9 7

Output:
2 3 4 7
```

From the lightest up, the parcels are: weight 5 at position 2, weight 5 at position 4, weight 7 at position 7, weight 9 at position 3, weight 9 at position 6, and so on. The van takes the first 4 of them: positions 2, 4, 7 and 3. The loader wants them in shelf order: `2 3 4 7`.

## Understand The Problem

Let's not jump to code. This problem asks for 2 different orders in 1 answer, and most mistakes come from mixing them up.

- **The choice uses weight order.** Which parcels go on the van depends only on how light they are: the `k` lightest.
- **The tie rule uses position order.** When 2 parcels weigh the same, the smaller position counts as lighter. So "lightest" really means "smallest by (weight, position)".
- **The printing uses position order again.** The chosen positions are printed from the smallest to the largest, not from the lightest to the heaviest.
- **The answer is positions, not weights.** We print where the parcels stand, `2 3 4 7`, never the weights `5 5 7 9`.

Here is Sample 1 as a table:

| position | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|
| weight | 12 | 5 | 9 | 5 | 20 | 9 | 7 |
| chosen? | no | yes | yes | yes | no | no | yes |

The interesting place is weight 9. 2 parcels weigh 9, at positions 3 and 6, and the van has room for only 1 more parcel after the first 3. The tie rule gives the seat to position 3. Without the tie rule the answer would not be unique.

**Why does a statement fix a tie rule at all?** Because a judge compares your output with 1 expected output, character by character. If 2 different sets of parcels were both "the 4 lightest", the problem would need a special checker that accepts either. A tie rule like "smaller position counts as lighter" makes the answer unique, and it is also fair in the story: the parcel nearer the start of the shelf, where the loader begins his walk, goes first. Whenever you read a "choose the best `k`" problem, look for its tie rule before anything else, because that rule tells you what the second key of your sort must be.

> **Note:** In an interview, write the 3 orders down before you write code: "choose by weight, break ties by position, print by position". Saying it out loud makes it clear that one sort alone cannot give you the output.

The shape of the solution, before we know it:

```
read n, k and w[1..n] -> find the k smallest (weight, position) pairs -> print their positions in increasing order
```

### Questions about the input

- How many parcels? **From 1 to 10^5.**
- How many does the van take? **From 1 to `n`.** So `k = n` is possible: then every parcel goes.
- How heavy is a parcel? **From 1 to 10^9 grams.** That fits in a 32-bit `int`, but a trick for Java later needs 64 bits.
- Are positions 0-based or 1-based? **1-based.** The first parcel is at position 1.
- Can weights repeat? **Yes,** and the tie rule decides between equal weights.

### Questions about the output

- How many numbers? **Exactly `k`, on 1 line.**
- In which order? **Increasing position.**
- Is the answer unique? **Yes,** because of the tie rule.
- Can the line be empty? **No,** since `k ≥ 1`.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work some examples by hand.

**Example 1:** Sample 1, `n = 7`, `k = 4`, weights `12 5 9 5 20 9 7` → `2 3 4 7`.

**Why this example?** It has a tie that does not matter (the 2 parcels of weight 5 are both taken) and a tie that does (only 1 of the 2 parcels of weight 9 fits). The chosen positions, taken in weight order, are `2 4 7 3`, which is not sorted, so it also tests the printing order.

**Example 2:** `n = 3`, `k = 3`, weights `30 10 20` → `1 2 3`.

**Why this example?** The van takes everything. The weight order would be `2 3 1`, but the output is all positions in shelf order. A solution that prints in weight order fails at once.

**Example 3:** `n = 5`, `k = 2`, weights `4 4 4 4 4` → `1 2`.

**Why this example?** Every weight is the same, so the tie rule alone decides. It is the purest test of "smaller position counts as lighter".

**Example 4:** `n = 6`, `k = 4`, weights `3 1 3 1 3 1` → `1 2 4 6`.

**Why this example?** The 3 parcels of weight 1 are taken, and then the cut falls inside a group of 3 equal weights. Only 1 of the 3 parcels of weight 3 fits, and it must be position 1, the first one on the shelf.

Let's start from index 0 and do Example 1 by hand. We list each parcel as a pair (weight, position):

```
(12, 1) (5, 2) (9, 3) (5, 4) (20, 5) (9, 6) (7, 7)
```

Now put the pairs in order, lighter first, and on equal weight the smaller position first:

```
(5, 2) (5, 4) (7, 7) (9, 3) (9, 6) (12, 1) (20, 5)
```

The first `k = 4` pairs are the chosen parcels: positions `2, 4, 7, 3`. In increasing order: `2 3 4 7`.

Observations:

- **Pairs compare in exactly the order we want.** When pairs are compared, the first parts decide, and only on a tie do the second parts decide. That is "weight first, then position", the tie rule, with no extra code.
- **After the sort, the first `k` pairs are the answer set.** Every chosen parcel comes before every other parcel in pair order.
- **The positions must travel with the weights.** If we sort the weights alone, we get `5 5 7 9 9 12 20` and no idea where any of them stood.
- **The chosen positions come out in weight order.** A second step must put them back in shelf order.

**A wrong turn first.** A quick idea: "find the weight of the `k`-th lightest parcel, call it `t`, then walk the shelf and print every parcel with weight at most `t`". On Example 1, `t = 9`, and the walk prints positions `2 3 4 6 7`. **But this gives the wrong answer!** That is 5 parcels for a van that holds 4. Both parcels of weight 9 pass the test `w ≤ 9`, but only 1 of them fits. **Lesson: a threshold on the value cannot break a tie. When equal values are split by the cut, you need the second key, the position, as part of the comparison.**

A threshold can be rescued: take every parcel with weight `< t`, and then only the first few parcels with weight `= t` in shelf order, as many as are still needed. That works and is a fine solution, but it is easy to get the count of the remaining seats wrong. Let's try it on Example 1 to see the bookkeeping. `t = 9`. The parcels lighter than 9 are at positions 2, 4 and 7: that is 3 parcels, so `k - 3 = 1` seat is left for weight 9. Walking the shelf, the first parcel of weight 9 is at position 3, so it gets the seat, and position 6 does not. The answer is again `2 3 4 7`. The method needs 3 passes and 2 counters, and an off-by-one in "seats left" quietly loads 1 parcel too many or too few. Sorting pairs says the same thing with no special case.

### Brute force

The plainest correct idea follows the definition. A parcel is chosen exactly when fewer than `k` parcels come before it in (weight, position) order. So for every parcel, count those:

```
for each position i from 1 to n:
    before = 0
    for each position j from 1 to n:
        if w[j] < w[i] or (w[j] == w[i] and j < i): before += 1
    if before < k: print i
```

It is clearly correct, and it even prints the positions in increasing order for free, because the outer loop walks the shelf.

How slow is it? The inner loop runs `n` times for each of the `n` parcels, so `n²` steps. At `n = 10^5` that is `10^10` comparisons. In our tests the C++ version runs more than 20 seconds against a limit of 1 second. It is a good checker for small tests.

Where is the waste? Every parcel compares itself with every other parcel. But "how many parcels come before me in pair order" is just the parcel's place in the sorted list of pairs. One sort computes all those places at once.

### Optimal

Sort the pairs once, then fix the printing order.

**Step 1: make the pairs.** For each position `i` from 1 to `n`, make the pair `(w[i], i)`.

**Step 2: sort the pairs.** Lighter first, and on equal weight smaller position first. In C++ and Python, sorting pairs or tuples does exactly that by default.

**Step 3: mark the chosen positions.** For the first `k` pairs, set `take[position] = true`.

**Step 4: walk the shelf.** For `p` from 1 to `n`, if `take[p]` is true, print `p`. This prints the chosen positions in increasing order, because we visit the positions in increasing order.

Let's walk Example 1 again with the code's view. After the sort, the first 4 pairs give positions 2, 4, 7, 3:

| j | pair | mark |
|---|---|---|
| 0 | (5, 2) | take[2] |
| 1 | (5, 4) | take[4] |
| 2 | (7, 7) | take[7] |
| 3 | (9, 3) | take[3] |

Then the walk over positions 1 to 7 finds `take` true at 2, 3, 4 and 7, and prints `2 3 4 7`.

And Example 4, `3 1 3 1 3 1` with `k = 4`. The pairs in order are `(1, 2) (1, 4) (1, 6) (3, 1) (3, 3) (3, 5)`. The first 4 mark positions 2, 4, 6 and 1. The walk prints `1 2 4 6`. The cut fell between `(3, 1)` and `(3, 3)`, and the pair order put position 1 on the right side of it without any extra rule.

**What about a stable sort instead of pairs?** A sort is **stable** when equal items keep their original order. If you start with the positions `1, 2, ..., n` in shelf order and sort them **stably** by weight alone, equal weights stay in shelf order, so the smaller position comes first: exactly the tie rule. Python's `sorted` is stable, so `sorted(range(n), key=lambda i: w[i])` is a correct answer. C++ has `stable_sort`, and Java's sort of objects is stable too. That is a valid design, but it depends on a property of the sort that is easy to forget when you switch languages or functions. Putting the position inside the pair makes the tie rule visible in the data itself, and then any sort, stable or not, gives the same result. In an interview, either is fine if you say which property you rely on.

**Why the mark-and-walk, and not a second sort?** Both work. Collecting the `k` chosen positions and sorting them costs `O(k log k)`. Marking and walking costs `O(n)` and needs no comparison at all, because the positions are small whole numbers from 1 to `n`: a boolean array indexed by position is a tiny counting sort. Since we sort `n` pairs anyway, either choice keeps the total at `O(n log n)`. We use the walk because it is simple and it matches the loader's walk along the shelf.

**C++.**

```cpp
vector<pair<long long, int>> pairs(n);
for (int i = 0; i < n; i++) {
    cin >> pairs[i].first;
    pairs[i].second = i + 1;
}
sort(pairs.begin(), pairs.end());
vector<char> take(n + 1, 0);
for (int j = 0; j < k; j++) take[pairs[j].second] = 1;
for (int p = 1; p <= n; p++)
    if (take[p]) { /* print p */ }
```

`std::sort` on `pair` uses the pair's own `<`, which compares `first` and then `second`. That is the tie rule. Because the positions are all different, no 2 pairs are ever equal, so it does not matter that `std::sort` is not stable: the order is fully decided.

**Java.**

```java
final long M = 200001;
long[] code = new long[n];
for (int i = 0; i < n; i++) code[i] = in.nextLong() * M + (i + 1);
Arrays.sort(code);
boolean[] take = new boolean[n + 1];
for (int j = 0; j < k; j++) take[(int) (code[j] % M)] = true;
for (int p = 1; p <= n; p++)
    if (take[p]) { /* print p */ }
```

Java has no built-in pair of 2 numbers that sorts fast. So we pack each parcel into 1 `long`: `weight * M + position`, with `M` larger than any position. A heavier parcel gets a larger code, because the weight part grows by at least `M` while the position part stays below `M`. On equal weight, the larger position gets the larger code. So sorting the codes is the same as sorting the pairs. The position comes back as `code % M`. The largest code is about `10^9 · 2 · 10^5 = 2 · 10^14`, far below the `long` limit of about `9.2 · 10^18`, but far above the `int` limit, so `in.nextLong() * M` must be a `long` multiplication.

> **Note:** In Java, `Arrays.sort` on a `long[]` sorts primitives with no boxing and is fast. Sorting an `Integer[]` of positions with a comparator like `(p, q) -> w[p] - w[q]` also works, because sorting objects in Java is stable, but every element is a boxed object and the sort is several times slower. On `10^5` parcels both pass; on larger inputs the `long` encoding is the safer habit.

**A second wrong turn.** In C++, a natural shortcut is to sort a list of positions with a comparator on the weight only: `sort(idx.begin(), idx.end(), [&](int p, int q) { return w[p] < w[q]; })`. It compiles, and on Sample 1 it may even print the right answer. **But this gives the wrong answer** on many inputs with ties! `std::sort` is not stable: among positions of equal weight it may put position 6 before position 3. When the cut falls inside such a group, the van gets the wrong parcel. Our tests have a case with `k - 1` parcels of weight 1 and all the others of weight 2, and there the shortcut loads a random parcel of weight 2 instead of the first one. **Lesson: if your comparator does not decide ties, your sort's stability decides them. Put the tie-break in the comparison (`w[p] < w[q] || (w[p] == w[q] && p < q)`), or use `stable_sort`, and never leave it to luck.**

**Why is it correct?** After sorting, pair number `j` (counting from 0) has exactly `j` pairs before it in (weight, position) order. So the first `k` pairs are exactly the parcels with fewer than `k` parcels before them, which is the definition of "chosen" that the brute force uses. The walk then prints each chosen position once, in increasing order.

**Complexity boxes.** The brute force is `O(n²)`. Sorting the pairs is `O(n log n)`, and the marking and the walk add `O(n)`. Could it be `O(n)`? Finding the `k` smallest items without fully sorting is possible with a selection algorithm (`nth_element` in C++), which is `O(n)` on average; we cover it in the follow-ups. Counting sort is out, because weights go up to `10^9`. For `n = 10^5`, `n log n` is about `1.7 · 10^6` steps, which is fast.

## Writing The Solution

If the pair table above is clear, the code is short. Sanity checks first:

- Does each pair carry the **1-based** position, `i + 1`, not `i`?
- Does the sort compare weight first and position second?
- Are exactly `k` pairs marked, `j` from 0 to `k - 1`?
- Is `take` of size `n + 1`, so that `take[n]` is valid?
- Is the output in increasing position order, not weight order?
- In Java, is the code `weight * M + position` computed in `long`, with `M` larger than `n`?

**About the input and output size.** The largest tests have `10^5` weights in the input and up to `10^5` positions in the output, close to 600 KB each way. C++ uses `ios::sync_with_stdio(false)` and `cin.tie(nullptr)`, and builds the output line in 1 `string`. Java reads with the small `In` class (a `BufferedReader` and a `StringTokenizer`) and builds the line in a `StringBuilder`. Printing `10^5` numbers one `cout` at a time works, but it wastes time for nothing.

**Test it against the brute force.** The brute force is short and follows the definition, so it is a good judge. Random lists of up to 10 parcels with weights from 1 to 3 have many ties, and a loop that compares both outputs finds a missing tie-break or a wrong printing order within a few tries.

[[code-tabs]]

The C++ and Java code follow the same steps: read the weights, build pairs or codes, sort, mark the first `k`, walk the shelf. Python sorts tuples `(w[i], i + 1)`, which compare like C++ pairs, and its sort is also stable. The C version uses the same `weight * M + position` code as Java with `qsort`. JavaScript sorts an array of positions with a comparator that checks the weight first and the position second.

## Testing / Reflection

Let's run the code on Sample 1. We watch the first 4 sorted pairs mark their positions, and then the walk along the shelf that prints them in order.

[[visual:lightest-parcels-dry-run]]

The pairs `(5, 2)`, `(5, 4)`, `(7, 7)` and `(9, 3)` mark positions 2, 4, 7 and 3. The walk visits positions 1 to 7 and prints the marked ones: `2 3 4 7`.

**Time complexity:** `O(n log n)` for the sort, plus `O(k)` to mark and `O(n)` to walk, so `O(n log n)` in all. For `n = 10^5` that is about `1.7 · 10^6` comparisons, against `10^10` for the brute force.

**Space complexity:** `O(n)` for the pairs (or codes) and the `take` array.

Interesting observations:

- **Carry the index with the value.** As soon as an answer needs positions, sort `(value, index)` pairs, never the values alone.
- **The pair order is the tie rule.** Pairs compare by the first part, then the second. If the statement breaks ties by position, the pair does it for you.
- **A sort with a full tie-break does not need stability.** All pairs are different because all positions are different, so every sort gives the same order.
- **2 orders, 2 steps.** Choose in weight order, print in position order. The second step can be a tiny counting sort, because positions are 1 to `n`.
- **A threshold on the value is not enough with ties.** "Every parcel up to the `k`-th weight" can be more than `k` parcels.

**What the wrong solutions print.** It helps to see each mistake fail on Sample 1. The solution that forgets the second step prints `2 4 7 3`: the right parcels in weight order, so the loader would walk back from position 7 to position 3. The threshold solution prints `2 3 4 6 7`: 5 parcels, because both parcels of weight 9 pass `w ≤ 9`. The unstable shortcut happens to print `2 3 4 7` here, because on 7 items `std::sort` falls back to insertion sort, which keeps equal items in order; it only fails on large inputs with big ties, which is why our tests include one. And the brute force prints the right answer, but on `10^5` parcels it needs more than 20 seconds. A random stress test on small inputs finds the first 2 mistakes quickly; the last 2 need large tests made on purpose.

How we tested it:

- The brute force, counting the parcels before each one, checked every small test.
- `k = n` checks that every position is printed in shelf order.
- All parcels of 1 weight check the tie rule on its own.
- `k - 1` parcels of weight 1 and the rest of weight 2 put the cut inside a huge tie, which catches an unstable sort by weight only.
- The lightest parcels at the back of the shelf, in decreasing weight, catch printing in weight order.
- Weights up to `10^9` check that the Java code `weight * M + position` stays in `long`.
- `10^5` parcels catch the `O(n²)` counting.

Common mistakes:

- Printing the chosen positions in weight order.
- Printing 0-based positions.
- Taking every parcel with weight at most the `k`-th weight.
- Sorting by weight only and leaving ties to an unstable sort.
- In Java, computing `weight * M` in `int`, which wraps around.
- Sorting only the weights and then searching for each weight's position, which picks the same position twice when weights repeat.

Related problems in this chapter: `dense-rank-scoreboard` (sorting `(score, index)` pairs to write an answer back to every original position), `sort-by-menu-order` (sorting by a key that is not the value itself) and `crowd-order-numbers` (sorting by 2 keys, a count first and the value second).

Interview follow-ups:

- **Can you avoid sorting all `n` pairs?** Yes: `nth_element` in C++ puts the `k` smallest pairs in front in `O(n)` on average, in any order. Then mark them and walk. With a max-heap of size `k` you get `O(n log k)`, which is good when `k` is small.
- **What if the parcels arrive one by one and the van leaves at any moment?** Keep a max-heap of the `k` lightest seen so far, by (weight, position). Each new parcel replaces the heaviest in the heap if it is lighter.
- **What if the tie rule were "larger position first"?** Use the pair `(w[i], -i)`, or in Java the code `weight * M + (M - 1 - position)`. The rest is the same.
- **What if the van has a weight limit instead of a count?** Take parcels in (weight, position) order while the total stays within the limit. Taking the lightest first gives the largest number of parcels, a first taste of greedy.
- **What if you must print the weights too?** Print `w[p]` next to each marked `p` in the walk; the original array is still there.

**Revision card:** sort `(weight, position)` pairs (Java: `weight * M + position` as `long`); mark the positions of the first `k`; walk `p = 1..n` and print the marked ones; `O(n log n)`; never print in weight order, never take every parcel up to the `k`-th weight, never leave ties to an unstable sort.

**When the answer is about positions, let every value carry its position through the sort: the pair decides the ties, and the positions are still there when you need them.**
