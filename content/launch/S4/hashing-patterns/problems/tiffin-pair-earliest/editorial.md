## Problem

**`n` tiffins arrive one by one with weights `w[1..n]`. Find the first moment a pair of tiffins weighs exactly `T` together: the pair `i < j` with `w[i] + w[j] = T` and the smallest `j`, and for that `j` the smallest `i`. Print `i j` (1-based), or `-1` if no pair exists.**

```
Input:
7 12
4 7 2 9 5 3 6

Output:
2 5
```

The tiffins arrive in the order 4, 7, 2, 9, 5, 3, 6. When the 5th one (weight 5) arrives, it fits with the 2nd one (weight 7): `7 + 5 = 12`. No earlier moment has a pair: 4, 7, 2 and 9 never add up to 12 in any pair. So we print `2 5`. There is another pair later, `9 + 3` at positions 4 and 6, but it is complete only at position 6, which is later.

## Understand The Problem

Let's not jump to code. Let's first be sure which pair the statement wants, because there can be many.

The story: a dabbawala packs crates that must hold **exactly `T` grams**, made of **exactly 2 tiffins**. Tiffins reach his counter one at a time. The moment a newly arrived tiffin completes a pair with any tiffin already waiting, he packs that pair. So:

- **The pair is decided by its second tiffin first.** Among all pairs, we want the one whose later tiffin `j` arrives earliest. That is "the smallest `j`".
- **Then by the first tiffin.** If the new tiffin fits with several waiting tiffins (they all have the same weight `T - w[j]`), he takes the one that has waited longest: the smallest `i`.
- **A tiffin cannot pair with itself.** `i < j` is strict. A tiffin of weight `T / 2` needs a second tiffin of weight `T / 2`.
- **Positions are 1-based** and we print `i` first, then `j`.
- **If no pair exists, print `-1`.**

Read the order rule again, because it is the heart of the problem. "The smallest `j`, then the smallest `i`" is **not** the same as "the smallest `i`, then the smallest `j`". In Sample 3, `1 4 4 6 9 4` with `T = 10`, the pair at positions 1 and 5 (`1 + 9`) has the smallest `i`, but the pair at positions 2 and 4 (`4 + 6`) is complete earlier, at position 4. The answer is `2 4`.

The shape of the solution, before we know it:

```
for each tiffin j in arrival order:
    is there a waiting tiffin of weight T - w[j]?  -> yes: print its first position and j, stop
    otherwise: j starts waiting too
print -1
```

> **Note:** When a problem says "the first pair" or "the earliest pair", ask: earliest by which end? Write the tie rule as "smallest j, then smallest i" in your own words before writing a loop. The loop order follows from it.

### Questions about the input

- How many tiffins? **From 1 to 2 · 10^5.** With 1 tiffin there is no pair at all.
- How heavy is a tiffin? **From 1 to 10^9 grams.** No zero, no negative.
- How big is `T`? **From 2 to 2 · 10^9.** It fits in a 32-bit `int` (the limit is about 2.147 · 10^9), but only just. We still use 64-bit for `T` and `T - w[j]`, because it costs nothing and removes the doubt.
- Can weights repeat? **Yes, many times.** This decides what we store for each weight.

### Questions about the output

- Is there always an answer? **No.** Then we print `-1`.
- Can 2 different answers both be right? **No.** The rule "smallest `j`, then smallest `i`" picks exactly 1 pair.
- Could `i` equal `j`? **Never.** The 2 tiffins must be different.

Short questions, but each one moved the code: repeats tell us to store the **first** position, "no self-pair" tells us to **look before we store**, and the order rule tells us to scan by `j`.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** `T = 12`, weights `4 7 2 9 5 3 6` → `2 5`.

**Why this example?** It has 2 pairs, `(2, 5)` and `(4, 6)`, and the answer is the one that completes first. It is long enough to see a pattern and short enough to hold in your head.

**Example 2:** `T = 10`, weights `5 2 7` → `-1`.

**Why this example?** There is a tiffin of weight 5, exactly half of 10. It would make a pair with **another** 5, but there is none. A program that lets a tiffin pair with itself prints `1 1` here. The correct answer is `-1`.

**Example 3:** `T = 10`, weights `1 4 4 6 9 4` → `2 4`.

**Why this example?** It tests both tie rules. The pair with the smallest `i` is `(1, 5)`, but `(2, 4)` completes earlier. And at position 4 the weight 6 fits with **two** waiting 4s, at positions 2 and 3: the rule says the first one, 2.

Let's start from index 0 on Example 1 and check every pair in arrival order. When tiffin `j` arrives, compare it with every earlier tiffin:

- `j = 2` (weight 7): with 4 → 11. No.
- `j = 3` (weight 2): with 4 → 6, with 7 → 9. No.
- `j = 4` (weight 9): with 4 → 13, with 7 → 16, with 2 → 11. No.
- `j = 5` (weight 5): with 4 → 9, with 7 → **12**. Yes: print `2 5`.

That is the brute force in words: for each `j`, try every `i < j` from the left, and stop at the first hit. Because `j` grows in the outer loop and `i` grows in the inner loop, the first hit is exactly "smallest `j`, then smallest `i`".

Observations:

- **For a fixed `j`, the partner weight is fixed:** it must be `T - w[j]`. We are not searching for "some pair" any more, only for one known number among the earlier tiffins.
- **The earlier tiffins are a set of weights we keep adding to.** We only ever ask "is weight `v` among them, and where did it first appear?"
- **For repeated weights only the first position matters,** because the tie rule wants the smallest `i`.
- **The answer can be anywhere,** even at the very last tiffin, so in the worst case we look at all `n`.

### Brute force

```
for j = 2 to n:
    for i = 1 to j - 1:
        if w[i] + w[j] == T: print i, j and stop
print -1
```

This is clearly correct, and it is our `brute.py`. How slow is it? When there is no pair, it checks every pair: `n · (n - 1) / 2` of them. For `n = 2 · 10^5` that is about **2 · 10^10 additions**. Even C++ needs far more than the 1-second limit. And "no pair" is not rare: if every weight is odd and `T` is odd, no 2 weights can add up to `T`, because odd + odd is even. Our tests use exactly such cases.

### Optimal

The first observation says: for tiffin `j`, the only weight that can help is `need = T - w[j]`. The inner loop of the brute force scans all earlier tiffins to find one number. A **hash map** answers "have we seen `need`, and where first?" in O(1) on average.

So keep a map `first` from a weight to the **first** position where it appeared. Then process the tiffins in arrival order:

```
first = empty map
for j = 1 to n:
    need = T - w[j]
    if need is in first: print first[need], j and stop     // look ...
    if w[j] is not in first: first[w[j]] = j               // ... then store
print -1
```

This is the **complement lookup** from the lesson: for each new value, check the map for its complement **before** inserting the value itself.

Let's walk Example 1 with the map. `T = 12`.

- `j = 1`, weight 4: need 8. Map is empty. Store `4 → 1`.
- `j = 2`, weight 7: need 5. Not there. Store `7 → 2`.
- `j = 3`, weight 2: need 10. Not there. Store `2 → 3`.
- `j = 4`, weight 9: need 3. Not there. Store `9 → 4`.
- `j = 5`, weight 5: need 7. **Found at 2.** Print `2 5`.

Same answer as by hand, with 1 map lookup per tiffin instead of up to `j - 1` additions.

Now Example 3, where both tie rules matter. `T = 10`, weights `1 4 4 6 9 4`.

- `j = 1`, weight 1: need 9, not there. Store `1 → 1`.
- `j = 2`, weight 4: need 6, not there. Store `4 → 2`.
- `j = 3`, weight 4: need 6, not there. 4 is already in the map, so we **do not** overwrite it: `4 → 2` stays.
- `j = 4`, weight 6: need 4, **found at 2**. Print `2 4`.

We never reached `j = 5`, where the pair `(1, 5)` would have completed. Scanning by `j` and stopping at the first hit gives the smallest `j` for free.

**Why is it correct?** When tiffin `j` is processed, the map holds exactly the weights of tiffins `1..j - 1`, each with its first position. So "`need` is in the map" is true exactly when some `i < j` has `w[i] = T - w[j]`, and `first[need]` is the smallest such `i`. The loop tries `j = 1, 2, 3, ...` in order and stops at the first `j` with a partner, so that `j` is the smallest, and the printed `i` is the smallest for it. If the loop ends without a hit, no `j` has a partner, so no pair exists.

Now the tempting wrong turns.

The first is to **store before you look**. It feels natural to write "put `w[j]` in the map, then search for `T - w[j]`". On Example 1 it still prints `2 5`. **But this gives the wrong answer!** On Example 2, at `j = 1` the weight 5 goes into the map, then we search for `10 - 5 = 5` and find... tiffin 1 itself. The program prints `1 1`, a crate with 1 tiffin. The lesson: when the partner may have the same value as the current element, the current element must not be in the map yet. Look first, then store.

The second wrong turn is **overwriting the position**. In C++ `first[x] = j` and in Java `map.put(x, j)` replace the old position every time a weight repeats. Then the map holds the **last** position. On Example 3, at `j = 3` the entry `4 → 2` becomes `4 → 3`, and at `j = 4` the program prints `3 4`. Same crate weight, wrong tiffin. Use `emplace` or `try_emplace` in C++, `putIfAbsent` in Java, or an `if not in` check in Python, so that the first position stays.

> **Note:** "Which position do I store for a repeated value?" has a different answer in every problem. For the smallest `i`, keep the first. For the largest gap `j - i`, also the first. For the nearest earlier copy, keep the last. Decide it from the tie rule, not from habit.

The third wrong turn is to **scan by `i`**: for each tiffin from the left, ask whether its partner comes later. That finds the pair with the smallest `i`, which is a different question. On Example 3 it prints `1 5`. The rule "smallest `j` first" means the outer loop must run over `j`, the second tiffin.

What about sorting and two pointers, from the two-pointers chapter? Sorting finds whether **some** pair adds up to `T`, but it destroys the arrival order, and the arrival order is the whole question here. You would have to carry the original positions along and then search all pairs for the smallest `j`, which is more work than the map. The lesson: if the answer depends on the original order, think twice before you sort.

**C++: a map from weight to its first position.**

```cpp
unordered_map<long long, int> first;
first.reserve(2 * n + 1);
for (int j = 1; j <= n; j++) {
    long long need = t - w[j];
    auto it = first.find(need);
    if (it != first.end()) {
        cout << it->second << " " << j << "\n";
        return 0;
    }
    first.emplace(w[j], j);
}
cout << -1 << "\n";
```

`emplace` inserts only when the key is new, so a repeated weight keeps its first position. `reserve` makes room for all keys up front, so the map does not rebuild itself again and again while it grows.

**Java: the same with `HashMap` and `putIfAbsent`.**

```java
HashMap<Long, Integer> first = new HashMap<>(2 * n + 1);
for (int j = 1; j <= n; j++) {
    long need = t - w[j];
    Integer i = first.get(need);
    if (i != null) {
        System.out.println(i + " " + j);
        return;
    }
    first.putIfAbsent(w[j], j);
}
System.out.println(-1);
```

`get` returns `null` when the key is missing, which is 1 lookup instead of `containsKey` plus `get`. The key type is `Long`, so `need` must be a `long` too: a `HashMap<Long, Integer>` never finds an `Integer` key, even with the same number.

## Writing The Solution

The idea is short, so the checks are about details:

- Do you look for `T - w[j]` **before** you store `w[j]`?
- Does a repeated weight keep its **first** position?
- Does the outer loop run over `j`, and does it stop at the first hit?
- Is the output `i j` with 1-based positions, and `-1` when nothing is found?
- Are `T` and `need` 64-bit, and do the key types of the map match?

[[code-tabs]]

All 5 programs make 1 pass over the tiffins, look up the complement, and store the weight only if it is new. Python uses a `dict`, C++ an `unordered_map` with `reserve`, Java a `HashMap` with `putIfAbsent`, and JavaScript a `Map`. C has no map in its library, so the C program builds a small one by hand: an array of 2^19 slots with linear probing, where an empty slot has position 0.

## Testing / Reflection

Let's run the code on Example 1 and watch the map grow until the complement is found.

[[visual:tiffin-dry-run]]

Each tiffin first asks for its partner `T - w[j]`. The first 4 tiffins find nothing and wait in the map. The 5th, weight 5, asks for 7 and finds it at position 2.

**Time complexity:** O(n) on average. Each tiffin does 1 lookup and at most 1 insert, each O(1) on average in a hash map. For `n = 2 · 10^5` that is about 4 · 10^5 map operations, against about 2 · 10^10 additions for the brute force when there is no pair.

**Space complexity:** O(n) for the map, at most 1 entry per distinct weight.

Interesting observations:

- **A fixed `j` fixes the partner.** "Find a pair" becomes "find 1 known number among the earlier ones".
- **Look, then store.** That single order rule is what stops self-pairs.
- **What you store for a repeated key comes from the tie rule.** Here the first position, because we want the smallest `i`.
- **The loop order is the tie rule too.** An outer loop on `j` that stops early gives the smallest `j` without any extra comparison.
- **Sorting would lose the arrival order,** which is the question.

How we tested it:

- The brute force, trying `j` then `i`, checked every small test.
- Tests with a lonely `T / 2` early in the list catch "store before look".
- Tests where the partner weight appears many times before `j` catch "keep the last position".
- Tests with a pair of small `i` that completes late and a pair of larger `i` that completes early catch the scan by `i`.
- Tests with only odd weights and an odd `T` have no pair, so they check `-1` and make the brute force do about 2 · 10^10 additions.
- Tests where the only pair ends at the last tiffin check that the loop reaches `j = n`.

Common mistakes:

- Storing the current weight before looking for its partner.
- Overwriting the stored position with `map[x] = j` or `put`.
- Looping over `i` first and printing the pair with the smallest `i`.
- Printing 0-based positions, or `j i` instead of `i j`.
- Mixing `Integer` and `Long` keys in Java, so the lookup never finds anything.

Related problems in this chapter: `matching-jersey-pairs` (count all pairs of equal values instead of finding the first), `sum-divisible-pairs-count` (the complement is a remainder, not a value), and `three-stall-budget-count` (the same complement map inside a loop, for triples).

Interview follow-ups:

- **What if you need the number of pairs that add up to `T`, not the first one?** Keep a count per weight instead of a position, and add `count[T - w[j]]` before you store `w[j]`. Use a 64-bit total.
- **What if the tie rule were "smallest `i`, then smallest `j`"?** Then for each `i` from the left you need the first `j > i` with the partner weight: store for each weight the list of its positions, or scan from the right and keep the nearest later position.
- **What if the weights were already sorted and memory was tight?** Two pointers find whether a pair exists in O(n) time and O(1) extra space, but the "first in arrival order" rule then needs the original positions.
- **What if `T` changes for many queries?** Each query is still 1 pass with a fresh map, O(n) per query. With many queries and small values, a count array over the values can replace the map.

**Revision card:** for each `j` in order, `need = T - w[j]`; if `need` is in the map, print `first[need] j`; else store `w[j] → j` only if new; `-1` at the end. Look before store; keep the first position; O(n).

**The complement turns a search for a pair into a search for 1 number, and the order of "look" and "store" decides who may pair with whom.**
