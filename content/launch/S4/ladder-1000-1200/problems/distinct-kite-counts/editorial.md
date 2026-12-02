## Problem

**Given a string `s` of kite colours, take off the fewest kites so that no 2 colours left on the rack have the same number of kites. A colour may lose all its kites. Answer `t` racks.**

```
Input:
2
aaabbbcc
ppqqrrs

Output:
2
4
```

Rack 1 has 3 kites of `a`, 3 of `b` and 2 of `c`. We keep 3 of `a`, cut `b` down to 2, and then `c` cannot stay at 2, so it goes down to 1. That is 1 + 1 = 2 kites taken off, and the counts on show are 3, 2 and 1. Rack 2 has 2 kites each of `p`, `q`, `r` and 1 of `s`. Only 1 colour can show 2 and only 1 can show 1, so 2 colours leave the rack completely: 1 + 2 + 1 = 4 kites.

## Understand The Problem

Let's not jump to code. Let's first see what the rack really looks like to the rule.

The rule talks about **how many kites each colour has**. It never talks about where a kite hangs. So the string `aaabbbcc` and the string `abcabcab` are the same rack for this problem: both have the counts `a = 3`, `b = 3`, `c = 2`. The first thing to do with the input is to **turn the string into 26 counts**, one per letter. After that, the string itself does not matter at all.

The second thing to read carefully is the sentence about 0. "A colour with 0 kites is simply not on the rack." So 0 is special: it is the only count that **many colours may share**. Every count from 1 upward may be used by at most 1 colour.

The third thing is the move. We can only **take kites off**. A colour with 5 kites can end with 5, 4, 3, 2, 1 or 0, never 6. So the final count of each colour is at most its starting count.

Put together, the task is:

```
counts c[1..m] (m <= 26 colours that appear)
choose final f[i] with 0 <= f[i] <= c[i]
all f[i] > 0 must be different
minimise sum of (c[i] - f[i])
```

Minimising what we take off is the same as **maximising what stays**. That way of saying it helps later.

### Questions about the input

- How many racks? **Up to 10^4,** with a total length of at most 2 · 10^5. So most racks are short, and a few may be long.
- How many colours? **At most 26,** because colours are lowercase letters. This is the small number that makes the problem easy once we see it.
- How big can a count be? **Up to 2 · 10^5,** when the whole rack is 1 colour.

### Questions about the output

- Is the answer always defined? **Yes.** Taking off every kite except those of 1 colour always works, so the minimum exists.
- Can it be 0? **Yes,** when the counts already differ, as in `sssssmmm` (5 and 3).
- How big can it be? **At most 0 + 1 + 2 + ... + 25 = 325** when there are many kites, because each colour after the first loses at most its position in the order. On short strings it is smaller.

> **Note:** When a problem says "no 2 of them may be equal, but 0 is allowed many times", read 0 as "leave". Many wrong answers come from treating 0 as one more count that must be unique, or from not allowing 0 at all.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** `aaabbbcc` → counts 3, 3, 2 → answer 2.

**Why this example?** It shows a chain. Fixing the first clash (3 and 3) creates a new clash (2 and 2). A solution that only fixes clashes it sees at the start misses the second one.

**Example 2:** `kite` → counts 1, 1, 1, 1 → answer 3.

**Why this example?** Every colour has 1 kite, and only 1 colour may show the count 1. The other 3 colours must leave the rack. A solution that never lets a count reach 0 cannot handle this.

**Example 3:** `ooooyyyyrrrrbbb` → counts 4, 4, 4, 3 → answer 5.

**Why this example?** The counts are close together, so each step down lands on a count that is already taken, and the colour must keep going. The last colour, which started at 3, ends at 1.

Let's start from index 0 on Example 3 and work it by hand. Sort the counts from largest to smallest: `4 4 4 3`.

- The first 4 is free. Keep 4. Taken: {4}. Removed: 0.
- The second 4 clashes. Try 3: free. Keep 3. Taken: {4, 3}. Removed: 1.
- The third 4 clashes. Try 3: taken. Try 2: free. Keep 2. Taken: {4, 3, 2}. Removed: 1 + 2 = 3.
- The 3 clashes. Try 2: taken. Try 1: free. Keep 1. Taken: {4, 3, 2, 1}. Removed: 3 + 2 = 5.

The answer is 5. The counts on show are 4, 3, 2 and 1, all different.

Observations:

- **Only the counts matter.** The string becomes at most 26 numbers.
- **Each colour should step down as little as possible,** to the largest count it can still use.
- **Big counts should choose first.** A big count has more room to step down into, and a small count has little choice.
- **We need to know quickly which counts are taken.** That is a "have I seen this value?" question, the job of a set.

### Brute force

The plain way tries every possible final count for every colour.

```
best_kept = 0
for every choice f[1] in 0..c[1], f[2] in 0..c[2], ..., f[m] in 0..c[m]:
    if all f[i] > 0 are different:
        best_kept = max(best_kept, f[1] + ... + f[m])
answer = |s| - best_kept
```

This is clearly correct: it looks at every rack the seller could end with and keeps the best one.

How slow is it? The number of choices is `(c[1] + 1) · (c[2] + 1) · ... · (c[m] + 1)`. With 26 colours of about 7,700 kites each, that is about 7,700^26, a number with more than 100 digits. Even with 4 colours of 50 kites it is `51^4`, about 6.8 · 10^6 for one rack, and there can be thousands of racks. Our `brute.py` uses a memo on (colour, set of counts used) so it can check small tests, but it is still exponential and only works when the counts are tiny.

> **Note:** "Try every final state" is the right first thought for a small puzzle, and it is a fine checker. The step to a real solution is to ask: is there an order in which the choices can be made one at a time, without regret?

### Optimal

Here is the order. Take the colours **from the largest count to the smallest**. Each colour takes the **largest count that is at most its own and not yet taken**, or 0 if every count from its own down to 1 is taken.

Why largest first? Think about 2 colours with counts `x ≥ y` that both want the same value `v`. Whoever takes `v` forces the other one down. If the smaller colour `y` takes `v`, the bigger colour `x` must step down below `v`, and it had more room above. If the bigger one takes it first, the smaller one steps down, and it would have had to step down anyway because it cannot go above `y`. Exchanging the 2 choices never makes the kept total smaller. Going from big to small means every colour sees exactly the counts the bigger colours already took, and the best it can do is the largest free one.

Why "largest free count" for each colour? Keeping more kites now never hurts later colours more than it helps: every later colour has a count of at most this one's, so the free slots below stay the same whichever slot this colour picks among the large ones. So each choice is safe to make on its own.

How do we find the largest free count? Start at `c` and step down while the count is in the set of taken counts. Each step costs 1 removed kite. There are at most 26 colours, so at most 25 counts are taken, and a colour steps down at most 25 times before it finds a free count or reaches 0. Each "is it taken?" is a set lookup.

```
counts = the nonzero letter counts, sorted largest first
taken = empty set
removed = 0
for c in counts:
    keep = c
    while keep > 0 and keep in taken:
        keep = keep - 1
    removed = removed + (c - keep)
    if keep > 0: add keep to taken
print removed
```

Let's walk Example 1, `aaabbbcc`. The counts sorted are `3 3 2`.

- `c = 3`: 3 is free. keep 3, removed 0, taken {3}.
- `c = 3`: 3 is taken, 2 is free. keep 2, removed 1, taken {3, 2}.
- `c = 2`: 2 is taken, 1 is free. keep 1, removed 2, taken {3, 2, 1}.

We print 2. And the rack `ppqqrrs`, counts `2 2 2 1`:

- `c = 2`: keep 2. Taken {2}.
- `c = 2`: 2 taken, 1 free. keep 1, removed 1. Taken {2, 1}.
- `c = 2`: 2 taken, 1 taken, reach 0. keep 0, removed 1 + 2 = 3. Nothing is added: 0 is not a count on show.
- `c = 1`: 1 taken, reach 0. keep 0, removed 3 + 1 = 4.

We print 4, the expected output.

Now the tempting wrong turns.

The first is to count clashes once. "If 3 colours share the count 2, remove 1 kite from 2 of them." It looks right on `aaabbbcc`? No: it removes 1 for `b` and stops, printing 1, because at the start only the count 3 is shared. **But this gives the wrong answer!** The fix of one clash creates the next clash, and with 3 equal counts the third colour must go down 2 steps, not 1. The lesson: a step down can land on a taken count, so the loop must keep stepping, not just do 1 step.

The second wrong turn is to forbid 0. Someone reads "every colour on the rack" and decides every colour must stay. They write `while keep > 1 and keep in taken`. On `kite` all 4 colours sit at 1, nobody can step down, and the program prints 0. The statement says plainly that a colour with 0 kites is not on the rack. The lesson: read what the boundary value means in the story. Here 0 means "this colour left", and that is allowed for as many colours as needed.

The third wrong turn is about the `t` racks. A C++ solution keeps `int cnt[26]` as a global array, fills it for the first rack, and never clears it. The first rack is right. The second rack counts its own kites plus all the kites of the first rack. On the sample `kite` / `patang` it would print 3 and then the answer for `kitepatang`. The lesson from the S3 chapter on many test cases: **every piece of state that belongs to one case is created or cleared inside the loop over cases.**

The fourth wrong turn is to add 0 to the set of taken counts. Then the next colour that reaches 0 sees "0 is taken" and, with a loop like `while keep in taken`, steps down to -1 and keeps going. That is why the reference adds a count to the set only when `keep > 0`.

**C++: the counts, the sort and a `set<int>`.**

```cpp
int cnt[26] = {0};
for (char ch : s) cnt[ch - 'a']++;
vector<int> counts;
for (int i = 0; i < 26; i++)
    if (cnt[i] > 0) counts.push_back(cnt[i]);
sort(counts.rbegin(), counts.rend());
set<int> used;
long long removed = 0;
for (int c : counts) {
    int keep = c;
    while (keep > 0 && used.count(keep)) keep--;
    removed += c - keep;
    if (keep > 0) used.insert(keep);
}
cout << removed << "\n";
```

The array `cnt` is declared inside the loop over racks, so it starts at 0 for every rack. With at most 26 values in the set, a `set<int>` is plenty; an `unordered_set` would work too.

**Java: the same with a `HashSet<Integer>`.**

```java
int[] cnt = new int[26];
for (int i = 0; i < s.length(); i++) cnt[s.charAt(i) - 'a']++;
List<Integer> counts = new ArrayList<>();
for (int i = 0; i < 26; i++)
    if (cnt[i] > 0) counts.add(cnt[i]);
counts.sort(Collections.reverseOrder());
Set<Integer> used = new HashSet<>();
long removed = 0;
for (int c : counts) {
    int keep = c;
    while (keep > 0 && used.contains(keep)) keep--;
    removed += c - keep;
    if (keep > 0) used.add(keep);
}
out.append(removed).append('\n');
```

`used.contains(keep)` boxes `keep` and compares with `equals`, so the `Integer ==` trap does not bite here. Reading the strings with the `In` reader and printing through 1 `StringBuilder` keeps 10^4 racks fast.

## Writing The Solution

If the hand runs are clear, the code is short. Sanity checks first:

- Are the 26 counts fresh for every rack?
- Are only nonzero counts sorted, largest first?
- Does the step-down loop stop at 0, and does it keep stepping past several taken counts?
- Is a count added to the set only when it is above 0?
- Is the answer the sum of `c - keep`, the kites taken off, not the kites kept?

[[code-tabs]]

All 5 programs count the letters, sort the nonzero counts from largest to smallest, and let each colour step down to the largest free count. C uses a small `used` array indexed by count and clears only the counts it marked, so 10^4 racks do not pay for clearing 2 · 10^5 boxes each time. Java reads with the `In` reader; Python reads all input at once.

## Testing / Reflection

Let's run the code on sample 1 and watch each colour find its count.

[[visual:kite-dry-run]]

In rack 1 the counts 3, 3, 2 become 3, 2, 1, and 2 kites go. In rack 2 the counts 2, 2, 2, 1 become 2, 1, 0, 0, and 4 kites go.

**Time complexity:** O(|s| + 26^2) per rack. Counting is 1 pass over the string. Sorting at most 26 numbers is tiny. Each of at most 26 colours steps down at most 25 times, each step 1 set lookup. Over all racks that is about 2 · 10^5 + 10^4 · 26 · 25 basic steps in the worst spread, well under a second. The brute force is exponential.

**Space complexity:** O(26) per rack: the counts and the set.

Interesting observations:

- **A string problem about counts is a problem about 26 numbers.** Turning letters into a frequency table is the first move in many string tasks.
- **Largest first, step down to the nearest free value** is a safe order whenever a value may only go down.
- **0 is the "leave" value,** and it is the only value allowed to repeat.
- **A set answers "is this value already used?"** in 1 step, which is all the step-down loop needs.
- **The answer is small** (at most 325), but the counts can be large; do not confuse the 2.

How we tested it:

- The brute force, trying every final count with a memo, checked every small test.
- Racks with 3 or more equal counts catch the "1 removal per clash" idea.
- Racks where many colours have 1 kite, like `kite` and 26 different letters, catch a loop that never goes to 0.
- Files with thousands of short racks of the same few colours catch a count array that is not cleared.
- 1 rack of 2 · 10^5 kites in 26 equal colours gives the largest answer, 325.

Common mistakes:

- Removing 1 kite per clash instead of stepping down until free. This is the frequency-count pattern from the S4 chapter on hashing patterns: count first, then reason about the counts, and here the counts interact.
- Not allowing a count to reach 0.
- Adding 0 to the set, or letting the loop go below 0.
- Forgetting to clear the counts between test cases (the multi-test habit from S3).
- Sorting smallest first: then a small colour can grab a value a bigger colour needed, and the bigger one loses more kites.

Related problems in this ladder: `same-slope-saplings` (another problem where a quantity per item becomes the key to count), `letter-block-swaps` (2 strings compared through their letter counts), and `repeat-free-playlist-tail` (a set that answers "seen before?").

Interview follow-ups:

- **What if each kite has a price and you want to lose the least money?** Then the colours are not equal any more, and the problem needs a different greedy or a matching idea; the counts alone are not enough.
- **What if the alphabet is huge, say 10^5 different ids?** Then the step-down loop can be long. Sort the counts largest first and give each the value `min(c, previous kept - 1)`, clamped at 0. That is O(m log m) and needs no set.
- **What if you may also add kites?** Then each colour may move up or down, and the cost is the distance; that becomes an assignment of distinct values with the least total movement.
- **What if equal counts are allowed, but at most 2 colours per count?** The same idea works with a map from count to how many colours use it.

**Revision card:** count the 26 letters; sort nonzero counts largest first; each steps down until its count is free in a set or 0; add `c - keep`; 0 may repeat; reset per test case.

**When only how many matters, count first; when the counts must differ, let the big ones choose first and step each one down to the nearest free value.**
