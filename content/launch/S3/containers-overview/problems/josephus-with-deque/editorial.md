## Problem

**`n` children sit in a circle. Counting starts at child 1, and the child on count `k` leaves; counting starts again at the next child. Print the order in which the children leave.**

```
Input:
7 3

Output:
3 6 2 7 5 1 4
```

The counts 1, 2, 3 land on children 1, 2 and 3, so child 3 leaves first. Counting starts again at child 4: 4, 5, 6, and child 6 leaves. Then 7, 1, 2, and child 2 leaves. Then 4, 5, 7, and child 7 leaves. Then 1, 4, 5, and child 5 leaves. Then 1, 4, 1, and child 1 leaves. Child 4 is the last one.

## Understand The Problem

This is an old counting-out game. Children play it to choose who is "it". The rules are simple, but they hide 2 small questions that decide whether your answer is right.

> **Note:** In an interview, ask 2 things before you code: "Where does the first count start?" and "After a child leaves, does the next count start at the child after them?" Here the answers are "at child 1" and "yes". Change either one and the whole order changes.

Break the statement into parts:

- **The children sit in a circle.** After child `n` comes child 1 again.
- **The count starts at child 1.** Child 1 hears "1".
- **The child on count `k` leaves.** They are gone for good and are never counted again.
- **The next count starts at the next child still sitting.** That child hears "1".
- **`k` can be larger than the number of children left.** Then the count simply goes round again. With 2 children and k = 5, the count goes A, B, A, B, A, and A leaves.

The shape of the solution, before we know it:

```
circle = children 1..n
while children are left:
    count k children, going round
    the k-th one leaves: print them
```

### Questions about the input

- How many children? **From 1 to 10^5.**
- How big is `k`? **From 1 to 10.** This small limit is a big hint about speed. If we spend about `k` steps per child who leaves, the total is about n · k ≤ 10^6 steps, which is tiny. So the plan can be: really count, child by child.
- Can `k` be 1? **Yes.** Then the first child counted leaves every time.

### Questions about the output

- How many numbers? **Exactly `n`, on 1 line.** Every child leaves once.
- Is the order unique? **Yes.** The rules leave no choice.

So the task is a pure simulation. The only question is which container makes each step cheap.

## Coming Up With The Solution

Let's play the game by hand on 3 small circles.

**Example 1:** n = 7, k = 3 → `3 6 2 7 5 1 4`.

**Why this example?** The count wraps around the circle many times. Child 2 leaves only after the count has passed child 7 and come back to the start. A solution that forgets the wrap stops early.

**Example 2:** n = 5, k = 1 → `1 2 3 4 5`.

**Why this example?** With k = 1, nobody is ever skipped. The children leave in their own order. It shows that the number of children we skip is k − 1, not k. Here that is 0.

**Example 3:** n = 4, k = 6 → `2 1 4 3`.

**Why this example?** `k` is bigger than the circle. The count goes 1, 2, 3, 4, 1, 2, so child 2 leaves. From child 3, the count goes 3, 4, 1, 3, 4, 1, and child 1 leaves. Then from child 3 the count goes 3, 4, 3, 4, 3, 4, and child 4 leaves. Child 3 is last. A solution must go round more than once without breaking.

Now look at what we really did with our finger. At every moment there is 1 special child: the one who will hear the next count. Let's keep the circle as a line that **starts with that child**.

For Example 1 the line starts as `1 2 3 4 5 6 7`. Child 1 is counted and stays. In our line that means: take child 1 from the front and put them at the back. Now it is `2 3 4 5 6 7 1`. Child 2 is counted and stays: `3 4 5 6 7 1 2`. Child 3 hears "3" and leaves. We remove child 3 from the front: `4 5 6 7 1 2`. And child 4, the next to be counted, is at the front again. The rule keeps working by itself.

Observations:

- Counting a child who stays is **front to back**.
- Counting the child who leaves is **remove the front**.
- So for each child who leaves we do k − 1 "front to back" moves, then 1 "remove front".
- We never touch the middle of the line. Only the 2 ends.

That last point picks the container for us.

### Brute force

The most direct code keeps the children in their seats and marks who has left:

```
sitting[1..n] = true
pos = 0
repeat n times:
    count = 0
    while count < k:
        pos = next seat after pos (n wraps to 1)
        if sitting[pos]: count += 1
    sitting[pos] = false
    print pos
```

This is clearly correct. It walks round the real circle and counts only the children who are still sitting.

How slow is it? Late in the game most seats are empty. When only a few children are left, the walk passes many empty seats to find k children who are still sitting. In the worst case 1 removal walks past about `n` seats, and there are `n` removals. That is O(n^2), about 10^10 steps for n = 10^5. Far too slow.

Let's put a number on it. Say 2 children are left, in seats 1 and `n`. To count k = 10 of them, the walk goes round the circle about 5 times. That is about 5 · n seats for 1 removal. The last few hundred removals all look like this, and they alone cost billions of steps.

> **Note:** The brute force wastes time on children who have already left. A good container simply does not keep them. Once a child leaves, they should cost nothing.

### Optimal

We need a line with 2 fast operations: remove from the front, and add at the back. That is exactly what a double-ended queue, a **deque**, is for.

**C++:**

```cpp
deque<int> circle;
for (int i = 1; i <= n; i++) circle.push_back(i);
while (!circle.empty()) {
    for (int c = 1; c < k; c++) {
        int child = circle.front();
        circle.pop_front();
        circle.push_back(child);
    }
    print(circle.front());
    circle.pop_front();
}
```

`front()` reads the first child, `pop_front()` removes them, and `push_back()` adds at the back. All 3 are O(1). Inside, a `deque` keeps the items in a few fixed-size blocks, so it can grow at both ends without shifting anything.

**Java:**

```java
ArrayDeque<Integer> circle = new ArrayDeque<>(n);
for (int i = 1; i <= n; i++) circle.addLast(i);
while (!circle.isEmpty()) {
    for (int c = 1; c < k; c++) circle.addLast(circle.pollFirst());
    print(circle.pollFirst());
}
```

`pollFirst()` removes and returns the front, and `addLast()` adds at the back. Both are amortised O(1). An `ArrayDeque` is a **circular array** inside: it keeps a head index and a tail index, and wraps them around the end of the array. In a way, the container itself is a circle, just like our children.

How does the deque grow? In C++ a `deque` adds a new block when an end runs out of room, so it never copies the old items. In Java an `ArrayDeque` doubles its array when it is full, which is O(n) once in a while but amortised O(1). Here the circle only shrinks: it starts with `n` children and never holds more. We pass `n` as the starting capacity in Java, so it never grows at all.

**What does it cost?** Each child who leaves costs k − 1 moves plus 1 removal, so k steps. In total that is n · k steps, at most 10^5 · 10 = 10^6. Each step is O(1). That runs in a few milliseconds in C++.

Let's check Example 3 with the deque. Start: `1 2 3 4`, k = 6, so 5 moves per removal. After 5 moves: `2 3 4 1`. Remove 2. Now `3 4 1`, 5 moves: `4 1 3`, `1 3 4`, `3 4 1`, `4 1 3`, `1 3 4`. Remove 1. Now `3 4`, 5 moves end with `4 3`. Remove 4. Then `3`, 5 moves leave it alone. Remove 3. The output is `2 1 4 3`, as by hand. The wrap came for free.

Now the tempting wrong turn. "Every k-th child" sounds like "move k children", so many people write the inner loop as `for (c = 1; c <= k; c++)`.

**But this gives the wrong answer!** Take Example 1. Starting from `1 2 3 4 5 6 7`, 3 moves give `4 5 6 7 1 2 3`. Then we remove the front, which is child 4. But child 3 was the one on count 3. We moved them to the back with the others. The child who hears "3" must be the one we remove, so only the k − 1 children before them move. Check with k = 1 to be sure: 0 moves, and the first child leaves. That matches Example 2.

The second trap is the container. A `vector` in C++ or an `ArrayList` in Java also has a front and a back. So people write:

```cpp
circle.push_back(circle.front());
circle.erase(circle.begin());     // O(n): shifts every other child left
```

It gives the right order. But `erase(begin())` must move every other child 1 slot to the left, because a vector keeps its items in 1 block that starts at index 0. With `n` children that is O(n) per move. There are about n · k moves, so this is about n^2 · k / 2 = 5 · 10^10 element moves for n = 10^5 and k = 10. On our machine it took about 4 seconds in C++, and Java's `remove(0)` was just as slow. The deque took 0.01 seconds.

> **Note:** A vector is fast at its back only. Its front costs O(n), for both insert and erase. If your loop takes from the front again and again, that is the signal to switch to a `deque` (C++) or an `ArrayDeque` (Java).

Let's put the 3 candidates side by side for our 2 operations. A `vector` or `ArrayList`: add at the back O(1), remove from the front O(n). A `deque` or `ArrayDeque`: both O(1). A linked list: both O(1), but with 1 separate node per child and slow memory jumps. Only the deque is fast at both things we do, and it keeps the children close together in memory. That is the whole reason for the choice.

Could we use a plain queue? Yes. We only ever remove from the front and add at the back, which is first in, first out. `std::queue<int>` in C++ is a thin wrapper around a `deque`, with `front()`, `pop()` and `push()`. In Java, `Queue<Integer> q = new ArrayDeque<>()` with `poll()` and `offer()` does the same. We use the deque by name because the chapter is about choosing it, but the queue is the same container underneath.

## Writing The Solution

Check these points before you write the code:

- Does the deque start as `1, 2, …, n`, with child 1 at the **front**?
- Does each round move exactly **`k − 1`** children from front to back?
- Is the removed child the **front** after those moves?
- Does the loop run until the deque is empty, so every child is printed?
- In Java, is it `ArrayDeque`, not `ArrayList` with `remove(0)`, and not `LinkedList`, which works but makes 1 node object per child?
- Is the output built in 1 string and printed once?

[[code-tabs]]

The C++ and Java code match line by line: fill the deque, move k − 1 children, remove 1, print. Java stores `Integer` objects in the `ArrayDeque`, so each child is boxed, but moving a reference from front to back is still O(1). C has no deque, so it builds one by hand: an `int` array used as a ring, with a head index and a size. Moving the front child to the back copies it to the slot after the last child and moves the head 1 step, all modulo the array size. JavaScript has no deque either, and `shift()` on an array can be O(n), so the reference keeps a head index into a typed array that only grows at the back. Python has `collections.deque` with `popleft()` and `append()`, both O(1).

## Testing / Reflection

Let's run the Python reference on 4 children with k = 2. Watch the front child move to the back, and then the new front child leave.

[[visual:unniyappam-dry-run]]

The deque starts as `1 2 3 4`. Child 1 moves to the back, and child 2 leaves: `3 4 1`. Child 3 moves, and child 4 leaves: `1 3`. Child 1 moves, and child 3 leaves: `1`. Child 1 moves to the back of a line of 1, which changes nothing, and then leaves. The order is `2 4 3 1`.

**Time complexity:** O(n · k), at most 10^6 deque steps, each O(1).

**Space complexity:** O(n) for the deque and the output.

Interesting observations:

- **The front of the deque is the finger.** We never store "where the count is"; the line itself remembers it.
- **The wrap is free.** A child who is counted and stays goes to the back, so going "round the circle" is just reaching the back of the line.
- **The limit on `k` sets the method.** With k ≤ 10 the simulation is cheap. The follow-ups show what to do when `k` is huge.
- **Every child moves many times.** A child near the end of the order may travel from front to back hundreds of times. Each trip costs O(1), so we do not mind.

How we tested it:

- The brute force, which walks the real seats, checked every small test.
- Edge tests with k = 1, k equal to `n`, and k much larger than `n`.
- 2 large tests with n = 10^5 and k = 10 and 9, to catch the vector and ArrayList versions that take from the front.
- A test with n = 1, where the count goes round 10 times on the same child.

Common mistakes:

- Moving `k` children instead of `k − 1`.
- Using `erase(begin())` on a vector or `remove(0)` on an ArrayList.
- Starting the count at child 2 or at child 0.
- Using `shift()` in JavaScript on big arrays, which can be O(n).

Related problems in this chapter: `rotate-the-queue` (moving items from the front of a queue to its back, the same move we use here) and `two-ended-line` (a deque used at both ends).

Interview follow-ups:

- **What if `k` can be up to 10^9?** Then n · k is far too big. Keep the children in a vector and jump straight to the right index: `idx = (idx + k − 1) % size`, then erase at `idx`. The next count starts at the child who slid into `idx`, so `idx` stays. Each erase is O(n) with a fast block copy, so the total is O(n^2) element moves. For n = 10^5 that ran in about 0.2 seconds in C++, whatever `k` is.
- **What if we only need the last child?** There is a short formula. Number the children from 0. With 1 child, the survivor is child 0. If `s` is the survivor among m − 1 children, then among `m` children it is (s + k) mod m. Start from 0 and apply this for m = 2, 3, …, n: O(n) time and O(1) memory. Add 1 at the end to get back to numbers from 1.
- **What if the count changes direction after every child who leaves?** A deque handles that too. Counting the other way means moving children from the back to the front: `push_front(back())` and `pop_back()` in C++, or `addFirst(pollLast())` in Java. Then the child at the back leaves. Each step is still O(1), because a deque is fast at both ends. A plain queue could not do this.
- **What if the organiser wants to see who is still sitting after every removal?** Then the output alone is about n^2 / 2 numbers, 5 · 10^9 for n = 10^5. No container can help with that. The fix is in the question: ask only for the children who leave, as this problem does, or only for a few snapshots.
- **Why not a `LinkedList` in Java?** It also has O(1) `pollFirst` and `addLast`, so it would pass. But every child becomes a separate node object with 2 extra references, and memory jumps around. `ArrayDeque` keeps the children in 1 array and is faster.

**Revision card:** deque or ArrayDeque, front = next child to be counted; per removal, k − 1 times front-to-back, then remove the front; O(n · k) for k ≤ 10; never take from the front of a vector or ArrayList.

**When the work happens at both ends of a line, use the container that is fast at both ends. The deque turns a circle game into a few lines of code that run in O(n · k).**
