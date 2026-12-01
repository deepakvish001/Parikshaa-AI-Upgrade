## Problem

**Given `n` block weights, repeatedly take the 2 heaviest, `x ≥ y`: if they are equal both are gone, else `x − y` goes back. Print the last weight (or 0) and the number of rounds.**

```
Input:
6
3 7 2 7 1 8

Output:
0 5
```

The 2 heaviest blocks are 8 and 7, so 1 goes back. Then 7 and 3 leave 4, then 4 and 2 leave 2, then 2 and 1 leave 1. Now the pile is 1 and 1. They are equal, so both are gone. That was the 5th round, and no block is left, so we print 0 and 5.

## Understand The Problem

Let's not jump to code. Let's first read the statement slowly and pull out every fact we need.

Break the statement into parts:

- **A round always uses the 2 heaviest blocks.** Not the first 2 in the input, and not the 2 lightest. After each round the "heaviest" can be a different block.
- **Equal weights: both are gone.** The pile shrinks by 2.
- **Different weights: 1 block goes back with weight `x − y`.** The pile shrinks by 1, and the new block can be anywhere in the order, heavy or light.
- **The rounds stop at 0 or 1 block.** Every round removes at least 1 block, so there are at most `n − 1` rounds.
- **We print 2 numbers:** the last weight, or 0 when the pile is empty, and the number of rounds.

The shape of the solution, before we know it:

```
read the weights -> keep them in a container that gives the largest fast -> pop 2, maybe push 1 -> print
```

> **Note:** A weight can be 10^12. A 32-bit `int` holds at most 2147483647, about 2 · 10^9, so every weight must be a 64-bit number: `long long` in C++, `long` (or `Long` in a collection) in Java. A difference `x − y` is never bigger than `x`, so it fits too. In JavaScript a `Number` is exact up to 2^53, about 9 · 10^15, so 10^12 is safe there.

### Questions about the input

- How many blocks? **From 1 to 10^5.**
- How heavy? **From 1 to 10^12.** It needs 64 bits.

### Questions about the output

- The weight: **from 0 to 10^12.** It is 0 only when no block is left.
- The rounds: **from 0 to `n − 1`.** With 1 block there are 0 rounds.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's solve a few small cases by hand, and watch what our hands do.

**Example 1:** `3 7 2 7 1 8` → `0 5`.

**Why this example?** The heaviest is not first in the input. There are 2 blocks of 7, and the 2nd 7 must be used in round 2 after the 1st one is crushed. Every new block (1, 4, 2, 1) lands in a different place in the order. And the game ends with a tie, so the weight printed is 0.

**Example 2:** `3000000000 1 2` → `2999999997 2`.

**Why this example?** The weights are past a 32-bit `int`. So is the difference between the heaviest and the lightest block. A comparator that subtracts 2 weights and casts the result to `int` gets the wrong sign here.

**Example 3:** `6 6 6 6 6` → `6 2`.

**Why this example?** Every round is a tie. 2 rounds remove 4 blocks, and 1 block of 6 is left over, so the weight printed is not 0 even though nothing was ever subtracted.

What did we do by hand in Example 1? Before each round we looked over the whole pile for the 2 heaviest blocks. For round 1 that was 8 and 7. Then a new block of weight 1 joined the pile, and for round 2 we looked again: 7 and 3. A block that just came back can be the heaviest one next time, or the lightest.

Observations:

- **Each round asks for the largest element 2 times.** And then it may add 1 new element.
- The order of the other blocks does not matter. We never need the 3rd heaviest, or a sorted list; we only need the top.
- A container that gives the largest element fast, and stays correct after inserts, is a **max-heap**. In C++ and Java it is called a priority queue.
- There are at most `n − 1` rounds, and each does at most 3 heap operations. So the heap does about 3n operations in total.

### Brute force

Let's first write something we are sure is correct. Keep the blocks in a plain list. Before each round, sort it, so the 2 heaviest are at the end.

```
while the list has 2 or more blocks:
    sort the list
    x = remove the last; y = remove the last
    rounds += 1
    if x != y: append x - y
print (the last block or 0), rounds
```

This is clearly correct: after the sort, the last 2 blocks are the 2 heaviest. But each sort costs O(n log n), and there are up to `n − 1` rounds. With `n = 10^5` that is about 10^5 · 10^5 · 17 = 1.7 · 10^11 steps. We ran exactly this in C++, with `std::sort` on a `vector<long long>`, on a test with 10^5 blocks. It did not finish in 30 seconds. The limit is 1 second. We keep the Python version to check the fast solution on small tests.

Now the tempting wrong turn. This chapter has a priority queue, so in Java we write `PriorityQueue<Long> pq = new PriorityQueue<>();`, add all weights, and loop: `x = pq.poll(); y = pq.poll();`. Run Example 1. The 1st `poll()` returns 1, not 8. The 2nd returns 2. So `x − y = 1 − 2 = −1`, and a block of weight −1 goes back on the pile. **But this gives the wrong answer!** Java's `PriorityQueue` is a **min-heap** by default: `poll()` gives the smallest element. Our code smashes the 2 lightest blocks every time, and the subtraction goes the wrong way. Run it to the end and it prints `−26 5`, a negative weight, which can never be right.

> **Note:** The defaults are opposite in the 2 main languages. C++ `priority_queue<T>` is a **max-heap**: `top()` is the largest. Java `PriorityQueue<T>` is a **min-heap**: `peek()` and `poll()` give the smallest. Python's `heapq` is a min-heap too. Before you use any heap, say out loud which end it gives you.

### Optimal

Keep all the blocks in a max-heap.

```
heap = all n weights (max-heap)
rounds = 0
while heap has 2 or more blocks:
    x = pop the top     # the heaviest
    y = pop the top     # the 2nd heaviest, so x >= y
    rounds += 1
    if x != y: push x - y
print (top of heap, or 0 if empty), rounds
```

Why is it correct? The heap always holds exactly the blocks in the pile. A max-heap's top is the largest element. So the 1st pop is the heaviest block, and the 2nd pop is the heaviest of the rest, which is the 2nd heaviest of the pile. That is exactly the pair the crusher takes, with `x ≥ y`. If they are equal, nothing goes back; else `x − y`, which is at least 1, goes back. Each round does what the statement says, so after the last round the heap holds the last block or nothing.

How fast is it? Building the heap from `n` weights is O(n). Each round is 2 pops and at most 1 push, each O(log n). There are at most `n − 1` rounds, so the total is O(n log n): about 3 · 10^5 · 17 steps for `n = 10^5`.

Could a sorted container do the same job? Yes. A C++ `multiset<long long>` or a Java `TreeMap` from weight to count keeps the blocks sorted, and its last element is the heaviest. Each round would erase the last element 2 times and insert 1, all O(log n). So it is also O(n log n). But it does more work than we need: it keeps the whole pile in order, while we only ever ask for the top. A heap keeps just enough order for that. It lives in 1 flat array, so it uses less memory and is faster in practice. When only the largest (or only the smallest) element matters, reach for the heap first.

Let's also check the claim "at most `n − 1` rounds" on the examples. Example 1 has 6 blocks and 5 rounds: 4 rounds that remove 1 block each, and 1 tie that removes 2. Example 3 has 5 blocks and only 2 rounds, because both are ties. Each round removes 1 or 2 blocks, so the number of rounds is between `n / 2` and `n − 1`. This also tells us the heap never grows: it only shrinks.

Now let's look closely at each language, because this chapter is about using the library well.

**C++: `priority_queue<long long>`.** Here the default is exactly what we want: a max-heap. The reference builds it straight from the vector, `priority_queue<long long> pq(w.begin(), w.end());`, which runs in O(n), faster than `n` pushes. Then each round reads and removes in 2 steps, because `pop()` returns `void`:

```
long long x = pq.top();   // read the heaviest
pq.pop();                 // then remove it
```

Calling `top()` on an empty heap is undefined behaviour. The loop condition `pq.size() >= 2` makes both pops safe. At the end, `pq.empty()` decides between printing `pq.top()` and printing 0. Note the type: `priority_queue<int>` would compile and read 10^12 wrongly, so the element type must be `long long`.

**Java: `PriorityQueue<Long>` with `Collections.reverseOrder()`.** To get a max-heap, the reference passes a comparator that reverses the natural order: `new PriorityQueue<>(Collections.reverseOrder())`. Now `poll()` removes and returns the heaviest block, and `peek()` reads it. On an empty queue both return `null`, and unboxing that `null` into a `long` throws `NullPointerException`. The loop condition `pq.size() >= 2` keeps us away from that, and the end uses `pq.isEmpty() ? 0 : pq.peek()`.

Many people write the max-heap comparator by hand as `(a, b) -> b - a`. With `Long` values that does not compile: `b - a` is a `long`, and a comparator must return an `int`. So they add a cast: `(a, b) -> (int) (b - a)`. Look at Example 2. The heap compares 3000000000 and 1. The difference is 2999999999. Cast to `int`, it keeps only the low 32 bits: `2999999999 − 4294967296 = −1294967297`. The sign has flipped. The heap now believes that 1 is "larger" than 3000000000 in its order, so the top is wrong. In Example 2 this program takes the wrong pairs and prints `−2999999999 2`. The fix is to compare, not subtract: `Collections.reverseOrder()`, or `(a, b) -> Long.compare(b, a)`.

> **Note:** The same trap exists with `int` weights near ±2 · 10^9: `(a, b) -> b - a` overflows there too. Our weights are positive, so for `int` values up to 2 · 10^9 the difference would still fit. The cast to `int` is what breaks here, because the weights go past 2^31. `Integer.compare` and `Long.compare` are always safe.

**Python: `heapq` with negated weights.** `heapq` only gives a min-heap. The usual trick is to store every weight as its negative. Then the smallest stored number is the heaviest block. The reference builds `h` with every weight negated, calls `heapify(h)` once in O(n), and turns each popped value back with a minus: `x = -heappop(h)`. It pushes `-(x - y)`. In the dry run you will see the heap holding negative numbers; that is why.

**C and JavaScript: a small binary max-heap.** Neither language has a priority queue. Both references keep the weights in an array laid out as a binary heap: the children of slot `c` are `2c + 1` and `2c + 2`, and every parent is at least as heavy as its children. They build it in O(n) by sifting down from the middle to the root. A push swaps the new weight up; a pop moves the last weight to the root and swaps it down. C uses `long long`; JavaScript uses a `Float64Array`, which holds every integer up to 2^53 exactly.

## Writing The Solution

If the plan is clear, the code is short. Sanity checks first:

- Is the heap a **max**-heap: the default in C++, `reverseOrder()` in Java, negated values in Python?
- Are the weights 64-bit: `long long`, `long` / `Long`?
- Does the comparator compare instead of subtract?
- Does the loop run only while 2 or more blocks are left, so both pops are safe?
- Is 0 printed when the heap ends empty?
- Is `x − y` pushed only when it is not 0?

[[code-tabs]]

The C++ and Java code have the same 3 parts: read, run the rounds, print. In C++ the reader takes the whole input with 1 `fread` and builds each weight in a `long long`; the heap is built from the vector in 1 step. In Java a `DataInputStream` reads bytes and builds each weight in a `long`, which is boxed into a `Long` when it goes into the queue. Both print 1 short line at the end, so output speed does not matter here; input speed does, with up to 10^5 weights.

## Testing / Reflection

Let's run the code on Example 1 and watch the heap. The Python heap stores negated weights, so the largest block shows as the most negative number.

[[visual:crusher-dry-run]]

Round 1 takes 8 and 7, and 8 − 7 = 1 goes back. Round 2 takes the other 7 and 3, and 4 goes back. Round 3 takes 4 and 2, and 2 goes back. Round 4 takes 2 and 1, and 1 goes back. Round 5 takes 1 and 1: they are equal, so nothing goes back, and the heap is empty. The output is 0 5.

**Time complexity:** O(n log n). Building the heap is O(n); each of at most `n − 1` rounds does 2 pops and at most 1 push, each O(log n).

**Space complexity:** O(n) for the heap.

Interesting observations:

- **Only the top matters.** We never sort the pile; the heap keeps just enough order to give the largest.
- **A heap stays right after inserts.** The block that comes back can be the next heaviest, and the heap finds it without a full sort.
- **Know your default.** C++ gives the largest, Java and Python give the smallest. Getting it wrong here does not crash; it quietly prints negative weights.
- **A comparator returns an `int`; a difference may not fit in one.** Compare with `Long.compare` or use `reverseOrder()`.

How we tested it:

- The brute force, which sorts before every round, checked every small test.
- Almost every test catches a Java min-heap, because it smashes the wrong pair.
- Tests with weights near 1 and near 3 · 10^9 catch the comparator `(int) (b - a)`.
- Tests with 10^5 blocks catch the sort before every round.
- Tests with pairs of equal weights, a single block, 2 equal blocks and 1 block much heavier than the rest cover the edges.

Common mistakes:

- `new PriorityQueue<>()` in Java for a max-heap problem.
- `(a, b) -> (int) (b - a)` as a max-heap comparator.
- `priority_queue<int>` in C++ with weights up to 10^12.
- Popping 2 times when only 1 block is left.
- Printing nothing, or printing the empty heap's top, when no block is left.
- Pushing back a 0 after a tie, which adds a fake round later.

Related problems in this chapter: `kth-largest-stream` (a heap that keeps the k largest values of a stream) and `task-priority-board` (a priority queue with a custom order).

Interview follow-ups:

- **What if a tie leaves 1 block of weight `x` instead of 0 blocks?** Push `x` back instead of nothing. The same heap does it.
- **What if each round takes the 2 lightest blocks and pushes their sum?** Now you need a min-heap: the plain Java `PriorityQueue`, or C++ with `greater<long long>`. The sum can grow large, so 64 bits matter even more.
- **Can the answer be found without simulating?** Not easily: which blocks meet depends on every earlier round. The heap simulation at O(n log n) is the clean way.
- **What if `n` is 10^6 or more?** The heap is still fine: about 6 · 10^7 steps. Build it from the array in 1 step instead of pushing 1 by 1, and read the input fast; with that many numbers the reading can take longer than the rounds.
- **What if we must also print the weight that goes back in each round?** Collect `x − y` in a string as you push it; the cost stays O(n log n) plus the output.

**Revision card:** smash the 2 heaviest until at most 1 block is left: use a max-heap. C++ `priority_queue<long long>` is a max-heap by default; read `top()` before `pop()`. Java needs `new PriorityQueue<Long>(Collections.reverseOrder())`; the default is a min-heap. Python: `heapq` with negated weights. Pop 2, push `x − y` if it is not 0, count rounds. O(n log n). Traps: Java's default min-heap, a comparator `(int) (b - a)` past 2^31, and sorting every round.

**Ask the heap only for its top, know which end your language gives by default, and compare weights instead of subtracting them.**
