## Problem

**The canteen menu has up to 25 items whose prices repeat. Print every distinct order (each item at most once) whose prices add up to exactly `k`, each as its sorted prices, the lines in dictionary order, and then the count. Write it as a recursive function `buildOrders(a, start, left, cur, out)` that never builds the same price list twice.**

```text
Input        Output
5 6          1 2 3
3 1 3 2 1    3 3
             2
```

Sorted, the prices are `1 1 2 3 3`. Two orders have total 6: `1 2 3` and `3 3`. The order `1 2 3` can be made with either of the two 1s and either of the two 3s, four ways in all, but it is one order, so it is printed once.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, after "when are two answers the same?", ask "how big is `n`?". Here `n = 25` is the warning sign: `2^25` is about 33.5 million, and a search that looks at every set of items is too slow in Python and wasteful everywhere.

Let's break the statement into its **key parts**:

- Each **item** is used **at most once**. Prices can **repeat**.
- An order's prices add up to **exactly** `k`.
- Two orders are **the same** if their **price lists** are the same: print each distinct order **once**.
- Each line is sorted, and the lines are in **dictionary order**, comparing prices **as numbers**.
- The last line is the **count**; with no order, the output is just `0`.
- The tests **promise** two numbers: at most 5000 orders with total `k`, and at most 100000 different price lists with total at most `k`.

Before any logic, let's write the shape of the function we will fill in:

```cpp
void buildOrders(const vector<int>& a, int start, int left, vector<int>& cur, vector<string>& out) {
    // base case: left == 0, cur is an order: save it
    // loop i from start: which item comes next in cur?
    //   skip a price equal to the one before it in this same loop
    //   stop when a[i] is more than left
    //   push a[i], recurse with i + 1 and left - a[i], pop
}
```

We don't know every line yet. But we know its promise: "**save every distinct way to finish `cur` with items from `start` on, so that their prices add up to `left`.**" The first call is `buildOrders(a, 0, k, [], out)`.

### Questions about the input

- Can prices repeat? **Yes**, a lot: there are only 100 possible prices and up to 25 items.
- Are the prices sorted? **No.** We sort them.
- Can `k` be more than the total of all items? **Yes.** Then the answer is `0`.
- Can one item be a whole order? **Yes**, if its price is `k`.
- What does the second promise mean? It counts **price lists**, like `1 1 3`, not sets of items. With 25 items of price 1 and `k = 12`, there are only 13 price lists with total at most 12 (`[]`, `1`, `1 1`, …), but millions of sets of items.

### Questions about the output

- Do equal orders print once? **Yes.**
- Is `9 21` before `10 20`? **Yes**: 9 < 10 as numbers.
- Can there be zero orders? **Yes**: then print only `0`.
- Is the empty order ever printed? **No**: `k ≥ 1`.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first. For each one, write the orders by hand, and also count how much work a search would do.

```text
a = 3 1 3 2 1, k = 6   ->  sorted 1 1 2 3 3   ->  1 2 3 / 3 3 / count 2
```

**Why this example?** It is the first sample. The order `1 2 3` can be built in four ways (two 1s times two 3s), and `3 3` in one. A careless search finds `1 2 3` four times.

```text
a = 2 2 1 1 3 4, k = 5   ->  sorted 1 1 2 2 3 4   ->  1 1 3 / 1 2 2 / 1 4 / 2 3 / count 4
```

**Why this example?** A repeated price can still be used **twice inside** one order: `1 1 3` uses both 1s and `1 2 2` uses both 2s. So "never use an equal price twice" would be wrong. We must stop repeats **between** orders, not inside one.

```text
a = 1 1 1 … 1 (25 times), k = 12   ->  1 1 1 1 1 1 1 1 1 1 1 1 / count 1
```

**Why this example?** It is the speed trap. There are `C(25, 12) = 5,200,300` sets of 12 items, all the same order. A search over sets of items walks millions of paths to print one line. A search over price lists walks 13.

Some observations:

- An order is decided by **how many copies** of each price it uses. Which copies does not matter.
- After **sorting**, equal prices sit side by side, and each order, written in increasing order, can be built by always taking copies **from the left** of each run of equal prices. That gives every order exactly **one** way to be built.
- All prices are **positive**, so once a price is more than what is left, it and every later (bigger) price can never fit.
- The work of a good search is the number of **price lists** it can reach, not the number of **sets of items**. With repeats, the first is far smaller.

### Brute force

The most direct idea: try all `2^n` sets of items. For each set with total `k`, sort its prices and put the tuple in a **set**, so repeats collapse. Then sort and print.

```python
seen = set()
for mask in range(1 << n):
    picked = sorted(a[i] for i in range(n) if mask >> i & 1)
    if sum(picked) == k:
        seen.add(tuple(picked))
for order in sorted(seen):
    print(*order)
print(len(seen))
```

It is correct, and for `n ≤ 16` it is quick. But with `n = 25` the loop runs `2^25 = 33,554,432` times, and each pass looks at 25 bits. In Python that is far beyond 3 seconds, even when the answer is a single line. Worse, the work is the **same** whatever the prices are: it ignores both the repeats and the break. We need a search whose work follows the **answer**, not `2^n`.

### Optimal

We build orders one item at a time, in the **loop form** of recursion. A call `build(start, left)` asks: **which item comes next in `cur`?** It loops `i` from `start` to `n − 1`, tries `a[i]`, and recurses on `build(i + 1, left − a[i])`, so the next item always comes **after** the one just taken. Each node of this tree is a list of prices in increasing order.

Without any extra check, this tree is the tree of **sets of items**: for 25 ones it has a node for every set of up to 12 items, `2^24 ≈ 16.8` million nodes. Two checks cut it down to the tree of **price lists**.

**Check 1, the skip.** Inside one loop, every choice fills the **same position** of `cur`. If `a[i] == a[i − 1]` and both are choices of this loop, choosing `a[i]` here can only build orders that choosing `a[i − 1]` here also builds: after `a[i − 1]`, the items from `i` on are still allowed, and they include everything after `a[i]`. So only the **first** copy of a price may take this position:

```python
if i > start and a[i] == a[i - 1]:
    continue
```

The test is `i > start`, not `i > 0`. At `i == start`, `a[i]` is the **first** choice of this loop, even if `a[start − 1]` has the same price: that copy is not a choice here, it is the item one level up, already in `cur`. Taking `a[start]` now means "one more copy of the same price", which is exactly how `1 1 3` gets its second 1.

**Check 2, the break.** The prices are sorted. If `a[i] > left`, every later price is at least `a[i]`, so nothing after it fits either. Stop the loop:

```python
if a[i] > left:
    break
```

Here is the whole function, with the four parts of the plan:

- **Promise.** `build(start, left)` saves every distinct way to finish `cur` with items from `start` on that add up to `left`.
- **Base case.** `left == 0`: `cur` is an order. Save it and return (more items would only raise the total).
- **Trust.** For each allowed next item: push it, trust `build(i + 1, left − a[i])` to finish every order that starts with `cur + a[i]`, pop it.
- **Skip and stop.** Skip an equal price in the same loop; break at the first price that is too dear.

```python
def build_orders(a, start, left, cur, out):
    if left == 0:
        out.append(" ".join(map(str, cur)))
        return
    for i in range(start, len(a)):
        if i > start and a[i] == a[i - 1]:
            continue
        if a[i] > left:
            break
        cur.append(a[i])
        build_orders(a, i + 1, left - a[i], cur, out)
        cur.pop()
```

Why does every distinct order come out **exactly once**? Take any order in increasing order, say `1 2 3` from `1 1 2 3 3`. Build it with the **leftmost** copies: the 1 at index 0, the 2 at index 2, the 3 at index 3. At each level, the index we need is either `start` itself or the first index of its run after `start`, so it is never skipped; and no price on the way is more than `left`, because the rest of the order still has to fit. So the path exists. Any other way to build it would use a copy that is **not** the first of its run inside some loop, and the skip removes exactly those. So there is one path, never two.

Why are the lines in **dictionary order** with no sort at the end? In each loop the prices tried are strictly increasing (the skip removes equal ones), so every order with a smaller price in this position is finished before any order with a bigger one. One order is never the start of another, because both have the same total and prices are positive. So the output is sorted position by position: that is dictionary order.

**How much work is it?** Each call of this search is a **different price list** with total at most `k`: different because of the skip (one path per price list), and at most `k` because of the break (we only enter a call when `a[i] ≤ left`). So the number of calls is at most `L`, the number of different price lists with total at most `k`. That is exactly the second promise of the statement: `L ≤ 100000`. For 25 ones and `k = 12`, `L = 13`. Compare `2^25` for the brute force. This is the real reason the skip and the break matter: they turn "all sets of items" into "all price lists that can still fit".

Let's run it by hand on the first sample, sorted `a = 1 1 2 3 3`, `k = 6`. Here is every call it makes:

```text
build(0, 6)  cur = []
├── i=0, a=1: build(1, 5)  cur = [1]
│   ├── i=1, a=1: build(2, 4)  cur = [1, 1]
│   │   ├── i=2, a=2: build(3, 2)  cur = [1, 1, 2]
│   │   │   └── i=3, a=3 > 2: break
│   │   ├── i=3, a=3: build(4, 1)  cur = [1, 1, 3]
│   │   │   └── i=4, a=3 > 1: break
│   │   └── i=4, a=3 == a[3], i > start: skip
│   ├── i=2, a=2: build(3, 3)  cur = [1, 2]
│   │   ├── i=3, a=3: build(4, 0)  cur = [1, 2, 3]   left 0: save "1 2 3"
│   │   └── i=4, a=3 == a[3], i > start: skip
│   ├── i=3, a=3: build(4, 2)  cur = [1, 3]
│   │   └── i=4, a=3 > 2: break
│   └── i=4, a=3 == a[3], i > start: skip
├── i=1, a=1 == a[0], i > start: skip
├── i=2, a=2: build(3, 4)  cur = [2]
│   ├── i=3, a=3: build(4, 1)  cur = [2, 3]
│   │   └── i=4, a=3 > 1: break
│   └── i=4, a=3 == a[3], i > start: skip
├── i=3, a=3: build(4, 3)  cur = [3]
│   └── i=4, a=3: build(5, 0)  cur = [3, 3]   left 0: save "3 3"
└── i=4, a=3 == a[3], i > start: skip
```

Now the key frames, step by step:

1. `build(0, 6)` takes the first 1 and calls `build(1, 5)`.
2. `build(1, 5)` is at `i = 1 = start`. The second 1 equals `a[0]`, but `a[0]` is in `cur`, not a choice of this loop, so it is **allowed**: `build(2, 4)` with `cur = [1, 1]`.
3. `build(2, 4)` tries 2, leaving 2; there the 3 is too dear: **break**. It tries the first 3, leaving 1; again break. The second 3 equals the first 3, a choice of this same loop: **skip**.
4. Back in `build(1, 5)`, it tries 2: `build(3, 3)`, which takes the first 3 and reaches `left = 0`: **save** `1 2 3`. The second 3 is skipped.
5. `build(1, 5)` tries the first 3 (`[1, 3]`, left 2, the next 3 is too dear) and skips the second.
6. Back at the top, `i = 1`: the second 1 is a repeat of a choice of **this** loop. **Skip**: everything it could build, `build(1, …)` already built.
7. The top tries 2 (`[2, 3]` leaves 1, break), then the first 3: `build(4, 3)` takes the second 3 as `a[start]` and reaches 0: **save** `3 3`. Finally the top skips the second 3.

The output is `1 2 3`, `3 3`, and the count 2. The search made **12 calls**, for 12 different price lists with total at most 6. The brute force looks at `2^5 = 32` sets, and the search without the skip makes 23 calls and finds `1 2 3` four times.

> **Note:** Compare step 2 and step 6. Both look at the second 1. In step 2 the first 1 is **in `cur`**, so the second 1 is a new copy and must be allowed. In step 6 the first 1 was **another choice of the same loop**, so the second 1 would only repeat its subtree. `i > start` is exactly the difference.

For the second sample, sorted `1 1 2 2 3 4` with `k = 5`, the same rules give `1 1 3`, `1 2 2`, `1 4` and `2 3`. Watch where the skips fire. At the top, the second 1 and the second 2 are skipped, because the first copy already took that position. One level down, inside `build(1, 4)` (after the first 1), the second 1 is `a[start]` and is allowed: that is how `1 1 3` starts. Inside `build(3, 2)` (after `1 2`), the second 2 is again `a[start]`, and it finishes `1 2 2`. Every repeated price inside an order enters this way: as the **first** choice of the loop right after its twin.

Can we check the promise number `L` by hand for the first sample? List the price lists with total at most 6 that the search entered: `[]`, `1`, `1 1`, `1 1 2`, `1 1 3`, `1 2`, `1 2 3`, `1 3`, `2`, `2 3`, `3`, `3 3`. That is 12, and the search made exactly 12 calls. The lists it never entered, like `2 3 3` (total 8) or `1 1 2 3` (total 7), are cut by the break before a call is made. So the break bounds the **total**, and the skip makes each list appear **once**; together they make "calls = `L`" true.

Now let's measure the speed trap, 25 items of price 1 and `k = 12`:

```text
with the skip:     build(0,12) -> build(1,11) -> build(2,10) -> ... -> build(12,0)   13 calls
                   every other 1 in every loop is skipped at once
without the skip:  one call for every set of at most 12 of the 25 items
                   C(25,0) + C(25,1) + ... + C(25,12) = 2^24 = 16,777,216 calls
```

With the skip, each level keeps only its first 1, so the search walks straight down one path. Without it, Python needs many seconds just to make the calls, and then a set to throw away millions of copies of the one order. Our anti tests are built exactly like this.

Now some wrong turns worth seeing.

**Wrong turn 1: try every set of items.** That is the brute force. It is correct, but `2^25` sets are too many for Python whatever the prices are. **Lesson: when `n` is 25 or more, a search must cut whole branches; looking at every set is only for `n` up to about 20.**

**Wrong turn 2: no skip, and a set to clean up.** Without the skip, the program prints repeats, and someone "fixes" it by collecting the orders in a set and sorting at the end. The output is now right, but the work is still the number of **sets of items**: 16.8 million calls for the 25 ones. **Lesson: removing repeats after you made them is too late; the skip stops them from being made.**

**Wrong turn 3: recurse with `start + 1`.**

```java
buildOrders(a, start + 1, left - a[i], cur, out);
```

It looks almost the same as `i + 1`, but it means "the next item can come from right after `start`", not "after the item I just took". After taking `a[i]` with `i > start`, the next level can pick `a[i]` itself again, or an item before it. Items get used twice and orders come out unsorted and repeated. **Lesson: the next item must come after the one just taken: `i + 1`.**

**Wrong turn 4: forget to pop.** The push before the call has no pop after it. The item stays in `cur`, so the next branch starts with the wrong list, and every later order carries extra prices. **Lesson: every push needs its pop. Write them as a pair, before you write anything between them.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Do we **sort** the prices before the first call? Yes.
- Is the base case `left == 0`, and does it **return** after saving? Yes.
- Is the skip `i > start && a[i] == a[i − 1]`? Yes, with `start`, not 0.
- Is it `break`, not `continue`, when `a[i] > left`? Yes.
- Do we recurse with `i + 1`? Yes.
- Does every push have its pop? Yes.
- Do we print the count, even when it is `0`? Yes.

A few language notes. In C++, `cur` and `out` are passed by reference, so the whole search shares one `cur`; we turn it into a text line only when an order is found. In Java, `cur` is one `ArrayList<Integer>`, popped with `cur.remove(cur.size() - 1)` (the index form, not the object form), and each order goes straight into a `StringBuilder`, with a counter for the last line. In C, `cur` is an array with its length `len` passed down, so the "pop" happens by itself when a call returns; `stdout` gets a big buffer because there can be 5000 lines. In Python and JavaScript, `cur` is a list with `append` / `push` and `pop`.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: the saves at `left = 0`, the skips of an equal price in the same loop, and the breaks when a price is too dear.

[[visual:order-totals-dry-run]]

### What is the time complexity?

The search makes one call per different price list with total at most `k`; call that number `L`. Each call loops over at most `n` items and, when it saves, writes at most `n` prices. So the time complexity is `O(L · n)`, plus `O(n log n)` for the sort. The tests keep `L ≤ 100000`, so this is at most a few million steps. The brute force is `O(2^n · n)` whatever the prices: about `8 · 10^8` steps for `n = 25`.

### What is the space complexity?

The stack is at most `n + 1 = 26` frames, and `cur` holds at most `n` prices: `O(n)`. The output is up to 5000 lines. We keep no set of all orders.

### Interesting observations

- The skip turns the tree of **sets of items** into the tree of **price lists**. With many repeats the second is tiny: 25 equal items give 26 price lists in all, against `2^25` sets.
- The break only helps because the prices are sorted and positive. With negative prices it would be wrong.
- The promise "at most 100000 price lists with total at most `k`" is exactly the number of calls our search makes, so it is the right way to say "this search is fast enough". The test setter computed it with a small counting table; you will learn that kind of counting (dynamic programming) later in the course.
- When all 25 prices are different, the skip never fires and only the break helps. That is why the tests with different prices use a small `k`: otherwise even a good search would be slow, because the answer itself would be huge.
- Dictionary order comes free: sorted input, an increasing loop, and no order is the start of another.
- Compare this skip with the one for **arrangements** with repeated letters, earlier in this chapter. There the loop always starts at 0, so there is no `start` to compare with, and the rule asks `used[i − 1]` instead: "is my twin already placed?". Here the loop starts at `start`, and everything before `start` is either in `cur` or skipped for good, so `i > start` asks the same question in a cheaper way. Both rules say one thing: equal copies may only be taken from left to right.
- A quick self-test: run your code on `6 5 / 2 2 1 1 3 4` and on 25 ones with `k = 12`. The first must print 4 orders with `1 1 3` first; the second must print one line of twelve 1s and the count 1, instantly. If the second one hangs, your skip is missing or in the wrong place.

### Common mistakes

- No skip: orders repeat, or, with a set to clean up, the search is far too slow.
- `i > 0` instead of `i > start`: orders with a repeated price, like `1 1 3`, are lost.
- Not sorting first: the skip misses repeats and the break throws away good orders.
- `continue` instead of `break` on a too-dear price: correct, but slower.
- `a[i] >= left` in the break: the last item of every order is refused, and the answer is always 0.
- `start + 1` instead of `i + 1` in the call.
- A push without its pop.
- Comparing lines as text, so `10 20` comes before `9 21`.

### Edge cases our tests check

One item that is the order or is too dear; two equal items that make `k`; 25 items of price 1 with `k = 1`, `k = 12`, `k = 25`; 25 items of price 100 with `k = 2500`; all prices equal; unsorted input with repeats; two prices with many copies; descending input; `k` below every price; `k` equal to the total; no order at all with many even prices and odd `k`; the input with 99503 price lists of total at most `k`, the most work the promise allows; and the prices `1 … 25` with `k = 55`, 4646 orders, the most lines of any test.

### Interview follow-ups

- "Each item can be ordered **any number of times**." Recurse with `i` instead of `i + 1`, and remove repeated prices from the menu first.
- "Only print the **number** of distinct orders, for `n = 100`." Listing is too slow; count with a table over the totals (dynamic programming).
- "Orders of **exactly** `m` items." Add the size to the base case, and stop early when too few items are left.
- "Print the order with the **fewest** items." Keep the best length found so far and cut any branch that is already as long.
- "The prices can be negative." The break is no longer safe; you need another bound, or a different method.

**Reflection links a new idea to an old one: the brute force counts sets of items, the good search counts price lists, and the skip is the bridge between the two; whenever many items are "the same", make your search walk over the things you really print, not over the ways to make them.**
