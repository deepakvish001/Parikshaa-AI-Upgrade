## Problem

**A family register lists `n` people. Person 1 is the founder, and every other person `i` has a parent `p_i` who was written down earlier, so p_i < i. For every person, print the generation number: the founder is 0, and each person is one more than their parent.**

```
Input:
7
1 2 2 4 1 6

Output:
0 1 2 2 3 1 2
```

Person 2 is the child of 1, so 2 has depth 1. Persons 3 and 4 are children of 2, so they have depth 2. Person 5 is a child of 4: depth 3. Person 6 is another child of 1: depth 1. Person 7 is a child of 6: depth 2.

## Understand The Problem

Let's not jump to code. Let's read the problem slowly and ask questions first. This problem looks like a textbook tree problem, and the textbook answer is exactly the one that crashes.

> **Note:** In an interview, ask "how deep can the tree be?" before you choose between recursion and a loop. A tree of 10^5 nodes can be 10^5 levels deep, and that one fact decides the whole design.

Break the statement into parts:

- **A rooted tree.** Person 1 is the root. Every other person has exactly one parent. So the register describes a tree with n nodes and n − 1 edges.
- **Depth.** The number of edges from a node up to the root. The root has depth 0. A child has the depth of its parent plus 1.
- **The promise p_i < i.** A parent always has a smaller number than its child. This is the key detail of the problem. We will use it fully.
- **The answer.** n numbers on one line, the depth of person 1, then person 2, and so on.

The shape of the solution, before we know it:

```
depths(parents) -> depth[1], depth[2], ..., depth[n]
```

### Questions about the input

- How many people? **From 1 to 10^5.**
- What if n = 1? **Then the second line is empty.** The answer is a single 0.
- Can a parent come after its child? **No.** The statement promises p_i < i.
- Can a person have many children? **Yes.** Person 1 can be the parent of everyone.
- Can the tree be one long line? **Yes.** If p_i = i − 1 for every i, the register is a chain: 1 → 2 → 3 → … → n.
- How big is the input file? For a chain of 10^5 people it is about 600 KB: the numbers 1 to 99999 with spaces. So reading speed matters a little, and the output is just as long.

### Questions about the output

- How large can a depth be? **n − 1 = 99999**, on the chain.
- Do the depths fit in an `int`? **Yes, easily.** The danger in this problem is not the size of the numbers. It is the depth of the program.

Now we know the input, the output and the danger. Let's find the solution.

## Coming Up With The Solution

Let's draw a few registers by hand.

**Example 1:** the sample, parents `1 2 2 4 1 6`.

```
        1            depth 0
      /   \
     2     6         depth 1
    / \     \
   3   4     7       depth 2
       |
       5             depth 3
```

**Why this example?** It has a branch (2 has two children), a deeper path (1 → 2 → 4 → 5) and a second subtree (1 → 6 → 7). Any method that works here understands the shape.

**Example 2:** a star, parents `1 1 1 1 1` (n = 6).

```
         1
   / /   |   \ \
  2 3    4    5 6
```

Every depth is 1 except the root. The answer is `0 1 1 1 1 1`.

**Why this example?** The tree is as wide and as shallow as possible. A slow method can still be fast here, so it hides bugs about speed.

**Example 3:** a chain, parents `1 2 3 4 5` (n = 6).

```
1 → 2 → 3 → 4 → 5 → 6
```

The depths are `0 1 2 3 4 5`.

**Why this example?** The tree is as deep as possible. With n = 10^5, the chain is 10^5 levels deep. This is the test that breaks both wrong ideas below.

**Example 4:** n = 1, an empty second line. The answer is `0`.

**Why this example?** It checks that the program reads an empty line without trouble and still prints one number.

Observations:

- depth[i] = depth[p_i] + 1. Each depth needs only one other depth, the parent's.
- The parent's number is smaller. So if we go through the people in the order 1, 2, 3, …, the parent's depth is always ready when we need it.
- The shape of the tree can be anything from a star (depth 1) to a chain (depth n − 1). Whatever we do must be fast and safe for both.

### Brute force

The most direct idea: for each person, climb up the register, parent by parent, until we reach the founder. Count the steps.

```
for v from 1 to n:
    steps = 0, u = v
    while u != 1:
        u = p[u]
        steps = steps + 1
    print steps
```

This is clearly correct: it follows the definition of depth word for word. How fast is it? Person v makes depth[v] steps. So the total work is the sum of all depths. On the sample, the climbs take 0 + 1 + 2 + 2 + 3 + 1 + 2 = 11 steps.

- On the star, that is n − 1 steps in all. Very fast.
- On the chain, it is 0 + 1 + 2 + … + (n − 1) = n(n − 1) / 2 steps. For n = 10^5 that is about 5 · 10^9.

A computer does roughly 10^9 simple steps per second, so the chain takes about 5 seconds in C++ and minutes in Python. The time limit is 1 second.

> **Note:** "Climb to the root for every node" is O(n · height). The height can be n − 1, so the worst case is O(n²). Always ask what happens on a chain.

The brute force repeats work. Person 5 climbs 5 → 4 → 2 → 1. Then person 6, if it hung below 5, would climb 6 → 5 → 4 → 2 → 1, walking the same three edges again. We already knew the depth of 5. We should reuse it.

### Better: recursion from the root

The textbook way to reuse depths is a depth-first search. Build a list of children for each person, then:

```
dfs(v, d):
    depth[v] = d
    for each child c of v:
        dfs(c, d + 1)

dfs(1, 0)
```

Each person is visited once, so the time is O(n). It looks perfect. It works on Examples 1, 2 and 4, and on Example 3 with n = 6. **But this gives the wrong answer!** Not a wrong number: on the chain of 10^5 people the program crashes.

Here is why. A call to `dfs` does not finish until all calls inside it finish. On the chain, dfs(1) calls dfs(2), which calls dfs(3), and so on. When we reach person 10^5, all 10^5 calls are still alive, waiting. Each one has a **stack frame** in memory: its parameters `v` and `d`, the loop position over the children, and the place to return to.

```
dfs(1, 0)                      waiting for dfs(2)
  dfs(2, 1)                    waiting for dfs(3)
    dfs(3, 2)                  waiting for dfs(4)
      ...
        dfs(100000, 99999)     running: 10^5 frames alive
```

On the star the picture is very different. dfs(1) calls dfs(2), which has no children and returns at once. Then dfs(1) calls dfs(3), which also returns at once. There are never more than 2 frames alive. The same code, the same number of calls, and a stack 50000 times smaller. The shape of the tree decides.

- **Python** allows about 1000 nested calls by default. At call number 1001 it raises `RecursionError`. That is a Runtime Error, already on a chain of 1001 people.
- **C++** has no such counter, but the stack is small: often 8 MB, sometimes only 1 MB on Windows. A frame for this `dfs` takes about 50 to 100 bytes, with the loop over the children. 10^5 frames need about 5 to 10 MB. That is right at the edge, so the program may pass on one judge and crash with a segmentation fault on another.
- **Java** sets the stack size per thread. Some judges give a big one, some do not. You can't rely on it.

You can raise Python's limit with `sys.setrecursionlimit`. But that only removes the safety check. The frames still need memory, and the real C stack under Python may run out, so the program dies without any message. Changing a limit does not change the depth.

> **Note:** Recursion keeps one frame for every call that has not returned yet. The memory it needs grows with the **depth** of the recursion, not with the number of calls. For a tree, the depth of the recursion is the height of the tree.

So the recursion has the right time, O(n), but the wrong memory: O(height) stack, which can be O(n). We need O(n) time with O(1) stack.

### Optimal

Look again at the promise p_i < i. It means the people are already in a good order: every parent is listed before every one of its children. So we don't need recursion to "get to the parent first". The order of the register does it for us.

```
depth[1] = 0
for i from 2 to n:
    depth[i] = depth[p[i]] + 1
```

Why is this correct? Let's prove it with induction on i.

- **Start.** depth[1] = 0 is set before the loop. That is the root's depth.
- **Step.** Suppose that before step i, the depths of persons 1 to i − 1 are all correct. Person i has parent p_i, and p_i < i, so the depth of p_i is one of the correct ones. Then depth[p_i] + 1 is exactly the depth of person i.
- So after the last step, every depth is correct.

Let's run it on Example 1, parents `1 2 2 4 1 6`:

```
i   p[i]   depth[p[i]]   depth[i]
2    1         0            1
3    2         1            2
4    2         1            2
5    4         2            3
6    1         0            1
7    6         1            2
```

The answer is `0 1 2 2 3 1 2`, which matches the sample.

The loop makes n − 1 steps: O(n) time. It uses two arrays of n + 1 numbers, about 400 KB each as `int`, so 800 KB in all. The memory limit is 256 MB, more than 300 times that. And it uses O(1) stack: the same few local variables for the whole run, however deep the tree is. On the chain of 10^5 people it is just as fast as on the star.

Notice what changed between the recursion and the loop. Both remember the depths of earlier people. The recursion also remembered *where it was* in each unfinished call, and that is what filled the stack. The loop never has unfinished work: when step i ends, person i is done for good.

Now a tempting wrong turn inside the right idea. Since every person needs only their parent, maybe the order of the loop does not matter? Let's run it backwards, from i = n down to 2, on Example 1. Person 7 reads depth[6], which is still 0, so it gets 1 instead of 2. Person 5 reads depth[4], still 0, and gets 1 instead of 3. Most answers come out too small. The order matters: parents before children. The promise p_i < i makes "1, 2, 3, …" such an order.

> **Note:** The loop works because it visits the nodes in an order where every parent comes first. When a problem gives you such an order, use it, and the recursion disappears.

**What if the promise were not there?** Suppose the parents could have any numbers. Then index order is not safe. The fix is to keep the waiting nodes in a structure we control, on the heap, instead of on the call stack. Build the children lists and use a queue:

```
queue = [1], depth[1] = 0
while queue is not empty:
    v = take from the front of queue
    for each child c of v:
        depth[c] = depth[v] + 1
        put c at the back of queue
```

This is breadth-first search. The queue can hold up to n nodes, but it lives in a normal array or `vector` on the heap, which can use the whole memory limit, not the small stack. An explicit stack instead of the queue works too. Both are O(n) time and O(n) heap memory, and both are safe on a chain.

## Writing The Solution

If the induction and the table are clear, the code is short. Sanity checks first:

- Is the root's depth set to 0 before the loop?
- Does the loop go **up** from 2 to n?
- Are the arrays sized n + 1, so that index n is valid?
- Is there **no recursion** anywhere?
- Does n = 1 work, with an empty second line? In C++ and Java, read numbers, not lines, and the empty line causes no trouble.
- Is the input read fast? 10^5 numbers: `ios::sync_with_stdio(false)` in C++, and in Java a byte reader instead of `Scanner`.
- Is the output built in one string and printed once? 10^5 separate prints are slow.

[[code-tabs]]

The C++ and Java code is the same line by line. In C++ the arrays are `vector<int>`, which keeps the numbers on the heap. In Java every array is on the heap anyway. In the C reference they are global arrays, which also live outside the stack.

> **Note:** A large local array has the same problem as deep recursion: `int depth[100001];` inside `main` puts 400 KB on the stack. That fits in 8 MB, but 10^7 of them would not. Big arrays go in global memory, in a `vector`, or on the heap.

## Testing / Reflection

Let's run the code on the first sample and watch each person read the depth of their parent.

[[visual:family-register-dry-run]]

**Time complexity:** O(n): one step per person.

**Space complexity:** O(n) for the two arrays on the heap, and O(1) stack. The recursive DFS needs O(height) stack, up to O(n). The brute force needs O(1) extra memory but O(n · height) time.

Let's compare the three ideas on the two extreme trees, with n = 10^5:

```
                      star (height 1)      chain (height 99999)
climb to root         10^5 steps           5 * 10^9 steps (TLE)
recursive DFS         2 frames deep        10^5 frames deep (crash)
index-order loop      10^5 steps           10^5 steps
```

Only the loop is safe on both.

Interesting observations:

- **The same tree can be easy or deadly, depending on its shape.** Tests with only random trees miss both bugs. When each parent is picked at random from all earlier people, a tree of 10^5 nodes has an average depth of about 12 and a height of about 30. That is why our tests add chains and brooms on purpose.
- **Recursion costs memory you never declared.** You wrote no array, but the program used one frame per level.
- **A good order replaces recursion.** Recursion is one way to make sure a parent is handled before its children. A promise like p_i < i gives the same order for free.

How we tested it:

- The brute force checked small trees of every shape: random, chain, star, broom and balanced.
- Chains of more than 1000 people catch Python recursion. Chains and brooms of 10^5 people catch the climb-to-root idea.
- Random registers catch processing in the wrong order.
- n = 1 with an empty line, and a chain of 10^5, for the smallest and the largest outputs.

Common mistakes:

- Writing a recursive DFS on a tree that can be a chain.
- Climbing to the root for every node.
- Running the loop from n down to 2.
- Forgetting the case n = 1.

Related problems in this chapter: `iterative-total` (a running total where recursion crashes in the same way) and `halving-call-tree` (a recursion with a huge number of calls but a shallow stack).

Interview follow-ups:

- **Subtree sizes.** How many people descend from each person, counting themselves? Set size[i] = 1 for everyone, then run the loop backwards: for i from n down to 2, add size[i] to size[p_i]. Now the reverse order is the right one, because every child must be finished before its parent. For Example 1 the sizes are 7, 4, 1, 2, 1, 2, 1.
- **The height of the tree.** It is the largest depth. One more pass over the array, or keep the maximum inside the loop.
- **Depth when the parents are in any order.** Use BFS with a queue, or DFS with an explicit stack, as shown above. Both keep the waiting nodes on the heap.
- **Can Python keep the recursion if it really wants to?** A common trick is to run the DFS in a new thread with a bigger stack, using `threading.stack_size`, together with a higher recursion limit. It can pass, but it depends on the judge's system, and the code gets longer than the loop. In C++ some people raise the stack with compiler or system settings, which most judges do not allow. The loop needs no tricks at all.
- **"How many generations between person a and person b?"** for many questions. That needs the lowest common ancestor, a later topic. The depths from this problem are its first step.

**Revision card:** depth[1] = 0; for i = 2..n, depth[i] = depth[p_i] + 1, valid because p_i < i; O(n) time, O(1) stack; recursion is O(height) stack and climbing is O(n · height) time.

**When the input already lists parents before children, walk it in order. The register did the recursion's job for you.**
