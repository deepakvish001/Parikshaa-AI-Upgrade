## Problem

**For each request `(n, k)`, print `n` numbers from 0 to `10^9` (repeats allowed) whose MEX, the smallest non-negative number that does not appear, is exactly `k`. If that is impossible, print `-1`.**

```
Input:
4
4 2
3 5
3 0
2 2

Output:
0 1 3 3
-1
1 1 1
0 1
```

Request 1: 4 players and the board must show 2. In `0 1 3 3` the numbers 0 and 1 are worn and 2 is not, so the first free number is 2. Request 2: 3 players can never wear the 5 different numbers 0, 1, 2, 3, 4, so `-1`. Request 3: the board must show 0, so nobody may wear 0; `1 1 1` does it. Request 4: `0 1` leaves 2 free.

This is a **construction** problem with many right answers. `1 0 0 7` is just as good as `0 1 3 3` for request 1.

## Understand The Problem

The key word is **MEX**: "minimum excluded". Look at the numbers on the jerseys, then walk up from 0: is 0 there? Is 1 there? The first number that is **not** there is the MEX. A few quick examples:

- `0 1 3 3` → 0 yes, 1 yes, 2 no → MEX 2.
- `1 1 1` → 0 no → MEX 0.
- `0 1 2 3` → all of 0..3 are there, 4 is not → MEX 4.
- `5 0 2` → 0 yes, 1 no → MEX 1. The 5 and the 2 do not matter.

So "MEX is exactly `k`" means 2 things at once:

- **Every number `0, 1, ..., k - 1` appears at least once.**
- **The number `k` does not appear.**

Numbers above `k` are completely free: they can appear or not, as often as we like, and they never change the MEX.

The shape of the solution, before we know it:

```
read n, k -> can n players cover 0..k-1? -> no: print -1 -> yes: 0..k-1, then fillers that are not k
```

> **Note:** For MEX tasks, always split the condition into "what must be present" and "what must be absent". Here the present part is `0..k - 1` and the absent part is just `k`. Everything else is free, and free parts are where constructions get easy.

### Questions about the input

- How many requests? **Up to 10^4.**
- How big is `n`? **From 1 to 10^5,** and the `n` of all requests add up to at most 10^5.
- How big is `k`? **From 0 to 10^9.** Much bigger than `n` is allowed. A program that loops `k` times without checking first would be in trouble.
- Can `k` be 0? **Yes.** Then nothing must be present, and 0 must be absent.

### Questions about the output

- Are repeats allowed? **Yes,** 2 players may wear the same number.
- What range? **0 to `10^9`.** No negative numbers.
- Is the answer unique? **No.** For `k < n` there are many choices for the extra players.
- When is `-1` right? **We will find an exact rule.** Printing `-1` when an answer exists is wrong.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Solve tiny cases by hand first. That is how the rule shows itself.

**Example 1:** `n = 4, k = 2` → `0 1 3 3`.

**Why this example?** It has more players than must-have numbers. The 2 must-have numbers are 0 and 1, and 2 players are left over. Those **spare** players are the whole difficulty: what do they wear?

**Example 2:** `n = 3, k = 5` → `-1`.

**Why this example?** It is the impossible kind. Before writing any numbers, we can count: the board needs 5 different numbers, and there are only 3 players. Counting proves impossibility without trying anything.

**Example 3:** `n = 3, k = 0` → `1 1 1`.

**Why this example?** `k = 0` turns the rule around: nothing is required, and 0 is forbidden. A program that fills spare places with 0 "because 0 is always safe" breaks here.

Let's do every case with `n = 1` and `n = 2` by hand, starting from index 0:

- `n = 1, k = 0`: the player must not wear 0. Wear 1. MEX 0.
- `n = 1, k = 1`: the player must wear 0. `0`. MEX 1.
- `n = 1, k = 2`: we need 0 and 1, 2 different numbers, with 1 player. Impossible.
- `n = 2, k = 0`: `1 1`.
- `n = 2, k = 1`: `0`, and the other player anything but 1: `0 2`.
- `n = 2, k = 2`: `0 1`. Nothing left over.
- `n = 2, k = 3`: needs 0, 1, 2. Impossible.

The pattern is clear: **it works exactly when `k ≤ n`.**

### Brute force

The plain way: try every list of `n` numbers and compute its MEX. Numbers can go up to `10^9`, but we do not need big ones: if any answer exists, there is one using only `0..n + 1` (we will build it below). So the brute force tries every list from `0..n + 1`:

```
for every list a of n values, each in 0..n+1:
    if mex(a) == k: print a, stop
print -1
```

It is correct for small `n`, and it is our `brute.py`.

How slow is it? There are `(n + 2)^n` lists. For `n = 5` that is 7^5 = 16807, fine. For `n = 10` it is 12^10, about 6 · 10^10. For `n = 10^5` it is beyond any computer. And it would loop forever trying to prove that `n = 3, k = 5` is impossible, if we let the values grow. The search is only a checking tool.

### Optimal

**The `-1` rule.** For MEX `k`, the numbers `0, 1, ..., k - 1` must all appear. They are `k` **different** numbers. Each player wears only 1 number, so we need at least `k` players: `k ≤ n`. If `k > n`, no choice of numbers works, and we print `-1`. This is a **counting invariant**: no arrangement can make `n` players show more than `n` different numbers.

**The construction for `k ≤ n`.**

1. Give the numbers `0, 1, ..., k - 1` to the first `k` players. Now every number below `k` is worn.
2. Give every one of the other `n - k` players the number `k + 1`.

**Why is it valid?**

- **Everything below `k` is present:** step 1 puts each of them on a jersey.
- **`k` is absent:** step 1 uses only numbers below `k`, and step 2 uses only `k + 1`. Neither is `k`.
- **So the MEX is exactly `k`:** walking up from 0, we find `0, 1, ..., k - 1` and then miss `k`.
- **The count is `n`:** `k` players in step 1 and `n - k` in step 2.
- **The range is fine:** the largest number is `k + 1 ≤ n + 1 ≤ 100001`, far below `10^9`, and nothing is negative.

What about the edge cases? If `k = 0`, step 1 gives nothing and step 2 gives everybody `1`: no 0 anywhere, MEX 0. If `k = n`, step 2 gives nothing: the list is exactly `0..n - 1`, MEX `n`. Both are covered by the same recipe, which is a sign the recipe is right.

So the rule is exact: **`-1` exactly when `k > n`; otherwise `0, 1, ..., k - 1` followed by `n - k` copies of `k + 1`.**

Why `k + 1` and not something else? Any filler works as long as it is **not `k`**. If `k ≥ 1`, the filler 0 would also work, because 0 is already present and repeating it changes nothing. But 0 fails for `k = 0`. The filler `k + 1` works for **every** `k`, so we never need a special case. Choosing pieces that need no special case is a habit worth building.

Let's walk Example 1: `n = 4, k = 2`. Is `k ≤ n`? `2 ≤ 4`, yes. Step 1: `0 1`. Step 2: `4 - 2 = 2` players get `3`: `0 1 3 3`. Check the MEX: 0 yes, 1 yes, 2 no. It is 2.

Now Example 3: `n = 3, k = 0`. Is `0 ≤ 3`? Yes. Step 1 writes nothing, because there is no number below 0. Step 2 gives all 3 players the number `0 + 1 = 1`: `1 1 1`. Walking up, 0 is already missing, so the MEX is 0. And the second sample's `n = 5, k = 3`: step 1 writes `0 1 2`, step 2 gives the other 2 players `4`, so `0 1 2 4 4`. Walking up: 0, 1, 2 are there, 3 is not. MEX 3.

Why can a filler above `k` never hurt? The MEX walk stops at the **first** missing number. The walk checks `0, 1, ..., k` and stops at `k`, because `k` is missing. It never even looks at `k + 1`. So the fillers could be `k + 1`, `k + 7` or `10^9`; the board would show `k` every time.

Now the tempting wrong turns.

The first wrong turn is to fill the spare places with `k` itself, maybe because "`k` is the number we care about". For `n = 4, k = 2` it prints `0 1 2 2`. **But this gives the wrong answer!** Walking up: 0 yes, 1 yes, 2 yes, 3 no. The MEX is 3. The lesson: the only number that must **never** appear is `k`. Filling with `k` breaks the "absent" half of the condition.

The second wrong turn is to fill with 0. It feels very safe: 0 is the smallest number, and it is already on the board. It works for every `k ≥ 1`. For `k = 0`, though, 0 must be absent, and `0 0 0` has MEX 1. A program with this filler passes every sample that has `k ≥ 1` and fails the moment `k = 0`. The lesson: test the smallest value of every parameter, here `k = 0`.

The third wrong turn is an off-by-one in the `-1` rule: "for MEX `n` we need the numbers `0..n`, that is `n + 1` numbers", so it prints `-1` when `k ≥ n`. But MEX `k` needs `0..k - 1`, which is `k` numbers, not `k + 1`. `k` itself must be **missing**, so it costs no player. For `n = 2, k = 2`, the answer `0 1` exists. The lesson: count the elements of a range carefully: `0..k - 1` has exactly `k` elements.

The fourth wrong turn is to forget `-1` completely: for `k > n` the program prints `0, 1, ..., n - 1` and hopes for the best. The MEX of that is `n`, not `k`. The checker computes the MEX and rejects it. The lesson: every "or print -1" in a statement means there is a case where it is the only right answer, and you must find the condition.

> **Note:** A checker for MEX problems does not trust the contestant. It decides `k ≤ n` itself, and for a printed list it puts all numbers in a set and walks up from 0 until it finds a missing one. Write that same check in your head when you test your construction.

**C++: check `k > n`, then 0..k-1, then fillers k + 1.**

```cpp
if (k > n) { out += "-1\n"; continue; }
vector<long long> arr;
for (long long v = 0; v < k; v++) arr.push_back(v);
for (long long i = k; i < n; i++) arr.push_back(k + 1);
for (long long i = 0; i < n; i++) {
    out += to_string(arr[i]);
    out += (i + 1 < n ? ' ' : '\n');
}
```

The check `k > n` comes **first**. Without it, the first loop would run up to `10^9` times for a huge `k`, far too slow and far too much memory.

**Java: the same.**

```java
if (k > n) { out.append("-1\n"); continue; }
long[] arr = new long[n];
for (int v = 0; v < k; v++) arr[v] = v;
for (int i = (int) k; i < n; i++) arr[i] = k + 1;
for (int i = 0; i < n; i++) out.append(arr[i]).append(i + 1 < n ? ' ' : '\n');
```

Here `k` is read as a `long` only for safety; after the check `k ≤ n ≤ 10^5`, so the cast `(int) k` is exact.

## Writing The Solution

Sanity checks first:

- Is `-1` printed exactly when `k > n`? Not `k ≥ n`.
- Does the `k > n` check come before any loop that depends on `k`?
- Are `0, 1, ..., k - 1` all printed?
- Is the filler something other than `k`, also when `k = 0`?
- Is the line exactly `n` numbers long, for `k = 0` and for `k = n`?

[[code-tabs]]

All 5 programs do the same thing. The C version decides each number on the fly: position `i` gets `i` if `i < k`, otherwise `k + 1`. The Python version builds `list(range(k)) + [k + 1] * (n - k)`.

## Testing / Reflection

Let's run the code on Example 1, the requests `(4, 2)`, `(3, 5)`, `(3, 0)` and `(2, 2)`.

[[visual:jersey-mex-dry-run]]

`(4, 2)` gets `0 1` and 2 fillers of 3. `(3, 5)` is refused by counting. `(3, 0)` has nothing to place first and 3 fillers of 1. `(2, 2)` is exactly `0 1`, with no spare place.

**Time complexity:** O(n) per request, O(total of `n`) overall: at most 10^5 numbers to write. The `-1` check is O(1), even for `k = 10^9`.

**Space complexity:** O(n) for the list, or O(1) when printing on the fly.

**How would you write the checker?**

1. For each request, decide yourself: an answer exists exactly when `k ≤ n`.
2. If not, the next token must be `-1`.
3. If yes, read exactly `n` tokens; each must be a whole number from 0 to `10^9`.
4. Put them in a set and walk `m = 0, 1, 2, ...` until `m` is not in the set. That `m` is the MEX; it must equal `k`. This walk takes at most `n + 1` steps, since `n` numbers can cover at most `0..n - 1`.
5. Reject extra tokens at the end.

Our `checker.py` does exactly this. The brute force may print `0 0 1 3` where we print `0 1 3 3`; both pass.

Interesting observations:

- **MEX = "all below present, this one absent".** Splitting the condition makes the construction obvious.
- **The `-1` rule is pure counting:** `k` different values need `k` players.
- **Numbers above `k` are invisible to the MEX.** That is why `k + 1` is a perfect filler.
- **One recipe covers `k = 0` and `k = n`** without special cases, because the filler does not depend on whether 0 is present.

How we tested it:

- `k = 0` tests, alone and 5000 at a time, catch the 0 filler.
- `k = n` tests catch the off-by-one `k ≥ n` rule.
- Tests with `1 ≤ k < n` catch the filler `k`.
- `k = n + 1`, `k = n + 2` and `k` up to `10^9` catch a missing `-1`, and check that nobody loops `k` times.
- `n = 10^5` with `k = 10^5` or `99999` checks the longest lines.

Common mistakes:

- Filling with `k`.
- Filling with 0 when `k = 0`.
- Printing `-1` for `k = n`.
- Never printing `-1`.
- Looping up to `k` before checking `k > n`.
- Printing fewer or more than `n` numbers when `k = 0` or `k = n`.

Related problems in this chapter: `palindrome-from-letter-counts` (a parity invariant decides the `-1`), `zero-sum-distinct-values` (a list with a sum condition and a value range), and `coprime-seat-pairs` (pairs of numbers with a gcd condition and 1 fixed pair).

Interview follow-ups:

- **What if all numbers must be different?** Then the `n - k` spare players need `n - k` different numbers that are not `k` and not below `k`: use `k + 1, k + 2, ..., n`. It still works exactly when `k ≤ n`.
- **What if the numbers must be at most `k`?** Then the only allowed filler that is not `k` is a number below `k`, which repeats something: fine when `k ≥ 1`, impossible for `k = 0` (every number would have to be 0, which is forbidden), and `k = n` still needs no filler.
- **What if you get an array and must change the fewest elements to reach MEX `k`?** Count which of `0..k - 1` are missing, and how many copies of `k` there are. Each change can fix 1 missing number or remove 1 copy of `k`, and one change can do both at once, so the answer is the larger of the 2 counts.
- **What if the MEX must be `k` for every prefix?** Then `k` must already be reached at the first element, which forces strong limits; try small `n` by hand.
- **What is the MEX of `0..n - 1` with 1 number removed?** It is the removed number, which is a quick way to find a missing number.

**Revision card:** `k > n` → `-1`; else `0, 1, ..., k - 1` and `n - k` copies of `k + 1`; MEX means "all below present, `k` absent"; check `k = 0` and `k = n`.

**For a construction, first write the condition as "must have" and "must not have", count whether the "must have" part fits, and then fill the rest with something that can never break the "must not have" part.**
