## Problem

**For each train, start at its first van, follow the couplings `nxt` until `0`, and print the number of vans and the total weight `w`. The total needs 64 bits.**

```text
Input                          Output
7 2                            3 4500
1200 500 3000 800 450 2500 1000    2 4000
6 0 0 1 3 0 3
4 7
```

Train 4 is van 4 (800), van 1 (1200), van 6 (2500): 3 vans, 4500 grams. Train 7 is van 7 (1000), van 3 (3000): 2 vans, 4000 grams. Vans 2 and 5 are spare.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Two questions matter here: "what exactly do we count?" and "how big can the total get?"

Let's break the statement into its **key parts**:

- Each van is a **node** with a value `w[i]` and an arrow `nxt[i]`; `0` is **null**.
- A train is the chain that starts at its **first van**.
- We print two numbers per train: the **count of vans** and the **sum of loads**.
- We count **vans** (nodes), not couplings (arrows).
- The sum can pass `2^31 - 1`, so it must be **64-bit**.

Before any logic, let's write the shape of the function we will fill in:

```cpp
pair<int, long long> trainTotals(int head, const vector<long long>& w, const vector<int>& nxt) {
    // count = 0, total = 0
    // walk from head until 0, adding 1 and w[cur] at every van
}
```

We don't know every line yet, but we know it walks one chain and returns two numbers.

### Questions about the input

- Can a train be one van? **Yes.**
- Can two trains share a van? **No.**
- Can a spare van point into a train? **Yes**, and we never start from it.
- How heavy is one van? **Up to 10^9 grams.**
- How many vans? **Up to 30000.**

### Questions about the output

- Largest total? **About `3 · 10^13`**, way above `2147483647`.
- Smallest count? **1**, a train always has its first van.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
one van: w = [5], head = 1   ->  1 5
```

**Why this example?** The smallest train. The first van is counted and its load added, even though its arrow is `0` at once.

```text
w = [1000000000, 1000000000, 1000000000], nxt = [2, 3, 0], head = 1   ->  3 3000000000
```

**Why this example?** Only 3 vans, and the total already passes `2147483647`. An `int` total prints a negative number here.

```text
first sample   ->  3 4500 and 2 4000
```

**Why this example?** Two trains in one pool, spare vans that point into a train, and arrows that jump around. Each train must start from zero again.

Some observations:

- Every train is walked once, and no van is in two trains. So all the walks together touch at most `n` vans.
- Count and sum change at the **same moment**: when we stand on a real van.
- The two numbers start at `0` for **every** train, not once for the whole input.

### Brute force

The most direct idea is two passes per train. First walk the chain and collect the van numbers into a list. Then the answer is the length of the list and the sum of `w` over it.

```python
vans = []
cur = h
while cur != 0:
    vans.append(cur)
    cur = nxt[cur]
print(len(vans), sum(w[c] for c in vans))
```

It is correct and still `O(n)` overall. It just keeps a list we do not need. It is our `brute.py`.

### Optimal

Do both in one walk. Keep `count` and `total`, start both at `0` for this train, and at every real van add 1 and `w[cur]`.

```python
def train_totals(head, w, nxt):
    count = 0
    total = 0
    cur = head
    while cur != 0:
        count += 1
        total += w[cur]
        cur = nxt[cur]
    return count, total
```

Let's run it by hand on the first sample, from the first train:

```text
train 4: count = 0, total = 0
  cur = 4   count = 1   total = 800     next nxt[4] = 1
  cur = 1   count = 2   total = 2000    next nxt[1] = 6
  cur = 6   count = 3   total = 4500    next nxt[6] = 0
  cur = 0   stop  ->  3 4500
train 7: count = 0, total = 0
  cur = 7   count = 1   total = 1000    next nxt[7] = 3
  cur = 3   count = 2   total = 4000    next nxt[3] = 0
  cur = 0   stop  ->  2 4000
```

> **Note:** Because the function makes `count` and `total` fresh on every call, the second train cannot see the first train's numbers. Putting the work in a function is the easiest way to get the reset right.

A wrong turn worth seeing: "count the couplings". Start with `total = w[head]` and `count = 0`, then add 1 each time you move to a next van. The sum comes out right, but a train of 3 vans has 2 moves, so the count is 2. **Lesson: decide whether you count nodes or arrows before you write the loop. A chain of `L` nodes has `L - 1` arrows inside it.**

A second wrong turn is `int total`. Our tests have trains of 3 vans of `10^9` grams each, and one train of 30000 heavy vans. **Lesson: before choosing a type, multiply the largest value by the largest count.** Here `30000 · 10^9 = 3 · 10^13`.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does `count` start at 0 and go up once per **van**? Yes.
- Is `total` a `long long` / `long`? Yes. JavaScript numbers are exact up to `2^53`, which is enough.
- Are both reset for every train? Yes, they live inside the function.
- Does the loop stop on `cur == 0`, after the last van is added? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: each train starts at zero, and every van adds 1 to the count and its weight to the total.

[[visual:parcel-dry-run]]

### What is the time complexity?

Each van belongs to at most one train, so all the walks together take `O(n)` steps. With reading the input, the time complexity is `O(n + k)`.

### What is the space complexity?

`O(n)` for the arrays; the walk needs only `cur`, `count` and `total`.

### Interesting observations

- This is the "walk and count" loop from the lesson, with one more line inside.
- Because the trains do not share vans, `k` walks cost the same as one walk over everything.
- The count is just the length of the plain chain walk: how many values a "print every node" loop would print.

### Common mistakes

- `int` total: overflow at 3 heavy vans.
- Counting arrows: every count is 1 too small.
- Not resetting between trains: every later train includes the earlier ones.
- Stopping on `nxt[cur] == 0`: the last van is lost from both numbers.

### Edge cases our tests check

Single-van trains, trains of `10^9`-gram vans whose sum passes `2^31`, one train using all 30000 vans, many short trains, spare vans pointing into trains, and trains listed in any order.

### Interview follow-ups

- "Print the heaviest train." Keep the best total while you loop over trains.
- "Trains may share their tail vans." Then the walks may repeat vans, and the total work is no longer `O(n)`; remembering the answer for each van helps.

**Reflection: a chain walk is a loop like any other. Ask what changes per node, what starts fresh per chain, and how big the result can grow.**
