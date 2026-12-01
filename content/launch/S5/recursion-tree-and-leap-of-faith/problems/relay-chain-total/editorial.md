## Problem

**Runner `i` runs `v[i]` km and hands the baton to runner `next[i]`; `0` means the race ends. Starting at runner 1, print the total kms of the chain. Write it as a recursive function `relayTotal(i)`, and make it survive a chain of `10^5` runners.**

```text
Input          Output
5              18
4 2 7 1 5
3 0 5 0 2
```

Runner 1 hands to 3, runner 3 to 5, runner 5 to 2, and runner 2 hands to 0. So the chain is `1 → 3 → 5 → 2`, and the total is `4 + 7 + 5 + 2 = 18`. Runner 4 never gets the baton.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. For any recursion, one question is always worth asking: "how deep can the calls go?" Here the answer changes the code you must write.

Let's break the statement into its **key parts**:

- The runners are numbered **from 1**. The number `0` is not a runner; it is the **end marker**.
- The race **starts at runner 1**, always.
- We follow `next` until we reach 0, and add the kms of **every runner we pass, the last one included**.
- Some runners are not on the chain. We must not add them.
- There are no loops, so the walk always ends.
- `relayTotal` must be **recursive**.

Before any logic, let's write the shape of the function we will fill in:

```cpp
long long relayTotal(int i) {
    // base case: i == 0, the race has ended
    // recursive case: this runner's kms, plus the total of the rest of the chain
}
```

We don't know every line yet. But we know it takes one runner number, returns a total of kms, and calls itself on the next runner.

### Questions about the input

- Can `n` be 1? **Yes.** Then `next[1]` is 0 and the answer is `v[1]`.
- Can runner 1 be the only runner on the chain, even if `n` is big? **Yes**, when `next[1] = 0`.
- Can a runner point to itself? **No.** Can the batons loop? **No.**
- How big is a km value? **Up to 10^9.** It fits in an `int`.
- How big is the total? **Up to `10^5 · 10^9 = 10^14`.** It does **not** fit in an `int`, whose limit is `2147483647`.

### Questions about the recursion

- How many calls does one answer need? **One per runner on the chain, plus one for the 0 at the end.**
- How long can the chain be? **All `10^5` runners.** So the recursion can be **100001 calls deep**.
- Is that a problem? **It depends on the language.** We will measure it below.

> **Note:** Most recursions you wrote so far were shallow: a digit sum of a 10-digit number is 11 calls deep. Here the depth is the length of the input. That is the moment to stop and think about the stack.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
n = 1, v = [7], next = [0]   ->  7
```

**Why this example?** It is the smallest race. Runner 1 is also the last runner, and his 7 km still count. Any rule that "stops when the next runner is 0" before adding him gets this wrong.

```text
n = 5, v = [4, 2, 7, 1, 5], next = [3, 0, 5, 0, 2]   ->  18
```

**Why this example?** The chain jumps around (`1 → 3 → 5 → 2`), it skips runner 4, and it ends at runner 2. It is the first sample, and we will run it by hand.

```text
n = 3, v = [10^9, 10^9, 10^9], next = [2, 3, 0]   ->  3000000000
```

**Why this example?** Every value fits in an `int`, but the total does not. It is the second sample, and it catches the overflow.

Some observations:

- From runner `i`, the rest of the race is **the same kind of race**: it starts at `next[i]` instead of 1. So the total from `i` is `v[i]` plus the total from `next[i]`.
- The end marker 0 is a perfect **base case**: from "runner 0" there is nothing left to run, so its total is 0.
- Each runner on the chain is visited **exactly once**, so the work is the length of the chain.

### Brute force

The most direct idea is a `while` loop that walks the chain:

```python
total = 0
i = 1
while i != 0:
    total += v[i]
    i = nxt[i]
```

It is correct, and it needs no stack at all. Its condition `i != 0` is exactly the base case we need. Its time is `O(L)`, where `L` is the length of the chain. So this problem is not about speed. It is about writing the recursion **and keeping it alive at depth `10^5`**.

### Optimal

Let's use the **leap of faith**. Suppose `relayTotal(next[i])` already returns the total from the next runner to the end. Then the total from runner `i` is his own kms plus that.

- **Base case:** `i == 0`. Return 0.
- **Recursive case:** return `v[i] + relayTotal(next[i])`.

```python
def relay_total(i):
    if i == 0:
        return 0
    return v[i] + relay_total(nxt[i])
```

Let's run it by hand on the first sample, starting from the top call, and list the stack frames:

```text
relayTotal(1)  here = 4, waits for relayTotal(3)
  relayTotal(3)  here = 7, waits for relayTotal(5)
    relayTotal(5)  here = 5, waits for relayTotal(2)
      relayTotal(2)  here = 2, waits for relayTotal(0)
        relayTotal(0)  base case, returns 0
      relayTotal(2)  returns 2 + 0 = 2
    relayTotal(5)  returns 5 + 2 = 7
  relayTotal(3)  returns 7 + 7 = 14
relayTotal(1)  returns 4 + 14 = 18
```

Five frames for a chain of four runners. Look at the moment `relayTotal(0)` runs: **five frames are alive at the same time**, each one waiting for the one below it. That is the depth of the recursion. For a chain of `10^5` runners, `100001` frames are alive at the deepest moment.

Its recursion tree is not a tree with branches. Every call makes exactly one call, so the tree is a single **chain of calls**, as long as the chain of runners. The calls are cheap; the **depth** is what costs.

#### What a stack frame holds

Every call gets a **stack frame**: a small block of memory on the call stack. It holds the argument `i`, the local values like `here`, and the return address, the place in the caller where the program continues when this call returns. A frame lives until its call returns. So the memory the recursion needs at once is (number of frames alive) × (size of one frame).

The stack is not unlimited. It is a fixed block of memory that the system gives each thread. When the frames do not fit, the program crashes: C++ gets a segmentation fault, Java throws `StackOverflowError`, Python raises `RecursionError`. Let's see what each language allows.

#### C++: measure it

We compiled our C++ reference without optimisation (`-O0`) and looked at the machine code: one frame of `relayTotal` takes 64 bytes. So `10^5` frames need about `6.4` MB. Then we ran it on a chain of `10^5` runners with different stack limits, using the shell command `ulimit -s`:

```text
ulimit -s 8192   (8 MB)   ->  prints the right total
ulimit -s 7168   (7 MB)   ->  prints the right total
ulimit -s 6144   (6 MB)   ->  Segmentation fault
```

So the usual 8 MB stack is enough, with a little room to spare. With `-O2` the compiler is even allowed to turn this recursion into a loop, but **don't count on that**: a bigger frame (more local variables, an array inside) would not fit. The rule of thumb is: **in C++, about `10^5` small frames are fine on 8 MB; never plan for more.**

#### Java: the big-stack thread

Java gives each thread its own stack, and the main thread often gets a small one. We measured it: with the default 1 MB stack, a recursion `10000` calls deep worked, and `20000` calls deep threw `StackOverflowError`. Our runner starts Java with a bigger stack, but most judges do not. So the Java reference does not depend on it. It makes **its own thread with its own big stack**:

```java
Thread worker = new Thread(null, () -> {
    try {
        solve();
    } catch (IOException e) {
        throw new UncheckedIOException(e);
    }
}, "main", 1 << 27);
worker.start();
worker.join();
```

Let's read the line word by word:

- `new Thread(...)` makes a new thread, a second line of work inside the same program. It does not run yet.
- `null` is the **thread group**. `null` means "the same group as the current thread". We don't need groups.
- `() -> { ... }` is the **work**: a lambda, a small function with no name. Inside it we call `solve()`, which reads the input, calls `relayTotal(1)` and prints. `solve()` may throw `IOException`, and a lambda of this kind may not throw it, so we wrap it in an unchecked exception.
- `"main"` is just the thread's **name**. It shows up in error messages.
- `1 << 27` is the **stack size** in bytes: `2^27 = 134217728`, which is 128 MB. That is far more than `10^5` frames need.
- `worker.start()` starts the new thread, and it runs `solve()` with the big stack.
- `worker.join()` makes the main thread **wait** until the worker is done. Without it, `main` would end at once, and the program might exit before the output is printed.

> **Note:** The stack size is only a request; the system may round it. But on every common judge, `1 << 27` gives a stack that holds far more than `10^5` frames. Copy the line exactly; the order of the four arguments matters.

#### Python: the limit and the thread

Python counts its calls and stops at the **recursion limit**, 1000 by default. A chain of about `1000` runners already raises `RecursionError`, long before memory runs out. So the reference does two things:

```python
sys.setrecursionlimit(300000)
threading.stack_size(1 << 26)
```

- `sys.setrecursionlimit(300000)` raises the count limit well above `100001`.
- `threading.stack_size(1 << 26)` asks that **threads made after this line** get a 64 MB stack. Then the reference runs `main` in such a thread and waits for it with `start()` and `join()`, just like Java.

Why the thread too? On older Python versions each Python call also uses the C stack of the thread, and a deep recursion with only a raised limit can crash the whole interpreter instead of raising an error. Newer versions use much less C stack per Python call, but the thread costs nothing and keeps the code safe everywhere. Our Python reference is **recursive with both fixes**. The other way is to write the loop from the brute force; that is just as correct.

#### C and JavaScript: the loop

C has the same 8 MB stack as C++, so the recursion would fit. Node.js has a much smaller default stack. For both, the references use the loop, and a comment says why. This is a real skill: **when the depth equals the input size, an iterative rewrite is always an option.** Here it is easy, because the recursion does its work on the way back only by adding, and addition does not care about order.

#### Wrong turns

Three mistakes are worth seeing, because each one looks right on a quick test.

**Wrong turn 1: the total in an `int`.** Every `v[i]` fits in an `int`, so it feels natural to make the function return `int`. On the second sample, `3 · 10^9` passes `2147483647` and wraps around to a negative number. **Lesson: the type of a sum is decided by the biggest sum, not by the biggest value.**

**Wrong turn 2: stopping one runner early.** It is tempting to write the base case as "if the next runner is 0, stop":

```python
def relay_total(i):
    if nxt[i] == 0:
        return 0
    return v[i] + relay_total(nxt[i])
```

On the first sample this returns `4 + 7 + 5 = 16`: runner 2, who hands to 0, never adds his 2 km. On `n = 1` it prints 0. **Lesson: let the base case be the state with nothing left (`i == 0`), not the last real state. Then every real runner goes through the recursive case and adds his part.**

**Wrong turn 3: mixing 0-based arrays with 1-based numbers.** In C++ we often store runner `r` at index `r - 1`. That works if we also start at index 0. A program that does this and then calls `relayTotal(1)` "because the race starts at runner 1" starts at runner 2 instead. On the first sample, runner 2 hands to 0 at once, and it prints 2. **Lesson: pick one numbering and use it everywhere. Here 1-based arrays of size `n + 1` are simplest, because `next` already uses 1-based numbers and 0 as the end.**

Let's recap:

1. The rest of a relay is a smaller relay, so `relayTotal(i) = v[i] + relayTotal(next[i])`.
2. The base case is `i == 0`, the state with nothing left.
3. The total needs 64 bits.
4. The depth is the length of the chain, up to `100001`: C++ is fine on 8 MB, Java needs the big-stack thread, Python needs the raised limit and the thread, or a loop.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does the base case return **0** for `i == 0`, so the last runner still adds his kms? Yes.
- Do we start at runner **1**, with arrays where index `i` is runner `i`? Yes.
- Is the total a **64-bit** number? Yes, `long long` / `long`; in JavaScript the total stays below `2^53`, so a Number is exact.
- Is the depth handled? C++ recursion fits in 8 MB; Java runs in a `1 << 27` thread; Python raises the limit and uses a `1 << 26` thread; C and JavaScript loop.
- Do we read **two** arrays, `v` first and `next` second? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: the calls go down the chain to 0, and on the way back each frame adds its runner's kms.

[[visual:relay-dry-run]]

### What is the time complexity?

One call per runner on the chain plus one for the 0, and each call does `O(1)` work. So the time complexity is `O(L)`, where `L ≤ n` is the length of the chain, at most `100001` calls. Reading the input is `O(n)`.

### What is the space complexity?

The arrays take `O(n)`. The recursion keeps `L + 1` frames alive at the deepest moment, so its stack is `O(L)`: about `6.4` MB in C++ at `-O0` for the longest chain. The loop version needs `O(1)` extra space.

### Interesting observations

- Time and space of a recursion are different questions. Here the time is tiny, and the **depth** is the only danger.
- A recursion that makes one call per step is a loop in disguise. Whenever the depth can reach the input size, ask: "can I write it as a loop?"
- The base case on the "nothing left" state (`i == 0`) is cleaner than one on the "last real" state. You saw the same idea with an empty list or the number 0 in earlier problems.
- Big inputs are not only about time limits. They also test memory and the stack.

### Common mistakes

- An `int` total: overflow past `2147483647`.
- A base case on `next[i] == 0`: the last runner is dropped, and `n = 1` gives 0.
- 0-based arrays with a start at index 1: the wrong runner's chain.
- A Java recursion without the big-stack thread: `StackOverflowError` on judges with a small default stack.
- Python without `sys.setrecursionlimit`: `RecursionError` at a depth of about 1000.
- Forgetting `join()` in Java: the program may exit before the worker prints.

### Edge cases our tests check

`n = 1`; a chain that is only runner 1 although `n` is large; runners that hand into the chain without being on it; a chain that visits all runners in a mixed order; the last runner with the biggest km; a total of exactly `2147483648`; and chains of all `10^5` runners, in order, in reverse and in random order, with totals up to `4 · 10^13`.

### Interview follow-ups

- "Print the kms of each runner from the end of the race back to the start." Print `v[i]` **after** the recursive call returns: the frames print in reverse order. With a loop you would need an extra list.
- "Answer the total from every runner, not only runner 1." Many chains share their ends, so computing each from scratch repeats work. Remembering the totals you already found fixes that; you will learn this idea properly later.
- "What if the batons could loop?" Then the walk never ends. Mark each runner as visited and stop when you meet one twice.

**Reflection links a new idea to an old one: you already knew the call stack from small recursions; here the same stack has to hold `100001` frames at once, and knowing its size per language is part of writing the recursion.**
