## Problem

**Rearrange the line so that every card smaller than `x` comes first, then every card equal to `x`, then every card bigger than `x`. Inside each group, keep the old order. Print the new line and the three group sizes.**

```text
Input                      Output
8 40                       10 25 40 40 40 55 90 70
55 40 90 10 40 70 25 40    2 3 3
```

Smaller than 40: 10, then 25. Equal: three 40s. Bigger: 55, 90, 70, in the old order, so 90 stays before 70 even though 70 is smaller.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Here three questions decide everything: "must the order inside a group stay the same?", "can `x` be missing?" and "may I use extra memory?"

Let's break the statement into its **key parts**:

- We get one line of `n` cards and one number `x`.
- Every card goes to exactly **one of three groups**: `< x`, `== x`, `> x`.
- The groups appear in the order **less, equal, greater**.
- Inside a group, cards keep their **old order**. The split is **stable**.
- We print the new line and **three sizes**.

Before any logic, let's write the shape of the function we will fill in:

```cpp
vector<int> stableThreeWay(const vector<int>& a, int x, array<int, 3>& cnt) {
    // look at each card once and decide its group
    // keep the old order inside every group
    // return less + equal + greater, and fill cnt with the three sizes
}
```

We don't know every line yet. But we know the function reads `a`, does not have to change it, and returns a new line of the same length.

### Questions about the input

- Can `x` be missing from the cards? **Yes.** Then the middle group is empty.
- Can `x` be on many cards? **Yes**, even on all of them.
- Can `n` be 1? **Yes.**
- How big are the numbers? **Up to `10^9`**, which fits in a 32-bit `int`.
- How many cards? **Up to `7 · 10^4`.**

### Questions about the output

- Is the new line sorted? **No.** Only the three groups are in order. Inside a group, the old order stays, even if it is decreasing.
- What do we print for an empty group? **Its size, 0.** The new line itself just has no cards of that group.
- Do the three sizes always add up to `n`? **Yes.** Every card is in exactly one group. This is a free sanity check.

> **Note:** The word "stable" is the heart of this problem. The partition step of quick sort, which you met in the lesson, splits a list around a pivot **in place** with swaps. It is fast and needs no extra memory, but it is **not stable**: a swap can jump one card over many others. Here the order matters, so we will pay for extra memory.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
x = 40,  55 40 90 10 40 70 25 40   ->  10 25 40 40 40 55 90 70   sizes 2 3 3
```

**Why this example?** It is the first sample. All three groups are non-empty, `x` is on three cards, and the bigger group `55 90 70` is not sorted. It shows that we are not sorting: 90 stays in front of 70.

```text
x = 50,  80 20 60 20 90 10   ->  20 20 10 80 60 90   sizes 3 0 3
```

**Why this example?** It is the second sample. Nobody has 50, so the middle group is empty and its size is 0. The front group `20 20 10` is also not sorted. A solution that thinks "`x` is one of the cards" fails here.

```text
x = 7,  9 7   ->  7 9   sizes 0 1 1
```

**Why this example?** It is the smallest case where the line really changes. The card 9 is bigger than `x` and must move behind the 7. Nothing is smaller, so the first size is 0.

We will use the first sample for the hand run: it has every kind of card.

Some observations:

- The group of a card depends **only on the card and `x`**, not on any other card. So one look at each card is enough to place it.
- The order inside a group is the order in which we **meet** the cards when we walk from the front. If we walk from the front and append each card to the end of its group, the order is kept automatically.
- The three sizes are just "how many cards went to each group".
- The final line is the three groups glued together: less, then equal, then greater.

### Brute force

There is a clever first idea: this is a sort with a very small key. Give every card a group number:

```text
group(v) = 0 if v < x,   1 if v == x,   2 if v > x
```

Then sort the cards by their group number. Cards of group 0 come first, then 1, then 2. If the sort is **stable**, cards with the same group number keep their old order. Python's `sorted` is stable, so the brute force is three lines:

```python
def group(v):
    return 0 if v < x else (1 if v == x else 2)

res = sorted(a, key=group)
cnt = [sum(1 for v in a if group(v) == g) for g in range(3)]
```

It is correct and it is our checker. It costs `O(n log n)` for the sort, which is fine for `7 · 10^4` cards. So why look further? Two reasons. First, sorting is too much work for a question with only three possible keys. Second, in C++ `std::sort` is **not** stable; you would need `std::stable_sort`. In Java, `Arrays.sort` on an `int[]` sorts the values only and cannot use a key at all. A learner who writes "sort by group" in C++ with `sort` gets a correct-looking program that sometimes scrambles a group. That is a trap, so let's build something that is stable by its own design.

> **Note:** A sort is stable when two items with equal keys come out in the same order as they went in. Merge sort, which you built in the last chapter, is stable if the merge takes the left item on a tie. Quick sort with in-place partition is not stable.

### Optimal

Walk the line once from the front. Keep three empty lists: `less`, `equal`, `greater`. For each card `v`:

- if `v < x`, append it to `less`;
- else if `v == x`, append it to `equal`;
- else append it to `greater`.

At the end, the new line is `less + equal + greater`, and the sizes are the three lengths.

```python
def stable_three_way(a, x):
    less, equal, greater = [], [], []
    for i in range(len(a)):
        v = a[i]
        if v < x:
            less.append(v)
        elif v == x:
            equal.append(v)
        else:
            greater.append(v)
    cnt = [len(less), len(equal), len(greater)]
    return less + equal + greater, cnt
```

Why is this stable? Take two cards `a[i]` and `a[j]` with `i < j` that land in the same group. The loop meets `a[i]` first and appends it first. Appending never puts anything **before** an item that is already in the list. So `a[i]` stays in front of `a[j]` in that group. That is the whole proof.

Why is it correct? Every card is checked against `x` exactly once and lands in exactly one list, the one its comparison says. The lists are joined in the order less, equal, greater. So every smaller card is in front of every equal card, and every equal card is in front of every bigger card.

Let's run it by hand on the first sample, from index 0. `x = 40`.

```text
i   a[i]   compare with 40    less        equal        greater
0   55     bigger             []          []           [55]
1   40     equal              []          [40]         [55]
2   90     bigger             []          [40]         [55 90]
3   10     smaller            [10]        [40]         [55 90]
4   40     equal              [10]        [40 40]      [55 90]
5   70     bigger             [10]        [40 40]      [55 90 70]
6   25     smaller            [10 25]     [40 40]      [55 90 70]
7   40     equal              [10 25]     [40 40 40]   [55 90 70]
```

Joined: `10 25 40 40 40 55 90 70`. Sizes: `2 3 3`. Both lines match the expected output. And `2 + 3 + 3 = 8 = n`, so no card was lost.

Look at row 5. The card 70 is smaller than 90, but it arrives later, so it goes **behind** 90. That is stability in action. A sort would have put 70 first.

Now the second sample, `x = 50`, quickly:

```text
i   a[i]   group     less          equal   greater
0   80     bigger    []            []      [80]
1   20     smaller   [20]          []      [80]
2   60     bigger    [20]          []      [80 60]
3   20     smaller   [20 20]       []      [80 60]
4   90     bigger    [20 20]       []      [80 60 90]
5   10     smaller   [20 20 10]    []      [80 60 90]
```

`equal` stays empty the whole time. The output is `20 20 10 80 60 90` and `3 0 3`.

In C, we can skip the three temporary lists. A first pass counts the three sizes. Then we know where each group starts in the answer: `less` at index 0, `equal` at `cnt[0]`, `greater` at `cnt[0] + cnt[1]`. A second pass writes each card at the next free place of its group. This is the same idea as counting sort, and it is still stable, because inside each group we write the cards in the order we meet them.

Let's check the C version on the second sample. The first pass counts `3 0 3`. So `less` starts at index 0, `equal` at index 3, and `greater` at index 3 too, because the equal group is empty. The second pass writes 80 at index 3, 20 at index 0, 60 at index 4, 20 at index 1, 90 at index 5 and 10 at index 2. The array is `20 20 10 80 60 90`, the same answer. Notice that `equal` and `greater` start at the same index. That is fine: no card ever writes to the `equal` place, so nothing is overwritten.

Now the wrong turns. Each one is a real bug that passes some tests.

**Wrong turn 1: two groups instead of three.** "Smaller cards to the front, the rest to the back." The code keeps `less` and `rest`, where `rest` holds every card `>= x`. On the first sample, `rest` is `55 40 90 40 70 40`: the 40s are mixed in among the bigger cards. The output line is `10 25 55 40 90 40 70 40`, which is wrong. It is right only when every 40 already comes before every bigger card, as in a sorted line. **Lesson: when the question has three groups, the code needs three places. "Not smaller" is not the same as "equal".**

**Wrong turn 2: the in-place swap partition.** You learned the Dutch national flag pass in the lesson. It makes the three groups with swaps, in one pass, with no extra memory. Let's run it on the first sample, `55 40 90 10 40 70 25 40`, with `lt = 0`, `i = 0`, `gt = 7`.

```text
i=0: 55 > 40, swap a[0] with a[7]:  40 40 90 10 40 70 25 55   gt=6
i=0: 40 == 40, i=1
i=1: 40 == 40, i=2
i=2: 90 > 40, swap a[2] with a[6]:  40 40 25 10 40 70 90 55   gt=5
i=2: 25 < 40, swap a[0] with a[2]:  25 40 40 10 40 70 90 55   lt=1, i=3
i=3: 10 < 40, swap a[1] with a[3]:  25 10 40 40 40 70 90 55   lt=2, i=4
i=4: 40 == 40, i=5
i=5: 70 > 40, swap a[5] with a[5]:  25 10 40 40 40 70 90 55   gt=4
```

The groups are right: `25 10`, then three 40s, then `70 90 55`. The sizes `2 3 3` are right. But the order inside the groups is broken: 25 jumped in front of 10, and 55 jumped to the back. The expected line is `10 25 40 40 40 55 90 70`. **Lesson: in-place partition is fast and saves memory, but swaps move cards over long distances, so it is not stable. When the problem says "keep the order", use extra arrays.**

**Wrong turn 3: `x` is one card.** In quick sort, the pivot is one element of the array, so it is tempting to print `1` for the middle group. On the second sample, nobody has 50, and that code prints `3 1 2` instead of `3 0 3`. On the first sample, `x` is on three cards, and it prints `2 1 5`. **Lesson: here `x` is a value that is called out, not a card that is picked. Count the equal cards; never assume their number.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is there a separate `== x` branch, so equal cards get their own group? Yes.
- Do we walk from index 0 and **append**, so the order inside each group is kept? Yes.
- Do we join in the order less, equal, greater? Yes.
- Can the equal group be empty, and do we then print 0? Yes, its length is 0.
- Do the three sizes add up to `n`? Yes.
- Do we print the numbers separated by single spaces, with the sizes on the second line? Yes.

In Java we use three `int[]` arrays of size `n` with three write counters, then `System.arraycopy` to glue them. In C++ we use three `vector<int>` and `insert`. In C we use the count-then-place version described above, so only one extra array is needed. No version needs recursion.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: each card is read once and appended to the end of its own list.

[[visual:partition-dry-run]]

### What is the time complexity?

Each card is compared with `x` at most twice and appended once. Joining the lists copies each card once more. So the time complexity is `O(n)`: about `7 · 10^4` steps for the largest test. The brute force with a stable sort is `O(n log n)`, about 17 times more comparisons, still fast, but more work than needed.

### What is the space complexity?

The three lists together hold `n` cards, and the answer holds `n` more. So the extra space is `O(n)`. The in-place partition from the lesson uses `O(1)` extra space, and that saving is exactly what it pays for with stability.

### Interesting observations

- This is the **partition** step of quick sort, done the stable way. Quick sort puts the pivot's group in the middle and then sorts the two sides by recursion. Here we stop after one split.
- If you applied this split again inside the `less` group and inside the `greater` group, with a new `x` each time, you would get a stable quick sort. It needs `O(n)` extra memory per level, which is why real quick sorts are in place and unstable.
- The output line is sorted only if each group was already in increasing order in the old line.
- The middle group is all the same number, so its internal order cannot be seen in the output. Stability matters only for the outer two groups.
- Calling `x` smaller than every card makes the line unchanged with sizes `0 0 n`. Calling `x` bigger than every card also keeps the line unchanged, with sizes `n 0 0`.
- If the cards were records (a name and a number), the middle group would also need stability: two students with the same number would have to keep their order. Our three-list code already does that.

### Common mistakes

- Two groups instead of three: equal cards mixed with bigger cards.
- In-place swaps: correct groups, wrong order inside them.
- Printing `1` for the middle size: `x` is not always on exactly one card.
- Using `std::sort` in C++ with a group-number comparator: not stable. `std::stable_sort` would work.
- Comparing with `<=` in the first branch: equal cards then go to the front group, and the middle group is always empty.
- Forgetting the second output line, or printing the sizes in the wrong order.

### Testing against the brute force

The brute force is a stable sort by group number, which is easy to trust. Run both on many short random lines with values from 1 to 9 and `x` from 1 to 9, so that equal cards appear often and `x` is sometimes missing. Wrong turns 1 and 2 show up within the first few runs; wrong turn 3 shows up as soon as `x` is missing or repeated.

### Edge cases our tests check

One student, `x` missing between the values, every card equal to `x`, every card equal to some other value, `x` smaller than every card, `x` bigger than every card, a sorted line, a reversed line, the values 1 and `10^9`, many `x` cards placed between bigger cards, and lines of `7 · 10^4` cards.

### Interview follow-ups

- "Do it in place." Then you can no longer keep the order in `O(n)` time with `O(1)` memory in any simple way. Say so, and offer the Dutch national flag pass if stability can be dropped. That is the next problem.
- "Only two groups, `< x` and `>= x`, in place and stable." Still not easy in place; with an extra array it is the same three-list idea with two lists.
- "Return the index where the equal group starts and ends." That is `cnt[0]` and `cnt[0] + cnt[1] - 1`, exactly what quick sort needs to recurse on the two sides.
- "Split around two values `x < y` into three groups." The same loop with three branches: `< x`, between `x` and `y`, `> y`.

**Reflection links a new idea to an old one: partition is "decide the group of each item, then glue the groups", and the cost of keeping the old order is the same extra array that made merge sort stable.**
