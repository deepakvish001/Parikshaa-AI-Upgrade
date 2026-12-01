## Problem

**We get `s` shelves and `q` queries: `add i x` puts book `x` at the end of shelf `i`, `take i` removes and prints the last book of shelf `i` (or `EMPTY`), and `count i` prints how many books shelf `i` has.**

```text
Input          Output
3 9            2
add 1 501      502
add 1 502      EMPTY
add 2 777      501
count 1        EMPTY
take 1         1
take 3
take 1
take 1
count 2
```

Shelf 1 gets 501 and then 502, so it has 2 books. The first `take 1` gives 502, the book put there last. Shelf 3 was never used, so `take 3` prints `EMPTY`. The second `take 1` gives 501, and after that shelf 1 is empty again. Shelf 2 still has its one book.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In a revision set the pattern is hidden in the words. "Many shelves, each growing and shrinking by its own amount" says one dynamic array per shelf: a list of lists. "Takes the one put there last" says we only ever touch the end of each list.

Let's break the statement into its **key parts**:

- There are `s` **separate** shelves. A query about shelf 2 must never touch shelf 1. This is important.
- Shelves are numbered **from 1 to `s`**.
- `add` puts a book at the **end** of one shelf and prints nothing.
- `take` removes the **last** book of one shelf, the newest one, and prints it.
- `take` on an **empty** shelf prints `EMPTY` and changes nothing.
- `count` prints the **current size** of one shelf.
- Only `take` and `count` print, **one line each**, in the order of the queries.

We write the whole program ourselves, so let's write its shape first:

```cpp
int main() {
    // read s and q
    // make s + 1 empty shelves (box 0 unused)
    // for each query:
    //     add i x : put x at the end of shelf i
    //     take i  : print and remove the last book of shelf i, or EMPTY
    //     count i : print the size of shelf i
    return 0;
}
```

Right now we have not chosen how to store the shelves. Let's ask questions until the choice is clear.

### Questions about the shelves

- How many shelves? **Up to `10^5`.**
- Can a shelf stay empty? **Yes**. Most of them may never get a book.
- Do we know how big a shelf will get? **No**. One shelf may get every book, or the books may spread out.
- Can a shelf become empty again after `take`? **Yes**, and then a `take` on it prints `EMPTY`.

### Questions about the queries

- How many? **Up to `3·10^4`**, so the total number of books on all shelves is at most `3·10^4` too.
- Is the shelf number always valid? **Yes**: `1 ≤ i ≤ s`.

### Questions about the books

- Range? **1 to `10^12`.** That is more than an `int` holds (about `2.1·10^9`), so a book is a `long long` (Java `long`).
- Can two books have the same barcode? **Yes**, even on the same shelf. We print what we stored; we never search by barcode.

### Questions about the output

- One line per `take` or `count`, in order. There is at least one such query.

> **Note:** Notice how the answers chose our data structure for us. "Up to `10^5` shelves" and "we do not know how big each gets" rule out a fixed table, and "only the end is touched" says a dynamic array is enough. Asking the questions first is what makes the next part short.

## Coming Up With The Solution

Let's look at a few examples first.

```text
add 1 501, add 1 502, add 2 777, count 1, take 1, take 3, take 1, take 1, count 2
->  2, 502, EMPTY, 501, EMPTY, 1
```

**Why this example?** It has two shelves in use and one never used, a `take` that empties a shelf, and a `take` on an empty shelf. Every one of the three queries appears.

```text
add 2 1000000000000, add 2 999999999999, take 2, count 2, count 1
->  999999999999, 1, 0
```

**Why this example?** The barcodes do not fit in an `int`, and `count` on a shelf that was never used must print 0.

```text
take 1, take 1, add 1 5, take 1, take 1
->  EMPTY, EMPTY, 5, EMPTY
```

**Why this example?** One shelf that is empty most of the time. It checks that `EMPTY` changes nothing and that the shelf works normally afterwards.

Some observations:

- Each shelf behaves like a **pile**: the book that came in last goes out first.
- The shelves are **independent**. So we need `s` separate containers, chosen by the shelf number.
- Every query touches only the **end** of one shelf, so it should cost `O(1)`.
- The total number of books is at most `q`, even if `s` is large.
- `count` alone could be answered with one counter per shelf. But `take` must print the actual book, so we really have to store the books of every shelf.

### Brute force

The first idea that fits in our head is to write everything in one **log**: a single list of `(shelf, book)` pairs, in the order the books came in.

- `add i x`: append `(i, x)` to the log.
- `take i`: walk the log **from the end** to find the newest pair with shelf `i`; print its book and delete it, or print `EMPTY`.
- `count i`: walk the whole log and count the pairs with shelf `i`.

```python
if kind == "add":
    log.append((i, int(data[pos])))
elif kind == "take":
    found = -1
    for k in range(len(log) - 1, -1, -1):
        if log[k][0] == i:
            found = k
            break
    ...
else:
    out.append(str(sum(1 for shelf, _ in log if shelf == i)))
```

This is correct, and it is a good way to check our real answer on small tests. But each `take` or `count` may walk the whole log, which is up to `3·10^4` pairs, and deleting from the middle of a list shifts everything after it. With `q = 3·10^4` queries that is up to about `9·10^8` steps: far too slow.

A second idea is a **2D array**: `s` rows, one per shelf, each with room for `q` books, plus a size counter per shelf. Every query is then `O(1)`. But the table has `s · q = 10^5 · 3·10^4 = 3·10^9` boxes, about 24 GB of `long long`. We cannot make it. The problem is that we must reserve the worst case for **every** shelf, while in fact the shelves share only `q` books between them.

**Lesson: when many containers grow by different, unknown amounts, give each one its own dynamic array.**

### Optimal

Make a **list of lists**: `shelves` has `s + 1` empty dynamic arrays, and shelf `i` lives in `shelves[i]` (box 0 is never used, so the shelf number is the box number). Then each query is one operation on one list:

- `add i x`: `shelves[i].push_back(x)`.
- `take i`: if `shelves[i]` is empty, print `EMPTY`; otherwise print `shelves[i].back()` and `pop_back()`.
- `count i`: print `shelves[i].size()`.

```python
shelves = [[] for _ in range(s + 1)]
for _ in range(q):
    # read kind and i, and x when kind is "add"
    if kind == "add":
        shelves[i].append(x)
    elif kind == "take":
        if shelves[i]:
            out.append(str(shelves[i].pop()))
        else:
            out.append("EMPTY")
    else:
        out.append(str(len(shelves[i])))
```

Each empty list costs almost nothing, and each list grows only as big as its own shelf. In total the lists hold at most `q` books.

In each language the list of lists has its own name:

- C++: `vector<vector<long long>> shelves(s + 1);` makes `s + 1` empty vectors at once.
- Java: `ArrayList<ArrayList<Long>> shelves`, and a loop that adds `s + 1` new empty `ArrayList<Long>` objects. Each one must be created; a list of `null`s would crash on the first `add`.
- Python: `[[] for _ in range(s + 1)]`. Note that `[[]] * (s + 1)` would be wrong: it repeats **the same** list `s + 1` times, so every shelf would share one list, which is wrong turn 1 in disguise.

Let's run it by hand on the first sample, query by query. At the start shelves 1, 2 and 3 are `[]`.

- `add 1 501`: shelf 1 is `[501]`.
- `add 1 502`: shelf 1 is `[501, 502]`.
- `add 2 777`: shelf 2 is `[777]`.
- `count 1`: the size of shelf 1 is 2. Print `2`.
- `take 1`: shelf 1 is not empty. Its last book is 502: print `502`, and shelf 1 is `[501]`.
- `take 3`: shelf 3 is `[]`. Print `EMPTY`.
- `take 1`: print `501`, and shelf 1 is `[]`.
- `take 1`: shelf 1 is `[]` now. Print `EMPTY`.
- `count 2`: shelf 2 is `[777]`. Print `1`.

The output is `2, 502, EMPTY, 501, EMPTY, 1`, the expected output.

And the third example, where shelf 1 is empty most of the time:

- `take 1`: shelf 1 is `[]`. Print `EMPTY`. Nothing changes.
- `take 1`: still `[]`. Print `EMPTY` again.
- `add 1 5`: shelf 1 is `[5]`.
- `take 1`: print `5`, and shelf 1 is `[]`.
- `take 1`: print `EMPTY`.

Four lines of output for five queries, because `add` prints nothing.

Let's recap what we found:

1. The shelves are independent piles, so each gets its own list.
2. Every query uses only the end of one list, so each costs `O(1)`.
3. A fixed table is too big because it reserves the worst case for every shelf.
4. The only special case is `take` on an empty shelf.

Now the wrong turns, because each one is a real mistake.

**Wrong turn 1: one list for all shelves.** It is tempting to keep a single `books` list and ignore `i`. On the first sample, `count 1` prints 3, because 777 from shelf 2 is counted too, and the first `take 1` prints 777, a book that was never on shelf 1. **Lesson: "each shelf" means one container per shelf.**

**Wrong turn 2: taking the first book.** If `take` removes `shelves[i][0]` (in C++ `erase(begin())`), the first `take 1` prints 501 instead of 502. The shelf then works like a queue, not a pile. It is also slow: removing from the front shifts every other book. **Lesson: read which end the statement uses.**

**Wrong turn 3: no check for an empty shelf.** Writing `shelf.remove(shelf.size() - 1)` without a check works until a `take` meets an empty shelf. Then it is `remove(-1)`, and Java throws `IndexOutOfBoundsException`. In C++, `back()` and `pop_back()` on an empty vector are undefined behaviour, which can print garbage or crash much later. **Lesson: every "remove the last" needs an "is there a last?" first.**

**Wrong turn 4: `s` lists instead of `s + 1`.** With `vector<vector<long long>> shelves(s)` and `shelves[i]` for `i = s`, we read one box past the end. Either make `s + 1` lists, or use `shelves[i - 1]` everywhere. Our tests use shelf `s` on purpose.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Are there `s + 1` lists, so that `shelves[s]` exists? Yes.
- Are the books `long long` (Java `long`)? Yes.
- Does `add` print nothing? Yes.
- Does `take` check for an empty shelf **before** reading the last book? Yes.
- Does `take` both print **and** remove? Yes: `back()` then `pop_back()` in C++, `remove(size() - 1)` in Java, `pop()` in Python.
- Is the whole output built in one string and printed once? Yes, so `3·10^4` lines are fast.

One more detail is reading the queries. The first word of a line says which query it is, so we read it as a **word** and compare it with `"add"`, `"take"` and `"count"`: `cin >> kind` in C++, `in.next()` in Java, and in Python the bytes from `sys.stdin.buffer` turned into text with `decode()`. Only after we know the kind do we know whether a third number, the book, follows.

> **Note:** The type of a container is part of the plan. Write `long long` for the books before you write any loop, and you will not have to hunt for an overflow later.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: each query touches only the end of one shelf.

[[visual:bookshelf-dry-run]]

### What is the time complexity?

`push_back`, `back`, `pop_back` and `size` are all `O(1)` (adding is `O(1)` on average, as the lists grow by doubling). So each query costs `O(1)`, and the time complexity is `O(s + q)`: `s` to make the empty lists, `q` for the queries.

### What is the space complexity?

`O(s + q)`: one small empty list per shelf, and at most `q` books in all of them together. Compare this with the `s · q` of the 2D table.

### Interesting observations

- A dynamic array used only at its end is a **stack**: last in, first out. We will meet stacks again as their own topic, and this problem is the whole idea.
- A list of lists is like a grid whose rows have **different lengths**, and each row can grow and shrink by itself.
- In Java, `shelf.remove(shelf.size() - 1)` removes by **index** because the argument is an `int`. With an `ArrayList<Long>`, `remove(Long.valueOf(x))` would instead remove the first book **equal to** `x`. The lesson's warning about `list.remove(2)` matters here.
- In C++ a fixed array of vectors, `vector<long long> shelves[100001];`, also works, but it has to live outside `main` and wastes boxes when `s` is small. Making the outer vector with size `s + 1` after reading `s` is the habit from the lessons: make the array after you know its size.
- The C reference has no growing list, so it keeps each pile as a chain inside fixed arrays: for every book it stores the book below it.

How does the chain in the C reference work? Say shelf 1 gets 501 and then 502. Book 501 is stored in box 0 with `below[0] = -1` (nothing under it), and `top[1] = 0`. Book 502 is stored in box 1 with `below[1] = 0`, and `top[1] = 1`. A `take 1` prints `book[top[1]] = 502` and sets `top[1] = below[1] = 0`, so 501 is on top again. Every shelf shares the same `book` and `below` arrays, but each has its own `top`, so the shelves never mix.

> **Note:** When you learn a new structure, say its rule out loud in one line, such as "last in, first out". A rule in your own words is easier to recall than a page of code, and it tells you at once which end to use.

### Common mistakes

- One shared list for all shelves.
- Removing the first book instead of the last.
- `take` on an empty shelf without a check (a crash in Java, undefined behaviour in C++).
- Making `s` lists and then using `shelves[s]`.
- Storing barcodes in an `int`.
- Printing something for `add`.

### How can we test it ourselves?

Write a few random small inputs with 2 or 3 shelves and about 10 queries, run both the brute-force log and the list of lists, and compare the outputs line by line. Small random tests with **few shelves** are the most useful here: books pile up, shelves become empty again, and every query kind meets every situation. If the two programs ever differ, the smallest such input is the best bug report you can have.

### Edge cases our tests check

A single query, `take` and `count` on shelves that were never used, a shelf emptied and refilled, the last shelf `s = 10^5`, every book on one shelf, books spread over `10^5` shelves, barcodes of 1 and `10^12`, the same barcode on two shelves, and long runs of `take` on empty shelves.

### Interview follow-ups

- "Add `move i j`: take the last book of shelf `i` and put it at the end of shelf `j`." A `take` followed by an `add`, still `O(1)`.
- "Add `peek i`: print the last book without removing it." Just `back()`, with the same empty check.
- "Print every shelf at the end." Walk the lists in order; the total work is `O(s + q)`.
- "Add `undo`: cancel the last `add` or `take`." Keep one more pile, of the queries done so far, and reverse the newest one.

**Reflection links a new idea to an old one: a list of lists is the grid from the grid lessons, with rows that grow by `push_back` like the dynamic arrays lesson, and each row used only at its end.**
