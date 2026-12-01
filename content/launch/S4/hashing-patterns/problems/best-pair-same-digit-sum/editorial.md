## Problem

**Given `n` positive values `a[1..n]`, find the largest `a[i] + a[j]` over 2 different positions `i ≠ j` whose values have the same digit sum. If no 2 values share a digit sum, print `-1`.**

```
Input:
6
51 71 17 42 33 60

Output:
111
```

The digit sums are 6, 8, 8, 6, 6 and 6. The values with digit sum 6 are 51, 42, 33 and 60; the best pair among them is `51 + 60 = 111`. The values with digit sum 8 are 71 and 17, which give `88`. So the answer is 111. Note that `71 + 60 = 131` is bigger, but 71 and 60 have different digit sums, so they cannot be clubbed.

## Understand The Problem

Let's not jump to code. First let's be exact about the rule, then about what "best" means under it.

**The digit sum** of a value is the sum of its decimal digits. `51` → `5 + 1 = 6`. `1100000000` → `1 + 1 = 2`; zeros add nothing. `1999999999` → `1 + 9 · 9 = 82`.

**The rule:** 2 coupons can be clubbed only if their digit sums are equal. So the coupons split into **groups**, 1 group per digit sum, and a pair must come from inside 1 group. Coupons from different groups never meet.

**The goal:** among all allowed pairs, the largest total. 2 details:

- **2 different coupons.** `i ≠ j`. A coupon cannot be clubbed with itself, even though its digit sum equals its own digit sum.
- **Equal values are fine.** 2 different coupons worth 2000000000 each are a valid pair. "Different coupons" means different positions, not different values.

Here is Sample 1 sorted into groups:

| digit sum | coupons in the group | best pair in the group |
|---|---|---|
| 6 | 51, 42, 33, 60 | 60 + 51 = 111 |
| 8 | 71, 17 | 71 + 17 = 88 |

The answer is the best of the "best pair" column: 111.

> **Note:** "Largest sum of a pair inside a group" is always "the largest value plus the second largest value of that group". Once you see that, you never need to look at all pairs: each group only needs its 2 biggest members. Turning "best pair" into "best 2" is the key step of this problem.

The shape of the solution, before we know it:

```
read the values -> for each value: digit sum s, try it with the best earlier value of group s, update group s -> print the best try, or -1
```

**A fact that helps you check digit sums.** A number and its digit sum leave the same remainder when divided by 9. For example `51 = 5 · 9 + 6` and its digit sum is 6; `60 = 6 · 9 + 6` and its digit sum is 6 too. So all coupons in 1 group have the same remainder mod 9. The converse is false: `15` and `69` both leave remainder 6, but their digit sums are 6 and 15, so they are in different groups. So the remainder cannot replace the digit sum as the key. It can only catch a digit sum that was computed wrongly: if `digitsum(x) % 9 != x % 9`, the digit-sum code has a bug. That makes a cheap assertion while you debug.

### Questions about the input

- How many coupons? **From 1 to 2 · 10^5.** With 1 coupon there is no pair.
- How big is a value? **From 1 to 2 · 10^9.** It fits in a 32-bit `int` (up to `2,147,483,647`), but only just.
- How many different digit sums can there be? A value has at most 10 digits, and the largest digit sum below `2 · 10^9` belongs to `1999999999`: `82`. The smallest is 1. **So there are at most 82 groups,** however many coupons there are.
- Can values repeat? **Yes.** Equal values always have equal digit sums, so 2 equal coupons can always be clubbed.

### Questions about the output

- How many numbers? **1:** the best total, or `-1`.
- When is it `-1`? **When every group has only 1 coupon.** With at most 82 groups, that can only happen for `n ≤ 82`. For `n ≥ 83`, by the pigeonhole principle, some group has 2 coupons and the answer is never `-1`.
- How big can it get? 2 coupons of `2 · 10^9` give `4 · 10^9`. **That does not fit in a 32-bit `int`,** even though each value does. Use `long long` in C++ and `long` in Java for the sum.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work through some cases by hand.

**Example 1:** Sample 1, `51 71 17 42 33 60` → `111`.

**Why this example?** The best pair of the digit-sum-6 group is the 1st and the 6th coupon, far apart, with 2 smaller coupons of the same group in between. And the 2 largest coupons overall (71 and 60) are in different groups, so "take the 2 biggest" fails.

**Example 2:** `18 43 125` → `-1`.

**Why this example?** Digit sums 9, 7 and 8, all different. Every group has 1 coupon, so there is no pair at all. A solution that starts the answer at 0 prints 0 here.

**Example 3:** `2000000000 1999999999 1100000000 2000000000` → `4000000000`.

**Why this example?** The answer is 2 equal values at different positions, and it is larger than `2^31 - 1`. It also has `1999999999`, alone in its group with digit sum 82: if a coupon could pair with itself, `2 · 1999999999 = 3999999998` would appear as a candidate.

**Example 4:** `5 5 14` → `19`.

**Why this example?** All 3 have digit sum 5. The 2 equal values give 10, but `5 + 14 = 19` is better. Equal values are allowed, but they are not automatically the best pair.

Let's start from the first coupon and solve Example 1 by hand, the slow way: compute every digit sum, sort the coupons into groups, then take the top 2 of each group.

- Digit sums: `51 → 6`, `71 → 8`, `17 → 8`, `42 → 6`, `33 → 6`, `60 → 6`.
- Group 6: `51, 42, 33, 60`. The 2 largest are 60 and 51: `111`.
- Group 8: `71, 17`. The 2 largest are 71 and 17: `88`.
- The best of 111 and 88 is 111.

This works, but it builds the groups first and goes over them again. Can we do it while reading, in 1 pass? Let's walk the coupons in order and ask, for each coupon, **"what is the best partner for it among the coupons before it?"** In its group, the best earlier partner is simply the largest earlier value. So we only need to remember, for each digit sum, the largest value seen so far:

- `51` (sum 6): nothing before in group 6. Remember `best[6] = 51`.
- `71` (sum 8): nothing in group 8. Remember `best[8] = 71`.
- `17` (sum 8): best partner 71, try `88`. Answer so far 88. `best[8]` stays 71.
- `42` (sum 6): best partner 51, try `93`. Answer 93. `best[6]` stays 51.
- `33` (sum 6): best partner 51, try `84`. Answer stays 93.
- `60` (sum 6): best partner 51, try `111`. Answer 111. Now `best[6] = 60`.

The answer is 111, after 1 pass.

Observations:

- **A pair can only come from 1 group.** So everything is "per digit sum": a map keyed by digit sum.
- **For each coupon, its best earlier partner is the largest earlier value of its group.** Any smaller partner gives a smaller total.
- **Every pair is tried at its later coupon.** When we reach the later coupon of the best pair, the stored maximum of its group is at least as large as the earlier coupon, so the try is at least as good, and it is still an allowed pair.
- **The map stays tiny.** At most 82 keys, whatever `n` is.

**A wrong turn first.** "The biggest total comes from the 2 biggest coupons," someone says, sorts the values and adds the top 2. On Example 1 that is `71 + 60 = 131`. **But this gives the wrong answer!** 71 has digit sum 8 and 60 has digit sum 6; they cannot be clubbed. The rule restricts which pairs exist, so the 2 biggest overall may not be a pair at all. **Lesson: maximise inside the allowed set. Group first by the rule's key, then take the best inside each group.**

**A second wrong turn.** In the 1-pass loop it feels natural to first update `best[s]` with the new coupon, and then try `best[s] + x`. On Example 2, `18` (sum 9) sets `best[9] = 18`, and then tries `best[9] + 18 = 36`. **But this gives the wrong answer!** The output becomes 250 (`125 + 125`) instead of `-1`. The coupon was paired with itself. **Lesson: when you look for a partner among earlier items, look first and add yourself after. It is the same "look, then add" order as every pair-counting loop in this chapter.**

**A third wrong turn.** Another person stores, for each digit sum, the **first** coupon seen, thinking "I just need some partner". On `5 14 23 50` (all digit sum 5) that keeps `5` and tries `5 + 14`, `5 + 23` and `5 + 50`, so it prints 55. **But this gives the wrong answer!** The answer is `23 + 50 = 73`. The best partner is the largest earlier one, not the first. **Lesson: what you store per key must be exactly the summary the question needs. Here the question is "best total", so the summary is "the largest value", and it must be updated on every coupon.**

### Brute force

Try every pair:

```
ans = -1
for i = 0 .. n-1:
    for j = i+1 .. n-1:
        if digitsum(a[i]) == digitsum(a[j]):
            ans = max(ans, a[i] + a[j])
print ans
```

With the digit sums computed once beforehand, it is clearly correct: it checks every pair of different coupons and keeps the best allowed total. It starts at `-1`, so no allowed pair means `-1`.

How slow is it? `n(n - 1) / 2` pairs, about `2 · 10^10` for `n = 2 · 10^5`. Even the tightest C++ loop needs many seconds for that; on our largest tests the C++ version runs for more than 25 seconds against a 1 second limit. It is a fine checker for small tests.

Where is the waste? For the coupon at position `j`, the inner work over all `i < j` only ever cares about 1 number: the largest earlier value with the same digit sum. Recomputing that maximum from scratch for every `j` is the waste; keeping it up to date costs O(1) per coupon.

### Optimal

Walk the coupons once, with a hash map `best`: digit sum → the largest value seen so far with that digit sum.

For each coupon `x`:

1. Compute its digit sum `s`.
2. If `best` has `s`, try the pair: `ans = max(ans, best[s] + x)`.
3. Then update: `best[s] = max(best[s], x)` (or just `x` if `s` is new).

Start with `ans = -1`. If no pair is ever tried, it stays `-1`.

Let's walk Sample 1 with the map:

| coupon `x` | `s` | `best[s]` before | try | `ans` | `best[s]` after |
|---|---|---|---|---|---|
| 51 | 6 | (none) | - | -1 | 51 |
| 71 | 8 | (none) | - | -1 | 71 |
| 17 | 8 | 71 | 88 | 88 | 71 |
| 42 | 6 | 51 | 93 | 93 | 51 |
| 33 | 6 | 51 | 84 | 93 | 51 |
| 60 | 6 | 51 | 111 | 111 | 60 |

The answer is 111.

And Example 3, where the values are large: `2000000000` (sum 2) → `best[2] = 2000000000`. `1999999999` (sum 82) → `best[82] = 1999999999`, no try. `1100000000` (sum 2) → try `3100000000`, ans `3100000000`; `best[2]` stays `2000000000`. `2000000000` (sum 2) → try `4000000000`, ans `4000000000`. Note that `1999999999` is never tried with itself, because when it is the current coupon, `best[82]` does not exist yet.

Example 4, `5 5 14`, shows the order of the 2 steps at work. `5` (sum 5): nothing to try, `best[5] = 5`. The second `5` (sum 5): try `5 + 5 = 10`, ans 10; `best[5]` stays 5. `14` (sum 5): try `5 + 14 = 19`, ans 19; now `best[5] = 14`. The 2 equal coupons were a valid pair, and the loop found it, but a better pair came later.

**Why is it correct?** Let `p < q` be the positions of a best pair, with value `v = a[p] + a[q]`. When the loop reaches `q`, the value `best[s]` (for the common digit sum `s`) is the largest value at positions before `q` with digit sum `s`, so `best[s] ≥ a[p]`, and the loop tries `best[s] + a[q] ≥ v`. That try is itself an allowed pair (the stored value is a different, earlier coupon with the same digit sum), so it cannot be more than `v`. So `ans` reaches exactly `v`. And every try is an allowed pair, so `ans` never goes above `v`.

**The map could be an array.** The lesson asked when a plain array beats a map. Here the keys are digit sums, whole numbers from 1 to 82. So `long long best[83]`, with 0 meaning "nothing yet" (every value is at least 1), does the job of the map with no hashing at all. Our C and JavaScript references do exactly that. The C++, Java and Python references keep a map, because the same code then works for any key, like a digit product or a sorted-digits string, where the keys are not small numbers.

**Another way: top 2 per group.** Instead of trying pairs during the pass, keep the 2 largest values of each group (`first[s] ≥ second[s]`), and at the end take the best `first[s] + second[s]` over the groups that have 2 values. It gives the same answer. It needs a little more care when a new value lands between the 2 stored ones, which is why the "try, then update" loop is shorter.

**Another way: sort by key.** Make the pairs `(digit sum, value)` and sort them. Each group is now a block of neighbours, in increasing order of value, so the best pair of a group is its last 2 entries. 1 pass over the sorted list, comparing each entry with the next one of the same digit sum, finds the answer. This costs O(n log n) for the sort, slower than the map, but it needs no hash map at all and is a fine plan in a language without one. It is the same idea in a different form: bring the items with the same key together, then look only inside a key.

**Computing the digit sum.** The usual loop is: `s = 0; while (x > 0) { s += x % 10; x /= 10; }`. It runs once per digit, at most 10 times for these values. In Python there is a shortcut when the number is still text: the token `b"51"` holds the character codes 53 and 49, and since `"0"` is 48, `sum(t) - 48 * len(t)` is `5 + 1 = 6` without any division. Our Python reference uses that to stay fast.

**C++.**

```cpp
int digitSum(long long x) {
    int s = 0;
    while (x > 0) {
        s += x % 10;
        x /= 10;
    }
    return s;
}
// in main:
unordered_map<int, long long> best;
long long ans = -1;
for (int i = 0; i < n; i++) {
    long long x;
    cin >> x;
    int s = digitSum(x);
    auto it = best.find(s);
    if (it != best.end()) {
        ans = max(ans, it->second + x);
    }
    best[s] = max(best[s], x);
}
```

The check uses `find`, so a digit sum seen for the first time is not tried. The update `best[s] = max(best[s], x)` relies on `best[s]` being created as 0 for a new key, and every value is at least 1, so `max` picks `x`. `x`, `best` and `ans` are all `long long`, so `it->second + x` is computed in 64 bits.

**Java.**

```java
static int digitSum(long x) {
    int s = 0;
    while (x > 0) {
        s += x % 10;
        x /= 10;
    }
    return s;
}
// in main:
HashMap<Integer, Long> best = new HashMap<>();
long ans = -1;
for (int i = 0; i < n; i++) {
    long x = in.nextLong();
    int s = digitSum(x);
    Long b = best.get(s);
    if (b != null) {
        ans = Math.max(ans, b + x);
    }
    best.put(s, b == null ? x : Math.max(b, x));
}
```

`best.get(s)` returns `null` for a new digit sum, which tells us both "no partner yet" and "store `x` as it is". `b + x` adds a `Long` and a `long`, so the sum is computed as a `long`. We read `x` as `long` on purpose: if both `x` and the stored value were `int`, `b + x` would be computed in `int` and wrap around for 2 values near `2 · 10^9`, which is exactly the bug of one of our wrong solutions.

## Writing The Solution

Sanity checks before the code:

- Does the answer start at `-1`, and is it printed as `-1` when no pair was tried?
- Is the partner looked up **before** the current coupon updates `best`?
- Does `best` keep the **largest** value per digit sum, updated on every coupon?
- Is the pair sum computed in 64 bits?
- Does the digit sum handle zeros inside the number (`1100000000` → 2)?
- Are equal values allowed to pair when they are different coupons?

**About the input size.** Up to `2 · 10^5` numbers on 1 line, so read fast: `ios::sync_with_stdio(false)` in C++ and the `In` reader in Java. The map has at most 82 keys, so its speed hardly matters; the digit sums cost at most 10 steps per coupon, about `2 · 10^6` steps in all.

**Test it against the brute force.** A stress test with `n` up to 10 and values up to 100 finds the "update before check" bug almost at once, because a value alone in its group is common with so few values. Values up to 100 have digit sums 1 to 18, so groups of size 1 and 2 are both frequent. The "first value instead of largest" bug needs a group where a later value is bigger than the first and a third value comes after it, which random tests of size 10 also hit quickly. The `int` overflow needs values above `10^9`, which a stress test with small values never makes; that is why the hidden tests have pairs near `4 · 10^9` on purpose.

[[code-tabs]]

The C++ and Java code match line by line: read `n`, then for each coupon compute the digit sum, try it with the stored best of its group, and update that best. Python reads the values as text tokens and takes the digit sum straight from the character codes. C and JavaScript use an array of 83 slots instead of a map, with 0 meaning "no coupon yet"; in JavaScript every value and every sum is far below `2^53`, so plain `Number`s are exact.

## Testing / Reflection

Let's run the code on Sample 1. For every coupon we see its digit sum, the try with the best earlier coupon of its group (when there is one), and the update of that group's best.

[[visual:digit-sum-pair-dry-run]]

The tries are 88, 93, 84 and 111; the answer is 111. The map ends with `best[6] = 60` and `best[8] = 71`.

**Time complexity:** each coupon costs 1 digit sum (at most `d = 10` steps) and O(1) map work, so O(n · d) in all: about `2 · 10^6` steps for `n = 2 · 10^5`, against about `2 · 10^10` pair checks for the brute force.

**Space complexity:** O(number of digit sums), at most 82 entries, whatever `n` is. The values themselves do not even need to be stored.

Interesting observations:

- **"Best pair in a group" is "best 2 in the group".** That turns a question about pairs into a question about single values, which a map can track.
- **The best earlier partner is enough.** We never need the whole group, only its current maximum.
- **The key space is tiny.** Digit sums go from 1 to 82, so the map can be an array of 83 slots, the "count array beats map" case of the lesson.
- **`-1` only happens for small `n`.** With at most 82 groups, 83 coupons always contain a pair. A good sanity check for random tests.
- **Each value fits in `int`, the sum does not.** The overflow hides in the addition, not in the input.

How we tested it:

- The brute force, trying every pair, checked every small test.
- A largest value alone in its digit-sum class catches updating `best` before the check.
- Groups whose values rise along the input catch keeping the first value instead of the largest.
- Pairs of values near `2 · 10^9` catch an `int` sum.
- All digit sums different (`-1`), 1 coupon, and 2 equal coupons check the small cases.
- `2 · 10^5` coupons catch the O(n²) brute force.

Common mistakes:

- Taking the 2 largest values overall, ignoring the digit sums.
- Updating `best[s]` before trying the pair, so a coupon pairs with itself.
- Storing the first or the last value per digit sum instead of the largest.
- Starting the answer at 0 and printing 0 instead of `-1`.
- Adding 2 `int` values that are each below `2^31`, but whose sum is not.

Related problems in this chapter: `matching-domino-pairs` (pairs that share a signature, counted instead of maximised), `same-route-groups` (grouping by a computed key) and `three-stall-budget-count` (the "look before you add" order with a map of earlier values).

Interview follow-ups:

- **What if we wanted the smallest total of a pair instead?** Keep the smallest value per digit sum instead of the largest; the loop is otherwise the same.
- **What if we must print which 2 coupons give the best total?** Store the position next to the best value of each group, and remember the 2 positions whenever `ans` improves.
- **What if 3 coupons with the same digit sum could be clubbed?** Keep the 3 largest values per group, and at the end take the best sum of 3 over the groups that have 3 values.
- **What if we needed the number of allowed pairs, not the best one?** Count the coupons per digit sum and add `c · (c - 1) / 2` for every group, or use the "look, then add" counting loop.
- **What if the rule used the digit product instead?** The key changes, and it is no longer a small range (products go up to 9^9), so a hash map is needed instead of an array. The loop stays the same.
- **What if every value were a string of up to 10^5 digits?** The digit sum comes straight from the text, as in our Python trick, but it can now reach `9 · 10^5`, so use a map (or an array of that size). Comparing 2 huge values needs care too: the longer string is larger, and strings of equal length compare letter by letter. The sum of 2 such values needs big-number addition, which costs O(length) per try, so keep the 2 largest values per group and add only once per group, at the end.

**Revision card:** key = digit sum; `best[s]` = largest value so far in group `s`; for each `x`: try `best[s] + x` if `best[s]` exists, then `best[s] = max(best[s], x)`; start at `-1`; O(n · d); at most 82 keys, so an array works; 64-bit sum.

**When only items with the same key may pair, keep the best item per key, and let every new item try its partner before it takes its own place.**
