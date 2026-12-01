## Problem

**Each round, take the two heaviest bags `x ≥ y`. If they are equal, both are gone; otherwise a bag of `x − y` goes back. Stop when fewer than two bags are left. Print the number of rounds and the last bag's weight (`0` if none). Write it as `millBags(w)`.**

```text
Input          Output
5              3 2
6 3 9 5 3
```

Round 1: 9 and 6, back 3. Round 2: 5 and 3, back 2. Round 3: 3 and 3, equal. The bag of 2 is left.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Here the useful questions are "is the new bag part of the next choice?" and "what do I print when nothing is left?". The first one decides the data structure.

Let's break the statement into its **key parts**:

- Every round uses the **two heaviest bags right now**, not the two heaviest of the original list.
- A round **removes two bags** and **adds at most one**.
- Equal bags: **nothing goes back**.
- We stop when **fewer than two** bags are left.
- We print **two numbers**: the rounds and the last weight (`0` if the shed is empty).

Before any logic, let's write the shape of the function we will fill in:

```cpp
pair<int, long long> millBags(const vector<long long>& w) {
    // returns {rounds, weight of the bag left, or 0}
}
```

We don't know the inside yet. But we know what it needs again and again: "give me the heaviest bag", "give me the next heaviest", "here is a new bag". That list of needs is the real hint.

### Questions about the input

- Can `n` be 1? **Yes.** Then there are 0 rounds and the bag stays: print `0 w`.
- Can weights repeat? **Yes.** Equal heaviest bags vanish together.
- How heavy is a bag? **Up to `10^6`.** A difference `x − y` is never bigger than `x`, so no value ever grows.
- How many bags? **Up to 100000.**
- Are the bags given in any order? **No**, and the order does not matter at all: only the weights decide the rounds.

### Questions about the rounds

- How many rounds at most? Each round removes at least one bag (two out, at most one in). So **at most `n − 1`** rounds.
- Does the new bag join the next choice? **Yes.** It goes back into the shed like any other bag.
- If several bags tie for heaviest, which two? **Any two.** Equal weights are interchangeable, so the result does not change.

### Questions about the output

- Can the shed end empty? **Yes**, when the last two bags are equal. Then the weight printed is `0`.
- Can the last bag be the original heaviest bag, untouched? **No** when `n ≥ 2`: the heaviest bag is used in round 1.

> **Note:** "The two heaviest **right now**" plus "a new bag goes back" is the signature of a **priority queue**. If the bags never changed, one sort would do. Because a new bag can be heavier than bags still waiting, the order has to be repaired after every round.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
4 9   ->   1 round, 9 - 4 = 5 left   ->   1 5
```

**Why this example?** It is the smallest case with a round. It shows the output shape: rounds first, weight second.

```text
10 1 1 1   ->   10,1 -> 9;  9,1 -> 8;  8,1 -> 7   ->   3 7
```

**Why this example?** The leftover is the heaviest bag in every round. It is picked again at once, so the "new bag" must be part of the very next choice.

```text
20 9 9 2 1   ->   20,9 -> 11;  11,9 -> 2;  2,2 -> gone   ->   3 1
```

**Why this example?** The leftover 11 is heavier than the bag of 9 still waiting. A plan that sorts once and puts leftovers at the back of the line would take 9 and 2 in round 2, and finish with a different answer.

We will use the first sample for the hand run: it has a leftover, a smaller leftover, and an equal pair at the end.

Some observations:

- The operations we need are exactly: **take the maximum**, **take the maximum again**, **insert a value**.
- A sorted array gives the maximum in `O(1)`, but inserting into the right place costs `O(n)`.
- A **max-heap** gives the maximum in `O(1)`, removes it in `O(log n)`, and inserts in `O(log n)`.
- There are at most `n − 1` rounds and each one needs two removals and at most one insertion.

### Which tool and why

The clue map says: "the smallest (or largest) so far, again and again" → **a heap**. Here we want the largest, so a **max-heap**. The second thing to know is how each language builds one, because mistake number 8 of this stage is "the wrong heap order": C++ `priority_queue` is a max-heap by default, Java's `PriorityQueue` is a min-heap by default, and Python's `heapq` is a min-heap (store `-weight`).

### Brute force

The most direct idea follows the story: before every round, sort the bags and take the last two.

```python
while len(w) >= 2:
    w.sort()
    x = w.pop()
    y = w.pop()
    rounds += 1
    if x != y:
        w.append(x - y)
```

It is correct. Each round costs a sort, `O(n log n)`, and there can be `n − 1` rounds, so the total is `O(n^2 log n)`. With 100000 bags that is around `10^11` basic steps: hopeless. We keep it as `brute.py` for small tests only. To feel the size: 100000 rounds, each sorting a list of up to 100000 numbers, is about `100000 · 100000 · 17` comparisons. Even at a billion simple steps per second that is many minutes, while the limit is one or two seconds. The cost is not in the idea "take the two heaviest" but in how we find them: the sort rebuilds an order that was almost right already.

A tempting middle way is to **sort once** and then treat the sorted list like a queue: take the two at the front, and put the leftover at the back. It is fast, but it is wrong. On `20 9 9 2 1` it gives `4 3` instead of `3 1`, because the leftover 11 should have been taken before the waiting 9.

### Optimal

Put all bags into a max-heap. Then:

```python
while len(heap) >= 2:
    x = pop_max(heap)
    y = pop_max(heap)
    rounds += 1
    if x != y:
        push(heap, x - y)
last = top(heap) if heap else 0
```

In Python `heapq` is a min-heap, so we store negative weights: the smallest stored number is the heaviest bag.

```python
heap = [-x for x in w]
heapq.heapify(heap)
x = -heapq.heappop(heap)
heapq.heappush(heap, -(x - y))
```

Let's run it by hand on the first sample, `6 3 9 5 3`. We show the heap as a sorted list for reading, heaviest first (the real heap keeps a tree order, but it always gives the same maximum):

```text
start      heap = 9 6 5 3 3
round 1    x = 9, y = 6, back 3       heap = 5 3 3 3
round 2    x = 5, y = 3, back 2       heap = 3 3 2
round 3    x = 3, y = 3, equal        heap = 2
stop: one bag left
answer: 3 rounds, last bag 2
```

The second sample, `5 5 5 5`, has two equal rounds:

```text
start      heap = 5 5 5 5
round 1    x = 5, y = 5, equal        heap = 5 5
round 2    x = 5, y = 5, equal        heap = (empty)
answer: 2 rounds, last bag 0
```

And the trap case `20 9 9 2 1`, where the leftover must jump the queue:

```text
start      heap = 20 9 9 2 1
round 1    x = 20, y = 9, back 11     heap = 11 9 2 1
round 2    x = 11, y = 9, back 2      heap = 2 2 1
round 3    x = 2, y = 2, equal        heap = 1
answer: 3 rounds, last bag 1
```

In round 2 the heap gave 11 at once, although 11 was inserted last. That is the whole point: the heap does not care when a bag arrived, only how heavy it is.

### How the heap does it

A binary heap is an array read as a tree: the children of index `i` are `2i + 1` and `2i + 2`. The rule is "every parent is at least as heavy as its children", so the heaviest bag is always at index 0. For the first sample, one valid heap is:

```text
index:  0  1  2  3  4
value:  9  6  5  3  3
           9
         /   \
        6     5
       / \
      3   3
```

- **Pop** takes `heap[0]`, moves the last element to index 0, and **sifts it down**: swap it with its heavier child while that child is heavier. At most one swap per level, so `O(log n)`.
- **Push** puts the new value at the end and **sifts it up**: swap it with its parent while the parent is lighter. Again `O(log n)`.

After popping 9 and 6 and pushing 3, the array might be `5 3 3 3`: not sorted in any useful sense beyond "5 is on top", and that is enough. The C and JavaScript references contain exactly these two loops.

> **Note:** The heap does **not** keep the bags fully sorted. It only guarantees that the top is the largest. That is all this problem needs, and it is why a heap is cheaper than a sorted array: it does less work.

A wrong turn worth seeing: in C++ someone writes `priority_queue<long long, vector<long long>, greater<long long>>` because "that is how I made a heap last time". That is a **min-heap**. On `6 3 9 5 3` it takes 3 and 3 first (equal, gone), then 5 and 6 (back 1), then 1 and 9 (back 8): `3 8` instead of `3 2`. **Lesson: before you write a heap, say out loud "I need the largest" or "I need the smallest", and check what your language gives by default.**

A second wrong turn is the "sort once, then a queue" plan above. It passes both samples here, which makes it dangerous. **Lesson: a sorted order is only good while no new item arrives; once leftovers come back, the order must be maintained, and that is a heap's job.**

A third wrong turn: "push back the difference always, even when it is 0, to keep the code short". On `5 5 5 5` the shed then holds bags of 0 after each round. Round 2 takes 5 and 5 and pushes another 0; round 3 takes the two bags of 0 and pushes 0 again; the loop ends with one bag of 0 and 3 rounds instead of 2. **Lesson: when a rule says "nothing goes back", the code must not push anything, not even a zero.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is the heap a **max**-heap in my language? C++ default yes; Java `Collections.reverseOrder()`; Python negatives.
- Do we stop at **fewer than two** bags? Yes, `while size >= 2`.
- Do we skip the push when `x == y`? Yes.
- Is the answer for an empty heap `0`? Yes.
- Is `n = 1` handled? Yes: the loop never runs, `rounds = 0`, the bag is printed.

[[code-tabs]]

The C version has no built-in heap, so it carries a small array heap with `push` (sift up) and `pop` (sift down). JavaScript also has no built-in priority queue, so it uses the same hand-made heap. Both are about 25 lines, and both are worth writing once by hand.

A few language notes:

- **C++:** `priority_queue<long long> heap(w.begin(), w.end());` builds a max-heap from the whole vector in `O(n)`. `top()` reads, `pop()` removes and returns nothing, so read first, then pop.
- **Java:** `new PriorityQueue<>(Collections.reverseOrder())` is a max-heap. `poll()` removes and returns the top, `peek()` only reads. A `PriorityQueue<Long>` boxes every number; for 100000 bags that is fine.
- **Python:** `heapq.heapify` turns the list of negatives into a heap in place in `O(n)`. Remember to negate on the way in **and** on the way out; forgetting one sign gives nonsense weights.
- **Output:** two numbers on one line, separated by one space.


## Testing / Reflection

Let's watch the code on the first sample, step by step: each round picks the two heaviest bags and either puts the difference back or drops both.

[[visual:chakki-bags-dry-run]]

### What is the time complexity?

Building the heap costs `O(n)` (or `O(n log n)` with one push per bag). Each round does two pops and at most one push, each `O(log n)`, and there are at most `n − 1` rounds. So the time complexity is `O(n log n)`. With `n = 100000` that is a few million heap steps: well inside the limits in every language. To be concrete: `log2(100000)` is about 17, so each pop or push makes at most about 17 swaps. Three operations per round, 99999 rounds, gives roughly 5 million swaps in the worst case. Python with `heapq` (written in C) does that in well under a second.

### What is the space complexity?

The heap holds at most `n` bags: `O(n)`.

### Interesting observations

- The number of bags goes down by 1 (unequal pair) or by 2 (equal pair) per round. So `rounds = (n − left) − equal_rounds`, where `left` is 0 or 1. You can check your output with this identity.
- The weights never grow: `x − y < x`. So the heap never needs a bigger type than the input. (If the rule were `x + y`, the sum could grow and need 64 bits.)
- When all weights are equal, the answer is `n / 2` rounds and the last weight is `w` if `n` is odd, `0` if `n` is even.
- The most rounds, `n − 1`, happen when no round is ever an equal pair, for example `1 2 4 8 16 32`: 32 and 16 leave 16, then 16 and 8 leave 8, and so on down to 2 and 1, which leave 1. Five rounds for six bags, and the last bag is 1.
- The last weight has the same parity as the total weight, because each round changes the total by `2y`, an even number. A quick sanity check: `6 + 3 + 9 + 5 + 3 = 26` is even, and the last bag is 2.

### Common mistakes

- A min-heap by accident (C++ `greater<>`, Java default `PriorityQueue`, Python `heapq` without negatives).
- Sorting once and never repairing the order.
- Pushing back `0` on equal bags. Then the shed always ends with a bag of `0`, the round count goes up, and the loop may even run on bags of weight 0.
- Printing nothing (or crashing on `heap.top()`) when the heap is empty at the end.

### A quick stress test

Run `brute.py` and your heap solution on a few thousand random lists of 1 to 15 bags with weights 1 to 10. Small weights matter: they make many equal pairs and many leftovers equal to waiting bags, which is where the order mistakes show. Also run the two identities from the observations (the round count and the parity of the last bag) on large random inputs, where the brute force is too slow to compare.

### Edge cases our tests check

One bag; two bags; two equal heaviest bags of `10^6`; three equal bags (one left); a leftover that stays the heaviest every round; leftovers that are lighter than every waiting bag; powers of two; the `20 9 9 2 1` trap for "sort once"; 100000 random bags; 100000 bags with only 3 distinct weights (many equal rounds); and one very heavy bag among light ones.

### Interview follow-ups

- "Print the weight left after every round." Same loop, print `top` (or `0`) each time; the output gets long, the algorithm does not change.
- "Each round takes the heaviest and the **lightest** bag." Then you need both ends: two heaps with lazy deletion, or a balanced tree / multiset.
- "Split the bags into two groups so that the difference of the sums is as small as possible." That is a different, much harder question (a subset-sum DP); this greedy simulation does not answer it, even though it sounds similar.
- "Make it work for `10^7` bags with small weights (at most 1000)." Use counting: an array `cnt[w]` and a pointer walking down from the largest weight, instead of a heap.
- "Return the order in which the bags were milled." Store `(weight, id)` pairs in the heap, and give each leftover a new id; the heap compares weights first.

**Reflection: a sort answers "what is the order now"; a heap answers "what is the largest now" again and again while items keep arriving. When the statement keeps changing the set and keeps asking for the extreme, reach for the heap, and check its direction before anything else.**
