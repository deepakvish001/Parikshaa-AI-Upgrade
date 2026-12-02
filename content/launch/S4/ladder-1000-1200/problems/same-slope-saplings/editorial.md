## Problem

**Given the heights `a[1..n]` of saplings in a row, count the pairs of places `i < j` with `a[j] - a[i] = j - i`: from `i` to `j` the height rises exactly 1 cm per place.**

```
Input:
6
3 4 2 6 7 5

Output:
7
```

Saplings 1, 2, 4 and 5 have heights 3, 4, 6 and 7. Between any 2 of them the height rises by the distance: from place 2 to place 5 it rises `7 - 4 = 3`, and the places are `5 - 2 = 3` apart. These 4 saplings make 6 pairs. Saplings 3 and 6 (heights 2 and 5) give 1 more pair: `5 - 2 = 3 = 6 - 3`. In all 7.

## Understand The Problem

Let's not jump to code. Let's first read the rule slowly, because the whole problem lives in 1 equation.

A pair is 2 places `i < j`. The pair is good when `a[j] - a[i] = j - i`. The left side is how much the height changes. The right side is how far apart the places are. So the rule says: **the change in height equals the distance.**

Some things follow at once:

- **The height must go up.** `j - i` is at least 1, so `a[j] - a[i]` must be at least 1. A pair that falls never counts, even if it falls by exactly the distance.
- **The saplings in between do not matter.** Only the 2 ends of a pair are compared. In the example, places 1 and 4 are a good pair (heights 3 and 6, distance 3) even though place 3 has height 2.
- **Order inside the pair is fixed.** We count `i < j` once, not twice.

The shape of the solution, before we know it:

```
read a -> for every pair i < j: is a[j] - a[i] == j - i ? -> count -> print
```

### Questions about the input

- How many saplings? **From 1 to 10^5.**
- How tall? **From 1 to 10^9 cm.** All positive.
- Are places 1-based? **Yes,** and it matters: the rule uses `i` and `j` themselves. If you store the heights 0-based, the rule still holds with 0-based indices, because only the difference `j - i` appears. But if you build a key from the index, be sure you use the same base for every element.

### Questions about the output

- How big can the answer be? **Up to `n · (n - 1) / 2`.** When every sapling is on one slope, every pair counts: for `n = 10^5` that is **4,999,950,000**, more than `2^31 - 1 = 2,147,483,647`. The count needs a 64-bit type.
- Can it be 0? **Yes,** for example when the heights only fall, or with 1 sapling.

> **Note:** Before coding, always ask "how big can the answer be?" separately from "how big are the inputs?". Here every input fits easily in an `int`, but the count of pairs does not. This is the overflow item from the list of 10 common mistakes of S4.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** `3 4 2 6 7 5` → 7.

**Why this example?** Two separate groups of good saplings are mixed together, and the saplings of one group are not next to each other. Places 1, 2, 4, 5 form one group and places 3, 6 another. It shows that good pairs can skip over other saplings.

**Example 2:** `5 4 3 2 1` → 0.

**Why this example?** Every pair changes by exactly the distance, but downward. The rule needs a rise, so nothing counts. A solution that uses `|a[j] - a[i]|` prints 10 here.

**Example 3:** `7 1 9 3 11` → 4.

**Why this example?** Places 1, 3, 5 have heights 7, 9, 11: they rise 2 cm over 2 places, which is still 1 cm per place. Places 2 and 4 have heights 1 and 3. The pairs are (1, 3), (1, 5), (3, 5) and (2, 4).

Let's start from index 0 on Example 1, the plain way: check every pair. There are `6 · 5 / 2 = 15` pairs.

- From place 1 (height 3): place 2 (4): rise 1, distance 1, good. Place 3 (2): falls, no. Place 4 (6): rise 3, distance 3, good. Place 5 (7): rise 4, distance 4, good. Place 6 (5): rise 2, distance 5, no. That is 3.
- From place 2 (height 4): place 3 no. Place 4 (6): rise 2, distance 2, good. Place 5 (7): rise 3, distance 3, good. Place 6 (5): rise 1, distance 4, no. That is 2.
- From place 3 (height 2): place 4 (6): rise 4, distance 1, no. Place 5 (7): rise 5, distance 2, no. Place 6 (5): rise 3, distance 3, good. That is 1.
- From place 4 (height 6): place 5 (7): rise 1, distance 1, good. Place 6 no. That is 1.
- From place 5: place 6 falls, no.

`3 + 2 + 1 + 1 = 7`. That matches.

Observations:

- **Checking 1 pair is cheap,** but there are many pairs: `n · (n - 1) / 2`.
- **The good saplings form groups,** and inside a group every pair is good. Places 1, 2, 4, 5 are such a group. If we could label each sapling with its group, we would only need to count pairs inside groups.
- **What do the saplings of one group share?** Look at height minus place: `3 - 1 = 2`, `4 - 2 = 2`, `6 - 4 = 2`, `7 - 5 = 2`. All 2. For the other group: `2 - 3 = -1`, `5 - 6 = -1`. All -1.

That last observation is the whole idea, and it is worth seeing where it comes from.

### Brute force

```
ans = 0
for i = 1 to n:
    for j = i + 1 to n:
        if a[j] - a[i] == j - i: ans = ans + 1
print ans
```

This is clearly correct: it is the statement, written as 2 loops.

How slow is it? It checks `n · (n - 1) / 2` pairs. For `n = 10^5` that is about **5 · 10^9 checks**. A fast C++ loop does maybe 10^9 simple steps per second, so this takes several seconds, and the limit is 1 second. In Python it would take many minutes. On small tests it is the perfect checker, and it is our `brute.py`.

> **Note:** When a rule compares 2 elements and mixes their values with their positions, try to move everything about `i` to one side and everything about `j` to the other side. If that works, each element gets 1 number of its own, and "a pair is good" becomes "2 elements have the same number".

### Optimal

Let's do exactly what the note says. Start from the rule and move terms:

```
a[j] - a[i] = j - i
a[j] - j    = a[i] - i
```

We added `i` to both sides and subtracted `j` from both sides. Now the left side only talks about `j`, and the right side only talks about `i`. So give every sapling a **key**:

```
key[i] = a[i] - i
```

and the rule becomes: **saplings `i < j` are a good pair exactly when `key[i] = key[j]`.** The problem is now "count pairs of equal keys", which is a counting problem with a map.

Does the new rule really say the same thing, including "the height must rise"? Yes: if `key[i] = key[j]` and `i < j`, then `a[j] - a[i] = j - i ≥ 1`, so the height rises automatically. Nothing is lost by moving the terms.

How do we count pairs of equal keys? Walk left to right. When we reach sapling `j`, every earlier sapling with the same key makes a good pair with it. So:

```
seen = empty map (key -> how many earlier saplings had it)
ans = 0
for j = 1 to n:
    k = a[j] - j
    ans = ans + seen[k]      (0 if k was never seen)
    seen[k] = seen[k] + 1
print ans
```

Each pair `i < j` is counted exactly once: when the walk reaches `j`, `i` is already in the map. A group of `g` saplings with the same key gives `0 + 1 + ... + (g - 1) = g · (g - 1) / 2` pairs, the same as choosing 2 of `g`.

Let's walk Example 1. Heights `3 4 2 6 7 5`, keys `a[j] - j`:

- `j = 1`: key `3 - 1 = 2`. seen[2] = 0, ans 0. Now seen[2] = 1.
- `j = 2`: key `4 - 2 = 2`. seen[2] = 1, ans 1. Now seen[2] = 2.
- `j = 3`: key `2 - 3 = -1`. seen[-1] = 0, ans 1. Now seen[-1] = 1.
- `j = 4`: key `6 - 4 = 2`. seen[2] = 2, ans 3. Now seen[2] = 3.
- `j = 5`: key `7 - 5 = 2`. seen[2] = 3, ans 6. Now seen[2] = 4.
- `j = 6`: key `5 - 6 = -1`. seen[-1] = 1, ans 7. Now seen[-1] = 2.

We print 7. The groups are what we saw by hand: 4 saplings with key 2 give `4 · 3 / 2 = 6` pairs, and 2 with key -1 give 1.

Now the tempting wrong turns.

The first is the sign of the key. When moving terms, it is easy to write `a[j] + j = a[i] + i`. That feels symmetric and natural. Try it on Example 2, `5 4 3 2 1`: the keys `a + i` are 6, 6, 6, 6, 6, and the program prints 10. **But this gives the wrong answer!** `a[i] + i = a[j] + j` means `a[j] - a[i] = i - j`, a height that **falls** 1 cm per place. The lesson: after moving terms, plug 1 pair from the example back in and check the equation still holds. With places 1 and 2 of Example 1 (heights 3 and 4): `3 - 1 = 4 - 2`, good; `3 + 1 = 4 + 2` is false, so `+` is the wrong key.

The second wrong turn is `|a[j] - a[i]| = j - i`. Someone reads "the change in height equals the distance" and forgets the direction. That counts the rising pairs and the falling pairs together, so Example 2 prints 10 instead of 0. The statement says the height **rises**. The lesson: words like "rises", "later", "after" are part of the rule; they are often the difference between one key and two.

The third wrong turn is the type of the answer. The keys and the heights fit in an `int`, the map values fit in an `int`, and so it is tempting to make `ans` an `int` too. On a test with all `10^5` saplings on one slope the answer is 4,999,950,000, and a 32-bit `ans` wraps around to a wrong number, maybe even a negative one. In Java this is a silent wrap, so the program prints a wrong number without any error. The fix is one word: `long ans`.

There is also a slower-but-fine variation: instead of a map, compute all keys, **sort** them, and count each run of equal keys `g` as `g · (g - 1) / 2`. That is O(n log n), it uses no hashing at all, and it is what our C program does. Both are fast enough here.

**C++: the key `a[i] - i` and a map.**

```cpp
map<long long, long long> seen;
long long ans = 0;
for (int i = 1; i <= n; i++) {
    long long h;
    cin >> h;
    long long key = h - i;
    auto it = seen.find(key);
    long long before = (it == seen.end()) ? 0 : it->second;
    ans += before;
    seen[key] = before + 1;
}
cout << ans << "\n";
```

We use `map` (a balanced tree) rather than `unordered_map`. With keys chosen by an adversary, an `unordered_map` with the default hash can be made very slow, which is the "unordered_map anti-hash" trap of this stage; `map` is O(log n) per step whatever the keys are. If you prefer `unordered_map`, add a random custom hash as taught in the hashing pitfalls chapter.

**Java: the same with a `HashMap<Long, Integer>`.**

```java
HashMap<Long, Integer> seen = new HashMap<>();
long ans = 0;
for (int i = 1; i <= n; i++) {
    long h = in.nextLong();
    long key = h - i;
    int before = seen.getOrDefault(key, 0);
    ans += before;
    seen.put(key, before + 1);
}
System.out.println(ans);
```

`getOrDefault` reads without inserting, and `before` is unboxed into an `int` before the addition, so no `Integer ==` comparison happens anywhere. `ans` is a `long`.

## Writing The Solution

If the rewrite is clear, the code is a few lines. Sanity checks first:

- Is the key `a[i] - i`, with a minus, and did you check it on 1 good pair from the example?
- Do you add the count of earlier equal keys **before** counting the current sapling in? (Doing it after would pair each sapling with itself.)
- Is `ans` 64-bit?
- Are places counted from 1 the same way for every sapling? (0-based is fine too, as long as all keys use it.)
- Does the map read avoid creating entries you do not need? (`find` in C++, `getOrDefault` in Java, `get` in Python.)

[[code-tabs]]

The Python, C++, Java and JavaScript programs walk once with a map from key to count. The C program sorts the keys and counts runs, which needs no hash map in C. JavaScript numbers are exact up to 2^53, so an answer of about 5 · 10^9 is safe.

## Testing / Reflection

Let's run the code on Example 1 and watch the keys pile up.

[[visual:slope-dry-run]]

The keys are 2, 2, -1, 2, 2, -1. Each sapling adds the number of earlier saplings with its key: 0, 1, 0, 2, 3, 1. The total is 7.

**Time complexity:** O(n log n) with a tree map or with sorting, O(n) expected with a hash map. For `n = 10^5` that is about 10^5 map steps, against 5 · 10^9 pair checks for the brute force.

**Space complexity:** O(n) for the map.

Interesting observations:

- **A pair rule that mixes value and position often splits into 1 key per element.** `a[j] - a[i] = j - i` became `a[i] - i = a[j] - j`.
- **"Count pairs with equal keys" is 1 pass with a map:** add the count so far, then increase it.
- **Moving terms has a sign,** and 1 check on a known good pair catches a wrong sign.
- **The answer can be far bigger than the inputs.** Pairs grow like `n^2 / 2`.
- **Direction words are part of the rule.** "Rises" excludes the falling pairs.

How we tested it:

- The brute force, checking every pair, checked every small test.
- Tests where the heights fall 1 cm per place catch the key `a[i] + i` and the `|a[j] - a[i]|` rule, since both count those pairs.
- Tests where 2 slopes are woven together check that the key separates groups correctly.
- Tests with all `10^5` saplings on one slope give 4,999,950,000 and catch a 32-bit count.
- Tests with heights near 10^9 check that the keys are computed without trouble.

Common mistakes:

- The key `a[i] + i` instead of `a[i] - i`.
- Using `|a[j] - a[i]|`, which counts falling pairs too.
- An `int` answer: the overflow item of the 10 common mistakes of S4.
- Counting the sapling into the map before adding its count, which adds 1 extra per sapling.
- Using `unordered_map` with the default hash on keys an adversary can choose (the anti-hash item); fine here in practice, but `map` or a custom hash is the safe habit from the hashing pitfalls chapter.

Related problems in this ladder: `distinct-kite-counts` (counting first, then reasoning about the counts), `fair-turns-stretches` (another "equal values pair up" count, this time over running totals), and `one-off-plate-codes` (another key per item, built from the item's letters).

Interview follow-ups:

- **What if the rule is `a[j] - a[i] = k · (j - i)` for a fixed `k`?** The key becomes `a[i] - k · i`. With big `k` and `i`, watch the 64-bit product: write `(long long) k * i`, with the cast on the first factor.
- **What if the rule is `a[j] + a[i] = j - i`?** Then it is `a[i] + i = j - a[j]`, two different keys: count, for each `j`, how many earlier `i` have `a[i] + i` equal to `j - a[j]`. That is the "complement" form of the same trick.
- **What if we want pairs with `a[j] - a[i] ≥ j - i`?** Then the keys must be compared with `≤`, not `=`, and the count needs sorting with a Fenwick tree or a merge sort, a later chapter.
- **What if `n` were 10^7?** A hash map with 10^7 entries is heavy; sorting the keys in place, or a counting array if the keys have a small range, is lighter.

**Revision card:** good pair `a[j] - a[i] = j - i` ⇔ `a[i] - i = a[j] - j`; walk once, `ans += seen[key]`, then `seen[key]++`; 64-bit answer; traps: `a[i] + i`, `|gap|`, `int`.

**When a pair rule mixes values and positions, move each index to its own side: one key per element turns a quadratic search into one pass with a map.**
