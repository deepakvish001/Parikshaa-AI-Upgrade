## Problem

**Given `n` weights and a limit `L` (every weight at most `L`), put the people into boats that carry at most 2 people each, with a total weight of at most `L` per boat. Print the smallest number of boats.**

```
Input:
8 150
45 80 60 95 70 55 100 120

Output:
5
```

Sorted, the weights are `45 55 60 70 80 95 100 120`. The heaviest, 120, cannot share with anyone: even the lightest makes `120 + 45 = 165`. Then `100 + 45`, `95 + 55` and `80 + 60` share boats, and 70 goes alone. That is 5 boats, and no plan uses 4.

## Understand The Problem

Let's not jump to code. A problem that asks for "the smallest number" often tempts us to try clever combinations. Let's first pin down what a boat can be.

A boat holds **1 person or 2 people**, never 3. With 1 person it is always allowed, because every weight is at most `L`. With 2 people it is allowed when their sum is at most `L`. So the whole problem is: **choose as many disjoint pairs as possible, where each pair fits.** Every pair saves 1 boat. If we form `k` pairs, we use `k` boats for the pairs and `n - 2k` boats for the people left alone, `n - k` boats in total. Fewest boats means most pairs.

The details that decide the output:

- **At most 2 people per boat.** Even 5 people of 20 kg with `L = 100` need 3 boats.
- **Exactly `L` is allowed.** `55 + 95 = 150` fits when `L = 150`. The test is `≤`, not `<`.
- **Every weight is at most `L`.** No one is left behind; there is always an answer.
- **The input is not sorted.** The weights come in any order.

The shape of the solution before we know it:

```
read n, L and the weights -> choose the most pairs that fit -> print n - pairs
```

> **Note:** When a problem says "at most 2 per group", turn it into "how many pairs can I form". Counting pairs is often much easier to reason about than counting groups.

### Questions about the input

- How many pilgrims? **From 1 to 10^5.**
- How big is `L`? **From 1 to 10^6.**
- How big is a weight? **From 1 to `L`.**
- Can 2 people weigh the same? **Yes.** Can someone weigh exactly `L`? **Yes,** and then they always go alone.
- Is the list sorted? **No.**

### Questions about the output

- Is there always an answer? **Yes,** at most `n` boats, 1 each.
- What is the smallest possible answer? **About `n / 2`,** rounded up, when everyone can pair.
- Can the sum of 2 weights overflow? **No.** `2 · 10^6` is far below the `int` limit.

Short questions, but they shape the code: the `≤`, the "at most 2", and the need to sort first.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** `L = 150`, weights `45 80 60 95 70 55 100 120` → 5.

**Why this example?** It has a person who must go alone (120), 3 pairs that fit, 1 of them exactly at the limit (`95 + 55 = 150`), and a leftover in the middle (70). It is the full story of the greedy in 8 numbers.

**Example 2:** `L = 100`, weights `60 70 80 90` → 4.

**Why this example?** Everyone is heavier than half of `L`, so no pair fits. The answer is `n`, the largest possible. Any pairing rule must leave everyone alone here.

**Example 3:** `L = 100`, weights `20 20 20 20 20` → 3.

**Why this example?** By weight, all 5 would fit in 1 boat. The answer is 3 only because of the "at most 2 people" rule. It catches code that keeps adding people while the weight allows.

Let's start from index 0 on Example 1 with the sorted list `45 55 60 70 80 95 100 120`, and think about the heaviest person, 120.

- 120 needs a boat, whatever we do.
- Who can share with 120? Someone of at most `150 - 120 = 30`. The lightest is 45, too heavy. **No one** can share. 120 goes alone.
- Next heaviest, 100. A partner of at most 50: 45 fits. Should 100 take 45?
- If 100 takes 45, the next heaviest, 95, needs at most 55: 55 fits. Then 80 needs at most 70: 60 fits (and 70 would fit too). Then 70 is left alone.

That gives `1 + 1 + 1 + 1 + 1 = 5` boats. Can we do 4? With 8 people, 4 boats would need 4 pairs, and 120 is in no pair. So no. 5 is the answer.

Observations:

- **The heaviest person always needs a boat now,** so deciding their partner is the only real choice at each step.
- **If the heaviest cannot share with the lightest, they cannot share with anyone.** Everyone else is at least as heavy as the lightest.
- **The lightest person is the most "flexible" partner.** Anyone who fits with someone fits with the lightest.
- **Pairing 2 light people wastes a light person.** A light person is valuable because they can rescue a heavy one.

### Brute force

The safest idea: "fewest boats" equals "most pairs", so try every possible number of pairs `k` and check whether `k` pairs can be formed.

How to check `k`? A short exchange argument helps. If any `k` pairs exist, the `2k` **lightest** people can also form `k` pairs: replace each person in a pair by a lighter unused person, and the pair still fits. And `2k` given people can be paired exactly when lightest-with-heaviest works among them: `w[0] + w[2k-1] ≤ L`, `w[1] + w[2k-2] ≤ L`, and so on. So:

```
sort w
best = 0
for k = 0 to n / 2:
    if w[i] + w[2k - 1 - i] <= L for every i < k:
        best = k
print n - best
```

This is correct and easy to trust, and it is our `brute.py`. How slow is it? For each `k` it does up to `k` checks, so about `1 + 2 + ... + n/2 ≈ n^2 / 8` checks, more than 10^9 for `n = 10^5`. Another slow way, the C++ program `wrong-scan-all.cpp`, follows the right greedy but finds each partner by scanning the whole list again, about `n^2 / 2 = 5 · 10^9` steps. On our largest tests it runs for over 4 seconds against a limit of 1 second.

> **Note:** A correct greedy rule with a slow way to apply it is still slow. After you find the rule, ask how to find the next partner in O(1).

### Optimal

The observations give the rule directly: **take the heaviest person; if the lightest person fits with them, they share; otherwise the heaviest goes alone.** After sorting, the heaviest left is at the right end and the lightest left is at the left end, so two pointers do it:

```
sort w
l = 0, r = n - 1, boats = 0
while l <= r:
    if l < r and w[l] + w[r] <= L:
        l = l + 1          // the lightest joins
    r = r - 1              // the heaviest leaves in this boat
    boats = boats + 1
print boats
```

Let's walk Example 1, sorted `45 55 60 70 80 95 100 120`, `L = 150`:

- `l = 0, r = 7`: `45 + 120 = 165 > 150`. 120 alone. Boat 1. `r = 6`.
- `l = 0, r = 6`: `45 + 100 = 145 ≤ 150`. Share. Boat 2. `l = 1, r = 5`.
- `l = 1, r = 5`: `55 + 95 = 150 ≤ 150`. Share, exactly full. Boat 3. `l = 2, r = 4`.
- `l = 2, r = 4`: `60 + 80 = 140 ≤ 150`. Share. Boat 4. `l = 3, r = 3`.
- `l = 3, r = 3`: only 70 is left. `l < r` is false, so 70 goes alone. Boat 5. `r = 2`.
- `l = 3 > r = 2`: stop.

5 boats, the same as by hand. On Example 3, `20 20 20 20 20`: `20 + 20` fits, boat 1; `20 + 20` fits, boat 2; 1 person left, boat 3. The loop never puts a 3rd person in a boat, because each step moves `l` at most once.

**Why is it correct?** We show that the first boat of the greedy is part of some best plan; then the same argument repeats on the people who are left.

- **Case 1: the heaviest `H` does not fit with the lightest `x`.** Then `H` fits with no one, so in every plan `H` is alone. The greedy does the same.
- **Case 2: `H` fits with `x`.** Take any best plan. If `H` already sits with `x`, done. If `H` is alone, move `x` into `H`'s boat: `x`'s old boat loses a person (still fine), and `H`'s boat fits because `x + H ≤ L`. If `H` sits with someone else `y`, swap `x` and `y`. `H` with `x` fits by the case. `y` goes where `x` was: alone, which is always fine, or with `x`'s old partner `z`. That boat fits too: `z ≤ H` because `H` is the heaviest, so `y + z ≤ y + H ≤ L`, and `y + H ≤ L` because `y` sat with `H`. In every case the number of boats does not grow.

So some best plan starts with the greedy's boat, and by repeating this on the rest, the greedy's whole plan is a best plan.

Now the tempting wrong turns.

The first is to pair **neighbours** after sorting: the lightest with the 2nd lightest, and so on. It sounds tidy. **But this gives the wrong answer!** With `L = 5` and weights `1 2 3 4`, neighbours give `1 + 2` (fits), then `3 + 4 = 7` (no), so `3` and `4` go alone: 3 boats. The best is `4 + 1` and `3 + 2`: 2 boats. 2 light people sharing a boat wasted the help that a heavy person needed. The lesson: the partner of the heaviest should be the lightest, not a similar weight.

The second is to try the heaviest with the **next heaviest**. On Example 1 it tries `120 + 100`, `100 + 95`, `95 + 80` and so on: none fit until `80 + 70 = 150`. Every heavy person sails alone, even when the lightest would fit beside them. It prints 6. The lesson: a pair of 2 heavy people almost never fits, and when the heaviest's partner fails, the greedy must try the **most** likely partner, not the least.

The third is to forget the "at most 2" rule and keep adding the lightest people while the weight fits. On Example 3 it puts all 5 people of 20 kg into 1 boat and prints 1. Read the constraints of a group as carefully as the constraints of the numbers.

There is also the `<` instead of `≤` slip: `55 + 95 = 150` is allowed with `L = 150`. Our tests have many pairs that fill a boat exactly, so `<` gives too many boats.

> **Note:** Exchange arguments are how you trust a greedy. Take any best answer, change it step by step into the greedy's answer, and show that no step makes it worse.

**C++: sort, then two pointers over `long long` weights.**

```cpp
sort(w.begin(), w.end());
int l = 0, r = n - 1;
long long boats = 0;
while (l <= r) {
    if (l < r && w[l] + w[r] <= cap) l++;
    r--;
    boats++;
}
cout << boats << "\n";
```

The condition `l < r` matters when 1 person is left: without it, `w[l] + w[r]` counts that person twice, and a light person would "share a boat with themselves". The count happens to stay right, because the loop still ends after 1 boat, but in a version that also prints who sits with whom it would print the same person twice. Keep the `l < r`, so the code says what it means.

**Java: sort a `long[]`.**

```java
long[] w = new long[n];
for (int i = 0; i < n; i++) w[i] = in.nextLong();
Arrays.sort(w);
int l = 0, r = n - 1;
long boats = 0;
while (l <= r) {
    if (l < r && w[l] + w[r] <= cap) l++;
    r--;
    boats++;
}
System.out.println(boats);
```

`Arrays.sort` on an array of primitives is a quicksort. It has a slow worst case only on inputs built against it on purpose; our tests are random, and that is not the point of this problem. If you ever meet such tests, shuffle the array before sorting, which costs O(n).

## Writing The Solution

If the walk-through is clear, the code is short. Sanity checks first:

- Is the list sorted before the pointers start?
- Does each step use exactly 1 boat and always move `r`?
- Does `l` move only when the pair fits, and only when `l < r`?
- Is the test `w[l] + w[r] <= L`, with `≤`?
- Does the loop run while `l <= r`, so the last single person gets a boat?
- Is there never a 3rd person in a boat?

[[code-tabs]]

All 5 programs sort, then run the same loop. C uses `qsort` with a comparison that returns -1, 0 or 1 (never `a - b`, which can overflow for large values). JavaScript sorts a `Float64Array`, which sorts numbers by value; a plain array's `sort()` without a compare function would sort them as text, putting 100 before 45.

## Testing / Reflection

Let's run the code on Example 1 and watch each boat leave.

[[visual:ghat-boats-dry-run]]

The heaviest, 120, finds no partner and leaves alone. Then 3 boats leave with the heaviest and the lightest together, the middle one exactly full. Last, 70 is the only one left and leaves alone.

**Time complexity:** O(n log n) for the sort, then O(n) for the loop, since each step removes at least 1 person. For `n = 10^5` the loop is about 10^5 steps, against about 5 · 10^9 for scanning the whole list for every partner.

**Space complexity:** O(n) for the weights; the loop needs O(1) more.

Interesting observations:

- **Fewest groups of at most 2 means most pairs.** `boats = n - pairs`.
- **The heaviest decides.** They need a boat now, so the only question is their partner.
- **The lightest is the best partner to try.** If the lightest does not fit, no one does.
- **Sorting puts both candidates at the 2 ends.** That is what makes two pointers possible.
- **The exchange argument is the proof.** Any best plan can be changed into the greedy's plan without adding a boat.

How we tested it:

- The brute force, the largest `k` such that the `2k` lightest can be paired, checked every small test.
- Lists where light people sit next to each other catch pairing neighbours.
- Lists where the 2 heaviest never fit together catch pairing the heaviest with the next heaviest.
- Lists of very light people catch putting 3 in a boat.
- Lists of pairs that add up to exactly `L` catch `<` instead of `≤`.
- Lists of `10^5` people make the whole-list scan run for seconds.

Common mistakes:

- Pairing neighbours after sorting.
- Pairing the heaviest with the next heaviest.
- Allowing 3 or more people per boat.
- Using `<` instead of `≤`.
- Forgetting to sort, or sorting numbers as text in JavaScript.
- Stopping the loop at `l < r` and forgetting the last single person.

Related problems in this chapter: `squares-of-sorted-signed` (the extreme is at an end; take it and shrink), `budget-pair-count-sorted` (count pairs with a sum at most a budget, the same `w[l] + w[r]` test), and `container-max-water` (move the end that cannot do better).

Interview follow-ups:

- **What if a boat may carry up to 3 people?** The simple greedy no longer works; the problem becomes much harder (a kind of bin packing). With small `n`, a search over subsets is the honest answer.
- **What if each boat has its own limit?** Sort the boats too, and match the largest boat with the heaviest person first; it turns into a greedy over 2 sorted lists.
- **What if you must also print which people share a boat?** Keep the original indexes next to the weights before sorting, and print the pair at each step.
- **What if the weights are already sorted?** Then the sort is skipped and the whole thing is O(n).
- **What if the pilgrims arrive one by one and must board right away?** That is an online problem, and no rule can always match the best offline plan; that is a topic for much later.

**Revision card:** sort; `l = 0`, `r = n - 1`; while `l <= r`: if `l < r` and `w[l] + w[r] <= L`, `l++`; `r--`; `boats++`. Heaviest with lightest, or heaviest alone. O(n log n).

**When every group holds at most 2, the heaviest must go now and the lightest is the partner most likely to fit: sort, pair the 2 ends, and let an exchange argument tell you why that is never worse.**
