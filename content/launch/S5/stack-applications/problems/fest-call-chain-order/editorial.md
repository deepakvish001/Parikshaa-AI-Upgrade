## Problem

**People form a tree under person 1. Each person, when called, calls her juniors in increasing order, and each junior finishes her whole chain before the next junior is called. Print the order of the calls, using your own stack instead of recursion.**

```text
Input          Output
6              1 2 4 5 3 6
1 1 2 2 3
```

The seniors are: 2 and 3 under 1, 4 and 5 under 2, 6 under 3. Person 1 calls 2; 2 calls 4 and 5; only then does 1 call 3, and 3 calls 6.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Here they are: "in what order are the juniors called?" (increasing numbers), "does a junior finish her whole chain first?" (yes), and "how deep can the chain be?" (up to `10^5`, which decides how we write it).

Let's break the statement into its **key parts**:

- The people form a **tree**: one senior each, and everybody leads up to person 1, the **root**.
- A person's juniors are her **children** in the tree. They are called in **increasing order** of their numbers.
- "Finish the whole chain before the next junior" means: go **as deep as possible first**. This order is called **preorder**: a person, then everything under her first child, then everything under her second child, and so on.
- The answer is **unique**: the increasing-order rule decides every choice.
- The tree can be a single **chain** of `10^5` people.

Before any logic, let's write the shape of the function we will fill in:

```cpp
vector<int> callOrder(int n, const vector<vector<int>>& kids) {
    // kids[v] = juniors of v, increasing
    // return the people in calling order, starting with 1
}
```

We don't know every line yet. But we know `main` only has to build `kids` and print the result.

### Questions about the input

- Are the seniors given with smaller numbers than their juniors? **No.** In the second sample, person 5 is the senior of person 2. Numbers are only names.
- Can a person have no juniors? **Yes**, most people at the bottom have none.
- Can a person have many juniors? **Yes**, up to `n - 1` if everybody is under Anjali.
- How deep can the tree be? **`n - 1` levels**, when it is one chain.

### Questions about the output

- One line, `n` numbers? **Yes.**
- Does it always start with 1? **Yes.**
- Is every person printed exactly once? **Yes.** Each person gets exactly one call.

### How do we get the juniors in increasing order?

The input gives the senior `p_i` of each person `i`, in the order `i = 2, 3, …, n`. If we read them in this order and append `i` to `kids[p_i]`, each list gets its juniors with growing numbers, so every list is already **sorted**. No sorting is needed.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
5
1 2 3 4          ->  1 2 3 4 5
```

**Why this example?** A chain. Everybody has one junior, so the order is simply down the chain. With `n = 10^5`, this is the shape that is `10^5` levels deep.

```text
6
1 1 1 1 1        ->  1 2 3 4 5 6
```

**Why this example?** A star. Anjali calls everybody herself, in increasing order. The stack holds many people at once here, all juniors of the same person.

```text
5
3 4 5 1          ->  1 5 4 3 2
```

**Why this example?** Also a chain, but the numbers go **down**: 1's junior is 5, 5's junior is 4, and so on. It proves that we must follow the tree, not the numbers.

One more example, where a junior has a bigger number than the people under her:

```text
7
7 7 7 7 7 1      ->  1 7 2 3 4 5 6
```

**Why this example?** Anjali has one junior, person 7, and everybody else is under 7. A solution that assumes "seniors have smaller numbers" and fills the lists in some clever order breaks here. Ours does not care: when 7 is popped, she pushes 6, 5, 4, 3, 2, and then 2 comes out first.

We will use the first sample for the hand run: it has a person with two juniors, and a junior who has juniors of her own.

Some observations:

- The natural way to write the rule is **recursion**: `call(v)` records `v`, then runs `call(c)` for each junior `c`. That is exactly preorder.
- When `call(2)` is running, `call(1)` is **waiting** in the middle of its loop, with 3 still to call. The call stack remembers "who is still waiting to be called". That memory is LIFO: the most recently paused call resumes first.
- So we can replace the call stack with **our own stack** of people who are waiting for a call.

### Brute force

Write the recursion as it is:

```python
def call(v):
    order.append(v)
    for c in kids[v]:
        call(c)
```

It is correct and `O(n)`. The problem is the **depth**. On a chain of `10^5` people, `call(1)` waits for `call(2)`, which waits for `call(3)`, and so on: `10^5` frames on the call stack at once.

- **Python** stops at 1000 frames by default. Raising the limit with `sys.setrecursionlimit` helps on our runner, but each frame costs real memory and the program can still crash on other judges.
- **C++** gets about 8 MB of stack. A frame of this function, with its loop over a `vector`, costs some dozens of bytes, so `10^5` frames is close to the edge; a slightly bigger frame crosses it, and then the program dies with a segmentation fault.
- **Java** gets a small stack on most judges, about `10^4` frames, and throws `StackOverflowError`.

So the recursion is the right **idea** with the wrong **storage**. Our own stack lives on the heap, which has room for millions of entries.

### Optimal

Keep a stack of people who will be called but have not been called yet.

1. Push person 1.
2. While the stack is not empty: **pop** `u`, **record** `u` (she gets the call now), and **push her juniors**.
3. Push the juniors in **decreasing** order, largest first. Then the smallest junior is on top and is popped next, which is exactly the junior `u` calls first.

```python
def call_order(n, kids):
    order = []
    st = [1]
    while st:
        u = st.pop()
        order.append(u)
        for c in reversed(kids[u]):
            st.append(c)
    return order
```

Why does this follow the deep-first rule? When `u` is popped, her juniors are pushed **on top** of everybody else who is waiting. So everything under `u` is popped before anything that was below `u` in the stack. That is "finish the whole chain of this junior before the next one".

Let's run the first sample by hand, from the start. `kids[1] = [2, 3]`, `kids[2] = [4, 5]`, `kids[3] = [6]`, the others are empty. The stack is drawn bottom to top.

```text
step  pop   record     push (largest first)   stack after
0     -     -          1                      [1]
1     1     1          3, 2                   [3, 2]
2     2     1 2        5, 4                   [3, 5, 4]
3     4     1 2 4      -                      [3, 5]
4     5     1 2 4 5    -                      [3]
5     3     1 2 4 5 3  6                      [6]
6     6     ... 3 6    -                      []
```

The answer is `1 2 4 5 3 6`. Notice step 2: 3 was pushed in step 1, but 4 and 5 are pushed on top of it, so 3 waits until the whole chain under 2 is done.

Now the second sample, where numbers do not follow the tree. `kids[1] = [3, 5, 8]`, `kids[3] = [6]`, `kids[6] = [4, 7]`, `kids[5] = [2]`.

```text
pop 1   push 8, 5, 3     stack [8, 5, 3]
pop 3   push 6           stack [8, 5, 6]
pop 6   push 7, 4        stack [8, 5, 7, 4]
pop 4                    stack [8, 5, 7]
pop 7                    stack [8, 5]
pop 5   push 2           stack [8, 2]
pop 2                    stack [8]
pop 8                    stack []
```

The answer is `1 3 6 4 7 5 2 8`.

#### The recursion's own call stack, drawn

To see that our stack copies the recursion, let's draw the call stack of the recursive version on the first sample. Each line is one moment; the frames are listed bottom to top, and each frame shows which juniors it still has to call.

```text
call(1) [2,3 left]                                         record 1
call(1) [3 left]  call(2) [4,5 left]                       record 2
call(1) [3 left]  call(2) [5 left]  call(4) [none]         record 4
call(1) [3 left]  call(2) [5 left]                         4 returns
call(1) [3 left]  call(2) []        call(5) [none]         record 5
call(1) [3 left]                                           2 and 5 return
call(1) []        call(3) [6 left]                         record 3
call(1) []        call(3) []        call(6) [none]         record 6
```

Now read only the "left" lists from top to bottom of each moment, and you get exactly our stack: after recording 2, the people still waiting are 4 and 5 (from frame 2) and 3 (from frame 1), with 4 the first to go. Our stack at that moment is `[3, 5, 4]`. The recursion stores the same waiting people, only spread over its frames. Our version keeps the people and throws away the frames, because once a person is recorded, her frame has nothing else to do except hand out her juniors.

#### Why each person is popped exactly once

Each person except 1 is pushed once, by her senior, when the senior is popped. Person 1 is pushed once at the start. A pushed person is popped exactly once, because the loop runs until the stack is empty. So every person is recorded exactly once, and the loop does `n` pops and `n` pushes in total.

#### How deep does our stack get?

On a chain the stack never holds more than one person: pop one, push her one junior. On a star it holds `n - 1` people at once, all juniors of Anjali. In every case the size is at most `n`, so an array of size `n` is enough. Compare with recursion, where the **chain** was the dangerous case. Our stack does not care how deep the tree is.

> **Note:** This is the "easy case" of turning recursion into a loop: the work for a node (recording it) happens **before** the calls on its children, and nothing happens after them. Then a frame does not need to remember where to resume, and the stack can hold just the people. When work must happen **after** the children return (like adding up their totals), each frame also needs a "step" field. The problem `wing-dues-rollup` in this chapter does exactly that.

### Wrong turns worth seeing

**Pushing the juniors in increasing order.** It feels natural to loop `for c in kids[u]: push(c)`. But then the **largest** junior ends on top and is called first. On the first sample the answer becomes `1 3 6 2 5 4`. **Lesson: a stack reverses order. To pop in increasing order, push in decreasing order.**

**Using a queue.** A queue pops the **oldest** waiting person. Then Anjali's juniors are all called before any of their juniors: the order is level by level, `1 2 3 4 5 6` on the first sample. That is a different order, called breadth-first. **Lesson: "finish the newest started chain first" is LIFO, which is a stack. A queue is FIFO.**

**Recording a person when she is pushed.** Then the moment of the push is taken as the moment of the call. When 1 is popped, 2 and 3 are both recorded at once, before 2 has called anybody. The output is `1 2 3 4 5 6` again. **Lesson: in this simulation, the pop is the call. The push only means "she will be called later".**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Are the `kids` lists in **increasing** order? Yes, because we fill them with `i = 2, 3, …, n`.
- Do we push juniors from the **largest** to the smallest? Yes.
- Do we record a person when she is **popped**? Yes.
- Is there **no recursion** anywhere? Yes.
- Is the stack big enough? An array of size `n`, or a growing list, is always enough.

In C, the juniors are stored without a list per person: a counting pass finds how many juniors each person has, and one array `kid` holds all of them, with `start[v]` marking where `v`'s juniors begin. Filling it with `i = 2, 3, …, n` keeps each block sorted. In Java, the stack is a plain `int` array with an index, which avoids boxing.

[[code-tabs]]

Notice how short this part is. The real work was in thinking about what the call stack really stores.

## Testing / Reflection

Let's watch the code on the first sample: every pop is a call, and every push is a junior who waits her turn.

[[visual:fest-call-dry-run]]

### What is the time complexity?

Every person is pushed once and popped once, and every junior list is read once. The total length of all lists is `n - 1`. So the time complexity is `O(n)`.

### What is the space complexity?

The `kids` lists hold `n - 1` numbers, the stack at most `n`, and the answer `n`. So `O(n)`.

### Interesting observations

- The recursive version and the stack version do the **same** work in the **same** order. Only the place where the waiting calls are stored changes: the call stack, or an array on the heap.
- The worst case for recursion (a chain) is the best case for our stack (size 1). The worst case for our stack (a star, size `n - 1`) is harmless for recursion (depth 1).
- The stack never holds the same person twice, because each person has only one senior and is pushed only by her.
- Each person's juniors appear in the output as a block structure: right after a person comes her whole subtree, then her next sibling. So the subtree of any person is one contiguous run in the output.

### A quick sanity check on any output

Two simple facts let you check an answer by eye. First, every person's senior appears **before** her in the output, because a person is pushed only when her senior is popped. Second, among the juniors of one person, the smaller number always appears first. If either fact fails on your output, the push order or the moment of recording is wrong.

### Common mistakes

- Pushing juniors in increasing order.
- Using a queue.
- Recording on push.
- A recursive function on a `10^5`-deep chain.
- Sorting the juniors by their seniors' numbers, or assuming `p_i < i`.

### How the tests catch each wrong idea

- **Increasing push** fails on any person with two or more juniors, which the first sample already has.
- **Queue** and **record on push** both fail when a junior has juniors of her own while a sibling still waits; the first sample has that too, and the `caterpillar` tests have it all along a long chain.
- **Recursion** is tested by the `chain` tests of `10^5` people; it may pass on our runner in some languages but is unsafe elsewhere, and the statement asks for an explicit stack.

### Edge cases our tests check

Two people, a chain in number order, a chain in reverse number order, a star, a full binary tree, one junior of Anjali with everybody else below her, a chain of `10^5`, a star of `10^5`, a broom (a long chain that ends in a star), and large random trees.

### Interview follow-ups

- "Print the **depth** of each person next to her number." Push pairs `(person, depth)`; a junior gets `depth + 1`.
- "Print the order in which people **finish** (after all their juniors are done)." That is postorder. Push frames `(person, step)`, or push the person back once more before her juniors and record her the second time she is popped.
- "Do it without storing the `kids` lists." Not easily: to find a person's juniors you would scan all `n` seniors, which makes it `O(n^2)`. Building the lists once is the right trade.
- "The juniors must be called in **decreasing** order instead." Push them in increasing order. The rule is always the same: push in the reverse of the order you want them popped.
- "Stop the calls at depth `d`." Store the depth with each person and do not push juniors of a person at depth `d`. The stack version makes this easy, because all the state is in plain view.

**Reflection: recursion and a stack are the same machine. The call stack keeps "who is waiting to continue"; our stack keeps "who is waiting to be called". Moving that memory from the small call stack to a big array on the heap is the whole trick, and the only care it needs is pushing in reverse so the stack hands people back in the right order.**
