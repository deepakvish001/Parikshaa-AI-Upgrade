## Problem

**Tanks `1..n` form a tree of pipes given by a parent list, and a bigger number means a lower tank. Water flows from a tank to a child only if the child is lower. The reach of a tank is how many tanks get water when it is poured into that tank. Print the largest reach and the sum of all reaches. The tree can be `10^5` tanks deep.**

```text
Input          Output
5              4 10
2 0 2 3 3
```

Tank 2 is the main tank. It feeds tank 1 (uphill, no flow) and tank 3 (downhill). Tank 3 feeds tanks 4 and 5, both downhill. So the reaches are 1, 4, 3, 1 and 1: the largest is 4 and the sum is 10.

## Understand The Problem

Let's not jump to code. This is a revision problem, so it mixes two ideas from the module: the leap of faith (a value of a node from the values of its children) and the practical side of recursion, **how deep** it may go before the stack runs out. The statement warns about the depth; it does not tell us what to do about it.

> **Note:** When a statement says "the tree can be a single chain of `10^5` nodes", it is telling you about the **stack**, not only about the time. Before you write a recursive function, decide how each language you use will survive `10^5` nested calls.

Let's break the statement into its **key parts**:

- There are `n` **tanks**. The number is also the height order: tank 1 is the highest, tank `n` the lowest.
- The pipes form a **tree**. Each tank except the main tank has one **parent** `p_v`. Pipes go from parent to child.
- Water flows from `v` to a child `c` **only if `c > v`** (the child is lower). It never flows up to a parent.
- The **reach** of `v` counts `v` itself and every tank the water gets to.
- We print the **largest** reach and the **sum** of all reaches.

Before any logic, let's write the shape of the function we will fill in:

```cpp
pair<long long, long long> waterReach(const vector<int>& parent) {
    // return {largest reach, sum of all reaches}
}
```

We don't know the body yet. But we know the input (a parent list), the output (two numbers) and their types.

### Questions about the input

- Is the main tank always tank 1? **No.** Any tank can be the main tank; it is the one with `p_v = 0`.
- Is a parent always a smaller number than its child? **No.** That is the whole point: a pipe can go uphill.
- Can a tank have many children? **Yes**, up to `n - 1` (a star).
- How deep can the tree be? **`10^5`**, when it is one long chain.

### Questions about the numbers

- How big is one reach? At most `n = 10^5`.
- How big is the sum? On a downhill chain `1 → 2 → ... → n`, the reaches are `n, n - 1, ..., 1`, and the sum is `n (n + 1) / 2 = 5000050000`. That passes `2^31 - 1`, so the sum needs 64 bits.
- Can the sum be small? **Yes.** If every pipe goes uphill, each reach is 1 and the sum is `n`.

### Questions about the output

- Two numbers on one line? **Yes**: the largest reach, then the sum.

> **Note:** The rule `c > v` compares the **numbers** of the tanks, because the numbers are the height order. There is no separate height to read. A pipe from tank 7 to tank 3 goes uphill, even if tank 3 is far from tank 7 in the input.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at three examples first.

```text
n = 3, parents 0 1 2   (chain 1 -> 2 -> 3)   ->  3 6
```

**Why this example?** Every pipe goes downhill. Tank 1 reaches all 3 tanks, tank 2 reaches 2, tank 3 reaches 1. The sum `3 + 2 + 1 = 6` is the triangle number, and with `10^5` tanks it becomes `5000050000`.

```text
n = 4, parents 2 3 4 0   (chain 4 -> 3 -> 2 -> 1)   ->  1 4
```

**Why this example?** Every pipe goes uphill. Each tank reaches only itself. A solution that counts whole subtrees (as if the pumps were on) prints `4 10` here.

```text
n = 4, parents 3 0 2 1   (chain 2 -> 3 -> 1 -> 4)   ->  2 6
```

**Why this example?** It mixes both. Tank 2 reaches tank 3, but the pipe from 3 to 1 goes uphill, so tank 2's water stops at 3. Tank 1 is cut off from tank 2's water, and yet tank 1 has its own reach of 2, because its pipe to tank 4 goes downhill. So we must compute a reach for **every** tank, including tanks below an uphill pipe.

Some observations:

- **Observation 1:** water poured into `v` reaches `v`, and then, through each downhill pipe `v → c`, exactly the tanks that water poured into `c` would reach. Those sets do not overlap, because they lie in different subtrees.
- **Observation 2:** so `reach(v) = 1 + the sum of reach(c) over the children c with c > v`.
- **Observation 3:** every tank's reach depends only on its children's reaches. If children are finished before their parents, each reach is computed once.
- **Observation 4:** in the worst case the tree is a chain, so "children before parents" means going `10^5` levels down before anything is finished.

### Brute force

For every tank, walk downhill with a stack and count the tanks reached:

```python
for s in range(1, n + 1):
    count = 0
    stack = [s]
    while stack:
        v = stack.pop()
        count += 1
        for c in children[v]:
            if c > v:
                stack.append(c)
```

This is correct and has no recursion at all. But each walk costs the reach it finds, and the total work is the **sum of the reaches**. On the downhill chain that is `5 · 10^9` steps. **Lesson: when one walk per node repeats work that the children already did, the cure is to remember the children's answers.**

### Optimal

Observation 2 is a recursive definition. The leap of faith turns it into code:

```cpp
long long reachOf(int v) {
    long long r = 1;
    for each child c of v:
        long long sub = reachOf(c);   // every tank needs its own reach
        if (c > v) r += sub;          // only downhill pipes carry water
    reach[v] = r;
    return r;
}
```

**Promise:** `reachOf(v)` returns the reach of `v` and stores the reach of every tank in `v`'s subtree. For a tank with no children it returns 1. For any other tank, trust the calls on the children: each stores its whole subtree and returns the child's reach; we add the reaches of the downhill children only (Observation 1). Note that we **call** `reachOf` on uphill children too: their own reaches are needed for the sum, even though they do not add to `v`.

Calling `reachOf(root)` visits every tank once, so the time is `O(n)`. Then one loop gives the largest reach and the sum.

That is the whole algorithm. The rest of this problem is about the stack.

#### How deep does it go, and what does each language do?

On a chain of `10^5` tanks, `reachOf(root)` calls `reachOf` on the next tank, which calls the next, and so on: `10^5` frames on the stack at the same time. What happens then depends on the language:

```text
language     usual stack          10^5 frames?
C / C++      8 MB (Linux)         yes, if a frame is small (here about 48 to 80 bytes)
Java         512 KB to 1 MB       no: StackOverflowError near 10^4 frames on many judges
Python       limit of 1000 calls  no: RecursionError, and a raised limit can crash the process
JavaScript   about 1 MB           no: "Maximum call stack size exceeded" near 10^4 frames
```

So the same simple function needs a different treatment in each language.

**C++.** We keep the recursion, and we keep the frame small. The reference stores the children in two flat arrays (`start` and `kids`) and loops with a plain index, so a frame holds a few integers and a return address. We measured that `10^5` frames fit in an 8 MB stack even without compiler optimisation. A version that loops with `for (int c : children[v])` over a `vector<vector<int>>` worked with `-O2` but crashed without it, because the iterators make each frame bigger. When the depth is close to the limit, the size of a frame matters.

**Java.** The usual fix is to run the work in a new thread whose stack size we choose:

```java
Thread worker = new Thread(null, () -> { /* read, solve, print */ }, "main", 1 << 27);
worker.start();
worker.join();
```

The fourth argument asks for a stack of `1 << 27` bytes, 128 MB. The main thread starts the worker and waits for it with `join()`. Our runner already starts Java with a big stack, but many other judges do not, so the reference does not rely on it.

**Python, C and JavaScript.** We rewrite the recursion as a loop. That needs one idea: an **order** in which every tank comes after its parent. A breadth-first order from the main tank has that property: we list the main tank, then its children, then their children, and so on.

```python
order = [root]
for v in order:              # the list grows while we walk it
    order.extend(children[v])
```

Now walk this list **backwards**. Every tank comes after its parent in `order`, so in the backward walk every tank comes **before** its parent, which means all its children are finished when we reach it. Each tank adds its reach to its parent's running total when the pipe goes downhill:

```python
downhill = [0] * (n + 1)
for v in reversed(order):
    r = 1 + downhill[v]
    reach[v] = r
    par = parent[v]
    if par != 0 and v > par:
        downhill[par] += r
```

This is the same formula as the recursion; only the bookkeeping moved from the stack into the array `downhill`. It uses no recursion at all, so no language can run out of stack.

#### The Java thread line, piece by piece

The line `new Thread(null, () -> { ... }, "main", 1 << 27)` looks like magic the first time, so let's read it slowly:

- `null` is the thread group. We do not need one; `null` means "the same group as the current thread".
- `() -> { ... }` is the work: a lambda that reads the input, calls `waterReach`, and prints. Everything that may recurse deeply must be **inside** it, because only this thread gets the big stack.
- `"main"` is just a name for the thread. It shows up in error messages.
- `1 << 27` is the stack size in bytes, `134217728`, that is 128 MB. The Java machine treats it as a request; on the usual judges it is honoured.

Then `worker.start()` runs the lambda in the new thread, and `worker.join()` makes the main thread wait until it is done, so the program does not end early. A checked exception such as `IOException` can not leave a lambda of this kind, which is why the reference wraps it in an `UncheckedIOException`.

#### Measure the stack yourself

It is worth seeing the limits once with your own eyes. Write the plain recursive `reachOf` and feed it a downhill chain, doubling the length each time: `10^3`, `2 · 10^3`, `4 · 10^3`, and so on. In JavaScript the program fails somewhere near `10^4`. In Java without the thread it fails at a similar depth on a small default stack. In C++ it survives `10^5` with the small frame, and fails much earlier if you put a large local array in the function, because every frame then carries that array. A five-minute experiment like this teaches you more about "how deep is too deep" than any table.

#### A third way: your own stack

The backward walk over a breadth-first order is one loop rewrite. Another is to imitate the call stack with an explicit stack of tanks: push the main tank; when a tank is popped the first time, push it again with a mark and then push its children; when it is popped the second time (marked), all its children are finished, so compute its reach. This is exactly what the recursion does, with the stack living in an array on the heap instead of in the call stack, where `10^5` entries cost almost nothing. It is a little longer to write than the breadth-first version, but it keeps the shape of the recursion, and it works for any post-order computation on a tree.

#### Hand run from index 0

Let's run the first sample with the loop version. Parents: tank 1 → 2, tank 2 is the main tank, tank 3 → 2, tank 4 → 3, tank 5 → 3. Children: tank 2 has `[1, 3]`, tank 3 has `[4, 5]`.

The breadth-first order is `[2, 1, 3, 4, 5]`. Walking it backwards:

```text
v = 5: r = 1 + 0 = 1, reach[5] = 1; parent 3, 5 > 3: downhill[3] = 1
v = 4: r = 1 + 0 = 1, reach[4] = 1; parent 3, 4 > 3: downhill[3] = 2
v = 3: r = 1 + 2 = 3, reach[3] = 3; parent 2, 3 > 2: downhill[2] = 3
v = 1: r = 1 + 0 = 1, reach[1] = 1; parent 2, 1 < 2: uphill, nothing added
v = 2: r = 1 + 3 = 4, reach[2] = 4; main tank
```

The reaches are `1, 4, 3, 1, 1`. The largest is 4 and the sum is 10.

The recursive C++ and Java references do the same work in a different order. The call tree:

```text
reachOf(2)
  reachOf(1)          no children: returns 1; 1 < 2, not added
  reachOf(3)
    reachOf(4)        returns 1; 4 > 3, added: r = 2
    reachOf(5)        returns 1; 5 > 3, added: r = 3
    returns 3; 3 > 2, added to tank 2: r = 4
  returns 4
```

Both versions store the same reaches.

#### Hand run on the second sample

Parents `3 0 2 1`: tank 2 is the main tank, then `2 → 3`, `3 → 1`, `1 → 4`. The order is `[2, 3, 1, 4]`; backwards:

```text
v = 4: r = 1; parent 1, 4 > 1: downhill[1] = 1
v = 1: r = 2; parent 3, 1 < 3: uphill, nothing added
v = 3: r = 1; parent 2, 3 > 2: downhill[2] = 1
v = 2: r = 2
```

Reaches `2, 2, 1, 1`: the largest is 2 and the sum is 6. Tank 1's reach is 2 even though no water from above ever gets to it: reaches are about pouring water **into** a tank, not about what arrives from the main tank.

#### Wrong turns worth seeing

**Wrong turn 1: one walk per tank.** The brute force is correct and needs no recursion, which makes it feel safe. On the downhill chain it does `5 · 10^9` steps. **Lesson: compute each value once, from the children, instead of recounting the children's work.**

**Wrong turn 2: counting uphill children.** `reach[parent] += reach[v]` for every child, without the `v > parent` check, computes subtree sizes. On the first sample it says tank 2 reaches 5 tanks instead of 4. **Lesson: the rule of the problem sits on the edges; check it on every edge you add.**

**Wrong turn 3: an `int` sum.** Each reach fits in an `int`, so it is easy to make the sum an `int` too. On the downhill chain of `10^5` tanks the sum is `5000050000` and wraps. **Lesson: a sum of `n` values, each up to `n`, can reach `n^2 / 2`. Check that against `2^31`.**

**Wrong turn 4: the plain recursion in JavaScript (or Python).** It is the cleanest code and passes every small test. On the chain it dies with a stack overflow. In Python, `sys.setrecursionlimit(10**6)` removes the error message, but the interpreter can still run out of its real stack and crash without a message. **Lesson: for depths near `10^5`, use the big-stack thread in Java and an explicit order (or your own stack) in Python and JavaScript.**

#### What our tests do to each wrong idea

The tests are built so that every mistake above shows up somewhere. The downhill chain of `10^5` tanks is the hardest single test: it is `10^5` deep, so plain recursion in JavaScript overflows; its sum is `5000050000`, so an `int` sum wraps; and its reaches add up to `5 · 10^9`, so one walk per tank runs out of time. The broom does the same with a different shape, so a solution tuned only for chains is caught too. The uphill chain is just as deep but every reach is 1: it catches the recursion depth without any help from the sum. The small trees with mixed pipes, starting with both samples, catch the solutions that add uphill children. And the random deep trees with shuffled numbers catch any code that assumes a parent always has a smaller number than its child, for example a loop from `n` down to 1 that adds each tank to its parent.

#### Why the backward walk is correct

Claim: when the backward walk reaches tank `v`, `downhill[v]` already holds the sum of the reaches of all downhill children of `v`.

Every child `c` of `v` was put into `order` while `v` was being expanded, so `c` comes **after** `v` in `order`, and therefore **before** `v` in the backward walk. When the walk reached `c`, it had (by the same claim, one level lower) the right `reach[c]`, and it added it to `downhill[v]` exactly when `c > v`. No other tank adds to `downhill[v]`, because only children have `v` as their parent. So when `v` is reached, `downhill[v]` is the sum of `reach(c)` over the downhill children, and `r = 1 + downhill[v]` is exactly the formula of Observation 2. A tank with no children has `downhill[v] = 0` and gets 1, the base case.

This is the leap of faith again, written as a loop: instead of trusting a recursive call, we trust that the order has already finished the children.

#### A second way to see the sum

There is a neat check on the sum. Tank `w` is counted in the reach of tank `u` exactly when water poured into `u` gets to `w`, that is, when every pipe on the way from `u` down to `w` goes downhill. So the sum of all reaches also equals, for every tank `w`, the number of tanks `u` above it (including `w` itself) from which the path down to `w` is all downhill. Going up from `w`, those are the tanks met while each parent has a smaller number than its child. For the downhill chain that is `1 + 2 + ... + n`, the same triangle number. This view gives a second `O(n)` method, top-down: `up(w) = 1 + up(parent)` when the parent is smaller, else 1. We used it to cross-check the expected outputs.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is the main tank found as the one with parent 0, not assumed to be tank 1? Yes.
- Is a child's reach added to its parent **only** when `child > parent`? Yes.
- Does every tank get its own reach, even below an uphill pipe? Yes: the recursion still calls uphill children, and the loop still visits every tank.
- Is the sum 64-bit? Yes.
- C++: is the frame small (flat child arrays, index loop)? Yes.
- Java: does the work run in a thread with a `1 << 27` stack, started and joined? Yes.
- Python, C, JavaScript: is there no recursion at all? Yes: a breadth-first order walked backwards.

The Python, C++ and Java references keep `v`, `r` and `par` (or the child's reach) in named variables, so the dry run can show each finished tank and each downhill pipe.

[[code-tabs]]

Notice how short this part is. The real work was in the thinking: one formula, and one plan per language for the depth.

## Testing / Reflection

Let's watch the loop on the first sample. Tanks 5 and 4 finish first and pass their reaches up to tank 3; tank 3 passes 3 to tank 2; tank 1 finishes but passes nothing, because its pipe goes uphill.

[[visual:water-dry-run]]

### What is the time complexity?

Building the child lists is `O(n)`, the breadth-first order is `O(n)`, and the backward walk is `O(n)`. The recursive version visits each tank once. So the time complexity is `O(n)`, against `O(n^2)` (the sum of the reaches) for one walk per tank.

### What is the space complexity?

`O(n)` for the child lists, the order and the reaches. The recursive versions also use `O(depth)` stack, up to `10^5` frames; the loop versions use none.

### Interesting observations

- The formula was the easy part; the depth was the real problem. In contests, a correct recursive solution that crashes on a deep test scores the same as a wrong one.
- Any recursion that only combines children's results ("post-order") can be rewritten as a backward walk over a parent-first order. You will use this trick again for trees with `10^5` and more nodes.
- The loop version never asks how deep the tree is. Its cost is the same for a chain, a star or a random tree, which is exactly what we want from code that must survive any test.
- The order of the tank numbers carries the heights. Problems often hide a second piece of data inside the numbering like this.
- The sum of reaches counts pairs (`u`, `w`) where water from `u` reaches `w`. Counting pairs from the other side, as in the cross-check above, is often the easier way.

### Common mistakes

- One walk per tank (`O(n^2)`).
- Adding uphill children's reaches.
- Computing reaches only for tanks that water from the main tank reaches, and missing tanks below an uphill pipe.
- An `int` sum.
- Plain recursion in Java, Python or JavaScript on a `10^5`-deep tree.
- Assuming tank 1 is the main tank, or that a parent always has a smaller number than its child.

### Edge cases our tests check

One tank; one downhill pipe; one uphill pipe; stars from the highest and from the lowest tank; short chains going down and up; a branching tree that is all downhill; a mix of uphill and downhill pipes; a downhill chain of `10^5` tanks (sum `5000050000`, depth `10^5`); an uphill chain of `10^5` tanks (depth `10^5`, every reach 1); a broom (a downhill chain of `5 · 10^4` tanks with the rest hanging from its end, sum `3750075000`); random deep trees with shuffled numbers; and a random tree where numbers mostly grow away from the main tank.

### Interview follow-ups

- "Print the reach of every tank." The `reach` array is already there; print it. The output is about `7 · 10^5` characters for `10^5` tanks.
- "Pumps work on some pipes." Then a pipe carries water if it goes downhill **or** has a working pump. Only the edge rule changes.
- "Water can also flow up to a parent if the parent is lower." Then the graph is not a rooted tree any more but an undirected tree with directed flow; you would compute reaches with a second, top-down pass (a rerooting technique), still in `O(n)`.
- "Find the tank whose reach is largest, not just the number." Keep the tank number next to the best reach while you loop; on a tie, the statement would have to say which tank wins, for example the smaller number.
- "The parents come one by one, and after each one we must print the sum so far." With the cross-check view, a new leaf `w` adds `up(w)` to the sum, and `up(w)` is known from its parent at once: `O(1)` per new tank.

**Reflection: this problem joined two tools of the module. The leap of faith gave a one-line formula from the children's reaches, and knowing how deep a recursion may go told us how to run it in each language: a small frame in C++, a big-stack thread in Java, and a backward walk over a parent-first order in Python, C and JavaScript.**
