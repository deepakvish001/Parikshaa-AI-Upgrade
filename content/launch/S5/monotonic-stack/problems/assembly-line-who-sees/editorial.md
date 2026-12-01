## Problem

**Students stand in a line and look to the right. Student `i` sees student `j` if everybody between them is strictly shorter than both. For every student, count how many students they see. Do it with a stack of indices in `O(n)`.**

```text
Input           Output
2               3 1 1 2 1 0
6               0
5 3 4 4 2 6
1
7
```

The `5` sees `3`, the first `4` and the `6`. The first `4` sees only the second `4`: that `4` is not shorter than `4`, so the view stops there. The second `4` sees `2` and `6`. A line of one student sees nobody.

## Understand The Problem

Let's not jump to code. The lesson's stack answered "who is the **next** greater element?": one answer per element. This problem asks "**how many** can I see?", and many students can be seen from one place. Still, the answer comes from the same stack. Each pop is one student seen, and the student who stops the pops is one more.

> **Note:** In an interview, draw the line as bars and draw the line of sight from the top of one bar to the top of another. Then ask: "does an equal bar block the view?" Here it does, because the rule says **strictly** shorter.

Let's break the statement into its **key parts**:

- Everybody looks to the **right** only.
- `i` sees `j` when everybody **between** them is **strictly shorter than both**. In other words: the tallest student between them is shorter than `min(h[i], h[j])`.
- **Neighbours** always see each other: nobody is between them.
- A student of the **same** height as the shorter of the two **blocks** the view.
- We print a **count** for every student. The last student's count is **`0`**.
- There are several lines in one input, with at most `10^5` students in all.

Before any logic, let's write the shape of the function we will fill in:

```cpp
vector<int> countVisible(const vector<int>& h) {
    // walk from right to left
    // a stack keeps the students that someone further left could still see
    // the pops for student i are the students i sees, plus maybe one more
}
```

We don't know every line yet. But we know we will walk from the right, because the answer for `i` depends only on the students to its right.

### Questions about the input

- Can a line have one student? **Yes.** The answer is `0`.
- Can heights repeat? **Yes**, and an equal height can block a view.
- How tall? **Up to 10^6**: plain `int`. We only compare heights.
- How many students? **Up to `10^5`** over all lines.

### Questions about seeing

- Can a short student see a tall one far away? **Yes**, if everyone between is shorter than the short student. In `2 1 5`, the `2` sees the `5` over the `1`.
- Can a student see past someone at least as tall as himself? **No.** That person is between, and is not shorter than him.
- Can a tall student see a short one behind a medium one? **No.** In `9 5 3`, the `5` is between `9` and `3`, and `5` is not shorter than `3`.

> **Note:** The last two answers are the whole idea. The view of student `i` **stops** at the first student who is at least as tall as `i`. And before that, `i` sees only the students who are taller than everybody before them.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first. Positions count from 0.

```text
h = 1 2 3 4        ->   1 1 1 0
```

**Why this example?** A rising line. Each student sees the next one, who is taller and stops the view. So every count is `1`, and the last one is `0`.

```text
h = 4 3 2 1        ->   1 1 1 0
```

**Why this example?** A falling line gives the same counts. The `4` sees `3`, but not `2`: the `3` between them is taller than `2`. So a falling line also hides everything after the neighbour. The counts alone do not tell us which way the line goes.

```text
h = 4 4 9          ->   1 1 0
```

**Why this example?** An equal height blocks. The first `4` sees the second `4` (neighbours). It does not see the `9`: the second `4` is between them, and `4` is not strictly shorter than `min(4, 9) = 4`. This is the tie rule in its smallest form.

Some observations:

- Looking right from `i`, the view stops at the first student who is **at least as tall** as `i`. That student is still seen (if there is one).
- Before the stop, `i` sees exactly the students who are **taller than everybody before them** (counting from `i + 1`). Call them the **steps** of the view: each one is a new tallest.
- The steps are found the same way for every `i`, from the right end. That is what a stack can keep.

### Brute force

From every student, walk to the right and keep the tallest student passed so far. Student `j` is seen if that tallest one is shorter than both `h[i]` and `h[j]`.

```python
for i in range(n):
    seen = 0
    tallest_between = 0
    for j in range(i + 1, n):
        if tallest_between < min(h[i], h[j]):
            seen += 1
        tallest_between = max(tallest_between, h[j])
    ans[i] = seen
```

It is correct, and it is our check for small tests. But it looks at every pair: about `n^2 / 2` steps. For `10^5` students that is `5 · 10^9` steps, much too slow.

### Optimal

Walk from **right to left**. Keep a stack of the students that someone further left could still see. When we are at student `i`, the stack holds the **steps** of the view from `i + 1`: from top to bottom, each one is strictly taller than the one above it. The top is student `i + 1` itself.

Now student `i` arrives. Three things happen.

1. **Pop the shorter ones.** While the top is strictly shorter than `h[i]`, student `i` sees it. Everybody between `i` and that student is shorter than it (it is a step) and shorter than `h[i]`, so the rule holds. After `i` arrives, nobody further left can see it, because `i` now stands between and is taller. So we pop it and add 1.
2. **Count the blocker.** If the stack is not empty now, its top is the first step that is **at least as tall** as `i`. Student `i` sees it too: everyone between is shorter than both. The view stops here, so we add 1 and stop counting.
3. **Equal heights.** If that top has **exactly** the height of `i`, nobody to the left of `i` can see it any more: `i` stands between and is not shorter than it. So we pop it as well, without counting it again. If the top is taller than `i`, it stays: a tall student further left can still see it over `i`.

Finally we push `i`. For everyone to the left, `i` is the first student and always a step.

```python
for i in range(n - 1, -1, -1):
    seen = 0
    while stack and h[stack[-1]] < h[i]:
        stack.pop()
        seen += 1
    if stack:
        seen += 1
        if h[stack[-1]] == h[i]:
            stack.pop()
    ans[i] = seen
    stack.append(i)
```

**Why is it correct?** We keep one promise: before student `i` is handled, the stack holds exactly the steps of the view from `i + 1`, the students who are strictly taller than everybody between `i + 1` and them, with the nearest on top. Student `i` sees a step if all the steps nearer than it are shorter than `h[i]`. So `i` sees all steps shorter than `h[i]`, plus the first step that is at least as tall. That is exactly the pops plus one. After `i`, the steps from `i` are: `i` itself, then the old steps that are **strictly taller** than `h[i]`. The pops removed the shorter ones, the equal pop removed the one of the same height, and the push added `i`. The promise holds for the next student.

Let's run it by hand on sample 1, `h = 5 3 4 4 2 6`. The stack shows indices with heights after the colon, top on the right.

```text
i  h[i]  what happens                               seen  stack after
5  6     stack empty: sees nobody                   0     5:6
4  2     6 is not < 2; blocker 6, seen +1           1     5:6 4:2
3  4     pop 4:2, seen +1; blocker 6, seen +1       2     5:6 3:4
2  4     4 is not < 4; blocker 3:4, seen +1;        1     5:6 2:4
         equal height: pop 3:4
1  3     4 is not < 3; blocker 2:4, seen +1         1     5:6 2:4 1:3
0  5     pop 1:3 (+1), pop 2:4 (+1);                3     5:6 0:5
         blocker 6, seen +1
```

The counts are `3 1 1 2 1 0`, as expected. Look at `i = 2`: the second `4` (index 3) was on the stack, and the first `4` (index 2) sees it and then removes it. When the `5` comes later, the second `4` is gone, so the `5` does not count it. That is the tie rule at work.

> **Note:** The three steps match three facts about one student: "I see everybody shorter than me who is a step", "I see the first one who is not shorter", and "I hide anybody exactly my height behind me". Each fact is one line of code.

#### A wrong turn: forgetting the blocker

A first try often counts only the pops:

```python
while stack and h[stack[-1]] < h[i]:
    stack.pop()
    seen += 1
```

In `1 2 3 4` this gives `0 0 0 0`, but every student sees the next one. The blocker is the student who **stops** the view, and you see the person who blocks your view. **Lesson: when a loop stops at an element, ask whether that element itself belongs to the answer.**

#### A wrong turn: keeping equal heights

Now the blocker is counted, but the equal one is never removed. In `5 4 4` the second `4` stays on the stack under the first `4`. When `5` comes, it pops both and counts 2. But the first `4` stands between `5` and the second `4`, and `4` is not shorter than `min(5, 4) = 4`. The right count is 1. **Lesson: the stack must only hold students who can still be seen. After every step, ask "who just became invisible?"**

#### A wrong turn: popping equal heights and counting them

Another try pops with `<=` and counts every pop, then adds the blocker. In `4 4 9` the first `4` pops the second `4` (count 1), then sees `9` as a blocker (count 2). But the second `4` blocks the `9`: the right count is 1. The equal student must end the view, not be passed through. **Lesson: an equal height is both seen and a wall. The code must treat it as the blocker, not as one of the shorter ones.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Do we walk from right to left? Yes: `i` from `n - 1` down to `0`.
- Is the pop condition strictly `<`? Yes: only shorter students are passed.
- Do we add 1 for a blocker when the stack is not empty? Yes.
- Do we remove a blocker of the same height? Yes, after counting it.
- Do we push `i` at the end? Yes, always.
- Does a new line start with an empty stack? Yes.

The C, Java and JavaScript versions keep the stack in an `int` array with a `top` index, like the lesson's two-line stack.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: each pop is a student seen, each blocker is one more, and an equal height leaves the stack.

[[visual:assembly-line-dry-run]]

### What is the time complexity?

Each index is pushed once. It can leave the stack in two ways: a pop in the `while` loop, or the equal pop. Either way it leaves at most once. So there are at most `n` pushes and `n` pops, plus a constant amount of work per student. The time complexity is `O(n)` per line and `O(N)` in all, `N ≤ 10^5`.

### What is the space complexity?

The stack holds at most `n` indices, and the answers take `n` numbers: `O(n)`.

### Interesting observations

- The stack, from top to bottom, is always **strictly** rising. The equal pop is what keeps it strict.
- The sum of all counts is less than `2n`. Every pair "i sees j" is either a pop (each index is popped at most once) or a blocker (one per student). So the total number of visible pairs is less than `2n`, even though there are about `n^2 / 2` pairs.
- A student's count does not depend on anybody to their left. That is why we can finish `i` the moment we reach it from the right.
- Rising and falling lines both give all `1`s. Lines with many counts above 1 have tall students in front of a "valley" of short ones.

### Common mistakes

- Counting only the pops and forgetting the blocker.
- Never removing an equal height, so a taller student further left counts a hidden student.
- Popping equal heights with `<=` and counting them as passed, so the view goes on through an equal student.
- Walking from left to right but adding the pops to the new student: from the left, the pops tell who sees the new student, not whom he sees.
- In C or Java, keeping `top` from the previous line.

### Edge cases our tests check

One student, two students (equal and unequal), rising and falling lines, all heights equal, equal neighbours in front of a taller student, a valley shape where the left end sees a lot, runs of equal heights, `10^4` tiny lines, and lines of `10^5` students.

### A longer hand run: a valley

Take `h = 6 2 3 1 4 6`. The answer is `4 1 2 1 1 0`. The first `6` sees `2`, `3`, `4` (each one taller than everyone before it) and then the last `6`, which is as tall as it and stops the view. In the code, at `i = 0` the stack is `5:6 4:4 2:3 1:2` (top on the right), so the `6` pops `2`, `3` and `4`, then counts the last `6` as the blocker and removes it, because it has the same height. Try to follow it on paper before reading on: it uses every rule of the problem once.

### Testing it yourself: a stress test

Write a small random test maker with heights from `1` to `3` and lines of 1 to 8 students, run the brute force and the fast code, and compare. With only three heights, equal students are everywhere, and each wrong turn above fails in a few dozen tries. Big random heights almost never repeat, so they would hide the tie bugs.

### Why walk from the right?

Could we walk from left to right instead, like the lesson's "days to wait" pass? Yes, it also works. Then the students wait on the stack, and a new student `j` adds 1 to the count of every waiting student he pops (they see him, and he now hides the rest of the line from them), and adds 1 to the blocker under them (it sees him too). The counts are then finished only at the end of the line, and each student's count is written in many small pieces. From the right, the student who is counting is the new one, and the students he sees are exactly the ones he removes, so his count is finished the moment we reach him. Both directions do the same pops. **Pick the direction in which the answer is easiest to write down, and check the other one in your head.**

### Interview follow-ups

- "Count all pairs of students who see each other." Add up the counts; it is less than `2n`.
- "Students look both ways." Run the same code on the reversed line and add the two counts.
- "Equal heights do not block." Change the rule to "everybody between is shorter than or equal to the shorter one": then equal students pass the view, and the stack keeps equal heights too.
- "Print who is the farthest student each one sees." It is the blocker if there is one, else the last popped student.

**Reflection links a new idea to an old one: the lesson's stack found one "next greater" per element; here the same pops are counted, and the element that stops the pops is counted too, so a stack that answers "who is next" also answers "how many before the next".**
