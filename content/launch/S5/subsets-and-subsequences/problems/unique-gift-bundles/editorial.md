## Problem

**Simran has `n` items with prices that can repeat. Print every distinct bundle of items (each item at most once) whose prices add up to exactly `k`, each bundle as its sorted prices, the lines in dictionary order, and then the number of bundles. Write it as a recursive function `buildBundles(a, start, left, cur, out)` on the sorted prices.**

```text
Input        Output
4 5          1 2 2
2 1 2 3      2 3
             2
```

Sorted, the prices are `1 2 2 3`. Two bundles have total 5: `1 2 2` and `2 3`. The bundle `2 3` can use either of the two 2s, but it is one bundle, so it is printed once.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, the first question here is "when are two answers the same?" The whole problem depends on that one rule. The second is "in which order do you want the lines?"

Let's break the statement into its **key parts**:

- Each **item** is used **at most once**. Prices can **repeat**.
- A bundle's prices must add up to **exactly** `k`.
- Two bundles are **the same** if their **price lists** are the same. We print each distinct bundle **once**.
- Each line is a bundle's prices in **increasing** order.
- The lines are in **dictionary order**, comparing prices **as numbers**.
- The last line is the **count**. With no bundle, the output is just `0`.

Before any logic, let's write the shape of the function we will fill in:

```cpp
void buildBundles(const vector<int>& a, int start, int left, vector<int>& cur, vector<string>& out) {
    // base case: left == 0, cur is a bundle: save it
    // loop i from start: which item comes next in cur?
    //   skip a price equal to the one before it at this level
    //   stop when a[i] is more than left
    //   push a[i], recurse with i + 1 and left - a[i], pop
}
```

We don't know every line yet. But we know its promise: "**save every distinct way to finish `cur` with items from `start` on, so that they add up to `left`.**" The first call is `buildBundles(a, 0, k, [], out)`.

### Questions about the input

- Can prices repeat? **Yes.** That is the heart of the problem.
- Are the prices sorted? **No.** They come in shelf order, so we sort them ourselves.
- Can `k` be bigger than all the prices together? **Yes.** Then the answer is `0`.
- Can one item be a whole bundle? **Yes**, if its price is `k`.
- How big is `n`? **At most 18.** So `2^n` is at most 262,144.

### Questions about the output

- Do equal bundles print once? **Yes**, once.
- Is `1 1 3` before `1 2 2`? **Yes**: the second prices are 1 and 2, and 1 is smaller.
- Is `10 20` before `9 21`? **No**: we compare numbers, and 9 is smaller than 10. (As text, "10" would come first. We do not compare text.)
- How many lines can there be? **At most 5000** bundles, plus the count line.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first. For each one, write the bundles by hand, then ask how a program could make each one exactly once.

```text
a = 2 1 2 3, k = 5   ->  sorted 1 2 2 3   ->  1 2 2 / 2 3 / count 2
```

**Why this example?** It is the first sample. The bundle `2 3` can be built in two ways, with the first 2 or with the second 2. A plain search finds it twice. We must print it once.

```text
a = 5 1 1 3 2 1, k = 5   ->  sorted 1 1 1 2 3 5   ->  1 1 1 2 / 1 1 3 / 2 3 / 5 / count 4
```

**Why this example?** A price that repeats can still be used more than once **inside** a bundle: `1 1 3` uses two of the three 1s. So "never use an equal price twice" is wrong. We must stop repeats **between** bundles, not repeats **inside** a bundle.

```text
a = 2 2 2 2 2 2, k = 6   ->  2 2 2 / count 1
```

**Why this example?** All prices are equal. There are 20 ways to pick three of the six items, and all of them are the same bundle `2 2 2`. A good method should make it once and not even look at the other 19.

Some observations:

- After **sorting**, equal prices sit side by side, and each bundle, written in increasing order, is a **subsequence** of the sorted list.
- A bundle is decided by **how many** copies of each price it uses. With three 1s, a bundle can use zero, one, two or three of them, but which 1s it uses does not matter.
- So the natural choice to make is "use the **first** `c` copies of a price". If our search always takes copies from the front of each run of equal prices, every bundle is made in exactly one way.
- All prices are **positive**. Once the amount left is smaller than a price, that price and every bigger one can never fit.

### Brute force

The most direct idea: try all `2^n` sets of items. For each set whose total is `k`, sort its prices and put the sorted tuple into a **set**. A set keeps one copy of each tuple, so the repeats collapse. Then sort the tuples and print them.

```python
seen = set()
for mask in range(1 << n):
    picked = sorted(a[i] for i in range(n) if mask >> i & 1)
    if sum(picked) == k:
        seen.add(tuple(picked))
for b in sorted(seen):
    print(*b)
print(len(seen))
```

Sorting tuples of numbers compares them price by price as numbers, which is exactly the dictionary order we need.

It is correct. With `n ≤ 18` it is even fast enough: `2^18 · 18` is about 4.7 million steps. But it is wasteful in a way that matters: for six equal items it builds 20 copies of the same bundle and throws 19 away. And it needs memory for the whole set. With 40 items, or with a question that asks for bundles one by one, this idea falls apart. Let's learn the method that **never makes a repeat**.

### Optimal

First, let's see **why** the pick / not-pick tree makes repeats. Take the sorted prices `1 2 2` and ask for every subset. Pick / not-pick decides item 0, then item 1, then item 2:

```text
                      { }
            pick 1 /       \ skip 1
           {1}                 { }
      pick 2a / \ skip 2a  pick 2a / \ skip 2a
       {1,2}   {1}          {2}      { }
       /  \    /  \         /  \     /  \
 {1,2,2} {1,2} {1,2} {1}  {2,2} {2} {2}  { }
```

The leaves `{1, 2}` and `{2}` each appear twice: once with the first 2 and once with the second. The tree cannot tell the two 2s apart by value, but it treats them as different items.

So we **change the shape of the tree**. Each call no longer asks "pick item `i` or not?". It asks: **which item comes next in `cur`?** The call `build(start, left)` loops `i` from `start` to `n − 1`, tries `a[i]` as the next item, and recurses on `build(i + 1, left − a[i])`. Every node of this tree is a list in increasing order, and its children add one more item after it.

Now the rule that kills repeats. Inside **one** loop, all choices fill the **same position** of `cur`. If `a[i] == a[i − 1]` and both are choices in this same loop, then choosing `a[i]` here can only build bundles that choosing `a[i − 1]` here also builds: after `a[i − 1]`, the items from `i` on are still allowed, and they include everything that comes after `a[i]`. So we let only the **first** of a run of equal prices try this position:

```python
if i > start and a[i] == a[i - 1]:
    continue
```

Why `i > start` and not `i > 0`? At `i == start`, the item `a[i]` is the **first** choice of this loop. Even if `a[start] == a[start − 1]`, the item `a[start − 1]` is **not** a choice of this loop: it is the item we just put into `cur` one level up. Taking `a[start]` now means "use one more copy of the same price", which is how `1 1 3` and `2 2` are made. The test `i > start` says "skip a repeat **at this level**", and lets a repeat **one level deeper** through.

Next, the **break**. The prices are sorted. If `a[i] > left`, then every `a[j]` with `j > i` is at least `a[i]`, so it is too big as well. There is nothing more to try in this loop:

```python
if a[i] > left:
    break
```

It is `break`, not `continue`. A `continue` would still be correct, but it would go on checking prices that can never fit.

Here is the whole function, with the four parts of the plan:

- **Promise.** `build(start, left)` saves every distinct way to finish `cur` with items from `start` on that add up to `left`.
- **Base case.** `left == 0`: `cur` is a bundle. Save it and return. (We stop here: any more items would make the total bigger.)
- **Trust.** For each allowed next item `a[i]`: push it, trust `build(i + 1, left − a[i])` to finish all the bundles that start with `cur + a[i]`, then pop it.
- **Skip and stop.** Skip an equal price at the same level. Break at the first price that is too big.

```python
def build_bundles(a, start, left, cur, out):
    if left == 0:
        out.append(" ".join(map(str, cur)))
        return
    for i in range(start, len(a)):
        if i > start and a[i] == a[i - 1]:
            continue
        if a[i] > left:
            break
        cur.append(a[i])
        build_bundles(a, i + 1, left - a[i], cur, out)
        cur.pop()
```

Why are the lines already in **dictionary order**? At each level the loop tries the next price in increasing order, and the skip makes these prices **strictly** increasing. So every bundle whose next price is smaller is finished before any bundle whose next price is bigger. That is the rule of dictionary order, applied position by position. One more detail: one bundle is never the start of another one, because the prices are positive and both have the same total `k`. So "shorter first" never comes up. We never need to sort the output.

Why does every distinct bundle appear **at least once**? Take any bundle, written in increasing order, say `1 1 3` from `1 1 1 2 3 5`. Build it with the **leftmost** copies: the first 1 is index 0, the second 1 is index 1, the 3 is index 4. At each level, the index we need is either `start` itself, or the first index of its run after `start`. Neither is ever skipped. And no price on the way is bigger than `left`, because the rest of the bundle still has to fit. So the path exists, and the bundle is saved.

Let's run it by hand on the first sample, sorted `a = 1 2 2 3`, `k = 5`, starting with `build(0, 5)` and `cur = []`. Here is the whole tree it visits:

```text
build(0, 5)  cur = []
├── i=0, a=1: build(1, 4)  cur = [1]
│   ├── i=1, a=2: build(2, 2)  cur = [1, 2]
│   │   ├── i=2, a=2: build(3, 0)  cur = [1, 2, 2]   left 0: save "1 2 2"
│   │   └── i=3, a=3 > 2: break
│   ├── i=2, a=2 == a[1], i > start: skip
│   └── i=3, a=3: build(4, 1)  cur = [1, 3]    loop is empty
├── i=1, a=2: build(2, 3)  cur = [2]
│   ├── i=2, a=2: build(3, 1)  cur = [2, 2]
│   │   └── i=3, a=3 > 1: break
│   └── i=3, a=3: build(4, 0)  cur = [2, 3]    left 0: save "2 3"
├── i=2, a=2 == a[1], i > start: skip
└── i=3, a=3: build(4, 2)  cur = [3]    loop is empty
```

Now the important frames, step by step:

1. `build(0, 5)` tries `i = 0`: pushes 1 and calls `build(1, 4)`.
2. `build(1, 4)` tries `i = 1`: pushes 2 and calls `build(2, 2)`.
3. `build(2, 2)` tries `i = 2`. Here `i == start`, so the second 2 is **not** skipped. It pushes 2 and calls `build(3, 0)`.
4. `build(3, 0)`: `left == 0`. Save `1 2 2`. Return. The caller pops, so `cur = [1, 2]`.
5. Back in `build(2, 2)`: `i = 3`, and `3 > 2`. Break. Return. Pop, `cur = [1]`.
6. Back in `build(1, 4)`: `i = 2`. Now `i > start = 1` and `a[2] == a[1]`. Skip. The bundles "1 and the second 2 and more" are the same as "1 and the first 2 and more", which step 2 already covered.
7. `build(1, 4)` tries `i = 3`: `build(4, 1)` with `cur = [1, 3]` has no items left. Return.
8. `build(0, 5)` tries `i = 1`: `cur = [2]`, `build(2, 3)`. It tries the second 2 (`build(3, 1)`, where 3 is too big, break), then 3: `build(4, 0)` saves `2 3`.
9. `build(0, 5)` reaches `i = 2`: a repeat at the top level. Skip.
10. `build(0, 5)` tries `i = 3`: `cur = [3]`, nothing fits. Done.

The output is `1 2 2`, `2 3`, and the count 2. The search made **9 calls**. Pick / not-pick on 4 items makes `2^5 − 1 = 31` calls and would save `2 3` twice.

> **Note:** Look at step 3 and step 6 together. Both look at the second 2 right after a 2. In step 3 the first 2 is **in `cur`** (it was chosen one level up), so the second 2 is a new copy and must be allowed. In step 6 the first 2 was **another choice of the same loop**, so the second 2 is a repeat and must be skipped. `i > start` is exactly the difference.

For the second sample, sorted `1 1 1 2 3 5` with `k = 5`, the same rules give `1 1 1 2`, then `1 1 3`, then `2 3`, then `5`. Notice where the skips happen: at the top level the second and third 1 are skipped, because the first 1 has already tried that position. But one level down, inside `build(1, 4)`, the second 1 is `a[start]` and is allowed; that is how `1 1 …` bundles start.

Let's also check the third example, six 2s with `k = 6`, because it shows how much work the skip saves:

```text
build(0, 6)  i=0: push 2
  build(1, 4)  i=1: push 2
    build(2, 2)  i=2: push 2
      build(3, 0)  left 0: save "2 2 2"
    build(2, 2)  i=3, 4, 5: equal to a[i - 1], skip
  build(1, 4)  i=2, 3, 4, 5: skip
build(0, 6)  i=1, 2, 3, 4, 5: skip
```

Only **4 calls**, and one line `2 2 2`. Pick / not-pick on six items makes `2^7 − 1 = 127` calls and reaches the bundle 20 times. Each level keeps only its first 2. Inside the first 2 of a level, the next level again keeps only its first 2. So the search walks straight down one path: one 2, two 2s, three 2s, and the third one finishes the bundle.

How many calls does the loop form make in general? One call per distinct list in increasing order that it can build, which means one call per choice of **counts**: for each price, how many copies to use. If a price appears `c` times, there are `c + 1` choices for it. For six equal items that is just 7 lists (zero to six 2s), and stopping at `left == 0` cuts it to 4. For 18 different prices it can be up to `2^18`, the same as the subsets, because then there are no repeats to remove.

One more way to see the skip. Think of the run of equal prices `2 2 2` as a small staircase. The search may step onto the first stair, then the second, then the third, always in order. It may never jump onto the second stair from the floor. "Jumping onto the second stair from the floor" is exactly choosing `a[i]` when `a[i − 1]` was another choice of the same loop.

Now some wrong turns worth seeing.

**Wrong turn 1: no skip at all.** The function sorts and breaks, but has no `i > start` check. For the second sample it prints `1 1 3` three times: once for each pair of 1s it can choose. The count becomes 6 instead of 4. **Lesson: sorting alone does not remove repeats. It only puts them side by side, so that one check can remove them.**

**Wrong turn 2: skip with `i > 0`.**

```cpp
if (i > 0 && a[i] == a[i - 1]) continue;
```

This looks tidier, and it does stop repeats. But it also skips the second 1 in `build(1, 4)`, where it is the first choice of its loop. So no bundle can ever use the same price twice. For the second sample it prints only `2 3` and `5`, and for the first it loses `1 2 2`. **Lesson: a duplicate is a duplicate only among the choices of one loop. Compare with `start`, not with 0.**

**Wrong turn 3: forget to sort.** The skip compares `a[i]` with `a[i − 1]`, its neighbour. Without sorting, equal prices are not neighbours, so the skip misses them, and the same bundle can come out as `2 1` and as `1 2`. The break also becomes wrong: a big price in the middle stops the loop before smaller prices after it. **Lesson: the skip and the break both rely on the sort. Sort first, always.**

**Wrong turn 4: break one step too early.**

```python
if a[i] >= left:
    break
```

It feels safe: "if the price uses up everything, stop". But a price equal to `left` is exactly the item that **finishes** a bundle. With `>=`, the last item of every bundle is refused, so nothing is ever saved and the answer is always `0`. **Lesson: say in words what the break means: "this price does not fit". A price fits when it is at most `left`.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Do we **sort** the prices before the first call? Yes.
- Is the base case `left == 0`, and does it **return** right after saving? Yes.
- Is the skip `i > start && a[i] == a[i − 1]`, with `start`, not 0? Yes.
- Is it `break` when `a[i] > left` (strictly greater)? Yes.
- After the recursive call, do we **pop** `a[i]`? Yes, every push has its pop.
- Do we recurse with `i + 1`, not `start + 1`? Yes: the next item comes **after** the one we just took.
- Do we print the count even when it is `0`? Yes, then it is the only line.

A few language notes. In C++, `cur` and `out` are passed by reference (`vector<int>&`, `vector<string>&`), so the whole search shares one `cur`; we turn `cur` into a line only when a bundle is found. In Java, `cur` is one `ArrayList<Integer>`, popped with `cur.remove(cur.size() - 1)`, and the bundles go straight into a `StringBuilder`, with a counter for the last line. If you collect bundles as lists in Java, you must add `new ArrayList<>(cur)`, a copy: adding `cur` itself stores the same list again and again, and at the end every saved "bundle" is the empty list. In C, `cur` is an array with its length passed down as `len`, so "pop" happens by itself when the call returns. In Python and JavaScript, `cur` is a list with `append` / `push` and `pop`.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: the saves at `left = 0`, the skip of an equal price at the same level, and the break when a price is too dear.

[[visual:gift-bundles-dry-run]]

### What is the time complexity?

Every call of the new tree is a distinct sub-bundle in increasing order whose total is at most `k`. There are at most as many of them as there are subsets, `2^n`, and with repeated prices far fewer: six equal items give only 7 different lists, not 64. Each call loops over at most `n` items and, at a save, writes at most `n` prices. So the time complexity is `O(2^n · n)` in the worst case, about 4.7 million steps for `n = 18`, plus the sort, `O(n log n)`. The skip and the break usually cut this far down.

### What is the space complexity?

The stack is at most `n + 1` frames deep, and `cur` holds at most `n` prices: `O(n)`. The output itself is up to 5000 lines. Unlike the brute force, we keep no set of all bundles; each bundle is written once, when it is found.

### Interesting observations

- The **loop form** and the **pick / not-pick form** list the same subsets, but their trees have different shapes. In the loop form every node is an answer candidate, and the children of a node are "the next item". This shape is what makes the duplicate rule a one-line check.
- The rule "use the leftmost copies of each price" is the reason the skip works. Each distinct bundle has exactly one leftmost way to be built, and the skip throws away every other way.
- Dictionary order comes **for free**: sorted input, increasing loop, and no line is the start of another.
- For this problem, with `n ≤ 18`, even the brute force is fast. The test data is about **correctness**: repeats, lost bundles and order. On bigger inputs, say 40 items with small prices, the skip and the break are also what keep the search fast, because the brute force would need `2^40` sets.
- The count is just the number of lines. If only the count were asked, we would still need the skip, because we count **distinct** bundles.

### Common mistakes

- Printing the same bundle more than once (no skip).
- Writing `i > 0` instead of `i > start` and losing bundles with a repeated price.
- Skipping without sorting first.
- `continue` instead of `break` on a too-big price: correct, but slower.
- `a[i] >= left` in the break: every bundle is lost.
- Recursing with `start + 1` instead of `i + 1`: an item can be used twice, or items are tried out of order.
- In Java, saving `cur` itself instead of `new ArrayList<>(cur)`.
- Comparing lines as text, so that `10 20` comes before `9 21`.
- Forgetting the count line, or not printing `0` when there is no bundle.

### Edge cases our tests check

One item that is the bundle or is too dear; two equal items that together make `k`; 18 equal prices of 50 with `k = 900` (one bundle with all items); 18 equal prices of 1 with `k = 1`; all prices equal with `k` a multiple of them; shuffled input with many repeats; prices in two big groups such as four 3s and four 4s; descending input; `k` below every price; no bundle at all with 18 different prices (most of the tree is visited); `k` equal to the total; and 18 prices `1 … 18` with `k = 85`, the most bundles any input of this problem can have, 4441 lines.

### Interview follow-ups

- "Each price can be used **any number of times**." Then recurse with `i` instead of `i + 1`, and the repeats in the input no longer matter: remove them first.
- "Only print the **number** of distinct bundles, for `n = 100` and small `k`." Listing is too slow then; you will learn a counting method (dynamic programming) later.
- "Print all distinct subsets, with **any** total." Drop `left`, save `cur` at every node, keep the skip.
- "Bundles of exactly `m` items." Add the size to the base case, and break early when too few items are left.
- "The prices can be negative." The break is then wrong: a later negative price could bring the total back down. The skip still works after sorting.

**Reflection links a new idea to an old one: removing repeats from a sorted array means "keep an element only if it differs from the one before it"; here the same check runs inside every loop of the recursion, so it removes repeated bundles, not repeated numbers.**
