## Problem

**Given `n` children who each need a laddoo of at least `h[i]` grams and `m` laddoos of `s[j]` grams, each child gets at most 1 laddoo and each laddoo goes to at most 1 child. Print the largest number of children who can get a laddoo that is heavy enough.**

```
Input:
5 6
3 1 4 2 6
5 2 1 3 2 5

Output:
4
```

Sorted, the children need `1 2 3 4 6` and the laddoos weigh `1 2 2 3 5 5`. Give `1 → 1`, `2 → 2`, `3 → 3` and `5 → 4`. The second laddoo of 2 is too light for the child of 3, and the last 5 is too light for the child of 6. So 4 children are happy, and no plan can make all 5 happy, because no laddoo weighs 6 grams or more.

## Understand The Problem

Let's not jump to code. This is a **matching** problem: we pair children with laddoos, and every pair has to obey a rule. Matching problems can be very hard in general, so the first job is to see what makes this one easy.

- **A pair is allowed when `s[j] ≥ h[i]`.** The laddoo must weigh **at least** the child's hunger. Equal is enough. This "at least" is important.
- **Each child at most 1, each laddoo at most 1.** Nobody gets 2 laddoos, and a laddoo is not split.
- **We count happy children.** Not grams, not leftover laddoos. A child who gets nothing, or who would get a laddoo that is too light, simply does not count.

What makes it easy is the shape of the rule. If a laddoo is heavy enough for a child, it is also heavy enough for every child who is **less** hungry. And if a child is happy with a laddoo, they are also happy with every **heavier** one. Both lists can be put on 1 number line, and "allowed" just means "the laddoo is not to the left of the child". This is exactly where sorting helps.

**A picture that helps.** Draw 1 number line of grams. Put a circle for every child at their hunger, and a square for every laddoo at its weight. A child may eat a laddoo exactly when the square is at the circle or to its right. Now the question is: how many circles can be joined to squares on their right, each square used once? Seen this way, a square far to the left is nearly useless, and a circle far to the right is hard to serve. Walking the line from left to right, and joining each square to the leftmost circle still free behind it, feels natural. The rest of this editorial shows that this feeling is right.

> **Note:** In an interview, ask "is a laddoo of exactly the hunger level enough?" before anything else. `>=` and `>` give different answers on many inputs, and the statement is the only place that decides it.

The shape of the solution, before we know it:

```
read n, m, h[1..n], s[1..m] -> sort both -> walk them together once -> print 1 number
```

### Questions about the input

- How many children? **From 1 to 2 · 10^5.**
- How many laddoos? **From 1 to 2 · 10^5.** There can be more children than laddoos, or more laddoos than children.
- How big are the numbers? **From 1 to 10^9 grams,** both for hunger and for weight. Never 0.
- Can values repeat? **Yes.** Many children can have the same hunger, and many laddoos the same weight.
- Are the lists sorted? **No.** Any order.

### Questions about the output

- What do we print? **1 number, the largest count of happy children.**
- What if no laddoo is heavy enough for anyone? **Print 0.**
- How big can it get? **At most `min(n, m)`,** so at most `2 · 10^5`. An `int` is fine for the answer. The values themselves are up to `10^9`, which also fits an `int`; we still read them as 64-bit in C++ and Java so that a later change, like adding 2 weights, cannot overflow.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's solve a few by hand.

**Example 1:** Sample 1, children `3 1 4 2 6`, laddoos `5 2 1 3 2 5` → `4`.

**Why this example?** It has a laddoo that is too light for the next child (the second 2), a child no laddoo can feed (the child of 6), and an exact match (`2 → 2`, `3 → 3`). The answer is less than both `n` and `m`.

**Example 2:** children `2 3 4`, laddoos `1 1 3 4` → `2`.

**Why this example?** The 2 lightest laddoos are useless for everyone. A plan that pairs "the 1st child with the 1st laddoo, the 2nd with the 2nd" after sorting pairs `2` with `1` and `3` with `1`, and gets 0. The right plan skips the useless laddoos.

**Example 3:** children `1 2 100`, laddoos `5 5 5` → `2`.

**Why this example?** The hungriest child cannot be fed at all. A plan that starts with the hungriest child and gives up when it fails prints 0. The right plan ignores that child and feeds the other 2.

**Example 4:** children `4 5 6`, laddoos `4 5 6` → `3`.

**Why this example?** Every laddoo is exactly the hunger of 1 child. With `>`, nobody is fed. With `>=`, everybody is. It is the cleanest test of the "at least".

Let's start from the beginning and do Example 1 by hand, slowly. Who should get the laddoo of 1 gram? Only a child who needs at most 1 gram: the child of 1. Fine, they eat it.

Now the laddoos of 2. A laddoo of 2 can feed the child of 2 and nobody else who is still waiting: the children of 3, 4 and 6 need more. So the first 2 goes to the child of 2. The second 2 can feed nobody still waiting, because the least hungry child left needs 3. It is set aside.

The laddoo of 3 can feed only the child of 3 (the child of 4 and the child of 6 need more). It goes there. The first laddoo of 5 can feed the child of 4, but not the child of 6, who needs 6. It goes to the child of 4. The last laddoo of 5 is lighter than 6, the only hunger still waiting. Set aside.

4 children are happy. Notice what we did each time. We looked at the **lightest laddoo left**, compared it with the **least hungry child still waiting**, and either fed that child or threw the laddoo out.

Observations:

- **After sorting, the lightest laddoo that is still useful should go to the least hungry child still waiting.** Giving it to a hungrier child, if allowed, only wastes the chance to save a heavier laddoo for that hungrier child.
- **If the lightest laddoo is too light for the least hungry child, it is too light for every child still waiting.** All of them need at least as much. So that laddoo can be thrown out for good.
- **If the least hungry child cannot be fed by the heaviest laddoo, nobody hungrier can either.** The same logic works from the other end.
- **Fed children form a prefix of the sorted children.** If any `k` children can be fed, the `k` least hungry ones can be fed too: swap a hungrier fed child with a less hungry unfed one, and the laddoo still fits.

These 4 sentences are the whole greedy idea of this chapter: **sort, then pair small with small.**

**A wrong turn first.** "After sorting, just pair them in order: child 1 with laddoo 1, child 2 with laddoo 2, and count the pairs that fit." On Example 2 the sorted lists are children `2 3 4` and laddoos `1 1 3 4`. The pairs are `(2, 1)`, `(3, 1)`, `(4, 3)`: none fit, and the program prints 0. **But this gives the wrong answer!** The answer is 2: the laddoo of 3 feeds the child of 2 and the laddoo of 4 feeds the child of 3. **Lesson: sorting lines things up, but a pairing still needs to be able to skip. A useless laddoo must not use up a child's turn.**

**A second wrong turn.** "Start from the top: the heaviest laddoo to the hungriest child, then the next heaviest to the next hungriest. Stop when the laddoo is too light." On Example 3 the hungriest child needs 100 and the heaviest laddoo is 5. The program stops at once and prints 0. **But this gives the wrong answer!** The answer is 2. The child of 100 cannot be fed by any laddoo, so we should **skip that child** and try the heaviest laddoo on the next hungriest child. **Lesson: when you walk 2 sorted lists, each comparison must move at least 1 pointer, and you must think about which one. "Stop" is almost never the right move.**

**A third wrong turn.** Someone writes `s[j] > h[fed]`. On Example 4 every laddoo equals 1 hunger level, so nothing passes, and the program prints 0. **But this gives the wrong answer!** **Lesson: copy the comparison straight from the statement, "at least" means `>=`, and keep a test where every useful pair is an exact match.**

**Recap.** 3 wrong turns, 3 lessons: a pairing must be able to skip, a failed comparison must move the right pointer and never stop the walk, and "at least" is `>=`. Keep these in your bag; they come back in almost every "match 2 sorted lists" problem.

### Brute force

The plain way gives each child, from the least hungry, the lightest laddoo not yet given that is heavy enough. To find it, scan the sorted laddoos from the start each time.

```
sort h, sort s
used = all false
fed = 0
for each child i, least hungry first:
    for j = 0 .. m - 1:
        if not used[j] and s[j] >= h[i]:
            used[j] = true
            fed = fed + 1
            stop the scan
print fed
```

It is correct: it follows the "lightest useful laddoo to the least hungry child" rule exactly. Our checker (`brute.py`) uses a different idea, to be sure we are not fooling ourselves: by the last observation, `k` children can be fed exactly when the `k` least hungry children, matched in order with the `k` heaviest laddoos, all fit, so it tries every `k` from the top.

How slow is the scan? Each child can scan up to `m` laddoos, many of them already used or too light. With `n = m = 2 · 10^5` that is up to `4 · 10^10` checks, about `2 · 10^10` on our largest tests. The C++ version runs for more than 10 seconds against a 1 second limit.

Where is the waste? Every scan starts again from laddoo 0, and walks past the same used and useless laddoos every time. But the laddoos a scan passes are never useful again: a used laddoo is gone, and a laddoo too light for this child is too light for every hungrier child after them. So the scan never needs to go back. It can **continue where the last one stopped**.

### Optimal

Turn the scan into a single walk.

**Step 1: sort both lists.**

**Step 2: walk the laddoos from the lightest, with 1 pointer `fed` on the children.** `fed` counts the children fed so far, and `h[fed]` is the least hungry child still waiting.

```
sort h, sort s
fed = 0
for j = 0 .. m - 1:
    if fed < n and s[j] >= h[fed]:
        fed = fed + 1          # this laddoo feeds child h[fed]
    else:
        skip s[j]              # too light for everyone still waiting
print fed
```

Each laddoo is looked at once, and the child pointer only moves forward. Let's put Example 1 in a table. Sorted children `1 2 3 4 6`, sorted laddoos `1 2 2 3 5 5`.

| j | s[j] | waiting child h[fed] | s[j] >= h[fed]? | fed after |
|---|---|---|---|---|
| 0 | 1 | 1 | yes, feed | 1 |
| 1 | 2 | 2 | yes, feed | 2 |
| 2 | 2 | 3 | no, set aside | 2 |
| 3 | 3 | 3 | yes, feed | 3 |
| 4 | 5 | 4 | yes, feed | 4 |
| 5 | 5 | 6 | no, set aside | 4 |

The answer is 4, as by hand. Once `fed = n`, every child is happy, and the remaining laddoos all fall into the "else" branch; we could also stop the loop there.

**C++.**

```cpp
sort(h.begin(), h.end());
sort(s.begin(), s.end());
int fed = 0;
for (int j = 0; j < m; j++) {
    if (fed < n && s[j] >= h[fed]) {
        fed++;
    }
}
cout << fed << '\n';
```

The check `fed < n` comes first, so `h[fed]` is never read past the end. In C++ reading `h[n]` is undefined behaviour: it might "work" on your machine and fail on the judge.

**Java.**

```java
Arrays.sort(h);
Arrays.sort(s);
int fed = 0;
for (int j = 0; j < m; j++) {
    if (fed < n && s[j] >= h[fed]) {
        fed++;
    }
}
System.out.println(fed);
```

`h` and `s` are `long[]`, sorted with `Arrays.sort` on primitives. In Java the order of `fed < n && ...` matters too: `h[n]` would throw `ArrayIndexOutOfBoundsException`.

**Why is it correct?** The classic tool for greedy proofs is an **exchange argument**: take any best plan and change it, step by step, into the greedy's plan without making it worse.

Look at the lightest laddoo `s[0]`. Case 1: it is lighter than `h[0]`, the smallest hunger. Then no child can use it, in any plan, so throwing it away loses nothing. Case 2: `s[0] ≥ h[0]`. Take a best plan. If child `h[0]` is unfed and `s[0]` is unused, giving `s[0]` to `h[0]` makes the plan bigger, so a best plan cannot look like that. If `h[0]` eats some other laddoo `s[x]` and `s[0]` is unused, swap: `h[0]` eats `s[0]` instead, which is allowed, and the count stays the same. If `s[0]` goes to some other child `h[y]` and `h[0]` is unfed, move `s[0]` to `h[0]`: still allowed, since `h[0] ≤ h[y] ≤ s[0]`, same count. If `s[0]` goes to `h[y]` and `h[0]` eats `s[x]`, swap the 2 laddoos: `h[0]` eats `s[0]` (fine, `s[0] ≥ h[0]`), and `h[y]` eats `s[x]`, which is fine because `s[x] ≥ s[0] ≥ h[y]`. In every case we get a best plan in which `h[0]` eats `s[0]`, exactly the greedy's first move. Remove both, and the same argument applies to the smaller problem. By induction, the greedy's count is the best possible.

**The same greedy, from the other end.** You can also walk from the hungriest child down: compare the heaviest laddoo left with the hungriest child left; if it fits, feed them and move both; if not, **skip the child** (no laddoo can feed them) and move only the child pointer. It gives the same count. It is our second wrong turn with "stop" replaced by "skip", and it shows that the bug there was the pointer move, not the direction.

Let's run it on Example 3, children `1 2 100` and laddoos `5 5 5`, from the hungriest:

- Child 100, heaviest laddoo 5: `5 < 100`, so nobody can feed this child. Skip the child.
- Child 2, laddoo 5: `5 ≥ 2`, feed. Both pointers move.
- Child 1, laddoo 5: `5 ≥ 1`, feed.

The count is 2, the right answer. The broken version stopped at the first line.

**A child-first loop works too.** Many people write the walk with the children outside: for each child from the least hungry, move the laddoo pointer past every laddoo that is too light, and if a laddoo is left, the child eats it. It looks different, but the comparisons are the same: a laddoo that is skipped is too light for this child and so for everyone after, and a child who finds no laddoo means the laddoos have run out, so every later child is unfed too. Use the form that reads better to you; both are O(n + m) after sorting.

**A note on counting sort.** In many real versions of this problem the weights are small, say whole grams up to 1000. Then counting sort sorts each list in O(n + range), and the walk is unchanged. Our values go up to `10^9`, so we use the library sort. The walk itself never cared how the lists got sorted.

**Complexity boxes.** The brute force is O(n · m). Sorting costs O(n log n + m log m), and after it the walk is O(n + m), 1 step per laddoo. We cannot avoid looking at every value at least once, and without sorting we would not know which child is the least hungry, so this is as good as it gets for general values.

## Writing The Solution

If the table is clear, the code is a few lines. Sanity checks first:

- Are both lists sorted, from small to large?
- Is the comparison `s[j] >= h[fed]`, with `>=`?
- Is `fed < n` checked before `h[fed]` is read?
- Does a too-light laddoo move only the laddoo pointer, never the child pointer?
- Is the answer `fed`, not the number of laddoos looked at?
- Is the input read fast? The largest tests have 400000 numbers.

**About the input size.** The largest tests have `2 · 10^5` children and `2 · 10^5` laddoos, about 800 KB of input. So C++ uses `ios::sync_with_stdio(false)` and `cin.tie(nullptr)`, and Java uses the small `In` class. The output is 1 number.

**Test it against the brute force.** A stress loop with up to 8 children and 8 laddoos, values from 1 to 6, finds all 3 wrong turns within a handful of tests: small ranges give many exact matches (catching `>`), useless light laddoos (catching the in-order pairing) and children nobody can feed (catching "stop"). Because the brute force here uses a different idea (try every `k`), agreeing with it is real evidence, not just the same code twice.

[[code-tabs]]

The C++ and Java code match line by line: read, sort both, walk with 2 pointers, print `fed`. The Python version is the same walk; the variable `left` counts the laddoos set aside, only so the dry run can show them. The C version uses `qsort` with a comparator that returns `(x > y) - (x < y)`. In JavaScript, `Float64Array.sort()` sorts by number value, unlike a plain array's `sort()`, which would compare the numbers as strings and put 10 before 9.

## Testing / Reflection

Let's run the code on Sample 1. We watch the laddoo pointer move one step at a time, and the child pointer move only when a laddoo is eaten.

[[visual:laddoo-pointers-dry-run]]

The laddoos 1 and 2 feed the children of 1 and 2, the second 2 is set aside, the 3 and the first 5 feed the children of 3 and 4, and the last 5 is set aside because the child of 6 needs more. 4 children are fed.

**Time complexity:** O(n log n + m log m) for the 2 sorts and O(n + m) for the walk, so O(n log n + m log m) in all. For `n = m = 2 · 10^5` that is a few million steps, against about `2 · 10^10` for the scan from the start.

**Space complexity:** O(n + m) for the 2 arrays. The walk uses 2 counters.

Interesting observations:

- **Sorting turned a matching problem into a walk.** Without sorting, "which child for this laddoo" is a search; after sorting, it is always the least hungry child still waiting.
- **Every comparison throws something away for good.** Either a child is fed and leaves, or a laddoo is useless and leaves. That is why 1 pass is enough.
- **Small with small.** The lightest useful laddoo goes to the least needy child. Saving the heavy laddoos for the hungry children is the whole strategy.
- **The fed children are always the least hungry ones.** Any good plan can be rearranged so; this is also what lets the brute force try just 1 candidate per `k`.
- **Both directions work if the pointer moves are right.** Lightest-first skips laddoos; hungriest-first skips children.

**What if the lists came already sorted?** Then the sorts disappear and the whole solution is O(n + m). This is worth saying in an interview: the expensive part here is the sorting, not the greedy. If the data arrives in order, for example laddoos coming off a tray from lightest to heaviest, the walk can even run while the input is read, with no array of laddoos at all.

How we tested it:

- The brute force (try every `k`) checked all small tests.
- Laddoos equal to hunger levels, including a whole list of exact matches, catch `>`.
- Many 1-gram laddoos at the front catch pairing child `i` with laddoo `i`.
- Children with hunger `10^9` while every laddoo is lighter catch stopping at the first child who cannot be fed.
- More children than laddoos, more laddoos than children, and 1 of each check the ends of both pointers.
- `2 · 10^5` of each, with many useless laddoos, catch scanning from the start for every child.

Common mistakes:

- `>` instead of `>=`.
- Pairing child `i` with laddoo `i` after sorting.
- Stopping, instead of skipping, when a comparison fails.
- Moving both pointers when a laddoo is too light, which skips a child who could still be fed.
- Reading `h[fed]` before checking `fed < n`.

Related problems in this chapter: `unique-jersey-increments` (sort, then each element takes the smallest value still allowed), `equal-weight-cart-pairs` (sort, then pair the smallest with the largest) and `strongest-triangle-frame` (sort, then only neighbours can be the best partners).

Interview follow-ups:

- **What if you must print who gets which laddoo?** Sort `(hunger, child index)` and `(weight, laddoo index)` pairs instead of plain values, walk the same way, and record the pair of indexes at every feed.
- **What if a child can eat up to 2 laddoos whose total is enough?** Now laddoos combine, and the problem is much harder; the simple greedy no longer works. Ask about limits before choosing a method.
- **What if a laddoo that is too heavy is also bad, so each child accepts weights in a range `[lo, hi]`?** Sort the children by `hi`, and give each the lightest laddoo with weight at least `lo`, if that laddoo is also at most `hi`, using a sorted multiset of laddoos. This is the interval version of the same greedy.
- **What if every child must be fed, and the pandal can buy extra laddoos of any weight?** Buy 1 laddoo for each child the greedy leaves hungry: `n - fed` laddoos. Fewer is impossible, because `fed` is already the most children the existing laddoos can feed.
- **What if the weights are small whole numbers?** Use counting sort for both lists: O(n + m + range) in all.

**Revision card:** sort both; for each laddoo from the lightest, if `s[j] >= h[fed]` feed child `fed` and move `fed`, else set the laddoo aside; answer `fed`; check `fed < n` first; O(n log n + m log m).

**When you match 2 lists under an "at least" rule, sort both and give the smallest thing that works to the smallest need that is still waiting.**
