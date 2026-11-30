## Problem

**For each class list of `n` marks, print three marks: the first one, the last one and the middle one, where the middle is box `(n - 1) / 2`. Each answer comes from its own small function: `firstMark`, `lastMark` and `middleMark`.**

```text
Input                Output
3                    67 74 93
5                    40 70 55
67 81 93 58 74       99 99 99
4
40 55 61 70
1
99
```

The first list has 5 marks: box `0` holds `67`, box `4` holds `74` and the middle box `2` holds `93`. The second list has 4 marks, so the middle box is `1`, which holds `55`. The third list has one mark, and it is all three answers.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Here one question, "what is the middle of an even list?", decides the whole answer.

Let's break the statement into its **key parts**:

- We get `t` **class lists**. Each list is a number `n` and then `n` marks.
- For each list we print **three marks**, in the order **first, last, middle**. We print marks, not box numbers.
- The middle box is **`(n - 1) / 2`, rounded down**. This rule is given to us, and it matters for even `n`.
- We write **three functions**, and each one does one tiny job with one index.

Before any logic, let's write the shape of the code we will fill in:

```cpp
int firstMark(const vector<int>& a)  { /* one box */ }
int lastMark(const vector<int>& a)   { /* one box */ }
int middleMark(const vector<int>& a) { /* one box */ }
```

We don't know the indexes yet. But we know each function reads exactly **one** box and returns it. No loop is needed inside them.

### Questions about each list

- Can a list be empty? **No**. Every list has at least 1 mark.
- How long can a list be? **Up to 10^5 marks**, and all lists together also have at most 10^5 marks.
- Can `n` be even? **Yes**. Then there are two middle boxes.
- Is the list sorted? **No**. It is in roll number order, not in order of marks.

### Questions about the marks

- What range? **From 0 to 100.** A plain `int` is enough.
- Can marks repeat? **Yes**. That is fine: we print a mark by its box, not by its value.

> **Note:** "Can the list have just one item?" is worth asking every time. With `n = 1` the first, the last and the middle box are the same box `0`, and a formula that is wrong by one shows it at once.

### Questions about the output

- One line per list: `first last middle`, single spaces.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
67 81 93 58 74   ->  67 74 93
```

**Why this example?** An odd size, 5. The middle is clear by eye: two marks on each side of `93`.

```text
40 55 61 70      ->  40 70 55
```

**Why this example?** An even size, 4. There are two middle boxes, `1` and `2`. The rule picks the left one, box `1`, which holds `55`, not `61`.

```text
99               ->  99 99 99
```

**Why this example?** The smallest list. One box answers all three questions.

We will use the second example for our hand run, because the even case is where people slip.

Some observations:

- The first box is **always `0`**, whatever `n` is.
- The last box is **always `n - 1`**. There is no box `n`.
- The middle box depends on `n`, and the formula `(n - 1) / 2` must give `2` for `n = 5`, `1` for `n = 4` and `0` for `n = 1`.

### Brute force

The most direct idea: walk through the list with a roll counter that starts at `1`, and when the counter equals `1`, `n` or `(n + 1) / 2`, remember that mark.

```python
roll = 1
for m in marks:
    if roll == 1:
        first = m
    if roll == n:
        last = m
    if roll == middle_roll:
        middle = m
    roll += 1
```

This is correct, but it walks the **whole** list to read three boxes. An array lets us jump straight to any box by its index, so the walk is wasted work.

### Optimal

Each answer is one index:

- first: `a[0]`;
- last: `a[n - 1]`;
- middle: `a[(n - 1) / 2]`. In C++ and Java, `/` on two integers already rounds down for these sizes. In Python we write `//`.

```python
def first_mark(a):
    return a[0]

def last_mark(a):
    n = len(a)
    return a[n - 1]

def middle_mark(a):
    n = len(a)
    mid = (n - 1) // 2
    return a[mid]
```

Let's run it by hand on `40 55 61 70`, where `n = 4`, starting from index 0:

- `first_mark`: box `0` holds `40`.
- `last_mark`: `n - 1 = 3`, and box `3` holds `70`.
- `middle_mark`: `mid = (4 - 1) // 2 = 3 // 2 = 1`, and box `1` holds `55`.

The line is `40 70 55`. Now check `n = 5`: `(5 - 1) // 2 = 2`, the true middle. And `n = 1`: `(1 - 1) // 2 = 0`. The formula works for all three examples.

A wrong turn worth seeing: a common first try is `mid = n / 2`. For `n = 5` it gives `2`, which is right, so the code looks fine. But for `n = 4` it gives `2`, the **right** middle box, and prints `61`. Another one is writing the last mark as `a[n]`: an array of size `4` has no box `4`. **Lesson: test an index formula on an odd size, an even size and size 1 before you trust it.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does `firstMark` use box `0`, not box `1`? Yes.
- Does `lastMark` use `n - 1`, not `n`? Yes.
- Does `middleMark` use `(n - 1) / 2`, and does it give `1` for `n = 4`? Yes.
- Do we print in the order first, last, middle? Yes, the harness does.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: which box each function reads for each list.

[[visual:first-last-middle-dry-run]]

### What is the time complexity?

Each function reads one box, so each answer is `O(1)`. Reading the input is `O(n)` per list, so the time complexity is `O(total marks)` overall.

### What is the space complexity?

`O(n)` for the array of the current list. The three functions use `O(1)` extra.

### Interesting observations

- With an array we do not need to walk to a box. Any box is one step away by its index.
- One formula, `(n - 1) / 2`, covers odd `n`, even `n` and `n = 1`. Testing it on all three is what gives us trust.
- The brute force counts rolls from `1`, the code counts boxes from `0`. Mixing the two is where most off-by-one bugs come from.

### Common mistakes

- `a[n]` for the last mark. Java stops with `ArrayIndexOutOfBoundsException`; C++ reads garbage.
- `a[n / 2]` for the middle. It passes every odd list and fails on even lists.
- `a[1]` for the first mark, thinking of roll number 1. Box `1` is the second student.

### Edge cases our tests check

Lists of size 1, size 2 (the middle is the first box), size 3 and 4, long even lists, many tiny lists, marks `0` and `100`, and lists where every mark is equal.

### Interview follow-ups

- "Return the right middle for even `n` instead." Use box `n / 2`.
- "Print the marks of the two middle students when `n` is even." Boxes `(n - 1) / 2` and `n / 2`; for odd `n` they are the same box.

**Reflection links a new idea to an old one: every box of an array is one index away, so the real skill is writing the right index for "first", "last" and "middle".**
