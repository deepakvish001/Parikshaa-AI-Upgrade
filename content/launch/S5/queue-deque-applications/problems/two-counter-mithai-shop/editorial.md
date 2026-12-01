## Problem

**Two counters pack orders one at a time. Each arriving customer joins the counter with fewer people (a tie goes to `A`), and people who finish at the arrival minute have already left. Print each customer's counter and finish minute.**

```text
Input    Output
5        A 4
0 4      B 4
1 3      A 9
2 5      B 6
4 2      B 7
6 1
```

The third customer finds one person at each counter, so the tie sends them to `A`, where they wait until minute 4.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. In every simulation the questions that matter most are about **ties**: two things at the same moment, and two choices that look equal. This statement answers both, and the answers decide the output.

Let's break the statement into its **key parts**:

- There are **two lines**, and each line is served **first come, first served**. That is two queues.
- A customer counts the people at a counter, **including the one being served**.
- **Fewer people** wins; **equal** goes to `A`.
- A person whose packing ends at minute `a` has **already left** at minute `a`.
- Customers at the same minute choose **one after another**, in input order.
- Packing starts at `max(arrival, previous finish at that counter)`.
- We print the counter and the **finish minute**, which can be far beyond `2^31`.

Before any logic, let's write the shape of the functions we will fill in:

```cpp
queue<long long> qa, qb;   // finish times of the people at A and at B

int pickCounter(long long a);                           // 0 for A, 1 for B
long long joinCounter(int c, long long a, long long s); // returns the finish time
```

We don't know every line yet. But we know what a counter is in our program: a queue of finish times. The front of the queue is the person being served, the back is the last person who joined.

### Questions about the input

- Are the customers sorted by arrival? **Yes**, the arrival times never go down.
- Can two customers arrive at the same minute? **Yes**, and they choose in input order.
- Can a customer arrive when the shop is empty? **Yes.** Then it is a tie, `0` people against `0`, and they go to `A`.
- How big are the numbers? `a` and `s` are **up to `10^9`**, and up to `30000` customers.

### Questions about the output

- What do we print? **The counter letter and the finish minute**, one line per customer, in input order.
- Can the finish minute pass `2147483647`? **Yes.** Three customers with `s = 10^9` at the same counter already reach `3 · 10^9`. Use `long long` / `long`.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
0 10, 0 10, 0 10, 0 10   ->  A 10, B 10, A 20, B 20
```

**Why this example?** Everyone arrives at once. The first goes to `A` (tie at 0 and 0), the second to `B` (1 against 0), the third to `A` (tie at 1 and 1), and so on. It shows the tie rule and "choose one by one".

```text
0 2, 2 2   ->  A 2, A 4
```

**Why this example?** The first person finishes at minute 2, exactly when the second arrives. By the rule, the first has left, so `A` has 0 people and the tie sends the second to `A` again. If we counted the first person as still there, the second would go to `B` and finish at 4 as well, but on the wrong counter.

```text
0 1, 0 100, 1 1   ->  A 1, B 100, A 2
```

**Why this example?** At minute 1, `A` is free again while `B` is still busy. The line lengths change over time, so we must update them at every arrival, not only count how many joined.

We will use the first sample for the hand run: it has an empty shop, a tie, two people leaving at the same minute, and a person leaving exactly at an arrival.

Some observations:

- In one line, people finish **in the order they joined**, because the counter serves them one by one. So the earliest finish time is always at the **front** of the queue.
- That means "who has left by minute `a`?" is answered by popping from the front while the front finish time is at most `a`. We never need to look in the middle.
- The new customer's start time depends only on the **last** person at that counter, the back of the queue.

### Why a queue and not just a counter of people?

A first idea is to keep two numbers, "people at `A`" and "people at `B`", add 1 when someone joins and take 1 when someone leaves. Joining is easy. But **when** does someone leave? To know that, we must know each person's finish time, and in which order they finish. A queue stores exactly that: the finish times, in the order the people will leave. The size of the queue is then the number of people, for free.

There is also a reason why a queue is enough and we do not need to sort. At one counter, the finish times only grow: each new person starts at or after the previous finish and needs at least 1 minute. So the finish times in one queue are in increasing order from front to back, and "everyone who finished by minute `a`" is always a block at the **front**. A queue gives us that block with `pop` from the front.

### Brute force

The most direct idea: for every new customer, look at every earlier customer.

```python
people = [0, 0]
last = [0, 0]
for c, f in done:          # every earlier customer: counter and finish
    if f > a:
        people[c] += 1     # still in the shop at minute a
    last[c] = max(last[c], f)
c = 0 if people[0] <= people[1] else 1
finish = max(a, last[c]) + s
```

It is correct, and it is a good way to check the rules: "still in the shop" is exactly "finish time is after `a`". But each customer scans all earlier customers, so the total is `O(n^2)`: with `30000` customers about `4.5 · 10^8` steps. Too slow in Python, and wasteful anywhere.

### Optimal

Keep the people who are **still in the shop** in two queues, `qa` and `qb`, as their finish times.

- **`pickCounter(a)`**: for each queue, while it is not empty and its front finish time is `≤ a`, pop the front. Those people have left. Then return `0` if `qa` has **no more** people than `qb`, else `1`.
- **`joinCounter(c, a, s)`**: let `q` be the chosen queue. The start is `a` if `q` is empty, else `max(a, back of q)`. The finish is `start + s`. Push it at the back and return it.

```python
def pick_counter(a):
    for q in (qa, qb):
        while q and q[0] <= a:
            q.popleft()
    return 0 if len(qa) <= len(qb) else 1


def join_counter(c, a, s):
    q = qa if c == 0 else qb
    start = max(a, q[-1]) if q else a
    finish = start + s
    q.append(finish)
    return finish
```

Why is `start = max(a, back)` right? The back is the finish time of the last person in that line. Our customer can start only after that person is done, and not before arriving. If the line is empty, nobody is ahead, and the start is just `a`.

Let's run it by hand on the first sample, from index 0:

```text
i  a  s   leave (pop fronts <= a)   qa      qb      choose   start  finish
0  0  4   -                          []      []      A (0<=0)  0      4
1  1  3   -                          [4]     []      B (1>0)   1      4
2  2  5   -                          [4]     [4]     A (1<=1)  4      9
3  4  2   pop 4 from qa, 4 from qb   [9]     []      B (1>0)   4      6
4  6  1   pop 6 from qb              [9]     []      B (1>0)   6      7
```

At minute 4 two people finish at the same moment and leave before customer 3 looks. At minute 6 the person at `B` finishes exactly when customer 4 arrives; by the rule they have left, so `B` is empty and customer 4 starts at once. The output is `A 4`, `B 4`, `A 9`, `B 6`, `B 7`, as expected.

> **Note:** The order inside one minute matters three times here: people who finish at minute `a` leave **first**, then the customers of minute `a` choose **one by one**. Write such rules as comments next to the line of code that does them. In this code, `<= a` in the pop loop is the first rule, and handling the customers in a simple loop is the second.

Now the second sample: three customers at minute `1000000000`, each needing `1000000000`. The first goes to `A` and finishes at `2000000000`. The second goes to `B` (1 against 0) and also finishes at `2000000000`. The third sees 1 and 1, a tie, goes to `A`, starts at `2000000000` and finishes at `3000000000`. That value does not fit in a 32-bit `int`, whose largest value is `2147483647`.

### Thinking in events

It helps to see the whole run as a list of events in time order. Each customer brings two events: **arrive** at minute `a` and **leave** at their finish minute. Our rules say that at one minute, all leave events come before all arrive events, and arrive events come in input order. We never build this list, but our code follows it exactly:

1. A new customer arrives at minute `a`.
2. Before anything else, we process every leave event with time `≤ a` that has not been processed yet. They are the fronts of the queues.
3. Then the customer chooses and becomes a future leave event at the back of one queue.

Because the arrivals come sorted, we never have to go back in time. A leave event that we have not processed yet always has a time larger than the current arrival. This is the "jump to the next event" habit of the lesson: we never tick minute by minute, which would be hopeless with times up to `10^9`.

A wrong turn worth seeing: "a person is in the shop until their finish minute, so pop only when the finish is **before** `a`".

```python
while q and q[0] < a:      # wrong here: someone finishing at minute a is still counted
    q.popleft()
```

On the first sample, at minute 4 both people who finish at 4 would still be counted. Then `A` has 2 people and `B` has 1, and customer 3 goes to `B`, which is still the right counter by luck. But at minute 6 the person at `B` who finishes at 6 stays in the count: `A` has 1 and `B` has 1, the tie sends customer 4 to `A`, and it finishes at 10 instead of 7. **Lesson: one character, `<` against `<=`, is a whole rule of the statement. Read the tie rules and test them with an example where two events land on the same minute.**

A second wrong turn: comparing with `<` when choosing the counter, `0 if len(qa) < len(qb) else 1`. Then every tie goes to `B`, starting with the very first customer, who finds both counters empty.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Do we pop with `<= a`, so a person finishing at the arrival minute has left? Yes.
- Do we pop from **both** queues before comparing? Yes, the loop goes over `qa` and `qb`.
- Does a tie go to `A`? Yes, `<=` in the comparison.
- Is the start `max(a, back)` and only `a` when the queue is empty? Yes.
- Are the times 64-bit? Yes: `long long` in C++ and C, `long` in Java. In JavaScript the times stay below `2^53`, so plain numbers are exact.
- Are customers handled in input order? Yes, a plain loop.

In C and JavaScript we build each queue on an array with a `head` index. Every customer joins exactly once, so an array of `n` cells per counter is enough, and popping is just `head++`.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: at each arrival the finished people leave from the fronts first, then the customer joins the shorter line and gets a finish time.

[[visual:mithai-counters-dry-run]]

### What is the time complexity?

Each customer is **pushed once**, into one queue, and **popped at most once**. The pop loops may pop several people at one arrival, but over the whole run they pop at most `n` people in total. So the whole simulation is `O(n)`: the time complexity is linear, about `60000` queue steps for the largest test, against `4.5 · 10^8` for the brute force.

This kind of argument, "a loop inside a loop, but each item is touched once in total", is **amortized** counting. You saw it in the two-stack queue of the lesson, and you will see it again many times.

### What is the space complexity?

The two queues together hold at most `n` finish times: `O(n)`.

### Interesting observations

- We never store "how many people are at `A`" as a separate number. The size of the queue **is** that number, and it is always correct because finished people are popped before we look.
- The front of a counter's queue is always the person who finishes first. That is why popping only from the front is enough. If a counter could serve people in any order, we would need a different structure.
- The tie rules are not decoration. Our tests have many arrivals at the exact minute someone finishes, and many bursts of customers at the same minute.
- The choice rule looks only at the number of people, not at how long their orders are. So a customer can join a short line behind one huge order and finish later than if they had joined the longer line. The statement asks for this rule, so we follow it, even when it is not the smartest choice for the customer.
- Waiting time is easy to add: it is `start - a`. A shop owner might ask for the longest wait of the day.

### How to test your own code

Before you submit, try these small cases by hand:

- `0 2` then `2 2`: the second must go to `A` and finish at 4.
- Four customers at minute 0: the counters must go `A`, `B`, `A`, `B`.
- `1000000000 1000000000` three times: the third must print `3000000000`, not a negative number.
- A customer after a long gap, when both counters are empty: `A`, and finish `a + s`.

### A second look at the brute force

The brute force is still useful after you have the fast solution. It does not use queues at all: it reads the rules straight from the statement, "a person is in the shop at minute `a` when their finish is after `a`". If the fast solution and the brute force print the same lines on a few hundred random small tests, you can trust your pop loop and your tie rule. Our tests were built the same way: the brute force runs on every small test and must agree with the reference.

### Common mistakes

- Popping with `< a` instead of `<= a`.
- A tie going to `B` because of `<` in the comparison.
- Popping only from the chosen counter's queue, so the other line looks longer than it is.
- Starting the packing at `back` even when the customer arrives later than `back`: the start must be `max(a, back)`.
- `int` finish times, which wrap past `2147483647`.
- Counting all customers who ever joined a counter instead of those still there.

### Edge cases our tests check

A single customer, bursts where everyone arrives at the same minute, arrivals at exactly the minute someone finishes (two people at once, too), an empty shop after a long gap, one counter free while the other is busy, the largest times with finish times over `10^13`, and `30000` customers.

### Interview follow-ups

- "There are `k` counters, not two." Keep `k` queues. To choose, you need the counter with the fewest people and the smallest index; with small `k`, a loop over the counters is fine.
- "A customer leaves the line if the wait is longer than `w` minutes." Compute `start - a` before pushing; if it is too long, do not push.
- "Customers choose the counter where they would **finish earlier**, not the one with fewer people." Then the choice depends on the back of each queue: compare `max(a, back)` for both counters. The queues are still needed to know who has left.
- "Print each counter's busy minutes at the end of the day." Add `s` to the chosen counter's total.

**Reflection: a simulation is a few queues plus the exact rules for ties. Pop what is finished before you look, compare with the exact sign the statement asks for, and every customer costs one push and one pop.**
