## Problem

**Print every thali (every subset of the `n` dishes) in the order where, at each dish, all thalis that skip it come before all thalis that take it. Each line is the number of dishes and then their prices. Then print how many thalis cost at most `B`.**

```text
Input        Output
2 150        0
100 60       1 60
             1 100
             2 100 60
             3
```

Two dishes give four thalis. Skipping both gives the empty thali, the line `0`. Then comes `[60]` (skip dish 0, take dish 1), then `[100]` (take dish 0, skip dish 1), then both. The totals are 0, 60, 100 and 160, and three of them are at most 150.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Here the most useful question is: "is the empty choice a valid answer?" Many learners drop it without thinking. In this problem it is the very first line of the output, and it always counts.

Let's break the statement into its **key parts**:

- There are **`n` dishes**, numbered from `0`. Each has a **price**.
- A **thali is a subset**: each dish is in or out. There are **`2^n`** of them.
- The **order is fixed**: decide dish `0` first; at every dish, the **skip side comes before the take side**. This is important: a correct list in a different order is a wrong answer here.
- Each line prints the **count first**, then the prices **in index order** (not sorted).
- The **empty thali** is a real thali: it prints as `0` and its total `0` always fits.
- The last line is the **number of thalis with total at most `B`**: "at most" means `total <= B`, so a total equal to `B` counts.
- `listThalis` must be **recursive**, and it uses **one shared list** `cur` that it changes and repairs (backtracking).

Before any logic, let's write the shape of the function we will fill in:

```cpp
int listThalis(const vector<int>& prices, int i, vector<int>& cur, int total, int budget, string& lines) {
    // base case: i == n, cur is one thali: print it, return 1 if it fits
    // skip dish i, then take dish i (push, call, pop)
    // return the number of fitting thalis below this call
}
```

We don't know every line yet. But we know what goes in (the index `i` of the next dish to decide, the dishes taken so far, their total) and what comes out (lines added, and a count).

### Questions about the input

- Can `n` be 1? **Yes.** Then there are 2 thalis: empty and the one dish.
- How big is `n`? **At most 12.** So at most 4096 thalis.
- Can two prices be equal? **Yes.** They are still two different dishes.
- Can `B` be 0? **Yes.** Then only the empty thali fits.
- Can a price be 0? **No**, prices are 1 to 1000.
- Can the total overflow? **No.** The largest total is 12 × 1000 = 12000, far below 2^31.

> **Note:** Small questions like "can `B` be 0?" look silly, but they decide a test. With `B = 0` the answer is exactly 1, the empty thali, and a solution that forgot it prints 0.

### Questions about the output

- How many lines? **`2^n + 1`**: one per thali and the count.
- Is the order free? **No.** It is the skip-then-take order.
- Are the prices in a line sorted? **No.** They are in **index order**, the order of the input.
- How big is the output? At most 4097 lines of at most about 60 characters: under 250 KB.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
n = 1, price 5, B = 5
0
1 5
2
```

**Why this example?** It is the smallest case. One dish gives one decision with two answers: skip (the empty thali) or take. Both fit, because `5 <= 5`.

```text
n = 2, prices 100 60, B = 150
0              skip 0, skip 1
1 60           skip 0, take 1
1 100          take 0, skip 1
2 100 60       take 0, take 1
3
```

**Why this example?** It is the first sample. It shows that the **later** dish changes fastest: the first two lines both skip dish 0 and differ only at dish 1. It also has one thali over budget.

```text
n = 3, prices 40 70 30, B = 100
0              skip skip skip     total 0
1 30           skip skip take     total 30
1 70           skip take skip     total 70
2 70 30        skip take take     total 100   equal to B: counts
1 40           take skip skip     total 40
2 40 30        take skip take     total 70
2 40 70        take take skip     total 110
3 40 70 30     take take take     total 140
6
```

**Why this example?** It is the second sample. It has a total exactly equal to `B`, so it checks `<=` against `<`. It also shows the pattern of the order: read "skip" as 0 and "take" as 1, and the eight rows are 000, 001, 010, 011, 100, 101, 110, 111, the numbers 0 to 7 in binary, with dish 0 as the **leftmost** (highest) bit.

We will use the first sample (2 dishes) for the hand run and the dry run: it has every kind of step and stays small enough to keep in your head.

Some observations:

- Every thali is a list of **`n` yes/no decisions**, so there are `2 × 2 × ... × 2 = 2^n` thalis.
- The order is the order of **decisions**: dish 0 is decided once for the first half (skip) and once for the second half (take). Inside each half, dish 1 splits it again, and so on.
- So the list for dishes `i .. n − 1` is: the list for dishes `i + 1 .. n − 1` **without** dish `i`, followed by the same list **with** dish `i`. That is a recursion.
- The output itself has `2^n` lines. No method can be faster than writing them.

### Brute force

The binary pattern in the second example gives a loop with no recursion. Count `m` from `0` to `2^n − 1`. Read bit `n − 1 − i` of `m` as the decision for dish `i` (1 = take). Because dish 0 is the **highest** bit, counting up changes the last dish fastest, which is exactly our order.

Let's run it by hand on the first sample, from `m = 0`:

```text
m = 0 = 00   dish 0: bit 1 is 0, skip   dish 1: bit 0 is 0, skip   []          total 0    fits
m = 1 = 01   dish 0: skip               dish 1: take               [60]        total 60   fits
m = 2 = 10   dish 0: take               dish 1: skip               [100]       total 100  fits
m = 3 = 11   dish 0: take               dish 1: take               [100, 60]   total 160  over
count = 3
```

```python
for m in range(1 << n):
    chosen = [prices[i] for i in range(n) if (m >> (n - 1 - i)) & 1]
    print(len(chosen), *chosen)
    if sum(chosen) <= budget:
        count += 1
```

This is our `brute.py`. It is correct and fast enough: `2^n` masks, `n` bits each, `O(2^n · n)`. But the problem asks for recursion, and more important, the bitmask loop cannot grow into the next problems of this chapter (stop early, skip duplicates, prune). The recursion can. So let's build the same list the recursive way.

### Optimal

Let's use the **leap of faith** from the last chapter. We make one promise:

> `listThalis(i, cur, total)` prints, in the right order, every thali that starts with the dishes in `cur` and decides dishes `i` to `n − 1`, and returns how many of them fit the budget.

With that promise the function is short:

- **Base case:** `i == n`. Nothing is left to decide, so `cur` is one finished thali. Print `len(cur)` and the prices in `cur`. Return `1` if `total <= budget`, else `0`.
- **Recursive case:** first the **skip** side, `listThalis(i + 1, cur, total)`. Then the **take** side: push `prices[i]` onto `cur`, call `listThalis(i + 1, cur, total + prices[i])`, and **pop** it again. Return `skip + take`.

```python
def list_thalis(prices, i, cur, total, budget, lines):
    if i == len(prices):
        lines.append(" ".join([str(len(cur))] + [str(x) for x in cur]))
        return 1 if total <= budget else 0
    skip = list_thalis(prices, i + 1, cur, total, budget, lines)
    cur.append(prices[i])
    take = list_thalis(prices, i + 1, cur, total + prices[i], budget, lines)
    cur.pop()
    return skip + take
```

Why is the order right? By the promise, the skip call prints all thalis of the rest without dish `i`, in order. Only after it returns do we push dish `i` and print the thalis with it. So at dish `i`, every skip thali comes before every take thali, which is the rule of the statement.

Why is the count right? Every thali is a leaf of exactly one path. A leaf returns 1 or 0, and each node adds the counts of its two children. So the top call returns the number of leaves that fit.

Why may we trust the smaller calls? Look at how much is left to decide. A call at index `i` has `n − i` dishes left, and both of its calls have `n − i − 1` left. After `n − i` levels we reach `i == n`, the base case, which is surely right: one finished thali, printed once. If the promise holds for `i + 1`, the two lines above make it hold for `i`. That is induction, read from the top.

#### Checking the order on the second sample

Let's test the promise on the three dishes 40, 70 and 30. The call `f(1, [], 0)` is promised to print the four thalis of dishes 1 and 2 with nothing in front: `0`, `1 30`, `1 70`, `2 70 30`. The call `f(1, [40], 40)` is promised the same four, each with 40 in front: `1 40`, `2 40 30`, `2 40 70`, `3 40 70 30`. The top call simply prints the first block and then the second block. That is exactly the expected output, and the counts are 4 (totals 0, 30, 70, 100) plus 2 (totals 40, 70), so 6. We never had to follow a single call down to the leaves to believe it.

#### The recursion tree for the first sample

Each node is a call `f(i, cur, total)`. The left child skips dish `i`, the right child takes it.

```text
                         f(0, [], 0)
                  skip 100 /     \ take 100
                f(1, [], 0)       f(1, [100], 100)
          skip 60 /    \ take 60    skip 60 /    \ take 60
     f(2, [], 0)  f(2, [60], 60)  f(2, [100], 100)  f(2, [100, 60], 160)
     prints 0     prints 1 60     prints 1 100      prints 2 100 60
     returns 1    returns 1       returns 1         returns 0
```

The leaves, read **left to right**, are exactly the four lines of the output. The tree has 2 levels of decisions, 4 leaves and 7 calls in all. For `n` dishes it has `2^n` leaves and `2^(n+1) − 1` calls, and it is `n + 1` calls deep.

#### The stack frames, step by step

Here is the same run as the call stack sees it. Each line is one event; the indentation is the depth. Watch `cur`: it is **one** list, changed and repaired.

```text
f(0, cur=[], total=0)       skip dish 0: call f(1)
  f(1, cur=[], total=0)       skip dish 1: call f(2)
    f(2, cur=[], 0)             leaf: print "0", returns 1
  f(1)                        skip = 1; push 60, cur=[60]; call f(2)
    f(2, cur=[60], 60)          leaf: print "1 60", returns 1
  f(1)                        take = 1; pop, cur=[]; returns 1 + 1 = 2
f(0)                        skip = 2; push 100, cur=[100]; call f(1)
  f(1, cur=[100], total=100)  skip dish 1: call f(2)
    f(2, cur=[100], 100)        leaf: print "1 100", returns 1
  f(1)                        skip = 1; push 60, cur=[100, 60]; call f(2)
    f(2, cur=[100, 60], 160)    leaf: print "2 100 60", 160 > 150, returns 0
  f(1)                        take = 0; pop, cur=[100]; returns 1 + 0 = 1
f(0)                        take = 1; pop, cur=[]; returns 2 + 1 = 3
```

The last line prints `3`. At the deepest point there are 3 frames on the stack. Every push has exactly one pop on the way back, so when `f(0)` returns, `cur` is empty again, exactly as the caller gave it.

> **Note:** `total` is passed **by value** as an argument, so it repairs itself: the skip call and the take call each get their own number. `cur` is **shared** (by reference in C++, the same object in Java and Python), so we must repair it ourselves with the pop. That pop is what the word **backtracking** means.

#### A wrong turn worth seeing

The lesson of this chapter wrote the two calls the other way round: take first, then skip. That is a fine way to list subsets, and many people write it from memory:

```python
cur.append(prices[i])
take = list_thalis(prices, i + 1, cur, total + prices[i], budget, lines)
cur.pop()
skip = list_thalis(prices, i + 1, cur, total, budget, lines)
```

For the first sample it prints `2 100 60`, `1 100`, `1 60`, `0`: the same four thalis, the same count 3, but in the **reverse** order. The judge compares lines exactly, so this is a wrong answer. **Lesson: the order of the two recursive calls is the order of the output. Read the statement's order and put the call for the side that comes first on top.**

A second wrong turn is to forget the pop. The take call returns, but `prices[i]` is still inside `cur`. Back in the caller, the next thali is built on top of a list that already has an extra dish. In the first sample, after `[60]` the list stays `[60]`, so the next leaf prints `2 60 100` instead of `1 100`, and later lines get longer and longer. **Lesson: one push, one pop, in the same frame.**

A third wrong turn is to say "a thali with no dish is not a thali" and return early when `cur` is empty. Then the first line disappears and every count is one too small. With `B = 0` the program prints `0` instead of `1`.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is the base case `i == n` (all dishes decided), not `i == n − 1`? Yes.
- Does the base case print the **count first**, then the prices? Yes.
- Is the **skip** call before the **take** call? Yes.
- Is there exactly one pop for the one push, after the take call? Yes. In Java it is `cur.remove(cur.size() - 1)`, by index: `cur.remove(Integer.valueOf(x))` would remove the first equal value, which is wrong when two prices are equal.
- Does the take call pass `total + prices[i]` while `total` itself stays the same? Yes.
- Is the test `total <= budget`, so a total equal to `B` counts? Yes.
- Is the empty thali printed and counted? Yes: it is just the leftmost leaf.
- Is the output built in one string or list and printed once? Yes: 4097 separate prints are slow in some languages.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, prices 100 and 60 with budget 150. The frames show the take steps pushing a dish onto `cur`, the leaves printing a line and returning 1 or 0, and the counts adding back up to 3.

[[visual:thali-dry-run]]

### What is the time complexity?

The recursion tree has `2^(n+1) − 1` calls. An inner call does constant work besides its two children. A leaf builds a line of up to `n` numbers. So the time is `O(2^n · n)`. The time complexity cannot be much better, because the output itself has `2^n` lines with up to `n` numbers each. For `n = 12` that is 4096 leaves: tiny.

### What is the space complexity?

The call stack holds at most `n + 1` frames, and `cur` holds at most `n` prices, so the search itself uses `O(n)`. The collected output is `O(2^n · n)`, which we must produce anyway.

### Interesting observations

- The skip-then-take order is **counting in binary** with dish 0 as the highest bit. The bitmask loop and the recursion are the same list in two forms.
- The take-then-skip order of the lesson is the same list **reversed**: counting down from `2^n − 1` to 0.
- Half of all thalis have dish 0 and half do not. In general each dish is in exactly `2^(n−1)` thalis.
- Each line is built at a leaf, but the decisions are made at the inner nodes. The leaf only reads what the path left in `cur`.

### Common mistakes

- Take first, then skip: the right thalis in the reverse order.
- Dropping the empty thali: the first line is missing and every count is one too small.
- Forgetting the pop: the shared list keeps old dishes and lines grow.
- Using `<` instead of `<=`: a thali that costs exactly `B` is not counted.
- Sorting the prices of a line: the statement asks for index order.
- In Java, removing by value instead of by index when prices repeat.

### Edge cases our tests check

`n = 1` with the budget below, equal to and above the dish; `B = 0`; `B` equal to the full thali; `B` below the cheapest dish; equal prices (lines that look the same but are different thalis); falling prices (index order is not sorted order); a thali equal to `B`; and `n = 12`, the longest output, 4097 lines.

### Interview follow-ups

- "Only count the thalis that fit, no list." The same recursion without `cur`, or a meet-in-the-middle idea for large `n`, which you will see later in this chapter.
- "Print only the thalis that fit." Print at the leaf only when `total <= B`. If prices are positive you can also stop a branch as soon as `total > B`: that is **pruning**.
- "Print in the take-then-skip order." Swap the two calls.
- "Do it without recursion." Use the bitmask loop from the brute force.
- "Which thali is line number `k`?" Write `k − 1` in binary with `n` bits: bit by bit from the left, 0 means skip and 1 means take. No list is needed at all, so this works even for `n = 60`.

**Reflection links a new idea to an old one: in the last chapter a recursion with two calls drew a full binary tree; here each level of that tree is one dish, each path is one thali, and the order of the two calls decides the order of the leaves.**
