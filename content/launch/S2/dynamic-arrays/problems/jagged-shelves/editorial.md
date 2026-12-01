## Problem

**There are `n` shelves, and shelf `i` holds `k_i` items, so the shelves have different lengths and some are empty. For each question `s p`, print the `p`-th item of shelf `s`, or `OUT` if that shelf is too short. Write `itemAt(shelves, s, p)`.**

```text
Input            Output
3                30
4 12 7 30 5      OUT
0                41
2 99 41          OUT
5                99
1 3
2 1
3 2
1 5
3 1
```

Shelf 1 is `12 7 30 5`, so its 3rd item is `30` and it has no 5th item. Shelf 2 is empty, so even its 1st item is `OUT`. Shelf 3 is `99 41`.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. When the data comes in rows, ask "**do all rows have the same length?**" The answer decides the whole data structure.

Let's break the statement into its **key parts**:

- We get `n` shelves. Each shelf line starts with its **own count `k_i`**, then the items.
- The counts are **different** for different shelves, and `k_i` can be **0**.
- Then come `q` questions. A question `s p` asks for the `p`-th item from the left of shelf `s`.
- Both `s` and `p` are **counted from 1**. Our boxes are counted from 0. This is important.
- If shelf `s` has fewer than `p` items, the answer is `OUT`.

Before any logic, let's write the shape of the function we will fill in:

```cpp
long long itemAt(const vector<vector<long long>>& shelves, int s, int p) {
    // the p-th item of shelf s (both from 1), or -1 if there is none
}
```

The harness reads the shelves into `shelves`, a list of lists, calls `itemAt` for each question, and prints `OUT` when it gets `-1`. Item codes are at least 1, so `-1` can never be a real item. We don't know the body yet, but we know exactly what goes in and what comes out.

### Questions about the shelves

- Can a shelf be empty? **Yes**, its line is just `0`.
- Can one shelf be very long? **Yes.** One shelf can hold almost all of the 5·10^4 items.
- Can there be many shelves? **Yes**, up to 10^4.
- Can two items be equal? **Yes.** It does not matter here; we answer by position.

> **Note:** Put the last two answers together. If we made a grid with one row per shelf and the width of the longest shelf, that could be 10^4 rows of 5·10^4 boxes: 5·10^8 boxes, about 4 GB of `long long`. That is far beyond any memory limit, and almost all of it would be empty.

### Questions about the questions

- Is `s` always a real shelf? **Yes**, `1 ≤ s ≤ n`.
- Can `p` be bigger than the shelf? **Yes.** That is the `OUT` case.
- Can `p` be bigger than `n`? **Yes**, up to 10^5. A long shelf can have item 6 even when there are only 2 shelves.
- Is `p` ever 0? **No.**

### Questions about the output

- One line per question, in order: the item or `OUT`.
- There is always at least one question.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
shelves: 12 7 30 5 | (empty) | 99 41
1 3 -> 30,  2 1 -> OUT,  3 2 -> 41,  1 5 -> OUT,  3 1 -> 99
```

**Why this example?** It has a long shelf, an empty shelf and a short shelf, and questions that hit an item, hit an empty shelf, and go one past the end. It is our first sample.

```text
shelves: 1000000 | 1 2 3 4 5 6
2 6 -> 6,  2 3 -> 3,  1 2 -> OUT,  1 1 -> 1000000
```

**Why this example?** Shelf 2 has 6 items but there are only 2 shelves. It catches code that compares `p` with `n`.

```text
shelves: 7 | (empty) | (empty) | (empty) | (empty)
1 1 -> 7,  1 2 -> OUT,  1 5 -> OUT
```

**Why this example?** Here `p = 2` is not more than `n = 5`, yet shelf 1 has only one item. Code that checks `p <= n` reads past the end of shelf 1.

```text
shelves: 1 2 3 4
1 1 -> 1,  1 2 -> 2,  1 3 -> 3,  1 4 -> 4
```

**Why this example?** Every item of one shelf in order. If the code reads box `p` instead of box `p - 1`, every answer shifts by one and the last one becomes `OUT`.

We will use the first example for our hand run. It has every kind of question and is small enough to keep in your head.

Some observations:

- Each shelf is a list whose length we learn only when we read its line. That is a **dynamic list**.
- All the shelves together are a list of such lists, one per shelf, each **as long as it needs to be**. This shape is called a **jagged array**: a 2D array whose rows have different lengths.
- A question touches only **one shelf**, and inside it only **one box**.
- The answer to "is there a `p`-th item?" depends only on `p` and the **size of that one shelf**.

Before we think about storing, let's look at reading, because here it is the easy part. Each shelf line **starts with its count `k_i`**. So we read `k_i` with `cin >> k`, and then we know exactly how many numbers belong to this shelf: we read `k_i` more numbers with `cin >>`. Newlines do not matter at all, because the count already tells us where the shelf ends. Compare this with an input where a line has no count: there the line break is the only marker, and we would have to read whole lines. **The format of the input tells you how to read it: a count in front means "read numbers", no count means "read lines".**

What about the questions? We cannot answer them while reading the shelves, because they come after all the shelves. And one shelf can be asked about many times. So we must **keep** every shelf until the end. The only question left is: in what shape?

### Brute force

A direct idea that avoids 2D thinking: put every item in one flat list as a triple (shelf, position, item). For each question, walk the whole list and look for the triple with the right shelf and position.

```python
triples = []
for s in range(1, n + 1):
    for j in range(k[s]):
        triples.append((s, j + 1, item))
# question s p: walk all triples, print the item of the one with (s, p), else OUT
```

It is correct, and `OUT` comes out naturally when no triple matches. But each question may walk all 5·10^4 triples, and with 2·10^4 questions that is 10^9 steps. Too slow. The list already knows where each shelf starts; we are throwing that away.

### Optimal

**Step 1: store each shelf as its own list.** While reading shelf `i`, we start an empty list, read `k_i` numbers into it with `push_back`, and then push the whole list into `shelves`.

```python
shelves = []
for _ in range(n):
    k = int(data[pos])
    pos += 1
    shelf = []
    for j in range(k):
        shelf.append(int(data[pos + j]))
    pos += k
    shelves.append(shelf)
```

In C++, `vector<vector<long long>> shelves;` and inside the loop `vector<long long> shelf;`, `shelf.push_back(x);`, then `shelves.push_back(shelf);`. In Java, `ArrayList<ArrayList<Long>> shelves = new ArrayList<>();`, `ArrayList<Long> shelf = new ArrayList<>();`, `shelf.add(x);`, `shelves.add(shelf);`. An empty shelf simply becomes an empty list. Memory is exactly the number of items, plus a little per shelf, nothing for boxes that do not exist.

> **Note:** In Java, `shelves.add(shelf)` stores a **reference** to that list. That is fine here because we make a new `shelf` each time round the loop. If you made one list outside the loop and cleared it each time, every shelf would point at the same list.

**Step 2: answer a question.** Shelf `s` lives in box `s - 1` of `shelves`. Item `p` of that shelf lives in box `p - 1`. The item exists when `p - 1` is a real box, that is when `p - 1 < size`, which is the same as `p ≤ size`.

```python
def item_at(shelves, s, p):
    shelf = shelves[s - 1]
    if p > len(shelf):
        return -1
    return shelf[p - 1]
```

Let's run it by hand on the first example, starting from index 0:

- Read `n = 3`. Shelf 1: `k = 4`, list `12 7 30 5`. Shelf 2: `k = 0`, empty list. Shelf 3: `k = 2`, list `99 41`. So `shelves` has rows of length 4, 0 and 2.
- Question `1 3`: `shelf = shelves[0]`, size 4. Is `3 > 4`? No. Return box 2: `30`.
- Question `2 1`: `shelf = shelves[1]`, size 0. Is `1 > 0`? Yes. Return `-1`, print `OUT`.
- Question `3 2`: `shelves[2]`, size 2. `2 > 2`? No. Box 1: `41`.
- Question `1 5`: `shelves[0]`, size 4. `5 > 4`? Yes. `OUT`.
- Question `3 1`: `shelves[2]`, size 2. `1 > 2`? No. Box 0: `99`.

The output `30 OUT 41 OUT 99` matches.

Now the wrong turns. Each one is a program people really write.

**Wrong turn 1: one fixed width for every shelf.** In earlier chapters, a 2D array was a grid: `long long shelf[10001][1000]`, every row 1000 boxes wide. It feels safe because "a shelf will not be longer than 1000". But one shelf can hold 25,000 items. Reading item 1000 of that shelf writes `shelf[i][1000]`, which is not a box of row `i`. In C++ there is no check: the write lands in the next shelf's row, and when the next shelf is read, it overwrites those items. A later question for item 1500 of the long shelf then gets an item of another shelf, or the program crashes. This is undefined behaviour, so the result can change from machine to machine. **Lesson: when the rows have different lengths, give each row its own list.**

**Wrong turn 2: checking `p` against `n`.** "There are `n` shelves, so `p` must be at most `n`." That mixes up the two directions of the 2D shape. `n` counts **rows**; `p` moves along **one row**. On the third example, the question `1 2` passes the test `2 <= 5`, and then `shelves.get(0).get(1)` asks a list of size 1 for box 1. Java stops with `IndexOutOfBoundsException`. On the second example, `2 6` fails the test `6 <= 2` and prints `OUT`, though the item `6` is right there. **Lesson: check an index against the size of the list you are about to read, never against another number that happens to be nearby.**

**Wrong turn 3: `p` used as a box number.** The code reads `shelf[p]` and checks `p < len(shelf)`. It looks tidy, but `p` is counted from 1. On the fourth example, question `1 1` returns `2` instead of `1`, and `1 4` returns `OUT` though the shelf has 4 items. **Lesson: the moment a number "from 1" meets a box "from 0", subtract 1 once, in one place.**

> **Note:** Notice that wrong turn 1 passes every test where no shelf is longer than 1000, and wrong turn 2 passes every test where shelves are long and `n` is big. Our hidden tests include one shelf holding half of all items, and many short shelves with `p` between `k_s` and `n`.

Let's recap the insights:

1. Rows of different lengths are stored as a list of lists, a jagged array.
2. Each row is built with `push_back` / `add` while reading, because its length is known only then.
3. A question is two steps: pick the row `s - 1`, then check `p` against **that row's** size.
4. Convert from "counted from 1" to "box from 0" exactly once: `s - 1` and `p - 1`.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does each shelf get a **new** empty list before its items are read? Yes, it is made inside the loop.
- Does an empty shelf still get pushed, so that shelf numbers do not shift? Yes, `k = 0` pushes an empty list.
- Is the check `p > shelf.size()`, with the size of shelf `s`? Yes.
- Do we read box `p - 1` and row `s - 1`? Yes.
- Is `-1` safe as "no item"? Yes, every item code is at least 1.

In C++, `itemAt` takes `const vector<vector<long long>>& shelves`. The `&` matters: without it, every question would copy all the shelves, 2·10^4 times 5·10^4 items. With `const &` the function only looks at the caller's data. Inside, `const vector<long long>& shelf = shelves[s - 1];` names one row without copying it either.

Why does `itemAt` return `-1` instead of printing `OUT` itself? Because a function that only **answers** is easier to test and to reuse: another program could ask the same function and count the missing boxes, without any printing in the way. The harness decides how an answer looks on the screen.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample: the three shelves are built with their own lengths, and then each question checks one shelf.

[[visual:jagged-shelves-dry-run]]

### What is the time complexity?

Reading and storing costs one step per item and one per shelf, `O(total + n)`. Each question is two array lookups and one comparison, `O(1)`, so all questions cost `O(q)`. The time complexity is `O(total + n + q)`.

### What is the space complexity?

`O(total + n)`: every item once, plus a small header for each shelf's list. A fixed grid would need `n` times the longest shelf, which can be ten thousand times more.

### Interesting observations

- A 2D array does not have to be a rectangle. A list of lists can be any shape, and it costs only what it holds.
- The question "is there an item `p`?" is the same bounds check as for any 1D list; the only new thing is choosing **which** list first.
- Our C solution has no growing lists, so it keeps all items in one flat array and remembers where each shelf **starts**. Shelf `s` runs from `start[s - 1]` to `start[s] - 1`, and its size is the difference. That is how a jagged array can live inside one block of memory.
- The brute force had all the information, but in the wrong shape. Changing the shape of the data made each question cost one step.
- The two sizes in this problem play different roles: `n` (how many rows) is fixed by the first line, while each `k_i` (how long one row is) is fixed only when its line is read. A jagged array stores both: `shelves.size()` is `n`, and `shelves[i].size()` is `k_i`.

### Common mistakes

- One fixed width for all shelves.
- Comparing `p` with `n`.
- Reading box `p` instead of `p - 1`, or row `s` instead of `s - 1`.
- Not pushing empty shelves, so the shelf numbers shift.
- In C++, passing `shelves` by value to `itemAt`.
- In Java, reusing one list for every shelf.

### Edge cases our tests check

An empty shelf, all shelves empty, one shelf with half of all 5·10^4 items, `p = k_s` and `p = k_s + 1`, `p` up to 10^5, `p` bigger than `n` with the item present, `p` not more than `n` with the item missing, equal items, 10^4 shelves and 2·10^4 questions.

### Interview follow-ups

- "What if shelves could also change: add an item to the right end of shelf `s`?" That is `shelves[s - 1].push_back(x)`, `O(1)` on average. A jagged list handles it naturally; the flat C layout would have to move everything after shelf `s`.
- "What if a question asked for the `p`-th item counted from the right?" That is box `size - p`, with the same check `p ≤ size`.
- "Can you answer 'which shelf holds the most items?'" Walk the shelves once and keep the biggest size, starting from shelf 1.
- "What if there were 10^6 questions?" Each question is still `O(1)`; the only cost that grows is reading and printing, so use fast input and build the output in one string, as our references do.
- "What if the same box were asked again and again?" Nothing to change: a lookup does not modify the shelves, so the answer is the same every time. That is why `itemAt` can take the shelves as `const &`.

**Reflection links a new idea to an old one: a jagged array is a 1D list of 1D lists, so every rule about one list (sizes, bounds, counting from 0) still holds, once for the row and once for the box.**
