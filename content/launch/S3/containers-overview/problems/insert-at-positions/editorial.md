## Problem

**Start with an empty line. For each of `q` students, put roll number `x` so that it becomes the `p`-th from the left, and finally print the whole line.**

```
Input:
5
1 41
1 17
2 33
4 8
1 25

Output:
25 17 33 41 8
```

41 comes first and stands alone. 17 wants spot 1, so 41 steps right: `17 41`. 33 wants spot 2, so it goes between them: `17 33 41`. 8 wants spot 4, which is just after the last student: `17 33 41 8`. Finally 25 wants spot 1, and all 4 students step right: `25 17 33 41 8`.

## Understand The Problem

This looks like a pure "do what it says" problem. It is. The real questions are which container does it well, and what each step costs. Let's read slowly first.

> **Note:** When a problem says "the p-th from the left", always ask in an interview: "Is p counted from 1 or from 0?" Here it is from 1. Our containers count from 0. Most bugs in this problem live in that gap.

Break the statement into parts:

- **The line starts empty.** Nobody is standing when the first student comes out.
- **Each student gets a spot `p`, counted from 1.** Spot 1 is the left end.
- **The student becomes the `p`-th.** So `p − 1` students stand to their left after the move.
- **Nobody leaves.** Students only join. The line grows by 1 each time.
- **The rest step right.** Everyone at spot `p` or later moves 1 place to the right. Their order does not change.

The shape of the solution, before we know it:

```
line = empty
for each student (p, x):
    put x at spot p, shifting the rest right
print line from left to right
```

### Questions about the input

- How many students? **From 1 to 5 · 10^4.**
- Which spots are allowed? **For the `i`-th student, 1 to `i`.** There are `i − 1` students already, so spot `i` is just past the right end. Spot `i + 1` would leave a gap, so it never appears.
- How big are roll numbers? **From 1 to 10^6, all different.** They fit easily in an `int`.
- Is anything removed or asked in the middle? **No.** We print only once, at the end.

### Questions about the output

- How many numbers? **Exactly `q`, on 1 line.**
- Is the answer unique? **Yes.** Each insert has 1 result, so the final line is fixed.

So the task is: support "insert at position" well, and print once. Let's work out what that costs.

## Coming Up With The Solution

Let's do a few small cases by hand. Write the line on paper and move the numbers.

**Example 1:** `(1, 41)`, `(1, 17)`, `(2, 33)`, `(4, 8)`, `(1, 25)` → `25 17 33 41 8`.

**Why this example?** It has every kind of spot. Spot 1 is the front, spot 2 is the middle, and spot 4 is just past the end. A solution that gets only 1 kind right fails here.

**Example 2:** `(1, 5)`, `(2, 9)`, `(3, 2)`, `(4, 7)` → `5 9 2 7`.

**Why this example?** Every `p` is the end of the line. Nobody has to move. This is the cheapest case, and it is exactly `push_back`. A solution that ignores `p` and appends would pass this example, so it is a trap for us, not a check.

**Example 3:** `(1, 3)`, `(1, 6)`, `(1, 1)` → `1 6 3`.

**Why this example?** Every student takes spot 1. Each time, the whole line moves. For a vector this is the most expensive case: the k-th insert moves k − 1 items.

What did our hands do each time? 2 things. First, we counted from the left to find spot `p`. Second, we slid everything from that spot on 1 place to the right, and wrote `x` in the gap.

Observations:

- Spot `p` counted from 1 is **index `p − 1`** counted from 0.
- Inserting at index `i` in a line of `s` students moves `s − i` students. At the end that is 0. At the front it is all `s`.
- The order of the students who move never changes. They all slide together, like 1 block.

That last point matters for speed, as we will see.

### Brute force

The most direct code builds a brand new list for every arrival, from 3 pieces:

```
for each student (p, x):
    before = copy of line[0 .. p-2]
    after  = copy of line[p-1 .. end]
    line   = before + [x] + after
```

This is clearly correct. "Before" is the `p − 1` students who stay on the left. Then comes `x`. Then come all the others, in the same order.

How slow is it? The `k`-th student copies the whole line of `k − 1` students, item by item. Over all students that is 0 + 1 + 2 + … + (q − 1) = q · (q − 1) / 2 copies. For q = 5 · 10^4 that is about 1.25 · 10^9 copies. If each copy is a separate step of our own loop, that is far too slow, especially in Python.

The brute force is still worth writing. It has no index tricks at all, so it is easy to trust. We run it on the small tests and compare its output with the fast solution. If they ever differ, the fast one has a bug, most likely in the `p − 1`.

> **Note:** Notice that the brute force copies the line even when `x` goes to the end. A good container does no work at all in that case. Big-O says "O(q^2)" for both, but the real cost depends a lot on how the copy is done.

### Optimal

We want 3 things from the container: keep items in order, insert at an index, and walk from left to right at the end. A `vector` in C++ and an `ArrayList` in Java do all 3.

**C++:**

```cpp
vector<int> line;
line.reserve(q);
line.insert(line.begin() + (p - 1), x);
```

`line.begin()` is an iterator to the first item. `line.begin() + (p - 1)` is an iterator to index `p − 1`. `insert` puts `x` there and shifts the rest. `reserve(q)` asks for room for all `q` students at once, so the vector never has to grow and copy itself while we insert.

**Java:**

```java
ArrayList<Integer> line = new ArrayList<>(q);
line.add(p - 1, x);
```

`add(index, element)` does the same: it shifts the items from `index` on 1 place right and stores `x` at `index`. The `q` in the constructor is the starting capacity, like `reserve`.

**What does 1 insert cost?** Both containers keep the items in 1 block of memory, side by side. That is what makes `line[i]` O(1). But it also means there is no free slot in the middle. To make room at index `i`, every item from `i` to the end must move 1 slot right. So 1 insert costs O(s − i), which is O(s) in the worst case. In total that is O(q^2), the same as the brute force on paper.

Let's watch the shift on Example 3. The line is `3`. The second student, 6, wants index 0. The vector moves 3 from slot 0 to slot 1, then writes 6 into slot 0: `6 3`. The third student, 1, also wants index 0. Now 2 items move: 3 goes from slot 1 to slot 2, and 6 from slot 0 to slot 1. Then 1 is written into slot 0: `1 6 3`. The moves go from the right end backwards, so no item is overwritten before it has moved. `memmove` takes care of that for us.

So why is this fast enough? Because the shift is 1 block copy. C++ moves the tail with 1 `memmove`, and Java with 1 `System.arraycopy`. These copy memory in large chunks, many bytes per step, not 1 item per loop turn. Even the worst case, Example 3 with q = 5 · 10^4, moves about 1.25 · 10^9 `int` values. That sounds huge. But it is only about 10^5 bytes per insert on average, the data stays in the cache, and it took about 0.1 seconds in C++ on our machine. The limit is 1 second.

> **Note:** "O(n) per insert" is honest, and you must say it in an interview. But also say what n is. For 5 · 10^4 items in 1 block, an O(n) shift is cheap. For 10^6 items with 10^6 inserts it would be about 5 · 10^11 moves, and then you need a different structure.

Now the tempting wrong turn. Our spots count from 1, and many people write:

```cpp
line.insert(line.begin() + p, x);   // spot p as if it were an index
```

**But this gives the wrong answer!** Take Example 1. The second student is `(1, 17)`. The line is `41`. With index `p = 1`, 17 goes after 41: `41 17`. The statement wanted `17 41`. From here on every student lands 1 place too far right. Worse, in C++ the last student of a full line asks for index `p = s + 1`, which is past the end. That is undefined behaviour. In Python, `list.insert` with a too-large index quietly appends, so the bug stays hidden on many tests. Always convert once: index = p − 1.

**What about a linked list?** You may have heard: "inserting in the middle of a linked list is O(1)". In Java that is `LinkedList`, and in C++ `list`. The claim is true only when you already stand at the right node. To get there from the start, you must walk `p − 1` links, 1 at a time. Java's `LinkedList.add(i, x)` does exactly that walk, from whichever end is nearer. If the spots are in the middle, each walk is about s / 2 steps. That is about q^2 / 4 = 6.25 · 10^8 hops for the inserts.

It gets worse when printing. A loop like `for (i = 0; i < size; i++) print(line.get(i))` walks again for every `i`, which is another q^2 / 4 hops. And each hop jumps to a node somewhere else in memory, so it often misses the cache. On our machine this solution took over 4 seconds on 5 · 10^4 students. The ArrayList version took about 0.13 seconds on the same test, start-up included.

> **Note:** Choose a container by the operations you really do, and count the hidden ones. "Find index i" is an operation too. A vector finds it in O(1) and shifts in O(n) with a fast block copy. A linked list shifts in O(1) but finds in O(n), 1 slow pointer hop at a time.

What about `deque`? A C++ `deque` is fast at both ends. But inserting in the middle still shifts items, so it is O(n) too, and a little slower than a vector. Java's `ArrayDeque` has no insert-at-index at all. Our spots can be anywhere, so the vector is the right tool.

Why does the line need to stay in 1 block at all? Because that is what gives a vector its O(1) `line[i]`: the address of item `i` is the start address plus `i` times the item size. A gap in the middle would break that rule. So every insert pays for keeping the block whole, and every read gets the reward.

**Printing.** At the end we walk the line once with a for-each loop: `for (int x : line)` in C++ and Java. This uses an iterator under the hood and is O(q) in total. We add each number to 1 string and print it once.

## Writing The Solution

The code is short. Check these points before you write it:

- Is every spot turned into an index with **`p − 1`**?
- Does C++ use `line.begin() + (p - 1)`, an iterator, as the first argument of `insert`?
- Does Java call **`add(p - 1, x)`**, the 2-argument form, not `add(x)`?
- Is there a `reserve(q)` in C++ or an initial capacity in Java? It is not needed for correctness, but it avoids regrowing.
- Is the input read fast? 5 · 10^4 lines is not much, but the C++ reference still reads all input with 1 `fread`, and the Java reference reads bytes instead of using `Scanner`.
- Is the output built in 1 string and printed once, with spaces between numbers and 1 newline at the end?

[[code-tabs]]

The C++ and Java code match line by line: read `p` and `x`, insert at `p − 1`, and print with a for-each loop. The Java list stores `Integer` objects, so each `x` is boxed. That costs some memory, but for 5 · 10^4 items it does not matter. C has no vector, so it keeps an `int` array and a size counter, and does the shift itself with 1 `memmove`. JavaScript uses `splice(p - 1, 0, x)`, which means "at index p − 1, remove 0 items and insert x". Python uses `list.insert(p - 1, x)`. All 5 do the same O(size) shift with a fast block copy inside.

## Testing / Reflection

Let's run the Python reference on the first sample. Watch the line grow, and watch where each student lands.

[[visual:photo-line-dry-run]]

The line goes `41`, then `17 41`, then `17 33 41`, then `17 33 41 8`, then `25 17 33 41 8`. The fourth student, with spot 4, is the one that needs care: the line had 3 students, so index 3 is just past the end, and the insert is really an append. Then the for-each walk prints the 5 numbers in order.

**Time complexity:** O(q^2) element moves in the worst case, when every student goes to the front. Each insert does them as 1 block copy, so the worst test runs in about 0.1 seconds in C++. When students go to the end, each insert is O(1). Printing is O(q).

**Space complexity:** O(q) for the line and the output.

Interesting observations:

- **The same big-O can hide a 30-fold gap.** The vector and the linked list are both O(q^2) here. The vector moves data in blocks; the linked list walks pointers 1 by 1.
- **The cheapest insert is at the end.** That is why most code builds lists with `push_back` and avoids the front.
- **1-based to 0-based is 1 subtraction.** Do it once, right after reading, and never think about it again.

How we tested it:

- The brute force, which builds a new list every time, checked every small test.
- Tests where everyone goes to the front, to the end, near the ends and to the middle. The front case is the worst for a vector. The middle case is the worst for a linked list.
- Edge tests where 2 different inputs give the same output: all at the end versus all at the front, both giving `5 4 3 2 1`.
- 2 large tests with 5 · 10^4 students in the middle and at random spots, to catch the linked list.

Common mistakes:

- Using `p` as the index instead of `p − 1`.
- Calling `push_back` or `add(x)` and forgetting the spot.
- Choosing `LinkedList` because "insert is O(1)", and then calling `get(i)` in a loop.
- Printing with a trailing space but no newline, or printing each number with its own `print` call.

Related problems in this chapter: `josephus-with-deque` (a different operation, removal from a circle, where a `deque` is the right container) and `choose-the-container` (a problem that is all about matching operations to containers).

Interview follow-ups:

- **What if someone asks "who stands at spot k?" after each insert?** With a vector that is `line[k - 1]`, O(1). A linked list would walk k − 1 links again.
- **What if a student can also leave from spot p?** Use `line.erase(line.begin() + (p - 1))` in C++ or `line.remove(p - 1)` in Java. It shifts the tail left, O(size), with the same block copy. In Java, be careful: with an `ArrayList<Integer>`, `remove(int)` removes by index, but `remove(Integer)` removes by value.
- **What if q is 10^6?** Then O(q^2) is about 5 · 10^11 moves, too slow even with block copies. One trick is to process the students in reverse: the last student surely gets their spot, and each earlier student takes the p-th free place that is left. Finding the p-th free place quickly needs a tree structure from a later chapter.
- **When is a linked list really O(1) per insert?** When you walk the line once and insert while you walk. For example: "after every student with an even roll number, put a new student". Then a `ListIterator` in Java, or an iterator into `std::list` in C++, already stands at the right node, and each insert is O(1). A vector would shift the tail every time. So the linked list wins only when the walk is shared by many inserts.
- **Why not sort at the end?** There is nothing to sort by. The final order comes from the history of inserts, not from the roll numbers.

**Revision card:** vector `insert(begin() + p − 1, x)` or ArrayList `add(p − 1, x)`; O(size) per insert as 1 block copy, fine for 5 · 10^4; convert spots with p − 1; a linked list must walk to the index first.

**Pick the container by every step it must take, including the walk to the spot. Here the vector shifts in fast blocks, and that beats a linked list that walks node by node.**
