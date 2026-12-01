## Problem

**Split `n ≤ 14` mithai boxes into `k ≤ 6` groups of equal total weight, each box whole in one group. Print `YES` and the first grouping in a fixed search order, or `NO`. Write the backtracking `place(p, ...)` and the function `splitGroups(w, k)` that runs the checks before it.**

```text
Input           Output
6 2             YES
2 9 5 3 5 2     1 1 2 2 2 1
```

The total is 26, so each group must weigh 13. Group 1 gets the boxes 2, 9 and 2 (13 grams). Group 2 gets 5, 3 and 5 (13 grams).

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, the first question for a problem like this is "do you want one answer, all answers, or only yes or no?" Here we want one answer, and the statement even tells us **which** one. That decides how the search must be ordered.

Let's break the statement into its **key parts**:

- Each box goes **whole** into **exactly one** group.
- There are **exactly `k`** groups, and they all weigh the **same**.
- If such a split exists, we print **one** of them: the first one in a fixed order.
- The order is: boxes **heaviest first**, equal weights in input order; groups tried **`1, 2, ..., k`**.
- The groups are printed in the **input order** of the boxes.
- If no split exists, we print **`NO`**.

Before any logic, let's write the shape of the two functions we will fill in:

```cpp
bool place(int p, const vector<int>& order, const vector<int>& w, int k, int target, vector<int>& sums, vector<int>& group) {
    // base case: p == n, every box has a group
    // for each group j: skip if it has no room, skip extra empty groups
    // choose (put the box in j), explore (place p + 1), unchoose
}

vector<int> splitGroups(const vector<int>& w, int k) {
    // checks before the search: total % k, the heaviest box
    // sort the boxes heaviest first, then call place(0, ...)
}
```

We don't know every line yet. But we know the plan: a few cheap checks that can answer `NO` at once, and then the **choose, explore, unchoose** template from the lesson.

### Questions about the input

- How many boxes? **At most 14.**
- How many groups? **From 2 to 6.**
- Can there be fewer boxes than groups? **Yes.** Then some relative gets nothing, so the answer is `NO`.
- How heavy is a box? **From 1 to 10^4 grams.** No box weighs 0.
- Do totals fit in an `int`? **Yes**, at most `14 · 10^4 = 140000`.
- Are the weights sorted? **No.** We sort them ourselves.

### Questions about the output

- Can several groupings work? **Yes**, and the statement picks one: the smallest list of group numbers along the heaviest-first line.
- Does the name of a group matter? **No** for the families, **yes** for the judge: swapping the names 1 and 2 gives the same split but a different printout. So we must follow the order exactly.

Let's see the rule on a small case with two different splits: `w = 4 3 2 1 2` and `k = 2`, so each group must weigh 6. The line is box 1 (4), box 2 (3), box 3 (2), box 5 (2), box 4 (1). There are two splits: `4 + 2` with either box of 2, and `3 + 2 + 1` with the other one.

```text
split A:  box 3 with box 1   ->  along the line: 1 2 1 2 2
split B:  box 5 with box 1   ->  along the line: 1 2 2 1 2
```

Both lists start `1 2`. At the third place A has 1 and B has 2, so A is smaller and A is printed. In input order that is `1 2 1 2 2`. Renaming the groups of A gives `2 1 2 1 1`, which starts with 2, so it is never printed.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
w = 2 9 5 3 5 2, k = 2   ->  YES, 1 1 2 2 2 1
```

**Why this example?** It is the first sample. It has a trap for a greedy idea: put each box into the first group with room. That puts 3 next to 9 (12 grams), and then the two boxes of 2 do not fit anywhere. The search must **undo** a choice that looked fine.

```text
w = 5 4 3 2 2 2, k = 3   ->  NO
```

**Why this example?** It is the second sample. The total 18 is a multiple of 3, and no box is heavier than 6, so both quick checks pass. The answer is still `NO`: the box of 5 needs a box of 1 to reach 6. Only the search can find that out.

```text
w = 5 4 2, k = 2   ->  NO
```

**Why this example?** The total 11 is odd. No split can exist, and one line of arithmetic proves it. But a search that rounds the target down to 5 can fill one group with the box of 5 and wrongly think it is done. We meet this trap again below.

We will use the first sample for the hand run: it has a wrong turn, an undo, and a happy end.

Some observations:

- Every group must weigh **`target = total / k`**. If `k` does not divide the total, the answer is `NO` without any search.
- A box heavier than `target` fits in no group: `NO` at once.
- If every box is placed and no group ever passed `target`, then every group weighs **exactly** `target`. The groups add up to `total = k · target`, and none is above `target`, so none can be below it. So the base case needs no extra check.
- Group names do not matter for the split itself. This is the key to the biggest prune.

### Brute force

The most direct idea: give every box a group number in all possible ways, and test each way at the end.

```python
from itertools import product

for labels in product(range(1, k + 1), repeat=n):
    sums = [0] * (k + 1)
    for p in range(n):
        sums[labels[p]] += w[order[p]]
    if all(s == sums[1] for s in sums[1:]):
        print("YES", labels)
        break
```

`product` lists the label lists in dictionary order, so the first good one is exactly the answer the statement asks for. It is correct, and it is our `brute.py`.

It is also hopeless for big inputs. There are `k^n` label lists. For `n = 14` and `k = 6` that is `6^14 ≈ 7.8 · 10^10`, and every one costs 14 additions. For a `NO` answer the loop must look at all of them. Even C++ cannot do that in a second.

### Optimal

We will build the search in four steps, and count the calls after each step. The counts come from real runs.

**Step 1: check rules at every step, not only at the end.** Instead of building the whole list and testing it, we place the boxes one by one. Before we put a box into group `j`, we ask: does group `j` still have room? If `sums[j] + x > target`, we skip it. A group that is too heavy stays too heavy, because weights are positive. So we prune the whole subtree under that choice.

```python
def place(p):
    if p == n:
        return True
    x = w[order[p]]
    for j in range(k):
        if sums[j] + x > target:
            continue
        sums[j] += x
        group[order[p]] = j + 1
        if place(p + 1):
            return True
        sums[j] -= x
    return False
```

This is the choose, explore, unchoose template. The line `sums[j] -= x` is the unchoose. It puts the state back exactly as it was, so the next group `j + 1` is tried on a clean state.

**Step 2: the two checks before the search.** If `total % k != 0`, print `NO`. If the heaviest box is above `target`, print `NO`. Each check costs one pass over the boxes. Each can save a whole search: on the input `14 6` with fourteen boxes of weight 1, the total 14 is not a multiple of 6, and we answer without a single call.

**Step 3: heaviest first.** The order of the boxes does not change the answer `YES` or `NO`, but it changes the work a lot. A heavy box has few groups with room, so it fails early, near the root of the tree, where a cut removes the most. Light boxes are flexible and fill the gaps at the end. On one of our YES tests with 14 boxes and `k = 4`, the search makes:

| order of the boxes | calls |
|---|---|
| heaviest first | 68 |
| input order | 237076 |
| lightest first | 1244815 |

The statement fixes heaviest first anyway, because the printed answer depends on the order. Now we also know why that is a good choice.

**Step 4: symmetry.** Look at the very first box. Every group is empty, so "box 1 in group 1" and "box 1 in group 3" are the same split with different names. If the first one fails, the second one fails too, for the same reason. The same is true deeper in the tree: whenever two groups are both empty, putting the box into either one gives two subtrees that are copies of each other, with the names of the two groups swapped.

Here is the top of the tree for the second sample, `5 4 3 2 2 2` with `k = 3`, without the rule:

```text
place(0): box 5 can go to group 1, 2 or 3 (all empty)
  5 in group 1  ->  4 can go to group 2 or 3 (both empty)
                      4 in group 2  ->  3 can go to group 3 only
                      4 in group 3  ->  3 can go to group 2 only
  5 in group 2  ->  the same tree again, with the names 1 and 2 swapped
  5 in group 3  ->  the same tree again, with the names 1 and 3 swapped
```

The first box alone makes three copies of the tree, and the second box makes two copies of each. That is `3 · 2 = 6 = 3!` copies of one search, and when the answer is `NO` every copy is walked to the end.

So, for one box, we try **only the first empty group**. A flag in the loop does it:

```python
empty_tried = False
for j in range(k):
    if sums[j] + x > target:
        continue
    if sums[j] == 0:
        if empty_tried:
            continue
        empty_tried = True
    # choose, explore, unchoose as before
```

How much does it save? On a `NO` answer the search must visit the whole tree, and without the rule it visits each copy. Here are the counts on two of our anti tests, near-equal boxes where the answer is `NO`:

| test | calls without symmetry | calls with symmetry |
|---|---|---|
| 14 boxes near 950, k = 6 | 21295783 | 29751 |
| 14 boxes from 700 to 1000, k = 4 | 1107697 | 46173 |

The ratios are about 716 and 24. Those are close to `6! = 720` and `4! = 24`: the number of ways to give names to `k` groups. That is exactly the work the rule removes. In Python, 2 · 10^7 calls take far more than 3 seconds; 3 · 10^4 calls take a few milliseconds.

> **Note:** On a `YES` answer the symmetry rule often saves little, because the search stops at the first answer. On a `NO` answer it saves the most, because nothing stops the search early. Always test a backtracking solution on inputs whose answer is `NO`.

**Does the symmetry rule change the printed answer?** No, and here is why. The search tries groups in the order `1, 2, ..., k` and returns at the first complete placement. So it finds the placement whose list of group numbers is smallest in dictionary order, **as long as every skip only removes subtrees that hold no answer.** The room check removes only such subtrees. The symmetry rule skips an empty group `j'` only after an earlier empty group `j` was tried. If the try with `j` had found an answer, we would have returned already. So it failed, and the subtree with `j'` is a renamed copy of it, so it fails too. Nothing good is ever skipped.

This also explains the remark in the statement: the heaviest box is always in group 1. The first box has only empty groups to choose from, and the rule lets it try only group 1.

Let's run the search by hand on the first sample. The total is 26, `target = 13`. The heaviest-first line is the boxes 2, 3, 5, 4, 1, 6 (in input numbers), with the weights 9, 5, 5, 3, 2, 2.

```text
place(0)  box 2 (9):  group 1 is the first empty group      sums = [9, 0]
  place(1)  box 3 (5):  group 1 has 14 > 13, skip; group 2   sums = [9, 5]
    place(2)  box 5 (5):  group 1 skip; group 2 has room     sums = [9, 10]
      place(3)  box 4 (3):  group 1 has room (12)            sums = [12, 10]
        place(4)  box 1 (2):  group 1 skip; group 2 (12)     sums = [12, 12]
          place(5)  box 6 (2):  14 > 13 in both groups, return False
        place(4)  undo box 1                                 sums = [12, 10]
        place(4)  no group left, return False
      place(3)  undo box 4                                   sums = [9, 10]
      place(3)  box 4 (3):  group 2 has room (13)            sums = [9, 13]
        place(4)  box 1 (2):  group 1 has room (11)          sums = [11, 13]
          place(5)  box 6 (2):  group 1 has room (13)        sums = [13, 13]
            place(6)  base case: every box has a group, return True
```

The search makes 9 calls. Read the group of each box in input order: box 1 is in group 1, box 2 in 1, box 3 in 2, box 4 in 2, box 5 in 2, box 6 in 1. That is `1 1 2 2 2 1`.

The stack at the deepest point, from the bottom up, is `place(0)` to `place(6)`: seven frames. Each frame remembers one thing, the group `j` its loop is at, so that after a return it can undo exactly its own box and try the next group.

Let's list the stack frames step by step for the part with the wrong turn, because this is where the undo matters:

1. `place(3)` is at box 4 (weight 3). Its loop is at group 1. It adds 3: `sums = [12, 10]`, and calls `place(4)`.
2. `place(4)` is at box 1 (weight 2). Group 1 has no room (14). Group 2 has room: `sums = [12, 12]`. It calls `place(5)`.
3. `place(5)` is at box 6 (weight 2). Both groups would reach 14. Its loop ends, and it returns `False`. Its frame is gone.
4. `place(4)` gets `False`. It undoes **its own** box: `sums = [12, 10]`. Its loop has no group left, so it returns `False` too.
5. `place(3)` gets `False`. It undoes its own box: `sums = [9, 10]`, exactly the state it started with. Its loop moves on to group 2.

Each frame undid exactly what it did, no more and no less. That is why the state is clean when `place(3)` tries group 2.

Now the second sample, `5 4 3 2 2 2` with `k = 3` and `target = 6`:

```text
place(0)  5 -> group 1                     sums = [5, 0, 0]
  place(1)  4 -> group 2 (group 1: 9 > 6)  sums = [5, 4, 0]
    place(2)  3 -> group 3                 sums = [5, 4, 3]
      place(3)  2 -> group 2               sums = [5, 6, 3]
        place(4)  2 -> group 3             sums = [5, 6, 5]
          place(5)  2 fits nowhere, return False
        place(4)  undo, nothing else fits, return False
      place(3)  2 -> group 3               sums = [5, 4, 5]
        place(4)  2 -> group 2             sums = [5, 6, 5]
          ...
```

With the symmetry rule the whole search is 8 calls. Without it, the boxes of 4 and 3 also try the other empty groups, and the search needs 40 calls. Every call fails for the same reason: the box of 5 can never be joined by a 1.

Now let's look at three wrong turns, because each is a real mistake.

**Wrong turn 1: no undo.** Suppose we write `sums[j] += x` and the recursive call, but forget `sums[j] -= x` after it. On the first sample, after box 1 fails in group 2, group 2 keeps its 2 grams. It looks fuller than it is, and the good placement later is missed: the program prints `NO`. **Lesson: every change you make in "choose" must be reversed in "unchoose", in the same frame, before the next choice.**

**Wrong turn 2: a stronger prune with a broken memory.** A known stronger rule says: for one box, if two groups have the same weight, trying the second one is a copy of trying the first. So keep a list of weights already tried for this box and skip repeats. That rule is correct, and it contains our empty-group rule (empty groups all weigh 0). But one learner kept the "tried" marks in a global table `triedSum[p][s]` and never cleared it. The first time the search reaches step `p`, the marks are right. When it comes back to step `p` from another branch, the old marks are still there, and good groups are skipped. On real `YES` inputs it prints `NO`. For example, on `6 9 2 5 7 6 7 3` with `k = 3` it prints `NO`, but `9 + 6`, `7 + 6 + 2` and `7 + 5 + 3` all weigh 15. **Lesson: a set of "tried" choices belongs to one call. Create it inside the call, or clear it when the call ends.**

**Wrong turn 3: a shortcut without its condition.** Another speed-up says: once `k − 1` groups are full, the boxes left must form the last group, so stop and put them all there. That is true only if the total is exactly `k · target`. A learner who also skipped the `total % k` check rounds the target down. On `5 4 2` with `k = 2`, the target becomes 5, the box of 5 fills group 1, and the shortcut puts `4 + 2 = 6` into group 2. It prints `YES`. **Lesson: a shortcut is a small theorem. Write down what it assumes, and make sure the code checks it.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Do we answer `NO` when `k` does not divide the total, **before** dividing? Yes.
- Do we answer `NO` when one box is heavier than `target`? Yes.
- Is the sort **stable**, so equal weights keep their input order? Yes: `sorted` in Python, `stable_sort` in C++, sorting `Integer` objects in Java, a stable `Array.prototype.sort` in JavaScript, and an insertion sort in C.
- Do we try groups in the order `1..k` and return at the first full placement? Yes.
- Does every `sums[j] += x` have its `sums[j] -= x` after a failed branch? Yes.
- Do we print the groups in **input** order, not in line order? Yes: we store the group at `group[box]`, the box's input index.
- Is the depth safe? At most 15 frames.

[[code-tabs]]

Notice how short the code is. Every prune is one or two lines; the thinking was in proving that each one is safe.

## Testing / Reflection

Let's watch the code on the first sample, step by step: the choices go down, one choice fails and is undone, and the second try reaches the base case.

[[visual:equal-groups-dry-run]]

### What is the time complexity?

The time complexity is exponential in the worst case, like every backtracking search: up to `k^n` placements without pruning. With the four prunes the real numbers are small here. The hardest inputs we found for `n = 14` need about 5 · 10^4 calls, and each call loops over at most 6 groups. That is a few hundred thousand simple steps, fast in every language. The checks before the search and the sort are `O(n log n)`. We give measured numbers, not a formula, because no simple formula describes how much pruning removes: it depends on the weights. That is normal for backtracking. The honest way to judge it is to count calls on the hardest inputs you can build, and our anti tests are those inputs.

### What is the space complexity?

`O(n + k)`: the arrays `order`, `group` and `sums`, and at most 15 frames on the stack.

### Interesting observations

- The base case needs no "are all groups equal?" test. "No group passed `target`" plus "the weights add up to `k · target`" already forces every group to be exactly `target`.
- The check "a box heavier than `target`" is really the room check done early. Without it, the search would still fail, because that box finds no group with room. But it would fail only after placing all the heavier boxes before it, possibly many times over. One pass before the search answers at once.
- The boxes of equal weight are copies of each other too, so the search still repeats some work when many boxes weigh the same. Our rule removes the copies among groups, not among boxes. The follow-ups below show the fix.
- Pruning that keeps the **first** answer is a stronger promise than pruning that keeps **some** answer. Our two rules keep the first one because each skips only subtrees with no answer.
- Sorting heaviest first helps `YES` inputs most (68 calls instead of 237076). The symmetry rule helps `NO` inputs most (29751 calls instead of 21295783). Good tests need both kinds.
- Why only 14 boxes? At `n = 16` the hardest inputs (16 near-equal boxes with `k = 5`) push even the pruned search to about 4 · 10^6 calls, too slow for Python. A different idea, dynamic programming over sets of boxes, handles that size; you will meet it in stage S7.

### How we checked the prunes

A prune is a claim: "this subtree holds no answer". A wrong claim does not crash; it quietly loses answers. So we tested the search against `brute.py` on many small random inputs, where `k^n` is small enough for the brute force. Both must print exactly the same line, both for `YES` and for `NO`. We also counted the calls with each prune switched on and off, on the same inputs. The tables above come from those runs. If a prune ever made the answer differ from the brute force, it would be a bug, however much time it saved.

There is a second, quieter check: every test prints the groups, and the judge compares them exactly. A search that finds a correct split but not the **first** one fails. That catches a prune that skips good subtrees while some other answer still exists.

### Common mistakes

- No `total % k` check, together with a shortcut that assumes it: a wrong `YES`.
- No undo after a failed branch: groups look fuller than they are, so real splits are missed.
- A "tried" table shared between calls and never cleared: good branches are skipped.
- No symmetry rule: correct, but `k!` times slower on `NO` answers.
- An unstable sort, or sorting lightest first: the search finds a different first grouping, and the printout differs.
- Printing the groups along the sorted line instead of in input order.

### Edge cases our tests check

One box with two relatives; more relatives than boxes; an odd total; a box exactly equal to the target; a box heavier than the target; all boxes equal (`YES` and `NO` versions); a case where putting the big boxes together greedily fails; `k = 6` with all six group numbers printed; 14 near-equal boxes with `k = 4, 5, 6` and the answer `NO` (where the search without symmetry times out); planted `YES` cases with 14 boxes; and the trap `5 4 2` for the missing `% k` check.

### Interview follow-ups

- "Only say YES or NO, but for `n = 20`." Use the stronger rule from wrong turn 2, done right, plus a memo on the set of boxes used. That turns into dynamic programming over bitmasks.
- "Print every grouping, up to renaming." Remove the early `return True`, record each full placement, and keep the symmetry rule: it is exactly what removes the renamed copies.
- "The boxes come in only a few weights, many of each." Then many boxes are copies too. Group equal boxes and choose how many of each kind go to a group, instead of placing them one by one. This is the same symmetry idea, used on boxes instead of groups.
- "Fill one group completely before starting the next." That is another valid search order. It gives a different first answer, so you must change the statement's order too.

**Reflection: the strongest prune here is not a rule about weights but a fact about names. When many choices are the same up to renaming, try one of each kind, and prove that the first answer does not change.**
