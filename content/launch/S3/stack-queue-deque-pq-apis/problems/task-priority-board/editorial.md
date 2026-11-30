## Problem

**Tasks are added to a board, and each `next` takes the task with the highest priority, then the earliest time, then the smallest name. Print its name, or `IDLE` if the board is empty.**

```
Input:
8
add dishes 3 50
add taxes 9 70
add plants 3 20
next
add rent 9 60
next
next
next

Output:
taxes
rent
plants
dishes
```

taxes has priority 9, the highest on the board, so the 1st `next` takes it. Then rent arrives, also with priority 9, and it is taken next. dishes and plants are left, both with priority 3. plants was posted at time 20 and dishes at time 50, so plants goes first. The dictionary would put dishes first, but time is checked before the name.

## Understand The Problem

Let's not jump to code. Let's first read the statement slowly and pull out every fact we need.

Break the statement into parts:

- **3 rules, always in the same order.** First compare priorities: the bigger one goes first. Only if they are equal, compare times: the smaller one goes first. Only if those are equal too, compare names: the one that comes first in the dictionary goes first.
- **Priorities can be negative.** A task with priority −5 waits behind a task with priority 0.
- **The time is written on the card.** Cards are not added in time order, so the order of the `add` lines tells us nothing. Only the number matters.
- **Cards can be exactly the same.** 2 cards with the same name, priority and time are 2 tasks. Taking either one prints the same name.
- **`next` on an empty board prints `IDLE`** and changes nothing.
- **A task leaves the board when it is taken.** It never comes back.

The shape of the solution, before we know it:

```
read q -> for each line: add a task, or take the best task and print it -> print the lines of every next
```

> **Note:** Every `next` asks for "the best" task under a rule we invent ourselves. A priority queue can serve any order, as long as we teach it the order with a comparator. Writing that comparator correctly in C++ and in Java is the real lesson of this problem.

### Questions about the input

- How many lines? **From 1 to 2 · 10^4.**
- How big is a priority? **From −2 · 10^9 to 2 · 10^9.** Each one fits in a 32-bit `int`, whose range is −2147483648 to 2147483647. But the **difference** of 2 priorities can be as large as 4 · 10^9, which does not fit. Keep that in mind.
- How big is a time? **From 1 to 10^9.** A difference of 2 times is below 10^9, so it fits. We still will not subtract.
- How long is a name? **1 to 8 lowercase letters.** A name can be a prefix of another, like `ab` and `abc`. In dictionary order the shorter one comes first.

### Questions about the output

- How many lines? **1 for every `next`**, in order. An `add` prints nothing.
- What is on a line? A task name, or the word `IDLE`.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's solve a few small cases by hand, and watch what our hands do.

**Example 1:** the 8 lines above → `taxes`, `rent`, `plants`, `dishes`.

**Why this example?** It uses 2 of the 3 rules. 2 tasks share priority 9 and 2 share priority 3. For the pair with priority 3, the time and the name point in opposite directions: plants has the earlier time, and dishes has the smaller name. A solution that skips the time rule and goes straight to names prints dishes before plants.

**Example 2:** `next`, then `add zeta 5 10`, `add alpha 5 10`, then 3 times `next` → `IDLE`, `alpha`, `zeta`, `IDLE`.

**Why this example?** It starts and ends with an empty board, so it checks `IDLE`. And the 2 tasks agree on priority and time, so only the name can decide.

**Example 3:** `add low -2000000000 1`, `add high 2000000000 2`, `add mid 0 3`, then 2 times `next` → `high`, `mid`.

**Why this example?** The priorities are the smallest and the largest allowed. The answer is easy by hand. But a comparator that subtracts priorities computes 2 · 10^9 − (−2 · 10^9) = 4 · 10^9, which does not fit in an `int`. We will see below that such a program prints `mid` and then `low`.

What did we do by hand? For each `next` we looked over all the waiting cards and picked the best one. To compare 2 cards we used the rules in order, and stopped at the first rule where they differed. We never needed to sort all the cards. We only needed the best one, again and again, while new cards kept arriving.

Observations:

- The 3 rules together define 1 order on tasks, like the order of words in a dictionary: compare the 1st field, and only on a tie look at the 2nd, then the 3rd.
- Each `next` needs the first task in that order among the ones waiting.
- Tasks arrive and leave all the time, so the order must be kept up to date cheaply.

### Brute force

Let's first write something we are sure is correct. Keep the waiting tasks in a plain list. For each `next`, walk the whole list, keep the best task seen so far using the 3 rules, then remove it.

```
waiting = empty list
add:  append the task to waiting
next: if waiting is empty: print IDLE
      else: best = the task in waiting that goes first by the 3 rules
            remove best from waiting, print its name
```

This is clearly correct, because every `next` looks at every waiting task. How fast is it? With 10^4 adds and then 10^4 nexts, each `next` scans up to 10^4 tasks, so about 10^8 task comparisons in total. With q = 2 · 10^4 that might still pass in C++, but it would be very slow in Python. On a board with 10^6 tasks it would fail in every language. It is still a fine checker for small tests.

### Optimal

The container that hands back its "best" element in O(log n), and takes a new element in O(log n), is a **priority queue**, which is a binary heap inside. Our job is only to tell it what "best" means. Here is the plan:

```
board = priority queue ordered by: priority (big first), then time (small first), then name (small first)
add:  push the task
next: if board is empty: print IDLE
      else: print the name of the top, pop it
```

Why is this correct? The heap always gives back the element that goes first by its comparator, as long as the comparator is a proper order: it never says "a before b" and "b before a" at the same time, and it is consistent across 3 tasks. Our 3 rules compare the fields one after another, like a dictionary, and that is always a proper order. So the top of the heap is exactly the task our hands would pick.

Each `add` and each `next` costs O(log n) on a heap with `n` waiting tasks, so all `q` lines cost O(q log q).

The only hard part is the comparator. The 2 languages ask the question in **opposite** ways, and that is where most mistakes come from.

**C++: a comparator struct for `priority_queue`.** We write `priority_queue<Task, vector<Task>, ServeLater>`. The rule of `priority_queue` is: the comparator `cmp(a, b)` answers "is `a` less than `b`?", and the **largest** element comes out on top. So for us, "less" must mean "less urgent": `cmp(a, b)` returns `true` when `a` should be served **after** `b`.

```cpp
struct ServeLater {
    bool operator()(const Task& a, const Task& b) const {
        if (a.p != b.p) return a.p < b.p;           // lower priority is served later
        if (a.time != b.time) return a.time > b.time; // later time is served later
        return a.name > b.name;                     // larger name is served later
    }
};
```

Each line looks "backwards". That is correct. Now the tempting slip: write the comparator the natural way, as "`a` goes first": `a.p > b.p`, then `a.time < b.time`, then `a.name < b.name`. Run Example 1. The 1st `next` sees dishes (3, 50), taxes (9, 70) and plants (3, 20). With "a goes first" as "less", the element that is "largest" is the one that goes **last**: the lowest priority, and then the latest time. The program prints dishes. **But this gives the wrong answer!** The right answer is taxes. The whole output comes out as dishes, plants, taxes, rent, the exact reverse of the right order.

> **Note:** A C++ `priority_queue` comparator is a "less than", and the top is the largest. With `less<int>` the top is the biggest number. With your own struct, the top is the element that your function never calls "less" than any other. So write the comparator as "`a` is served after `b`". Then test it on 2 tasks by hand before you trust it.

The comparator must also be a **strict** order: it must return `false` when the 2 tasks are equal. Never use `<=` or `>=` inside it. A comparator that says "`a` before `a`" breaks the heap's promises, and with `sort` it is undefined behaviour.

You could also write the same comparator as a lambda and pass it with `decltype`, or define `operator<` on `Task`. Some people try a `tuple` instead, like `tuple<int, int, string>` with clever signs. That works for numbers, using `-time`, but a string cannot be negated. So for mixed directions, a struct comparator is the clearest tool.

**Java: a `Comparator` for `PriorityQueue`.** Java asks the opposite question. A `PriorityQueue` hands back the **smallest** element first, and `compare(a, b)` returns a negative number when `a` comes first. So the Java comparator says "`a` goes first" directly, with no flip:

```java
(a, b) -> {
    if (a.p != b.p) return Integer.compare(b.p, a.p); // bigger priority first
    if (a.time != b.time) return Integer.compare(a.time, b.time); // earlier time first
    return a.name.compareTo(b.name); // smaller name first
}
```

Notice `Integer.compare(b.p, a.p)` with `b` first: that is how we ask for the **bigger** priority first.

Now the famous Java trap. Many people write `return b.p - a.p;` because it is short. In maths, its sign is right. In an `int` it is not. Take high with 2 · 10^9 as `a` and low with −2 · 10^9 as `b`. Then `b.p − a.p` is −4 · 10^9. That does not fit, and Java wraps it around by 2^32 to 294967296, a **positive** number. So the comparator says "high goes after low", which is backwards. Worse, it is not even a consistent order any more, so the heap mixes things up in ways that are hard to predict. On Example 3 the program prints `mid` and then `low`, where the answer is `high` and then `mid`.

> **Note:** In Java comparators, never subtract to compare. Use `Integer.compare(x, y)`, `Long.compare(x, y)`, or `Comparator.comparingInt`. Subtraction is only safe when you can prove the difference always fits, and the next person who changes the limits will not check that proof.

Java also has a builder for comparator chains:

```java
Comparator.comparingInt((Task t) -> t.p).reversed()
          .thenComparingInt(t -> t.time)
          .thenComparing(t -> t.name)
```

2 details matter here. `reversed()` reverses **everything built so far**, so it must come right after the priority part, before the time and name parts. If you put it at the end, the times and names are reversed too. And the lambda needs the type `(Task t)`, or Java cannot work out the type before `reversed()`. One of our wrong solutions uses such a chain but forgets `thenComparingInt(t -> t.time)`. Then plants and dishes in Example 1 are ordered by name, and dishes comes out first.

The rest of the Java API is the same as in the other problems of this chapter. `offer` adds, and `poll` removes and returns the first task, or `null` when the queue is empty. The reference uses that `null` to print `IDLE`. A for-each loop over a `PriorityQueue` does not visit the tasks in order.

**Python: tuples in `heapq`.** Python compares tuples field by field, exactly like a dictionary order, and `heapq` is a min-heap. So the reference pushes `(-p, time, name)`. The minus sign makes a bigger priority come out first. Python integers never overflow, so `-p` is always safe. The time and the name are already in "smallest first" order.

**JavaScript and C: a hand-written heap with a `first(a, b)` function.** It returns `true` when `a` must be served before `b`, with the 3 rules in order. The heap keeps the task that goes first at `h[0]`. In C the priorities are read into `long long`, and names are compared with `strcmp`. In JavaScript numbers up to 2 · 10^9 are exact, and `a.name < b.name` compares strings in dictionary order.

## Writing The Solution

If the plan is clear, the code is short. Sanity checks first:

- Does a bigger priority go first, even when the priorities are −2 · 10^9 and 2 · 10^9?
- On equal priorities, does the earlier time go first?
- On equal priorities and times, does the smaller name go first, with `ab` before `abc`?
- In C++, does the comparator return `true` when `a` is served **after** `b`?
- In Java, does the comparator use `Integer.compare` and never subtraction?
- Does `next` on an empty board print `IDLE` without touching the heap?
- Is every answer added to 1 output buffer that is printed once?

[[code-tabs]]

The C++ and Java code have the same loop. An `add` reads the name, the priority and the time, and pushes 1 `Task`. A `next` either prints `IDLE`, or prints the name of the top task and removes it. In C++ the struct `ServeLater` is the 3rd template argument of `priority_queue`, and the answers go into 1 `string`. In Java a `BufferedReader` reads 1 line at a time, a `StringTokenizer` splits it, and `poll()` returns `null` on an empty board. The Python version pushes tuples `(-p, time, name)` and collects every line in the list `out`.

## Testing / Reflection

Let's run the code on a small board: mail and bill with priority 9 and times 40 and 10, cook and dust with priority 5 and time 30, then 5 `next` lines.

[[visual:board-dry-run]]

The 4 tasks go onto the board 1 by 1. The heap keeps the task that goes first at the front: after bill arrives, bill is at the front, because it has priority 9 and the earlier time, 10. The 1st `next` takes bill. The 2nd takes mail, the other task with priority 9. cook and dust have the same priority and the same time, so the name decides, and cook goes before dust. The 5th `next` finds the board empty and prints `IDLE`. The output is bill, mail, cook, dust, IDLE.

**Time complexity:** O(q log q). Each `add` is 1 push and each `next` is at most 1 pop, both O(log q) on a heap with at most `q` tasks. Each comparison looks at 2 numbers and at most 8 letters, so it is O(1).

**Space complexity:** O(q) for the tasks on the board.

Interesting observations:

- **A priority queue can serve any order you can write as a comparator.** Numbers, pairs, records with names: it only needs a proper "goes first" rule.
- **C++ and Java ask the question in opposite ways.** C++ wants "is `a` less urgent than `b`?", because its top is the largest. Java wants "does `a` come first?", because its top is the smallest.
- **Compare, never subtract.** The difference of 2 values that each fit in an `int` may not fit.
- **Rules with ties are dictionary orders.** Compare the 1st field, and look at the next one only on a tie.

How we tested it:

- The brute force, which scans every waiting task for each `next`, checked every small test.
- Tests with only 3 priorities and 4 times make the tie rules decide very often. They catch the chain that skips the time.
- Tests where every task has the same priority and time leave only the names, including prefixes like `ab` and `abc`.
- Tests with priorities at and near ±2 · 10^9 catch the subtracting comparator.
- Any `next` that sees 2 waiting tasks with different names catches the C++ comparator that is written the wrong way round.
- Tests with many `next` lines check `IDLE` on an empty board.

Common mistakes:

- Writing the C++ comparator as "`a` goes first".
- Using `<=` inside a comparator.
- Comparing priorities with `b.p - a.p` in Java.
- Putting `reversed()` at the end of a Java comparator chain.
- Skipping a tie rule, or checking the rules in the wrong order.
- Calling `top()` on an empty C++ heap, or ignoring the `null` from Java's `poll()`.
- Thinking that the order of the `add` lines is the time order.

Related problems in this chapter: `kth-largest-stream` (a heap whose default order already fits, or must be flipped) and `merge-sorted-streams` (a heap of pairs, where the comparator again decides what comes out first).

Interview follow-ups:

- **What if we must serve the lowest priority first?** Flip only the 1st rule: `a.p > b.p` in the C++ struct, `Integer.compare(a.p, b.p)` in Java. The time and name rules stay as they are.
- **What if `peek` should show the next task without taking it?** That is `top()` in C++ and `peek()` in Java. Both are O(1).
- **What if a task's priority can change while it waits?** A heap cannot find a task inside it quickly. Either push a new card with the new priority and skip old cards when they reach the top ("lazy deletion", with a version number per task), or keep the tasks in a C++ `set` or a Java `TreeSet` with the same comparator, where you can erase and re-insert 1 task in O(log n).
- **What if `next` takes the best 3 tasks at once?** Pop 3 times, or fewer if the board runs out. Each pop is O(log n).

**Revision card:** for "the best record by several rules", use a priority queue with 1 comparator that checks the rules in order. In C++ the comparator returns `true` when `a` is served **after** `b`, because the largest comes out on top. In Java it returns a negative number when `a` comes first, built with `Integer.compare`, never with subtraction. In Python push tuples like `(-p, time, name)`.

**Teach the heap your order with 1 careful comparator, then test it on 2 tasks by hand before you trust it.**
