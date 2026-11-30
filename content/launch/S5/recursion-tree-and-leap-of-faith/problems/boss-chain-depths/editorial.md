## Problem

**Every employee has a boss, or `0` if they are a top boss. A top boss is at level 1, everyone else is one level below their boss. Print every level, and then the largest level. Write it with a function `levelOf(i)`.**

```text
Input          Output
5              3 1 2 3 1
3 0 2 3 0      3
```

Employees 2 and 5 are top bosses, so they are at level 1. Employee 3 works under 2, so 3 is at level 2. Employees 1 and 4 both work under 3, so they are at level 3. The largest level is 3.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Here the questions that change the answer are: "can a boss have a bigger id?", "can there be more than one top boss?" and "how long can one chain be?"

Let's break the statement into its **key parts**:

- Employees have ids `1` to `n`. The input gives **`boss[i]` for every employee `i`**, in id order.
- `boss[i] = 0` means employee `i` is a **top boss**. There can be **several** top bosses.
- The level of a top boss is **1**, not 0. This is important.
- The level of anyone else is **1 + the level of their boss**.
- We print **two lines**: all levels in id order, then **the largest level**.
- The function to write is **`levelOf(i)`**, and the natural way to write it calls itself on `boss[i]`.

Before any logic, let's write the shape of the function we will fill in:

```cpp
int levelOf(int i) {
    // base case: i is a top boss, level 1
    // otherwise: the level of boss[i], plus 1
}
```

We don't know every line yet. But we know it takes one employee, returns one number, and asks the same question about the boss.

### Questions about the input

- Can `n` be 1? **Yes**: one employee, who must be a top boss.
- How big is `n`? **Up to 10^5.**
- Can a boss have a bigger id than the employee? **Yes.** In the sample, employee 1 works under employee 3.
- Can there be more than one top boss? **Yes.** In the sample, 2 and 5 are both top bosses.
- Can the bosses form a cycle, like 1 under 2 and 2 under 1? **No**, the statement promises it.

### Questions about the output

- What is the smallest level? **1**, a top boss.
- What is the largest level? **Up to `n`**, when everyone is in one single chain.
- If everyone is a top boss? Every level is **1**, and the second line is **1**.

### Questions about the depth

- How long can one chain of bosses be? **All 10^5 employees.** For example, 1 is the top boss, 2 works under 1, 3 under 2, and so on.
- How deep does a recursion go on that chain? **10^5 calls**: `levelOf(n)` waits for `levelOf(n - 1)`, which waits for `levelOf(n - 2)`, and so on, down to the top boss.

> **Note:** This problem has two lessons in one. The first is about **time**: a correct recursion can still be far too slow if it does the same work again and again. The second is about **space**: a correct recursion can still crash if it goes deeper than the stack allows. We will meet both, and fix both.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
1
0              ->   1
                    1
```

**Why this example?** It is the smallest input. One employee, a top boss, at level 1. It tells us the base case: `levelOf(i)` is 1 when `boss[i] == 0`.

```text
5
3 0 2 3 0      ->   3 1 2 3 1
                    3
```

**Why this example?** It is the first sample. It has two top bosses, a boss with a bigger id (employee 1 works under 3), and two employees who **share** a boss (1 and 4 are both under 3). Shared bosses are exactly where repeated work hides.

```text
6
2 3 4 5 6 0    ->   6 5 4 3 2 1
                    6
```

**Why this example?** Every boss has a bigger id: 1 is under 2, 2 under 3, up to 6, the top boss. This one chain breaks any idea that "the boss is already done when we reach the employee in id order".

We will use the first sample for the hand run: it is small enough to hold in your head, and it has every interesting case.

Some observations:

- The level of `i` depends only on the level of `boss[i]`. That is one smaller question of the same kind: perfect for recursion.
- Following bosses always ends at a top boss, because there are no cycles. So the recursion always reaches a base case.
- Many employees can share the same boss, and the same chain above them. If each one climbs the chain on its own, the same climb is done many times.
- The answer for `i` never changes once we know it. So we can **write it down** and use it again.

### Brute force

Let's start from employee 1 and simply climb. Employee 1's boss is 3; that is one step. Employee 3's boss is 2; two steps. Employee 2's boss is 0; employee 2 is a top boss, so we stop. We passed 1, 3 and 2: three people, so the level of 1 is 3.

Then employee 2: boss 0, one person, level 1. Employee 3: 3, 2, level 2. Employee 4: 4, 3, 2, level 3. Employee 5: level 1. That matches the expected output `3 1 2 3 1`, and the largest is 3.

In code, the climb is a loop that counts the people it passes:

```python
for i in range(1, n + 1):
    count = 0
    x = i
    while x != 0:
        count += 1
        x = boss[x]
    levels.append(count)
```

This is correct. But how long does it take? For each employee, the loop runs once per level: employee `i` costs `level(i)` steps. On the sample that is 3 + 1 + 2 + 3 + 1 = 10 steps. Fine.

Now take the worst input: one chain of `n = 100000` employees. The person at level `k` climbs `k` steps, so the total is 1 + 2 + ... + 100000 = 100000 · 100001 / 2 = 5000050000 steps. That is about **5 · 10^9**, far too much for one second. The brute force is `O(n · d)`, where `d` is the length of the longest chain, and on a chain `d = n`, so it is `O(n^2)`.

A wrong turn worth seeing first: "let's be clever and use one pass in id order".

```python
for i in range(1, n + 1):
    level[i] = 1 if boss[i] == 0 else level[boss[i]] + 1
```

It is `O(n)` and it looks perfect. On the input `2 3 4 5 6 0` it prints `1 1 1 1 1 1`: when we reach employee 1, the level of 2 is still 0 (not done yet), so 1 gets 0 + 1 = 1. **Lesson: a single pass in id order works only when every boss comes before the employee. Here the statement says a boss can have a bigger id, so the order of the work must follow the bosses, not the ids.** That is exactly what recursion does: it goes to the boss first, whatever its id.

So let's write the recursion with the **leap of faith**. Suppose `levelOf(boss[i])` already returns the right level of the boss. Then the level of `i` is that plus 1. We do not trace the whole chain in our head; we trust the smaller call and only combine.

- **Base case:** `boss[i] == 0`. Return `1`.
- **Recursive case:** return `levelOf(boss[i]) + 1`.

```cpp
int levelOf(int i) {
    if (boss[i] == 0) return 1;
    return levelOf(boss[i]) + 1;
}
```

This is correct. But it is the brute force again, written as recursion: it climbs the whole chain for every employee. Let's count the calls on the first sample. `levelOf(1)` calls `levelOf(3)`, which calls `levelOf(2)`: 3 calls. `levelOf(2)` is 1 call. `levelOf(3)` is 2 calls: it climbs to 2 **again**. `levelOf(4)` is 3 calls: it climbs 3 and 2 **again**. `levelOf(5)` is 1 call. Total 3 + 1 + 2 + 3 + 1 = 10 calls, the same 10 steps as the loop. On the second sample, one chain of 6, it is 1 + 5 + 2 + 4 + 6 + 3 = 21 calls. On a chain of 100000 it is 5000050000 calls again.

> **Note:** Time = (number of calls) × (work per call). Here the work per call is tiny, `O(1)`. The problem is the number of calls: each employee's climb repeats climbs that were already done.

### Optimal

The fix is one array. When we find the level of `i`, we **store** it in `level[i]`. The next time anyone asks for `levelOf(i)`, we return `level[i]` at once, without climbing. We start with `level[i] = 0` for everyone, which means "not known yet" (a real level is never 0, the smallest is 1).

- **Already known:** `level[i] != 0`. Return `level[i]`.
- **Base case:** `boss[i] == 0`. Store `level[i] = 1` and return it.
- **Recursive case:** `up = levelOf(boss[i])`. Store `level[i] = up + 1` and return it.

```cpp
int levelOf(int i) {
    if (level[i] != 0) return level[i];
    if (boss[i] == 0) {
        level[i] = 1;
        return level[i];
    }
    int up = levelOf(boss[i]);
    level[i] = up + 1;
    return level[i];
}
```

This is a very natural idea: **fill an array as you return**. Each frame, on its way back, writes its answer into the array, so that later questions about the same person are free.

Let's run it by hand on the first sample, `boss = [-, 3, 0, 2, 3, 0]`, and list the stack frames step by step. `main` asks for employees 1 to 5 in order.

```text
main asks levelOf(1)
  levelOf(1): level[1] unknown, boss is 3, so it waits for levelOf(3)
    levelOf(3): level[3] unknown, boss is 2, so it waits for levelOf(2)
      levelOf(2): boss is 0, base case: level[2] = 1, returns 1
    levelOf(3): up = 1, level[3] = 1 + 1 = 2, returns 2
  levelOf(1): up = 2, level[1] = 2 + 1 = 3, returns 3
main asks levelOf(2): level[2] = 1 is stored, returns 1 at once
main asks levelOf(3): level[3] = 2 is stored, returns 2 at once
main asks levelOf(4)
  levelOf(4): level[4] unknown, boss is 3, so it waits for levelOf(3)
    levelOf(3): level[3] = 2 is stored, returns 2 at once
  levelOf(4): up = 2, level[4] = 2 + 1 = 3, returns 3
main asks levelOf(5)
  levelOf(5): boss is 0, base case: level[5] = 1, returns 1
```

The deepest moment is when three frames are open at once: `levelOf(1)`, `levelOf(3)` and `levelOf(2)`. The levels printed are `3 1 2 3 1`, and the largest is 3.

Count the calls: 3 for employee 1, then 1, 1, 2 and 1. That is 8 calls instead of 10. On this tiny sample the saving is small. On a chain it is everything.

**Why is it `O(n)` now?** Look at what one call can do. Either it finds `level[i]` already stored and returns at once, or it is the **first** call for `i`: it fills `level[i]`, and that can happen only once per employee, because after that `level[i]` is stored. So there are at most `n` "first" calls in total. Every other call returns at once, and each such call was made either by `main` (at most `n` times) or by a "first" call (each makes at most one child call, so at most `n` times). In total there are at most `3n` calls, each doing `O(1)` work. So the time is `O(n)`, whatever the shape of the company: chain, star, broom or forest.

On one chain of 100000, the first call `levelOf(1)` may climb the whole chain and fill everyone above it. After that, every other employee returns at once or climbs only the part that is still unknown. Instead of 5000050000 calls, we make fewer than 300000.

> **Note:** "Store the answer the first time, return it next time" has a name you will meet later, but you don't need the name to use it. The only rule: store `level[i]` **after** you have found it, just before you return. A value written before it is computed would be read by someone else as if it were final.

There is one more trap, the smallest one: the level of a top boss. "Nobody is above a top boss, so their level is 0" sounds natural. But the statement says **1**. With 0, every level comes out one too small. Always take the base case value from the statement, not from your feeling.

### How deep can the stack go?

Our recursion is now fast. But on one chain of 100000 people, `levelOf(1)` (if 1 is at the bottom) waits for its boss, who waits for their boss, and so on: **100000 frames** are open at the same time. Every open frame takes some memory on the **call stack**: its argument `i`, its local `up`, and the place to go back to. The call stack has a fixed size, set before the program starts. If the frames do not fit, the program crashes: a segmentation fault in C and C++, a `StackOverflowError` in Java, a `RecursionError` in Python, and a `RangeError` in JavaScript.

How big is the stack in each language?

- **C++** on our runner, and on most judges, has an **8 MB** stack. A frame of our small `levelOf` takes a few dozen bytes, so 100000 frames take a few MB. That fits. We checked the C++ reference with `ulimit -s 8192` (8 MB) on a chain of 100000. A good rule: about **10^5 small frames** fit in C++, but never plan for much more than that.
- **Java** on many judges starts `main` with a small stack, room for only about **10^4** frames like ours. Our own runner gives Java a bigger stack, but you should not count on that on other judges.
- **Python** stops at **1000** calls by default. You can raise the limit with `sys.setrecursionlimit`, but the frames still need real memory, and very deep Python recursion can crash the whole program.
- **JavaScript** (Node) stops at about **10^4** frames by default.

So there are two ways out: **give the recursion a bigger stack** (Java's thread), or **do not recurse at all** (a loop with our own stack). We will see both.

### The Java thread, word by word

In Java, the stack size is chosen per **thread**. The thread that runs `main` gets the default size. But we can start a **new** thread and choose its stack size ourselves. That is this line:

```java
Thread t = new Thread(null, () -> solve(), "main", 1 << 27);
t.start();
t.join();
```

Let's read it word by word.

- `Thread t =`: we make a variable `t` that holds a thread. A thread is a separate line of work inside the program, with **its own call stack**.
- `new Thread(...)`: we create the thread object. Creating it does not run anything yet.
- `null`: the first argument is the **thread group**, a way to put threads in families. `null` means "the same group as the thread that creates it". We don't need groups, so `null` is fine.
- `() -> solve()`: the second argument is **what the thread will run**. `() -> solve()` is a lambda: a tiny function with no arguments whose body calls our `solve()`. All the real work (reading, `levelOf`, printing) lives inside `solve()`.
- `"main"`: the third argument is the thread's **name**. It is only a label; you see it in error messages. Calling it `"main"` keeps those messages looking normal.
- `1 << 27`: the fourth argument is the **stack size in bytes**. `1 << 27` means 1 shifted left 27 times, which is 2^27 = 134217728 bytes, that is **128 MB**. That is plenty for 100000 frames of `levelOf`. (The JVM treats it as a request, but the common JVMs on judges honour it.)
- `t.start()`: this **starts** the new thread. Now `solve()` begins to run, on the new big stack.
- `t.join()`: the `main` thread **waits** here until the new thread has finished. Without `join()`, `main` could end first, and the program might finish before the output is printed.

Two small details. First, do not call `t.run()` instead of `t.start()`: `run()` calls `solve()` on the **current** thread, with the small stack, and nothing is gained. Second, the lambda cannot throw a checked exception like `IOException`, so inside `solve()` we catch it and wrap it in an `UncheckedIOException`. And because `join()` can throw `InterruptedException`, `main` says `throws InterruptedException`.

With this line, the Java reference is the same recursive `levelOf` as the C++ one. Only `main` changed.

### The iterative rewrite

Python, C and JavaScript take the other way out: no deep recursion at all. Let's look at what the recursion really does, and do it ourselves with a loop and a list.

Look at the frames for `levelOf(1)` in the hand run. Going **down**, each frame waits for its boss: 1 waits for 3, 3 waits for 2. Going down stops at a top boss or at a person whose level is known. Then coming **back**, each frame adds 1 and stores its level: first 2, then 3, then 1. The order going back is the reverse of the order going down.

So the loop version has two parts:

1. **Climb.** Start at `x = i`. While `x` is not 0 and `level[x]` is unknown, push `x` onto a list `path` and move to `boss[x]`. The list `path` is our own call stack: it holds the "frames" that are waiting.
2. **Fill on the way back.** The stop gives a starting value: `known = 0` if we went above a top boss (`x == 0`), or `known = level[x]` if we stopped at a known person. Then pop people from `path` one by one. Each pop is a frame returning: `known = known + 1`, `level[y] = known`.

```python
def level_of(i, boss, level):
    path = []
    x = i
    while x != 0 and level[x] == 0:
        path.append(x)
        x = boss[x]
    known = 0 if x == 0 else level[x]
    while path:
        y = path.pop()
        known = known + 1
        level[y] = known
    return level[i]
```

Notice the starting value `known = 0` when `x == 0`. The first person popped is then the top boss, who gets `0 + 1 = 1`, exactly the base case. So "above a top boss is level 0" is a convenient trick inside the loop, while the top boss itself is still level 1.

Let's run it on employee 1 of the sample. Climb: `path = [1]`, `x = 3`; `path = [1, 3]`, `x = 2`; `path = [1, 3, 2]`, `x = 0`. Stop above a top boss: `known = 0`. Pop 2: `known = 1`, `level[2] = 1`. Pop 3: `known = 2`, `level[3] = 2`. Pop 1: `known = 3`, `level[1] = 3`. Return 3. These are the same three frames as the recursion, returning in the same order.

A wrong turn worth seeing in this rewrite: "I have the list, let me just loop over it from the start".

```python
for y in path:
    known = known + 1
    level[y] = known
```

On the chain `2 3 0` (1 under 2, 2 under 3), the climb from 1 gives `path = [1, 2, 3]`. Looping from the start gives `level[1] = 1`, `level[2] = 2`, `level[3] = 3`: the chain comes out **upside down**. The right answer is `3 2 1`. **Lesson: the person you push first is the lowest one, and the one you push last is the highest. A stack gives them back highest first, exactly like returning frames. When you turn recursion into a loop, the "on the way back" part must go in reverse.**

The loop version uses `O(d)` memory for `path`, just like the recursion used `O(d)` frames. But a Python list or a C array lives in the normal memory, not on the small call stack, so 100000 entries are no problem.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is the level of a top boss **1**? Yes: the base case stores 1 (in the loop, `known = 0` and then `+ 1`).
- Does `0` in `level[]` mean "not known yet"? Yes, and a real level is never 0, so there is no mix-up.
- Is `level[i]` stored **after** it is found, before returning? Yes.
- Does the work follow the bosses, not the ids? Yes: `levelOf` always asks the boss first.
- Is the depth safe in every language? C++ recursion fits in 8 MB; Java runs `solve()` in a thread with a `1 << 27` byte stack; Python, C and JavaScript use the loop.
- Do we print the **second line**, the largest level? Yes, we keep `deepest` while printing.
- Is the output fast? We build it in one string (or a list joined once) and print it at the end.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step. The frames below come from the Python loop version: the list `path` plays the part of the call stack, the `base` line is where the climb stops, and the `fill` line is a frame returning and writing its level.

[[visual:boss-chain-dry-run]]

### What is the time complexity?

Each employee's level is filled once, and every call (or every climb step in the loop version) either fills a new employee or stops at once. So the time complexity is `O(n)`. Without storing the levels it would be `O(n · d)`, which is `O(n^2)` on one long chain: about 5000050000 steps for `n = 100000`.

### What is the space complexity?

`O(n)` for the arrays `boss` and `level`, plus `O(d)` for the call stack (or the `path` list), where `d ≤ n` is the longest chain. On a chain that is 100000 frames, which is why the depth needed care.

### Interesting observations

- The leap of faith gave us a correct recursion in two lines. Making it **fast** and making it **safe** were two separate steps.
- Storing `level[i]` turns many climbs of the same chain into one. Shared bosses are where the saving comes from: in a star, nothing is repeated much; in a chain or a broom, almost everything is.
- The recursion and the loop do the same work in the same order. The loop just keeps its own stack in normal memory, where 100000 entries are cheap.
- A single pass in id order would be `O(n)` too, but only for inputs where every boss has a smaller id. The recursion works for any order because it goes to the boss first.

### Common mistakes

- Giving a top boss level 0 instead of 1: every answer is one too small.
- One pass `level[i] = level[boss[i]] + 1` in id order: wrong when a boss has a bigger id.
- Not storing the levels: correct, but about 5 · 10^9 calls on one long chain, a time limit exceeded.
- In the loop version, filling `path` from the start instead of popping from the end: the chain comes out upside down.
- Forgetting the second line with the largest level.
- In Java, deep recursion on `main`'s own stack: a `StackOverflowError` on judges with a small default stack. In Python, a plain recursion past 1000 calls: a `RecursionError`.

### Edge cases our tests check

One employee; two employees in both id orders; everyone a top boss; a star with its top boss at the first id and at the last id; a broom (a long chain with many people at its end); chains where every boss has the bigger id; two chains woven through odd and even ids; one chain of 100000 in shuffled ids, the deepest case; many short chains; and large random companies, both bushy and long and thin.

### Interview follow-ups

- "What if cycles were possible? Detect them." Use three states instead of two: unknown, **on the current climb**, and done. In the loop version, mark each person as "on the climb" when you push them. If the climb reaches a person who is "on the climb", you went round in a circle: that is a cycle. When the fill is over, mark the people as done. The same idea works in the recursion: mark `i` before the call to the boss, and if a call finds its person already marked "on the climb", report a cycle.
- "Print the whole chain of bosses for one employee." Climb from `i` and print each `x` until 0. With the levels known, the chain has exactly `level[i]` people.
- "New employees join one by one, each under an existing boss." Then `level[new] = level[boss] + 1` at once, because the boss is already known.
- "Do it top-down instead." Build the list of direct reports of every boss, then walk down from each top boss, giving each report the level of their boss plus 1. It is also `O(n)`, and with a queue it needs no deep recursion.

**Reflection links a new idea to an old one: the climb up the bosses is the same "trust the smaller call" recursion as before; storing each answer once makes it fast, and a list used as our own stack makes it safe at any depth.**
