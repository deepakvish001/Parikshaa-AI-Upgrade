## Problem

**There are `t` tests. In each, `n` players have skills `s[1..n]`. A squad is ready when (its size) · (its lowest skill) ≥ `x`. Every player is in at most 1 squad. Print the largest number of ready squads.**

```
Input:
2
5 10
7 11 2 9 5
3 100
20 30 40

Output:
2
0
```

In the first test the player with skill 11 is a ready squad alone, because `1 · 11 = 11 ≥ 10`. The players with 9 and 7 together make another: `2 · 7 = 14 ≥ 10`. The 2 players left, with 5 and 2, give at most `2 · 2 = 4`. So the answer is 2. In the second test even all 3 players give `3 · 20 = 60 < 100`, so no squad is ready and the answer is 0.

## Understand The Problem

This is a ladder problem, so the statement describes a camp, not an algorithm. Let's look closely at the rule, because everything follows from it.

A squad's value is **size times the lowest skill**. Only 2 things about a squad matter: how many players it has, and who its weakest player is. The other players' skills do not matter at all, as long as they are at least the weakest one. A squad of 3 with skills `50, 50, 4` has value `3 · 4 = 12`, the same as `4, 4, 4`. That is the first strong hint: **strong players are "wasted" when they sit in a squad whose weakest player is weak.**

Every player can be used at most once, and players may be left out. We want as many ready squads as possible, not the strongest squads. A squad that is ready by a huge margin counts the same as one that is ready by 1.

The details that decide the output:

- **A strong player can be a squad alone.** If `s[i] ≥ x`, then `1 · s[i] ≥ x`.
- **"At least `x`".** A value exactly equal to `x` is ready.
- **The answer can be 0.** If even all `n` players together are not ready.
- **`x` is large.** Up to `10^15`, and `size · skill` can be up to `2 · 10^5 · 10^9 = 2 · 10^14`. Both need 64 bits.
- **Many tests.** Up to `10^4` tests in 1 file, but the sum of `n` is at most `2 · 10^5`.

The shape of the solution, before we know it:

```
read t -> for each test: read n, x, s -> form as many ready squads as possible -> print the count
```

> **Note:** When a group's value depends only on its size and its minimum, sort the items. In sorted order, "the minimum of a group" becomes "the last item you added", which makes the rule easy to track.

### Questions about the input

- How many players in 1 test? **From 1 to `2 · 10^5`.**
- How strong can a player be? **From 1 to `10^9`.**
- How big is `x`? **From 1 to `10^15`.** Read it as a 64-bit number.
- Are the skills sorted? **No.**

### Questions about the output

- What is printed? **1 integer per test, each on its own line.**
- Can it be 0? **Yes,** as in the second test of Sample 1.
- Can it be `n`? **Yes,** when every player is at least `x` alone.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** `x = 10`, skills `7 11 2 9 5` → `2`.

**Why this example?** It has a player who is ready alone (11), a pair that is ready (9 and 7), and leftovers that cannot form anything. It shows that some players are best left out.

**Example 2:** `x = 6`, skills `1 6 3 3` → `2`.

**Why this example?** The weakest player, 1, would need 6 players around him to reach 6, and there are only 4. Starting squads from the weakest player is a trap here: it puts the 6 next to the 1 and wastes it. The right plan is `6` alone and `3, 3` together.

**Example 3:** `x = 3000000000`, skills `1000000000 1000000000 1000000000` → `1`.

**Why this example?** The only ready squad has value `3 · 10^9`, exactly `x`, and that number does not fit in a 32-bit `int` (its largest value is 2147483647). It checks both `≥` and the type of the product.

Let's start from index 0 on Example 1, after sorting the skills from strongest to weakest: `11 9 7 5 2`. We walk down the list and build 1 squad at a time:

- Take 11. The squad is `{11}`, size 1, weakest 11. `1 · 11 = 11 ≥ 10`: ready. Close it.
- Take 9. New squad `{9}`, size 1, weakest 9. `1 · 9 = 9 < 10`: not yet.
- Take 7. Squad `{9, 7}`, size 2, weakest 7. `2 · 7 = 14 ≥ 10`: ready. Close it.
- Take 5. New squad `{5}`: `5 < 10`.
- Take 2. Squad `{5, 2}`: `2 · 2 = 4 < 10`. The list ends; this squad is not ready, and its players are left out.

2 squads. Notice the key fact in this walk: **when we walk from strongest to weakest, the player we just added is always the weakest in the current squad.** So the squad's value is simply `size · (current skill)`, and we can check it in O(1).

Before going further, let's read the statement as a ladder problem and ask which words point to which tool:

- **"The largest number of ready squads"** asks to maximise a count, with players used at most once. Counting problems like this are often greedy: build 1 group at a time as cheaply as possible.
- **"(number of players) · (lowest skill)"** says that only the size and the minimum matter. A minimum is easy to track when the items arrive in sorted order.
- **"Some players may be left out"** means we do not have to place everyone, so a greedy may skip the weakest leftovers without penalty.
- **The limits, a sum of `n` up to `2 · 10^5`,** allow a sort and 1 pass, but not a DP over all pairs of positions.

"Sort, then build each group as cheaply as possible" is the fingerprint of greedy after sorting. The hard part is not the code but the proof that it is optimal, so we will prove it below.

Observations:

- **Sorting from strongest to weakest makes the weakest player of the current squad known.** It is the newest one.
- **Closing a squad as soon as it is ready never hurts.** Adding more players to a ready squad does not make it "more ready" in any useful way; it only uses up players that could start the next squad.
- **Strong players should not be spent on weak squads.** In Example 2, the 6 is ready alone; putting it next to the 1 wastes it.
- **The leftovers at the end are simply left out.** The statement allows that.

### Brute force

How do we know the walk above is right, and not just lucky? Let's first build a correct slow solution.

The really plain idea is to try every way to split the players into squads and leftovers. For small `n` that can be done with bitmasks: `f[mask]` is the most ready squads that can be made from the players in `mask`; the lowest player in `mask` is either left out, or placed in some squad `sub` that contains it, which must be ready. This is our `brute.py`. It looks at every split, so it is surely correct, but it costs about `3^n` steps, fine for `n ≤ 10` and hopeless beyond.

A smarter slow solution uses 1 fact we will prove below: **there is always a best answer in which every squad is a block of consecutive players in the sorted order.** With that fact, a DP works. Sort from strongest to weakest, and let `best[i]` be the most ready squads among the strongest `i` players:

```
best[0] = 0
for i = 1 to n:
    best[i] = best[i - 1]                       // player i is left out
    for j = 0 to i - 1:                         // last squad = players j+1 .. i
        if (i - j) * s[i] >= x:                 // its weakest is s[i]
            best[i] = max(best[i], best[j] + 1)
print best[n]
```

This is correct, but the 2 loops cost about `n^2 / 2` steps. With `n = 2 · 10^5` that is **2 · 10^10** steps. Our C++ version of it runs for more than 8 seconds on 1 such test, against a 1 second limit.

### Optimal

The walk from Example 1, written as code:

```
sort s from strongest to weakest
squads = 0, size = 0
for each skill v in s:
    size = size + 1               // v is the weakest of the current squad
    if size * v >= x:
        squads = squads + 1       // ready: close it
        size = 0                  // the next player starts a new squad
print squads
```

O(n log n) for the sort and O(n) for the walk.

Let's run it on Example 2, sorted `6 3 3 1` with `x = 6`:

- 6: size 1, `1 · 6 = 6 ≥ 6`. Squad 1. size 0.
- 3: size 1, `3 < 6`.
- 3: size 2, `2 · 3 = 6 ≥ 6`. Squad 2. size 0.
- 1: size 1, `1 < 6`. Left out.

2 squads, and both closed at exactly `x`, which is why the comparison must be `≥`.

And Example 3, with `x = 3000000000` and 3 players of `10^9`: after the first player `1 · 10^9 < x`, after the second `2 · 10^9 < x`, and after the third `3 · 10^9 = x`, so 1 squad. The product `3 · 10^9` is the first value in the whole walk that is larger than 2147483647, and it is exactly the one that decides the answer. That is typical: overflow hides at the last, largest step.

At the other extreme, if `x` is at most the weakest skill, every player closes a squad alone and the answer is `n`. The walk handles that too: `size` never grows past 1.

**Why is it correct?** We prove it in 2 steps, both exchange arguments.

**Step 1: some best answer uses consecutive blocks.** Take any set of `k` ready squads. Sort these squads by their weakest skill, from strongest to weakest: `m[1] ≥ m[2] ≥ ... ≥ m[k]`, with sizes `c[1], ..., c[k]`. Now throw the squads away and rebuild them from the sorted list of all players: the first `c[1]` players form block 1, the next `c[2]` form block 2, and so on. Is block `j` ready? Its size is `c[j]`, and its weakest player is the `(c[1] + ... + c[j])`-th strongest player overall. In the old squads 1 to `j`, every player has skill at least `m[j]` (each squad's players are at least its own weakest, and those weakest skills are at least `m[j]`). So at least `c[1] + ... + c[j]` players have skill `≥ m[j]`, which means the `(c[1] + ... + c[j])`-th strongest player has skill `≥ m[j]`. So block `j` has value at least `c[j] · m[j] ≥ x`. It is ready. We rebuilt `k` ready squads, all as consecutive blocks. So we may look only at block answers.

**Step 2: among block answers, closing early is best.** Let the greedy walk close its squads at positions `g[1] < g[2] < ...` (the number of players used so far), and let any block answer close its blocks at `r[1] < r[2] < ... < r[k]`. We show `g[j] ≤ r[j]` for every `j`, by induction. For `j = 1`: block 1 is players 1 to `r[1]` (or a part of them ending at `r[1]`, which is no better), and it is ready, so `r[1] · s[r[1]] ≥ x`. The greedy closes at the first position `p` with `p · s[p] ≥ x`, so `g[1] ≤ r[1]`. For the step: if `g[j - 1] ≤ r[j - 1]`, then block `j` lies after `r[j - 1]`, so inside the players `g[j - 1] + 1` to `r[j]`. The greedy's candidate squad "players `g[j - 1] + 1` to `r[j]`" is at least as big as block `j` and has the same weakest player `s[r[j]]`, so it is ready too. The greedy closes its `j`-th squad at the first ready position, so `g[j] ≤ r[j]`. Since the greedy is never behind, it closes at least `k` squads.

Let's see Step 1 on a small case where the rebuild really changes something. Take `x = 4`, skills `5 4 2 2`, and the answer `{5, 2, 2}` (value 6) and `{4}` (value 4). Sorted by their weakest skill, the squads are `{4}` first (weakest 4, size 1) and then `{5, 2, 2}` (weakest 2, size 3). The rebuild takes the first 1 player, `{5}`, and then the next 3, `{4, 2, 2}`: values 5 and 6, both ready. Same count, now as blocks. Notice that the rebuilt squads are not the same as the old ones: the 5 moved out of the big squad and the 4 moved in. Step 1 does not say that every best answer is made of blocks, only that for every answer there is a block answer that is just as good. That is all we need, because we only want the count.

Together: any `k` ready squads can be turned into `k` blocks (Step 1), and the greedy makes at least as many squads as any block answer (Step 2). So the greedy is optimal.

Now the tempting wrong turns.

The first is to build squads from the weakest player up. It feels fair: "start with the player who needs the most help, and keep adding until the squad is ready". On Example 2, sorted from weakest, the walk takes `1`, then `3`, `3`, `6`: the squad's weakest is 1, so it needs 6 players, and there are only 4. It makes 0 squads. **But this gives the wrong answer!** The right answer is 2. The weak player swallowed the strong ones, who could have formed squads without him. The lesson: in a "size times minimum" rule, the minimum is set by the weakest player, so the weakest players are the most expensive; spend the strong players first, on squads where they are the weakest.

A related half-right idea is "first take every player with `s[i] ≥ x` as a squad alone, then group the rest somehow". The first half is correct, and the greedy does exactly that, because such a player closes a squad by himself. The danger is in "somehow": if the rest are grouped from the weakest up, the same waste as above appears among the remaining players. The full greedy needs no special case: walking from strongest, a player with `s[i] ≥ x` simply closes a squad of size 1.

The second is the product's type. In C++ or Java, if `size` and the skill are both `int`, then `size * v` is computed as an `int`. With `size = 3` and `v = 10^9` it is `3 · 10^9`, more than 2147483647, and it wraps around to a negative number in Java (undefined behaviour in C++). Then the check fails and a ready squad is missed. Example 3 is exactly this case. Storing the result into a `long` afterwards does not help; at least 1 factor must be 64-bit **before** the multiplication. This is the stage's "`(long) a * b` placement" mistake.

The third is the comparison. "Ready" means `≥ x`. With `>` instead, Example 2's squads `{6}` and `{3, 3}` both reach exactly 6 and are not closed in time: the walk keeps adding players, and the count drops. When a rule says "at least", write `>=`.

The fourth is forgetting to reset. After closing a squad, `size` must go back to 0. Without the reset, the next player is counted as part of a squad that has already been closed, and the walk closes squads far too often.

> **Note:** An exchange argument for a greedy usually has 2 parts: first show that some best answer has a simple shape (here: consecutive blocks in sorted order), then show that the greedy is never behind any answer of that shape. If you can only do 1 part, test the greedy against a brute force on many small cases before you trust it.

**C++: sort from strongest, walk once, 64-bit product.**

```cpp
sort(s.begin(), s.end(), greater<long long>());
long long squads = 0, size = 0;
for (int i = 0; i < n; i++) {
    long long v = s[i];
    size++;
    if (size * v >= x) {
        squads++;
        size = 0;
    }
}
out += to_string(squads) + "\n";
```

`s` is a `vector<long long>` and `size` is a `long long`, so `size * v` is a 64-bit product. `greater<long long>()` sorts from largest to smallest. Collecting the answers in a string and printing once at the end keeps the output fast for `10^4` tests.

**Java: the same, sorted as objects.**

```java
List<Long> list = new ArrayList<>(n);
for (int i = 0; i < n; i++) list.add(in.nextLong());
list.sort(Collections.reverseOrder());
long squads = 0, size = 0;
for (int i = 0; i < n; i++) {
    long v = list.get(i);
    size++;
    if (size * v >= x) {
        squads++;
        size = 0;
    }
}
out.append(squads).append('\n');
```

`list.sort(Collections.reverseOrder())` is a merge sort on objects, safe against the inputs that slow down `Arrays.sort` on primitive arrays. We unbox each skill into a primitive `long v` before comparing, so no `Long` objects are ever compared with `==`.

## Writing The Solution

If the greedy and its proof are clear, the code is short. Sanity checks first:

- Are the skills sorted from **strongest to weakest**?
- Is `size · v` computed in 64 bits, with a 64-bit factor before the multiplication?
- Is `x` read as a 64-bit number (it can be `10^15`)?
- Is the comparison `>=`?
- Is `size` reset to 0 after each closed squad, and also at the start of each test?
- Are the leftover players at the end simply ignored?

[[code-tabs]]

All 5 programs sort the skills from strongest to weakest and close a squad as soon as `size · skill ≥ x`. Python's integers never overflow, so its product needs no care, but the order still does: `sorted(..., reverse=True)`. JavaScript sorts with `(a, b) => b - a`; every product here is at most about `2 · 10^14` and `x` is at most `10^15`, both exact in a JavaScript number. C sorts with `qsort` and a comparator that returns -1, 0 or 1 for descending order.

## Testing / Reflection

Let's run the code on Sample 1 and watch the squads close.

[[visual:squads-dry-run]]

In the first test the skills become `11 9 7 5 2`. 11 closes a squad alone, 9 waits, 7 closes the second squad with it, and 5 and 2 never reach 10. In the second test `40 30 20` give 40, 60 and 60, all below 100, so the answer is 0.

**Time complexity:** O(n log n) per test for the sort, O(n) for the walk; over all tests O(N log N) with `N = 2 · 10^5`, about 4 · 10^6 steps. The block DP needs about 2 · 10^10.

**Space complexity:** O(n) for the skills.

Interesting observations:

- **The rule "size times minimum" makes the minimum the expensive part.** That is why the walk goes from strong to weak.
- **In sorted order, the minimum is the newest player.** 1 multiplication checks the squad.
- **Ready by a margin is not better than ready.** So close early.
- **The proof has 2 exchange steps.** First any answer becomes blocks, then the greedy stays ahead of any blocks.
- **A quick upper bound checks any answer.** Every squad needs at least `ceil(x / max(s))` players, so there are at most `n / ceil(x / max(s))` squads. If a program ever prints more, it is wrong; this is a cheap assertion while testing.
- **The slow DP and the fast greedy agree because of the same Step 1.** The DP looks at all block answers; the greedy picks the best one directly.

How we tested it:

- The brute force, trying every split of the players with bitmasks, checked every test with `n ≤ 10`.
- Tests with a few strong and many weak players catch building squads from the weakest player.
- Tests where squads reach `x` exactly catch `>` instead of `≥`.
- Tests with skills near `10^9`, `x` near `10^13` and squads of thousands of players make products far above 2^31 and catch an `int` product.
- Tests with `10^4` tiny tests in 1 file catch a missing reset between tests.
- Tests where every skill is equal show the squads directly: each has exactly `ceil(x / s)` players, so the answer is `n / ceil(x / s)` and is easy to check by hand.
- Tests with `n = 2 · 10^5` in 1 test make the block DP run for many seconds.

Common mistakes:

- Sorting from weakest to strongest.
- Computing `size * v` with 2 `int` factors: the stage's "`(long) a * b` placement" mistake.
- Reading `x` into an `int`.
- Using `>` where the rule says "at least".
- Not resetting `size` after a squad closes, or between tests.
- In Java, sorting a primitive array with `Arrays.sort` on a judge with anti-quicksort tests (one of the "10 common mistakes of this stage").
- Writing a comparator for descending order as `return b - a` on large `long` values in C or Java, which can overflow; compare instead.

This greedy, "sort, then take the cheapest way to satisfy each group", was taught in the S4 chapter **Greedy basics** (with exchange arguments in problems like `kabaddi-lineup-most-wins` and `most-shows-one-hall`), and the habit of sorting first comes from **Counting sort and sort thinking**. A cousin in S3 is `two-seat-boats`, where groups have a fixed size of 2 and a weight limit instead of a size-times-minimum rule.

Interview follow-ups:

- **What if every squad must have exactly `c` players?** Then the best squads are the strongest blocks of `c`; sort and check blocks of `c` from the top, and stop at the first block that fails.
- **What if the rule were size times the maximum skill?** Then the strongest player of a squad sets its value, and a squad led by skill `v` needs `ceil(x / v)` players. The helpers can be anyone, so the natural plan is: the strongest players lead, the weakest ones help. Check such a greedy against a brute force before you trust it; the proof above does not carry over.
- **What if you must also print the squads?** Remember the start position of each squad in the sorted order and print the players of each block; the answer is not unique, but any greedy blocks are valid.
- **What if players arrive one by one and you must answer after each arrival?** Keep the skills in a balanced ordered structure; a full re-walk after each arrival is O(n), so you would look for a way to update only the affected squads.

**Revision card:** Sort skills from strongest to weakest; `size++` per player; if `size · s ≥ x` (64-bit), count a squad and reset `size = 0`; leftovers are dropped; O(n log n); proof: any answer becomes consecutive blocks, and the greedy is never behind.

**When a group is judged by its size times its weakest member, walk from the strongest down: the newest member is always the weakest, so close each group the moment it is ready and save the rest for the next one.**
