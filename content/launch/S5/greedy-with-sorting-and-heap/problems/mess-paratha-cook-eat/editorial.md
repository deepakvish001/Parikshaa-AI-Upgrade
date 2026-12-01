## Problem

**One tawa cooks the plates one at a time. Plate `i` needs `c[i]` minutes on the tawa, and then friend `i` eats for `e[i]` minutes, while the tawa already cooks the next plate. Choose the order of the plates so that the last friend finishes eating as early as possible, and print that minute.**

```text
Input      Output
1          14
4
2 3
4 10
3 1
1 6
```

Serve the friend who eats for 10 minutes first: his plate is ready at minute 4 and he is done at minute 14. Then the 6-minute eater (plate ready at 5, done at 11), the 3-minute eater (ready at 7, done at 10) and the 1-minute eater (ready at 10, done at 11). The last friend to finish is done at minute 14. The input order would end the evening at minute 16.

## Understand The Problem

Let's not jump to code. Problems with two numbers per item tempt us to sort by one of them at once, and the first number that comes to mind is often the wrong one. If we understand the problem with a system first, we make fewer mistakes later.

> **Note:** In an interview, ask: "what is shared, and what runs in parallel?" Here the tawa is shared: only one plate at a time. Eating is in parallel: any number of friends can eat at once. That one answer is the key to the whole problem.

Let's break the statement into its **key parts**:

- There is **one tawa**. Plates are cooked **one after another**, from minute 0, with **no breaks**.
- Plate `i` takes `c[i]` minutes. If it is the plate that comes off at minute `T`, then `T` is the **sum of the cooking times of all plates up to and including it**.
- Friend `i` starts eating at once and is **done at `T + e[i]`**.
- Eating happens **in parallel**: friends do not wait for each other, and the tawa does not wait for them.
- We choose the **order** of the plates.
- The answer is the **largest** finishing minute over all friends, and we want it as **small** as possible.
- `t` evenings, each on its own.

Before any logic, let's write the shape of the function we will fill in:

```python
def finish_time(cook, eat):
    # cook[i]: minutes plate i needs on the tawa
    # eat[i]:  minutes friend i needs to eat it
    # return:  the earliest minute at which every friend is done
    ...
```

We don't know the body yet. But we know it gets one evening and returns one number.

### Questions about the input

- How many friends? **1 to `10^5`** in an evening, `10^5` over the whole file.
- Are they sorted? **No.**
- Can two friends have the same eating time? **Yes.** The same cooking time? **Yes.**
- Can a time be 0? **No**, every time is at least 1.
- How big are the numbers? **Up to `10^9`** minutes each.

### Questions about the order

- Does the tawa ever stand idle? **No.** An idle minute only pushes every later plate later.
- Does the order change when the last plate comes off? **No.** The last plate always comes off at the **sum of all cooking times**, in every order.
- Then what does the order change? **Who is still eating at the end.** That is the only thing we control.

### Questions about the output

- One number per evening. It is at least `sum of c + (smallest e)`, because somebody's plate comes off last.
- It can be as large as `10^5 · 10^9 + 10^9`, about `10^14`. That does not fit in a 32-bit `int` (the largest is `2147483647`). **Use 64 bits.**
- Is there always an answer? **Yes**, every evening has at least one friend.

> **Note:** Questions are short but important; if one answer changes, the solution changes. If there were two tawas, the problem would become much harder: we would also have to split the plates between them.

Now we understand the input and the output. Let's move towards a solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
(5, 5)              ->  10
```

**Why this example?** It is the simplest evening: one friend. The plate comes off at 5 and he eats until 10. Our code must handle `n = 1` without any special case.

```text
(1, 1) (10, 10)     ->  20
```

**Why this example?** It is the smallest case where the obvious rule fails. "Cook the quick plate first" gives: plate 1 off at 1, done at 2; plate 2 off at 11, done at 21. The other order gives: plate 2 off at 10, done at 20; plate 1 off at 11, done at 12. So 20 is better than 21. The slow eater wanted his plate early.

```text
(10, 5) (1, 1)      ->  15
```

**Why this example?** Here the friend who finishes last is **not** the one whose plate came off last. The 5-minute eater gets his plate at 10 and is done at 15; the 1-minute eater gets his plate at 11 and is done at 12. A program that only looks at the last plate prints 12, which is wrong.

```text
(3, 5) (3, 5) (3, 5) ->  14
```

**Why this example?** All friends are the same, so every order gives the same answer: the last plate comes off at 9 and is eaten by 14. Ties must not confuse the code.

We will use the first sample, `(2, 3) (4, 10) (3, 1) (1, 6)`, for the hand runs. It has 4 friends, so it is small enough to keep in our head, but the input order, the "quick plate first" order and the best order all give different answers: 16, 20 and 14.

Some observations:

- The total cooking time `C = c[1] + ... + c[n]` is the same in every order. So the **last plate always comes off at minute `C`**.
- Whoever gets the last plate is done at `C + e` for his own `e`. So the answer is **at least `C + (the smallest e)`**: put the quickest eater last.
- Every friend also needs his own plate and meal: the answer is at least `c[i] + e[i]` for every `i`.
- A friend with a **long meal** is dangerous late in the order: his meal starts late and ends late. A friend with a **short meal** is harmless late in the order.
- The cooking times decide **when** plates come off, but every plate adds its minutes to every later plate no matter what. The eating times decide **who** finishes last.

### Brute force

Let's start from index 0, as on paper. With `n` friends there are `n!` orders. For each order, run the clock: add `c` for each plate, compute `clock + e`, and keep the largest. The smallest of these "largest" values over all orders is the answer.

```python
best = None
for order in permutations(plates):
    clock = 0
    last = 0
    for c, e in order:
        clock += c
        last = max(last, clock + e)
    if best is None or last < best:
        best = last
```

Let's run a few orders of the first sample by hand. The plates are `A = (2, 3)`, `B = (4, 10)`, `C = (3, 1)`, `D = (1, 6)`.

```text
order A B C D:  A off 2, done 5;  B off 6, done 16;  C off 9, done 10;  D off 10, done 16  -> 16
order D A C B:  D off 1, done 7;  A off 3, done 6;   C off 6, done 7;   B off 10, done 20  -> 20
order B D A C:  B off 4, done 14; D off 5, done 11;  A off 7, done 10;  C off 10, done 11  -> 14
```

The second order is "quick plate first", and it is the worst of the three, because the 10-minute eater gets his plate last. The third order serves the friends from the longest meal to the shortest, and it gives 14. Trying all 24 orders confirms that 14 is the best.

This is our `solutions/brute.py`. It is correct, but `n!` grows terribly fast: 10 friends give 3628800 orders, and 20 friends give about `2.4 · 10^18`. For `10^5` friends it is unthinkable.

Let's look at the **complexity boxes**:

- `O(n log n)`: sorting by some key. This would be great if we could find the right key.
- `O(n)`: one pass without sorting. Not likely: the order clearly matters, and the input is not in any order.
- `O(n! · n)`: what we have.

> **Note:** Don't decide yet which observation will help; look at all of them. The one about long meals being dangerous late in the order is the seed of the key.

### Optimal

Let's try the most natural greedy first.

**Wrong turn: "cook the quickest plate first".** It is how a ticket counter works, and it does minimise the **average waiting time for the plates**. Run it on `(1, 1) (10, 10)`: the quick plate goes first, and the evening ends at 21. **But this is a wrong answer!** The best is 20. Quick-first cares only about the tawa, but the tawa is not the problem: the last plate comes off at minute 11 in both orders. The problem is the friend who is still eating. The lesson for our toolbox: **before sorting by a number, ask which number decides the answer.**

So which key is right? We do not guess. We use the tool of this chapter: the **exchange argument on neighbours**. Take any order, and look at two friends `i` and `j` who are **next to each other**, `i` just before `j`. Say the plates before them end at minute `T`.

If `i` goes first:

```text
i off at T + c[i],          i done at T + c[i] + e[i]
j off at T + c[i] + c[j],   j done at T + c[i] + c[j] + e[j]
```

If `j` goes first:

```text
j off at T + c[j],          j done at T + c[j] + e[j]
i off at T + c[j] + c[i],   i done at T + c[i] + c[j] + e[i]
```

Everything before the pair is the same, and everything after the pair is the same too: the second plate of the pair always comes off at `T + c[i] + c[j]`. So only these two finishing times change.

Now suppose `e[i] ≥ e[j]`, and compare. With `i` first, the two finishing times are `T + c[i] + e[i]` and `T + c[i] + c[j] + e[j]`. Both are at most `T + c[i] + c[j] + e[i]`: the first because `c[j] ≥ 0`, and the second because `e[j] ≤ e[i]`. And `T + c[i] + c[j] + e[i]` is exactly a finishing time in the **other** order. So the later of the pair's two times with `i` first is **at most** the later of the two times with `j` first.

In words: **of two neighbours, the slower eater should go first.** Swapping such a pair never makes the evening longer.

**Recap**:

1. Any order can be turned into "sorted by eating time, largest first" by swapping neighbours that break this rule, like bubble sort.
2. Each such swap never makes the answer larger.
3. So the sorted order is at least as good as any order, including the best one. It **is** a best order.

Friends with equal eating times can be in any order among themselves: with `e[i] = e[j]` the argument works both ways, so swapping them changes nothing.

Let's write it as an equation. With the friends sorted by `e`, largest first, and `T_k` the minute the `k`-th plate comes off:

```text
T_k = c[1] + c[2] + ... + c[k]      (in the sorted order)
answer = max over k of (T_k + e[k])
```

Here is the pseudocode:

```text
sort friends by e, largest first
clock = 0, best = 0
for each friend (c, e) in this order:
    clock = clock + c
    best = max(best, clock + e)
return best
```

Let's run it by hand on the first sample, from index 0 of the sorted list. Sorted by eating time, largest first: `(4, 10) (1, 6) (2, 3) (3, 1)`.

```text
friend (4, 10):  clock 0 + 4 = 4     done 4 + 10 = 14    best 14
friend (1, 6):   clock 4 + 1 = 5     done 5 + 6 = 11     best 14
friend (2, 3):   clock 5 + 2 = 7     done 7 + 3 = 10     best 14
friend (3, 1):   clock 7 + 3 = 10    done 10 + 1 = 11    best 14
answer: 14
```

That is 14, the same as the brute force. Notice that the answer came from the **first** friend, not the last. The last plate came off at minute 10, which is `C`, and its friend was done at 11, but the friend with the long meal was still eating until 14.

Let's also run the evening `(10, 5) (1, 1)`. Sorted: `(10, 5) (1, 1)`.

```text
friend (10, 5):  clock 10    done 15    best 15
friend (1, 1):   clock 11    done 12    best 15
answer: 15
```

If we had printed only `clock + e` of the last friend, we would print 12. That is why we keep `best` as a running maximum.

And the evening `(1, 1) (10, 10)`. Sorted: `(10, 10) (1, 1)`.

```text
friend (10, 10): clock 10    done 20    best 20
friend (1, 1):   clock 11    done 12    best 20
answer: 20
```

**Remaining problem #1: the size of the numbers.** The clock is a sum of up to `10^5` cooking times of up to `10^9` minutes. Already 3 plates of `10^9` give `3 · 10^9`, past `2147483647`. The clock and the answer must be 64-bit: `long long` in C and C++, `long` in Java. Python's integers never overflow, and in JavaScript every value here stays below `2^53`, where a `Number` is exact.

**Remaining problem #2: sorting the right way round.** Largest eating time **first**. In C++ that is a comparator `eat[x] > eat[y]`; in Java `Long.compare(eat[y], eat[x])`; in Python `key=lambda i: -eat[i]`. Sorting by `e` ascending gives the worst order instead of the best.

**Remaining problem #3: keeping the two numbers of a friend together.** We sort friends, not two separate lists. The references sort an array of **indices** by `eat`, so `cook[i]` and `eat[i]` stay paired. The C reference sorts an array of structs instead.

## Writing The Solution

If the examples and the pseudocode are done, this part is easy. Some sanity checks before we write:

- Do we sort by **eating time**, not by cooking time? Yes.
- Is it **largest first**? Yes.
- Is the answer the **maximum** of all `clock + e`, not only the last one? Yes.
- Are `clock` and `best` **64-bit**? Yes.
- Does one friend work? Yes: the loop runs once and returns `c + e`.
- Do we reset `clock` and `best` for every evening? Yes: they live inside the function.

[[code-tabs]]

> **Note:** See how short the loop is: add, compare, keep the largest. The real work was the swap of two neighbours, which told us the key. That swap is the tool to reach for whenever the answer is an **order**.

> **Note:** If you are not sure a key is right, test it the cheap way. Write the `n!` brute force, generate a few thousand evenings with 1 to 7 friends, and compare. A wrong key like "quick plate first" fails within the first few cases, and the failing case is usually tiny and easy to understand.

## Testing / Reflection

Let's watch the code on the first sample. Each step adds a plate to the clock, then computes when that friend is done and keeps the latest finish.

[[visual:paratha-dry-run]]

### What is the time complexity?

Sorting `n` friends costs `O(n log n)`. The loop is `O(n)`, with `O(1)` work per friend. The time complexity is `O(n log n)` per evening, and `O(N log N)` over the file, with `N ≤ 10^5`. That is about 1.7 million comparisons in the worst case, far below any time limit, while the brute force would need `10^5!` orders.

### What is the space complexity?

We keep the two arrays and one array of indices: `O(n)`. The clock and the best value are two numbers. Nothing else grows with `n`.

### Interesting observations

- The **cooking** times never decide the order. They only shift the clocks. Every order has the same last plate at minute `C`; the eating times decide who finishes last.
- The answer is `max(T_k + e[k])`. In the sorted order, the friend who decides it can be **anywhere**: the first (sample 1), the last (equal meals), or in the middle.
- The exchange argument did not compare `i` and `j` with everyone else, only with each other. That is the strength of the neighbour swap: two friends at a time, and everything outside the pair stays fixed.
- "Quick plate first" is right for a **different** question: the smallest **sum** of the minutes at which plates come off. Different question, different key. This is why the key must come from a proof, not from habit.
- The same shape appears in other places: a printing press followed by binding by many workers, or exams that one teacher sets and many students write at the same time. A shared first step, then parallel second steps: sort by the second step, longest first.

### Common mistakes

- **Sorting by cooking time.** It feels natural, and it is wrong: `(1, 1) (10, 10)` gives 21 instead of 20. Our `trap` tests are full of such pairs.
- **Sorting by eating time, smallest first.** That is the worst order, not the best.
- **Printing only the last friend's finishing time.** `(10, 5) (1, 1)` gives 12 instead of 15.
- **An `int` clock.** Our boundary test has 3 plates of `10^9` minutes, so the clock reaches `3 · 10^9`.
- **Sorting `cook` and `eat` as two separate lists.** The pairs break, and the answer is for friends who do not exist.
- **Forgetting to reset between evenings.** A clock that starts at the last evening's value makes every later answer too large.

### Edge cases our tests check

One friend; two equal friends; the largest values with a clock past `2147483647`; a quick plate with a huge meal against a huge plate with a quick meal; pairs where quick-plate-first ends late; evenings where the last plate is not the one that ends the evening; equal eating times; the slow eater at the end of the input; equal plates with different meals; and `2000` small evenings in one file.

### Interview follow-ups

- "Print the order, not just the minute." Return the sorted indices; any order with the eating times non-increasing is a best order.
- "There are two tawas." Now the plates must also be split between the tawas, and the problem becomes much harder in general. A good answer is to say so, and to give a heuristic, such as the slowest eaters first, each to the tawa that is free first, with a brute force to compare on small cases.
- "Minimise the sum of the finishing times instead of the largest." Then the exchange argument gives a different key: it compares `c[i]` with `c[j]` only, so quick plates go first. Try the neighbour swap yourself and see.
- "A friend may arrive late, at minute `r[i]`." Release times break the simple swap, because the tawa may have to wait. This version is much harder, and it is fine to ask for limits before you design.
- "The first part is not one tawa but a queue at a counter, and the second part is a second counter." That is two machines in a row, the next step of this idea; see the problem about printing and packing T-shirts in this chapter.

**Reflection links a new idea to an old one: when the answer is an order, swap two neighbours and see what changes; here everything cancels except the eating times, so the slowest eater gets the first plate, the same exchange argument that gave the ratio key in the lesson.**
