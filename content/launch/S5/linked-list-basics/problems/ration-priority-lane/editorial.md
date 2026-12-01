## Problem

**A ration line takes three events: `join v` at the end, `vip v` at the front, and `serve` from the front. Run them on a linked list with a head and a tail, each in O(1), and print what each `serve` gives and the line at the end of the day.**

```text
Input           Output
1               7
9               101
join 101        205
vip 7           empty
join 205        4 9
serve
serve
serve
serve
join 9
vip 4
```

The line becomes `7 101 205`, three serves empty it, the fourth finds nobody, and then `9` and `4` start a new line: `4 9`.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Here the most useful question is "can the line become empty and then fill up again?" The answer is yes, and almost every bug in this problem lives in that moment.

Let's break the statement into its **key parts**:

- The line is a **singly linked list**. The **head** is the person at the counter. The **tail** is the last person.
- `join v` adds a node **after the tail**.
- `vip v` adds a node **before the head**.
- `serve` removes the **head** and prints its card. On an empty line it prints **`empty`**. This is important: the word, not 0, and the line stays as it was.
- At the end of the day we print the whole line, or **`empty`**.
- Each day starts from an **empty** line.

So we need to reach **both ends** of the list at once: the front for `vip` and `serve`, the back for `join`. A singly linked list gives us the front for free. For the back we keep a second pointer.

Before any logic, let's write the shape of the three functions we will fill in:

```cpp
void join(int& head, int& tail, int v) {
    // new node with next = null, linked after the tail
}

void vip(int& head, int& tail, int v) {
    // new node linked in front of the head
}

int serve(int& head, int& tail) {
    // empty line: return 0, the caller prints "empty"
    // otherwise: remove the head node and return its card
}
```

We don't know every line yet. But we know that each function may change `head`, `tail` or both, so both come in by reference. We also know that 0 can mean "nobody", because card numbers start at 1.

### Questions about the input

- Can `serve` come when the line is empty? **Yes.** It can even be the very first event of the day.
- Can a `vip` come to an empty line? **Yes.**
- Can a card number come twice? **Yes.** Two people, two nodes.
- How many events in one day? **Up to 5 · 10^4.**
- Is the line empty at the start of every day? **Yes.**

### Questions about the output

- How many lines does a day print? **One per `serve`, plus one for the final line.**
- What if the line is empty at the end? **The word `empty`.**
- Can an answer be ambiguous? **No.** The events fix the line exactly.

> **Note:** These questions look small, but each "yes" above is a test case. A program written while thinking "a VIP always comes to a busy line" fails the moment a VIP is the first person of the day.

### The three states of the line

It helps to name the shapes the line can have, because each operation behaves a little differently on each:

```text
empty:      head = null, tail = null
one person: head = tail = [x], x.next = null
many:       head = [a] -> ... -> [z] = tail, z.next = null
```

The rule we will keep true after **every** event is:

- head is null **exactly when** tail is null, and
- if they are not null, tail is the last node, reached from head by following `next`, and its `next` is null.

Every bug we will see breaks one half of this rule.

### What to store

In the array pool, each person who arrives gets the next free node number: `val[node]` is the card and `nxt[node]` the next person. Node `0` is null, so `head = 0` means an empty line. A served node is simply left behind in the pool; nothing points to it any more. With real nodes in C++ you would `delete` it in `serve`; in Java and Python the garbage collector takes care of it.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
join 5, serve                         ->  5 / empty
```

**Why this example?** The smallest day where the line goes from empty to one person and back to empty. The `serve` must clear the head **and** the tail.

```text
vip 8, join 9, join 10                ->  8 9 10
```

**Why this example?** A VIP comes to an empty line. That VIP is also the last person, so the next `join` must go after the VIP. If `vip` forgot the tail, the `join` would not know where the end is.

```text
join 1, serve, vip 2, join 3, serve, serve   ->  1 / 2 / 3 / empty
```

**Why this example?** The line empties and fills again. If `serve` left the tail pointing at the old node of card 1, the `vip` would see a tail that is not null and keep it, and the `join` would link card 3 after a node that is no longer in the line. Card 3 would be lost.

```text
serve, serve, join 3, serve           ->  empty / empty / 3 / empty
```

**Why this example?** Serves on an empty line must print `empty` and change nothing, not crash and not print 0.

We will use the first sample for the hand run. It has all three events, a `serve` on an empty line, and a line that empties and fills again.

Some observations:

- `vip` is exactly the head insert from the notice-board problem, and `join` is exactly the tail append from the registration problem. The new part is that they share one list, and that `serve` removes from it.
- Every operation touches only the ends. Nothing in the middle ever changes. That is why O(1) per event is possible.
- `serve` and `vip` both work at the head, so a VIP who arrives is the next person served. The line behaves like a queue at one end and like a stack at the other.

### Brute force

The most direct idea keeps only the head. `vip` and `serve` are easy at the head. For `join`, walk from the head to the last person and link after them:

```python
def join(val, nxt, head, v):
    node = new_node(v)
    if head == 0:
        return node
    last = head
    while nxt[last] != 0:
        last = nxt[last]
    nxt[last] = node
    return head
```

It is correct. But how much does it cost? If a day is `5 · 10^4` joins with no serves, the k-th join walks about k nodes. The total is about

```text
1 + 2 + ... + 50000  =  50000 · 50001 / 2  ≈  1.25 · 10^9 steps
```

That is too slow for a 1 second limit, and our tests have such a day. With real nodes from `new`, the nodes sit all over memory, and each step is a cache miss, so it is even slower.

Another "simple" idea is a plain array: `append` for `join`, `insert(0, v)` for `vip`, `pop(0)` for `serve`. It is correct too, and our `brute.py` checker does exactly this. But `insert(0)` and `pop(0)` shift every element by one place, so each costs O(length). A day of many VIPs and serves is O(q^2) again.

Both slow ideas have the same cure: keep a pointer to **each** end you work at, so no operation ever has to walk.

### Optimal

We keep `head` and `tail`. Let's design each operation with boxes and arrows, and then ask the two questions for each one: "what if the line was empty before?" and "what if it is empty after?"

**join v.** The new node `x` will be the last node, so `x.next = null`.

```text
before:   head -> [7] -> [101] -> null          tail = [101]
step 1:   x = [205], x.next = null
step 2:   tail.next = x                         [7] -> [101] -> [205] -> null
step 3:   tail = x                              tail = [205]
```

Empty before? Then there is no tail to link from. `x` is the only person, so `head = x` instead of step 2. Step 3 still runs: `tail = x`.

Empty after? Never: `join` always adds a person.

**vip v.** The new node `x` goes in front of the head.

```text
before:   head -> [101] -> null                 tail = [101]
step 1:   x = [7], x.next = head                [7] -> [101] -> null
step 2:   head = x                              head = [7]
```

Empty before? Then `head` was null, so step 1 sets `x.next = null` and step 2 makes `x` the head. But `x` is also the **last** person, and the tail is still null. So we add: if tail is null, `tail = x`. This is the line people forget.

Empty after? Never.

**serve.** Remove the head node.

```text
before:   head -> [7] -> [101] -> [205] -> null
step 1:   node = head; card = node.val          card = 7
step 2:   head = node.next                      head -> [101] -> [205] -> null
```

Empty before? Then there is nobody to serve. Return "nobody" and change nothing.

Empty after? That happens when the node we removed was the only one: `head` became null. The tail still points at the removed node. So we add: if head is now null, `tail = null`. This is the other line people forget.

Here is the whole plan in the array pool, with `0` for null:

```python
def join(val, nxt, head, tail, v):
    node = len(val)
    val.append(v)
    nxt.append(0)
    if head == 0:
        head = node
    else:
        nxt[tail] = node
    tail = node
    return head, tail


def vip(val, nxt, head, tail, v):
    node = len(val)
    val.append(v)
    nxt.append(head)
    head = node
    if tail == 0:
        tail = node
    return head, tail


def serve(val, nxt, head, tail):
    if head == 0:
        return head, tail, 0
    node = head
    head = nxt[node]
    if head == 0:
        tail = 0
    return head, tail, val[node]
```

`serve` returns 0 for "nobody", and the caller prints `empty`. A card number is never 0, so 0 cannot be confused with a real card.

Let's run the first sample by hand. Each new person takes the next node number:

```text
event      node  head  tail  line after       printed
join 101    1     1     1    101
vip 7       2     2     1    7 101
join 205    3     2     3    7 101 205
serve       -     1     3    101 205          7
serve       -     3     3    205              101
serve       -     0     0    (empty)          205      <- tail reset
serve       -     0     0    (empty)          empty
join 9      4     4     4    9
vip 4       5     5     4    4 9
end of day                                     4 9
```

Look at the third `serve`. Card 205 was the only person, so `head` becomes 0, and the reset makes `tail` 0 as well. Then `join 9` sees an empty line and makes node 4 both the head and the tail. Without the reset, `join 9` would still work here, because it checks `head`, but a `vip` right after the emptying would not.

> **Note:** Pick **one** test for "the line is empty" and keep it true everywhere. We use `head == 0` in `join` and `serve`, and `tail == 0` in `vip`. That is only safe because our rule says head and tail are null together. If one of them can be stale, the two checks disagree, and the list breaks.

#### Why the rule stays true

Let's check the rule "head is null exactly when tail is null, and tail is the last node" after each operation, assuming it was true before.

- `join` on an empty line: head and tail both become `x`, and `x.next` is null. True.
- `join` on a non-empty line: the old tail links to `x`, `x.next` is null, the tail moves to `x`. `x` is now the last node. True.
- `vip` on an empty line: head becomes `x`, `x.next` is null, and tail becomes `x`. True.
- `vip` on a non-empty line: `x` goes in front; the last node does not change, and neither does the tail. True.
- `serve` on an empty line: nothing changes. True.
- `serve` on a line of one person: head becomes null, and the reset makes tail null. True.
- `serve` on a longer line: head moves to the second node; the last node does not change. True.

Seven cases, all safe. This kind of case list is the best way to convince yourself, and an interviewer, that a pointer program is right.

### Wrong turns worth seeing

**Wrong turn 1: the tail is not reset.** Many programs write `serve` as two lines, `card = head.val; head = head.next`, and stop. Run the third example on it:

```text
join 1     head = tail = [1]
serve      prints 1; head = null, tail still = [1]   (stale)
vip 2      head = [2]; tail is not null, so it stays [1]
join 3     head is not null, so [1].next = [3]; tail = [3]
serve      prints 2; head = [2].next = null
serve      prints empty    -- card 3 was never in the line
```

Card 3 was linked after card 1's old node, which nobody can reach any more. **Lesson: an operation that can make the list empty must clear every pointer into it, not only the head.**

**Wrong turn 2: `vip` forgets the tail.** If `join` decides "the line is empty" by checking `tail == 0`, then after a `vip` on an empty line the tail is 0 while the head is the VIP. The next `join` makes its own node the head, and the VIP disappears from the line. On the second sample this prints `60` for the first serve instead of `50`. **Lesson: the first node of a list is both ends; whoever creates it must set both.**

**Wrong turn 3: `serve` without the empty check.** With the array pool, `val[0]` is 0, so a `serve` on an empty line prints `0` instead of `empty`. With real nodes it is worse: `head->val` on a null pointer crashes. **Lesson: before you read from the head, ask whether there is a head.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does `join` set the new node's next to **null**? Yes.
- Does `join` on an empty line set the **head**, and does every `join` move the tail? Yes.
- Does `vip` on an empty line set the **tail**? Yes.
- Does `serve` check for an empty line **first**? Yes.
- Does `serve` reset the tail when the line becomes empty? Yes.
- Are head and tail reset at the start of every day? Yes.
- Is the final line `empty` when the head is null? Yes.

The C++, Java and C solutions keep `head` and `tail` where every function can change them: by reference in C++, as static fields in Java, as pointers in C. The Python solution returns the new values. The logic is the same in all of them.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample: the joins move the tail, the VIP moves the head, the serves walk the head forward, and the last serve resets the tail.

[[visual:ration-lane-dry-run]]

### What is the time complexity?

Each event changes at most two links and two pointers: O(1). A day of `q` events is O(q), and the final print walks the line once, O(q) at most. The time complexity over all days is O(5 · 10^4). The walk-to-the-end idea was O(q^2), about `1.25 · 10^9` steps on a long day.

### What is the space complexity?

One node per `join` or `vip`: O(q). In the array pool a served node is not reused, which is fine here because the pool has room for every event of the day.

### Interesting observations

- Our list is used as a **queue** (in at the back, out at the front) and as a **stack** (in at the front, out at the front) at the same time. A structure that adds at both ends but removes only at the front is sometimes called an output-restricted deque.
- The only reason we need `tail` is `join`. If there were no `join`, the head alone would do. If there were also "the last person leaves", a singly linked list would not be enough: removing the tail needs the node before it, so we would need a doubly linked list.
- Most of the code is about the empty line. The "many people" case is the easy one.
- Library queues do all of this for you: `std::deque` in C++, `ArrayDeque` in Java, `collections.deque` in Python. Writing it once by hand shows you what they protect you from.

### Common mistakes

- `serve` that leaves the tail on the removed node.
- `vip` that does not set the tail when the line was empty.
- `serve` that reads the head without checking for an empty line.
- `join` that walks to the end instead of using the tail.
- Not resetting head and tail between days.
- Printing `0` or a blank line instead of `empty`.

### Edge cases our tests check

A `serve` as the very first event; only serves; a `vip` on an empty line followed by joins; the line emptying and filling again many times; only joins on a day of `5 · 10^4` events; only VIPs; the same card several times; and many short days back to back.

### Interview follow-ups

- "Also support `leave`, where the last person in the line gives up and goes home." With a singly linked list that is O(n), because we need the node before the tail. A doubly linked list (`prev` pointers too) makes it O(1).
- "Print the length of the line after every event." Keep a counter: +1 on `join` and `vip`, −1 on a successful `serve`.
- "Use a fixed array, no pool growth." A circular buffer with a front index and a size does `join`, `vip` and `serve` in O(1) too, as long as the line never exceeds the buffer.
- "Two counters serve from the same line." `serve` is still O(1); only the order of the printed lines changes.

**Reflection: a list with two ends needs two pointers, and the empty list is the one state where both of them must change together; check that state for every operation and the rest takes care of itself.**
