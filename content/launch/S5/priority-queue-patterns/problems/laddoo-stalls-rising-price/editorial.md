## Problem

**Stall `i` sells laddoos for `a[i]`, `a[i] + d[i]`, `a[i] + 2·d[i]`, and so on. Buy exactly `k` laddoos from any stalls. Print the smallest total price.**

```text
Input                 Output
3 5                   64
10 12 30
5 1 0
```

Stall 1 sells at `10, 15, 20, ...`, stall 2 at `12, 13, 14, 15, ...`, stall 3 always at `30`. The five cheapest laddoos are `10, 12, 13, 14, 15`, and they add up to 64.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, when a problem says "buy", "pick" or "choose" many times, ask whether one choice changes the cost of the others. Here a purchase changes the price **only at its own stall**. That one fact is what makes a simple greedy correct.

Let's break the statement into its **key parts**:

- Each stall has a **price list** that never goes down: `a[i], a[i] + d[i], a[i] + 2·d[i], ...`, because `d[i] ≥ 0`.
- Buying at a stall uses up **the first unused price** of its list.
- We buy **exactly `k`** laddoos, from any mix of stalls.
- We want the **smallest total**. Only the total is printed, not the plan.
- Prices go up to `10^9`, and `k` up to `100000`. The total can reach about `5.1 · 10^15`.

Before any logic, let's write the shape of the function we will fill in:

```cpp
long long minCost(const vector<long long>& a, const vector<long long>& d, int k);  // smallest total
```

We do not know the method yet, but we know what goes in and what comes out.

### Questions about the input

- Can `d[i]` be 0? **Yes.** Then the stall has one fixed price.
- Can two stalls have the same price at some moment? **Yes.** Either one may be used; the total does not change.
- Can `k` be larger than `n`? **Yes.** Then some stall must sell more than one laddoo.
- Does a stall ever run out? **No.** Each has more laddoos than anyone needs.

### Questions about the output

- Is the answer one number? **Yes**, the total in paise.
- Can it be 0? **No.** Every price is at least 1, and `k ≥ 1`.
- Does it fit in 32 bits? **No.** One stall with `a = 10^9`, `d = 10^6` and `k = 100000` gives `5099950000000000`.

### Questions about the speed

- How many buys? **`k`**, up to `100000`.
- How many stalls to look at for each buy, if we scan? **`n`**, up to `30000`. That is `3 · 10^9` steps in total: too slow.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
n = 3, k = 5, a = 10 12 30, d = 5 1 0   ->  64
```

**Why this example?** It is the first sample. The cheapest stall at the start, stall 1, rises fast, so after one laddoo the slower stall 2 is better. At the end both stalls ask 15, a tie that does not matter. And stall 3 is never used.

```text
n = 3, k = 6, a = 1 50 60, d = 100 0 0   ->  251
```

**Why this example?** Stall 1 has a laddoo for 1 paisa, but then it asks 101. The best plan buys one laddoo there and five at stall 2 for 50 each: `1 + 5 · 50 = 251`. Somebody who buys everything at "the cheapest stall" pays `1 + 101 + 201 + 301 + 401 + 501 = 1506`.

```text
n = 1, k = 3, a = 1, d = 1   ->  6
```

**Why this example?** With one stall there is no choice at all: `1 + 2 + 3 = 6`. It checks that the price really rises after every sale, and that a stall can be used again and again.

Some observations:

- The total is the sum of the prices of the laddoos we buy. Nothing else is paid.
- Write all prices of all stalls in one big list. A plan with `k` laddoos takes a **first part** of each stall's list. Its total is the sum of the prices it takes.
- Every stall's list never goes down, because `d[i] ≥ 0`. So the `k` smallest numbers of the big list can always be taken as first parts of the stall lists.
- So the answer is simply **the sum of the `k` smallest prices in the big list**. No plan can do better, because no `k` prices can add up to less than the `k` smallest.

That last point is the heart of the problem. Let's say it once more in the shop's words: **each laddoo, on its own, should be the cheapest laddoo still on offer**.

### Brute force

The most direct idea: buy one laddoo at a time. Each time, look at every stall's current price, buy the cheapest, and raise that stall's price.

```python
total = 0
for _ in range(k):
    best = min(range(n), key=lambda i: price[i])
    total += price[best]
    price[best] += d[best]
print(total)
```

Let's run it on the first sample. Prices start `10 12 30`. Buy 10 at stall 1, prices `15 12 30`. Buy 12, prices `15 13 30`. Buy 13, prices `15 14 30`. Buy 14, prices `15 15 30`. Buy 15. The total is `10 + 12 + 13 + 14 + 15 = 64`. Correct.

It is correct, but each buy scans all `n` stalls. With `n = 30000` and `k = 100000`, that is `3 · 10^9` comparisons. Too slow.

### Optimal

The scan asks one question again and again: **which stall is cheapest right now?** After each buy, only one stall changes. That is exactly what a **min-heap** is for.

Keep every stall in a min-heap of pairs `(current price, stall)`. Then `k` times:

1. Pop the top: the cheapest laddoo on offer, at price `price`, at stall `i`.
2. Add `price` to the total.
3. Push stall `i` back with its new price `price + d[i]`.

```python
def min_cost(a, d, k):
    heap = [(a[i], i) for i in range(len(a))]
    heapq.heapify(heap)
    total = 0
    for step in range(k):
        price, i = heapq.heappop(heap)
        total += price
        heapq.heappush(heap, (price + d[i], i))
    return total
```

Look at it from the lesson's side: each stall is a **sorted list** of prices, and we want the `k` smallest items of `n` sorted lists. That is a **k-way merge**. The heap holds one "current item" from each list, and after we take an item, the next item of the same list takes its place. Here the next item is not read from an array; it is computed, `price + d[i]`.

Let's run it by hand on the first sample, from index 0. Stalls are numbered from 1 in the story and from 0 in the code:

```text
step  heap before (price, stall)   pop       total  push back
0     (10,0) (12,1) (30,2)         (10,0)    10     (15,0)
1     (12,1) (15,0) (30,2)         (12,1)    22     (13,1)
2     (13,1) (15,0) (30,2)         (13,1)    35     (14,1)
3     (14,1) (15,0) (30,2)         (14,1)    49     (15,1)
4     (15,0) (15,1) (30,2)         (15,0)    64     (20,0)
```

At step 4, stalls 0 and 1 both ask 15. The pair order picks stall 0, but stall 1 would give the same total. The answer is 64.

Now the second example, `a = 1 50 60`, `d = 100 0 0`, `k = 6`. Step 0 buys at 1, and stall 0 goes back at 101. From then on, stall 1 at 50 is on top every time, and since its `d` is 0 it goes back at 50. Five more buys at 50 give `1 + 250 = 251`.

> **Note:** "Pop, use, push back the next one" is the shape of every k-way merge. The only thing that changes from problem to problem is **how the next item is found**: the next index of an array, the next node of a list, or, as here, a formula.

### Why the greedy is safe

Greedy ideas need a reason. Here is ours in three lines:

1. Any plan buys a first part of each stall's list, and pays the sum of those prices.
2. The `k` laddoos it buys are `k` numbers from the big list of all prices, so their sum is **at least** the sum of the `k` smallest numbers of that list.
3. The heap buys exactly the `k` smallest numbers: each pop is the smallest price not yet taken, because every list's next price sits in the heap and each list never goes down.

So the heap's total is the smallest possible. The rule "lists never go down" matters: if some stall could get cheaper later, taking the cheapest now might block a better buy, and the greedy would need more thought.

### The big list, drawn

It helps to see the "big list" once. For the first sample, write each stall's prices in a row:

```text
stall 1:  10  15  20  25  30  ...
stall 2:  12  13  14  15  16  ...
stall 3:  30  30  30  30  30  ...
```

The five smallest numbers in this table are `10, 12, 13, 14, 15` (one of the two 15s). Each row is sorted, so the five we take always form a **left part** of each row: one number from row 1, four from row 2, none from row 3. A left part of a row is exactly "buy that many laddoos at that stall", so these five numbers are a real plan.

Now look at what the heap holds at any moment: the **first number not yet taken** in each row. The smallest number left in the whole table must be one of these, because every row is sorted, so a number further right is never smaller. That is why one pop always finds the smallest remaining price, without looking at the rest of the table.

### Wrong turns

A first wrong turn is "find the cheapest stall, buy everything there". It sees `a = 1` in the second example and buys six laddoos at stall 1, paying 1506 instead of 251. **Lesson: the best choice for the first item is not the best choice for all items. Re-check the best option after every change.**

A second wrong turn is pushing the stall back with the **old** price. The heap then keeps offering the same cheap laddoo forever. On the first sample it buys five laddoos at 10 and prints 50, a total that no real plan can reach. **Lesson: after you use an item, push the next one, not the same one.**

A third wrong turn is an `int` total. In the second sample the total is `2599950000000000`. An `int` wraps round long before that. **Lesson: multiply the largest price by the largest count before you choose a type.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does the heap start with **every** stall at `a[i]`? Yes.
- Is it a **min**-heap by price? Yes: the top is the cheapest laddoo.
- Does the loop run exactly `k` times? Yes, one laddoo per step.
- Is the stall pushed back with `price + d[i]`? Yes.
- Is the total a 64-bit number? Yes.

A few notes on the languages:

- **C++**: `priority_queue` is a max-heap by default; pass `greater<pair<long long, int>>` to make it a min-heap.
- **Java**: `PriorityQueue` is already a min-heap. Write the comparator with `Long.compare`, never `(int)(x[0] - y[0])`.
- **Python**: `heapq` is a min-heap; `heapify` builds it from the list of pairs in `O(n)`.
- **C**: no library heap. We keep two arrays, build the heap with `sift_down` from the middle, and for each buy we change the top's price in place and sift it down again. That is one `O(log n)` step instead of a pop and a push.
- **JavaScript**: prices stay below `2^53`, so they are plain numbers. The total could, in a worse version of this problem, pass `2^53`, so we keep it as a `BigInt` to be safe.

[[code-tabs]]

The C and JavaScript versions show a small trick: instead of popping the top and pushing it again, change the top in place and sift it down once. It does the same job with half the work.

## Testing / Reflection

Let's watch the code on the first sample, step by step: each step buys the cheapest laddoo on offer and puts that stall back with its higher price.

[[visual:laddoo-buy-dry-run]]

### What is the time complexity?

Building the heap costs `O(n)`. Each of the `k` steps does one pop and one push on a heap of `n` items, `O(log n)` each. So the time complexity is **O(n + k log n)**.

| method | per laddoo | total for `n = 30000`, `k = 100000` |
|---|---|---|
| scan every stall | `O(n)` | about `3 · 10^9` steps |
| min-heap of stalls | `O(log n)` | about `100000 · 15 · 2 = 3 · 10^6` steps |

### What is the space complexity?

The heap holds one pair per stall: **O(n)**.

### Interesting observations

- The heap never grows or shrinks: every pop is followed by one push. Its size is always `n`.
- A stall with `d[i] = 0` behaves like an endless supply at one price. If it is the cheapest stall, every remaining laddoo is bought there.
- If all `d[i]` are 0, the answer is `k · min(a)`. If `k = 1`, the answer is `min(a)`. Both are good quick checks.
- The order of buying does not change the total. The greedy order is just one convenient way to find the `k` cheapest prices.
- The same idea answers "what is the price of the `k`-th laddoo?": it is the last price popped. That is the k-th smallest element of `n` sorted lists, from the lesson.
- Stalls that are never touched stay in the heap and cost nothing. A stall at the bottom of the heap may sit there all day.

### How to test your own code

Before you submit, try these small cases by hand:

- `3 5`, `10 12 30`, `5 1 0`: must print `64`.
- `3 6`, `1 50 60`, `100 0 0`: must print `251`. "Cheapest stall only" prints 1506.
- `1 3`, `1`, `1`: must print `6`. Forgetting `+ d[i]` prints 3.
- `2 5`, `10 10`, `0 0`: must print `50`.
- `1 100000`, `1000000000`, `1000000`: must print `5099950000000000`.

Then compare with the brute force on a few hundred random tests with small prices (1 to 20) and small rises (0 to 5). Small numbers make many equal prices, which checks that ties are handled without trouble.

### Common mistakes

- Buying all laddoos at the stall with the smallest `a[i]`.
- Pushing the stall back with the old price, or not pushing it back at all.
- Using a max-heap by mistake (C++'s default `priority_queue`), which buys the **dearest** laddoo each time.
- Keeping the total in an `int`.
- In Java, comparing with a subtraction cast to `int`.
- Forgetting to put every stall into the heap at the start. A stall that is not in the heap can never be bought from, even when it is the cheapest.

### Edge cases our tests check

One stall; one laddoo; every stall flat (`d = 0`); every stall the same; a stall that is cheapest at first but rises steeply; ties between stalls; `k` much larger than `n`; and the largest total, about `5.1 · 10^15`, with one stall and the largest `a`, `d` and `k`.

### Interview follow-ups

- "Each stall has only `c[i]` laddoos." Push the stall back only if it still has stock. The greedy stays correct.
- "Neha wants to spend at most `B` paise. How many laddoos can she buy?" Keep popping the cheapest while the total stays within `B`; the count is the answer, because the cheapest laddoos give the most laddoos for the money.
- "`k` is `10^12`." Now even `k log n` is too slow. Binary search on the price `p` of the last laddoo: for each `p`, count how many laddoos cost at most `p` at each stall with a formula, and add them up. That is `O(n log V)`.
- "Prices **fall** after each sale (a clearance)." Lists then go down, and "take the cheapest now" is no longer safe: waiting may be better. Each stall's best plan becomes "buy many or none", and the problem changes completely. Say why the greedy breaks: the lists are no longer sorted.
- "Print the plan, how many at each stall." Count the pops per stall while you buy.

**Reflection: when every choice only changes its own source, and each source only gets worse, the best plan is "take the best item on offer, then put that source back with its next item". A min-heap answers "best on offer" in `O(log n)`.**
