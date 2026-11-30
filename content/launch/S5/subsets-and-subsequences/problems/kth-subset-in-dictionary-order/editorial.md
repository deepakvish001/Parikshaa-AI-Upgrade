## Problem

**All non-empty subsets of `{1, ..., n}` are written as increasing lists and sorted in dictionary order. For each `n ≤ 60` and `k ≤ 2^n - 1`, print the `k`-th list, without writing the others.**

```text
Input     Output
3         1 3
3 4       2
3 5       3
3 7
```

For `n = 3` the order is `[1], [1, 2], [1, 2, 3], [1, 3], [2], [2, 3], [3]`. Line 4 is `[1, 3]`, line 5 is `[2]`, line 7 is `[3]`.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Here the first question is "what exactly is dictionary order for lists of different lengths?" The answer, "a list comes before every longer list that starts with it", decides where `[1]` stands, and every later step depends on it.

Let's break the statement into its **key parts**:

- The lists are the **non-empty subsets** of `{1, ..., n}`, each written in **increasing** order. There are `2^n - 1` of them.
- They are sorted in **dictionary order**: compare from the left; the first difference decides; a **prefix comes first**.
- We print **one list** per question: the one on line `k`, counting from 1.
- `n` can be **60**, so there are up to `2^60 - 1 ≈ 1.15 · 10^18` lines. The book can never be written.
- Each question has its **own `n`**.

Before any logic, let's write the shape of the function we will fill in:

```cpp
void kthList(int lo, int n, long long k, vector<int>& out) {
    // append to out the k-th list among the lists made of lo..n
}
```

We don't know the body yet. The extra argument `lo` is a guess that will pay off: after we choose the first number of the answer, the rest of the answer is again "a list made of bigger numbers", the same kind of question on a smaller range.

### Questions about the input

- Can `n` be 1? **Yes.** Then the book has one line, `[1]`.
- Is `k` always valid? **Yes**: `1 ≤ k ≤ 2^n - 1`.
- How many questions? **Up to 1000**, each with its own `n` and `k`.
- How big is `k`? **Up to `2^60 - 1 = 1152921504606846975`.**

### Questions about the numbers

- Does `k` fit in 32 bits? **No.** It needs 64 bits.
- What is the biggest block size we will compute? **`2^(n-1) = 2^59`**, for the lists that start with 1 when `n = 60`. A 32-bit shift cannot make it.
- Does `2^60` itself appear? **No.** The largest power we need is `2^59`, and the largest `k` is `2^60 - 1`; both fit in a signed 64-bit integer.

### Questions about the output

- What does one answer look like? **Increasing numbers from 1 to `n`**, separated by spaces.
- How long can it be? **From 1 to `n` numbers.** The longest is `[1, 2, ..., n]` on line `n`.
- Is there always an answer? **Yes.** Every `k` in range is a line.
- Can two questions have different `n`? **Yes.** Each line is its own question, so the function takes `n` as an argument and nothing is shared between questions except the code.

> **Note:** Dictionary order on lists is the order of words in a real dictionary, with numbers instead of letters. "Pan" comes before "pancake", because it is a prefix. In the same way `[1]` comes before `[1, 2]`, and `[1, 2]` before `[1, 2, 3]`.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's write the book for `n = 4`, with a line number on each list, and mark where each first number starts.

```text
 1  [1]            <- block of 1 starts (8 lists)
 2  [1, 2]
 3  [1, 2, 3]
 4  [1, 2, 3, 4]
 5  [1, 2, 4]
 6  [1, 3]
 7  [1, 3, 4]
 8  [1, 4]
 9  [2]            <- block of 2 starts (4 lists)
10  [2, 3]
11  [2, 3, 4]
12  [2, 4]
13  [3]            <- block of 3 starts (2 lists)
14  [3, 4]
15  [4]            <- block of 4 (1 list)
```

Now three examples.

```text
n = 3, k = 4   ->  1 3
```

**Why this example?** The answer is inside the first block, but not its first list. We must decide "it starts with 1", then look again inside the block. It needs two levels of the idea.

```text
n = 3, k = 5   ->  2
```

**Why this example?** It is the first list of the second block. We must skip the whole block of 1 (4 lists) and then notice that `[2]` alone is the first list of its block. A wrong idea about prefixes breaks here.

```text
n = 15, k = 16384   ->  1 15
```

**Why this example?** It is the **last** list of the block of 1. It checks the boundary between two blocks: line 16384 still starts with 1, line 16385 is `[2]`. Off-by-one mistakes in the block size show up exactly here.

Some observations:

- **Observation 1:** the lists with the same first number sit **together**, in one block. Every list starting with 1 comes before every list starting with 2, because the first number decides.
- **Observation 2:** the block of `j` holds `[j]` and then `j` followed by every non-empty list made of `j+1..n`. There are `2^(n-j) - 1` such longer lists (the non-empty subsets of `n - j` numbers), so the block has **`2^(n-j)`** lists. For `n = 4`: 8, 4, 2, 1. The sum is `2^n - 1`, the whole book.
- **Observation 3:** inside the block of `j`, the first list is `[j]` alone (a prefix comes first). After it, the lists `j, x, ...` are in the same order as the lists `x, ...` made of `j+1..n`. Look at lines 10 to 12: `[2, 3], [2, 3, 4], [2, 4]` are just `[3], [3, 4], [4]` with a 2 in front.
- **Observation 4:** so the rest of the book inside a block is again a book: the book for the numbers `j+1..n`. The problem repeats on a smaller range, which is exactly when the leap of faith helps.

Let's recap what the drawing gave us: (1) the book is a row of blocks, one per first number; (2) the block of `j` has `2^(n-j)` lists; (3) inside a block, `[j]` comes first and the rest is the book of `j+1..n` with `j` in front. With these three facts we never need to see the book itself.

### Brute force

Build every non-empty subset as a list with a bitmask, sort the lists, and read line `k`:

```python
lists = []
for mask in range(1, 1 << n):
    lists.append([i + 1 for i in range(n) if mask >> i & 1])
lists.sort()          # Python compares lists in dictionary order
answer = lists[k - 1]
```

Python's list comparison is exactly dictionary order, prefix first, so `sort` does all the work. For `n = 15` there are 32767 lists, quick. For `n = 60` there are `1.15 · 10^18` lists; even storing one byte per list would need about a billion gigabytes. **Lesson: when the object we search is a sorted list too big to build, count blocks of it instead, and skip the blocks we do not need.**

There is a nice connection to the lesson here. The recursion that **prints at every node**, not only at the leaves, writes the book in exactly this order:

```python
def write_book(lo, n, cur):
    for j in range(lo, n + 1):
        cur.append(j)
        print(cur)               # [j] alone comes first ...
        write_book(j + 1, n, cur)  # ... then every list that continues after j
        cur.pop()
```

Each call `write_book(j + 1, ...)` writes one whole block after its first list. So the book is the **order in which the calls start** in this tree, and a block is a **subtree**. Finding line `k` is finding call number `k` in a tree that is too big to walk, the same kind of question as in the previous chapter's call-numbering problem, where we went down a tree by its subtree sizes.

### Optimal

Let's turn the observations into a recursion with the **leap of faith**. **Promise:** `kthList(lo, n, k, out)` appends to `out` the `k`-th list among the non-empty lists made of `lo..n`, for any valid `k` from 1 to `2^(n - lo + 1) - 1`.

1. **Find the block.** Start with `j = lo`. The block of `j` has `2^(n-j)` lists. While `k` is bigger than the block, skip it: `k -= 2^(n-j)`, then `j += 1`.
2. **Take `j`.** Now `k` is inside the block of `j`, so the answer's next number is `j`. Append it.
3. **Base case.** If `k == 1`, the answer is the first list of the block, `[j]` alone: stop.
4. **Trust the smaller book.** Otherwise skip `[j]` and ask for list `k - 1` among the lists of `j+1..n`: call `kthList(j + 1, n, k - 1, out)`.

```python
def kth_list(lo, n, k, out):
    j = lo
    block = 1 << (n - j)
    while k > block:
        k -= block
        j += 1
        block = 1 << (n - j)
    out.append(j)
    if k == 1:
        return
    kth_list(j + 1, n, k - 1, out)
```

#### The block sizes from the pick/not-pick view

Observation 2 can also be seen with the pick/not-pick choices of the lesson. A list whose **first** number is `j` is a subset where every number below `j` is **skipped**, `j` is **picked**, and every number above `j` is **free**. There are `n - j` free numbers, so `2^(n-j)` such subsets, one of them being `[j]` alone (all free numbers skipped). Within the range `lo..n`, the numbers below `lo` are not there at all, so the same count holds: the block of `j` has `2^(n-j)` lists whatever `lo` is. That is why the function never needs `lo` to compute a block size.

Is the call in step 4 a **valid** question? Inside the block, `2 ≤ k ≤ 2^(n-j)`, so `1 ≤ k - 1 ≤ 2^(n-j) - 1`, which is exactly the number of lists made of `j+1..n`. Yes. And does the loop in step 1 always stop at some `j ≤ n`? The blocks of `lo..n` add up to `2^(n-lo+1) - 1`, the number of lists, so a valid `k` always lands in one of them; at the latest, the block of `n` (size 1) catches the last list.

#### Hand run from index 0

Let's run the first sample. `n = 3`.

**Line 4.** `kthList(1, 3, 4)`:

```text
kthList(lo=1, k=4)   j=1: block 2^2 = 4, k = 4 is not > 4, so take 1. k != 1: ask for list 3 of 2..3
kthList(lo=2, k=3)   j=2: block 2^1 = 2, k = 3 > 2: skip, k = 1
                     j=3: block 2^0 = 1, k = 1 is not > 1, so take 3. k == 1: stop
answer: 1 3
```

Check with the book: in `2..3` the lists are `[2], [2, 3], [3]`, and list 3 is `[3]`. With 1 in front: `[1, 3]`, line 4. Correct.

**Line 5.** `kthList(1, 3, 5)`:

```text
kthList(lo=1, k=5)   j=1: block 4, k = 5 > 4: skip, k = 1
                     j=2: block 2, k = 1: take 2. k == 1: stop
answer: 2
```

**Line 7.** `kthList(1, 3, 7)`:

```text
kthList(lo=1, k=7)   j=1: block 4, skip, k = 3
                     j=2: block 2, skip, k = 1
                     j=3: block 1, take 3. k == 1: stop
answer: 3
```

All three match the book. Notice that line 7 never went deeper than one frame: skipping is done by the loop, and only "take" goes one level down. A frame goes deeper only when the answer has another number.

#### Hand run on n = 4

Line 11 of the `n = 4` book should be `[2, 3, 4]`:

```text
kthList(lo=1, k=11)  j=1: block 8, skip, k = 3
                     j=2: block 4, take 2. k = 3 != 1: ask for list 2 of 3..4
kthList(lo=3, k=2)   j=3: block 2, take 3. k = 2 != 1: ask for list 1 of 4..4
kthList(lo=4, k=1)   j=4: block 1, take 4. k == 1: stop
answer: 2 3 4
```

And line 8, the last list of the block of 1:

```text
kthList(lo=1, k=8)   j=1: block 8, k = 8 is not > 8: take 1. ask for list 7 of 2..4
kthList(lo=2, k=7)   j=2: block 4, skip, k = 3
                     j=3: block 2, skip, k = 1
                     j=4: block 1, take 4. stop
answer: 1 4
```

The last list of any block goes "take, then skip everything, then take `n`". That is why the last list that starts with 1 is `[1, n]`, as in the second sample: `[1, 15]` for `n = 15`.

#### Hand run on the second sample

`n = 15`. Line 32767 is the very last line:

```text
kthList(lo=1, k=32767)   j=1: block 16384, skip, k = 16383
                         j=2: block 8192, skip, k = 8191
                         ...
                         j=14: block 2, skip, k = 1
                         j=15: block 1, take 15. stop
answer: 15
```

Every block is skipped, and the sizes `16384 + 8192 + ... + 2 = 32766` use up all lines but one. Line 16384 takes 1 (16384 is not bigger than the block of 1), then asks for list 16383 of `2..15`. That is the last list of `2..15`, so it skips every block up to 15 and takes 15: the answer is `[1, 15]`.

#### A big question

For `n = 60` and `k = 600000000000000000`, the first steps are:

```text
j=1:  block 576460752303423488, k is bigger: skip, k = 23539247696576512
j=2:  block 288230376151711744, take 2, go on with k = 23539247696576511 in 3..60
j=3:  block 144115188075855872, take 3, k = 23539247696576510 in 4..60
...
```

The answer is `2 3 4 5 7 9 10 14 16 17 18 19 20 23 25 26 28 29 30 33 34 35 37 38 42 56 57 59`: 28 numbers, found in 59 loop steps. The book would have had more lines than there have been seconds since the universe began.

#### The same descent as a loop

Each frame does nothing after its recursive call returns: it only appends a number and hands the rest of the work down. Such a recursion can always be written as a loop that updates its arguments:

```python
def kth_list_loop(n, k):
    out, j = [], 1
    while True:
        while k > (1 << (n - j)):
            k -= 1 << (n - j)
            j += 1
        out.append(j)
        if k == 1:
            return out
        j, k = j + 1, k - 1
```

Both versions take the same steps. We keep the recursive one as the reference because it states the leap of faith clearly ("the rest is list `k - 1` of a smaller book"), and with at most 61 frames it is safe in every language.

#### The reverse question: which line is this list on?

Going the other way is a good check of the understanding, and our test generator uses it. For a list `x1 < x2 < ... < xm`, start with `line = 0` and `start = 1`. For each `x` in the list, add the sizes of the blocks of `start, ..., x - 1` (they are skipped), then add 1 for the list that ends at `x`, and set `start = x + 1`.

For `[2, 3, 4]` with `n = 4`: before 2 we skip the block of 1 (8 lines), and the list ending at 2 adds 1: line 9 so far, which is `[2]`. Then 3 comes right after 2, so no block is skipped, and 1 more gives line 10, `[2, 3]`. Then 4, again right after, gives line 11. The answer is 11, the same line our descent started from. The descent and the rank are two directions of the same counting.

#### Wrong turns worth seeing

**Wrong turn 1: `1 << (n - j)` in 32 bits.** In C++ and Java, `1 << x` is an `int`. For `x = 31` it is already negative, and in Java for `x ≥ 32` the shift uses `x % 32`, so `1 << 32` is 1. The block of 1 for `n = 40` would be counted as `1 << 7 = 128` lists instead of `2^39`. Every test with `n ≤ 31` passes, so this hides well. **Lesson: shift a 64-bit one: `1LL << x` in C++, `1L << x` in Java, `1n << BigInt(x)` in JavaScript.**

**Wrong turn 2: `[j]` at the end of its block.** Someone who thinks "longer lists come first", or mixes up the order of "print, then recurse", puts `[j]` last in its block. Then line 1 for `n = 3` would be `[1, 2, 3]` instead of `[1]`. **Lesson: in dictionary order a prefix comes first. Check the order on the smallest book you can write, `n = 2`: `[1], [1, 2], [2]`.**

**Wrong turn 3: the loop that stops one block early.** Writing the block loop as `for j in range(lo, n)` forgets the block of `n`, which is the single list "add `n` and stop". Every answer that ends with `n` then loses its last number: line 7 for `n = 3` prints nothing instead of `3`. **Lesson: when you split a range into blocks, check that the blocks add up to the whole range, here `2^(n-1) + ... + 2 + 1 = 2^n - 1`.**

**Wrong turn 4: `k < block` instead of `k ≤ block`.** With a strict comparison, the last list of a block is pushed into the next block. Line 4 for `n = 3` (the last list of the block of 1) would be searched in the block of 2. **Lesson: test the last element of a block and the first of the next, the two places where `<` and `≤` differ.**

**Wrong turn 5: passing `k` instead of `k - 1`.** After taking `j`, the list `[j]` alone has used up one position. Recursing with `k` instead of `k - 1` lands one list too far, and on the last list of a block it asks for a position that does not exist. **Lesson: write down what the first position of a block holds before you write the call that skips it.**

**Wrong turn 6: building the block.** A middle way between the brute force and the descent is to find the first number with the block sizes, and then generate all lists of that block and pick one. For `n = 60` the block of 1 alone has `2^59` lists, so this is as hopeless as the brute force. **Lesson: the counting must go all the way down; one level of skipping is not enough.**

#### Why it is correct: a short proof

We prove the promise by induction on the size of the range `lo..n`.

- **Smallest range:** `lo = n`. There is one list, `[n]`, and `k = 1`. The loop does not run (the block of `n` has size 1), we take `n` and stop. Correct.
- **Bigger range:** by Observations 1 and 2, the lists of `lo..n` in dictionary order are: the block of `lo` (`2^(n-lo)` lists), then the block of `lo + 1`, and so on, up to the block of `n`. The loop skips exactly the blocks that end before position `k` and stops in the block of the answer's first number `j`, with `k` now counted from the start of that block. By Observation 3, position 1 of the block is `[j]`, and position `k ≥ 2` is `j` followed by list `k - 1` of `j+1..n`. That list is found correctly by the assumption, because `j+1..n` is a smaller range and `k - 1` is valid there.

#### How deep and how fast?

Each frame appends one number and the next frame starts at a bigger `lo`. So the depth is the length of the answer, at most 60 frames. Across all frames of one question, `j` only moves forward, from 1 to at most `n`, so the loops do at most `n` steps in total: `O(n)` per question. For 1000 questions that is at most `6 · 10^4` steps, nothing at all.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is the block size `2^(n-j)` computed as a **64-bit** shift? Yes.
- Is the skip test `k > block` (strict), so a `k` equal to the block size stays in the block? Yes.
- Is `j` appended **before** the `k == 1` check, so that `[j]` alone is printed? Yes.
- Does the recursion start at `j + 1` with `k - 1`? Yes.
- Is the first call `kthList(1, n, k, out)`, with a fresh, empty `out` for every question? Yes.
- Is `k` read as a 64-bit number (`long long`, `long`, Python `int`, JavaScript `BigInt`)? Yes.

The Python, C++ and Java references mark the skip, the take and the stop, so the dry run below can show each one.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample. Each frame skips blocks with the loop, takes one number, and either stops or asks the smaller book.

[[visual:kth-list-dry-run]]

### What is the time complexity?

`j` moves forward one step per loop iteration and never goes back, and each frame starts after the last `j`. So one question costs at most `n` loop steps plus the printing: the time complexity is `O(n)` per question, `O(t · n)` in all.

### What is the space complexity?

The answer and the stack both have at most `n` entries: `O(n)`. Each frame does nothing after its recursive call, so the recursion can also be written as a loop that updates `lo` and `k`, with `O(1)` extra space besides the answer.

### Interesting observations

- The book is the **preorder** of the "print at every node" recursion tree, and a block is a subtree. Line `k` is found by going down that tree using subtree sizes, the same descent as in the call-numbering problem of the previous chapter.
- The block sizes are powers of two because a block is "one fixed choice, then every subset of the rest".
- The longest answer, `[1, 2, ..., n]`, is on line `n`; the shortest answers `[j]` are at the starts of the blocks, on lines `2^n - 2^(n-j+1) + 1`.
- The skipping loop and the recursion work together: the loop moves **sideways** across blocks, the recursion moves **down** into one.
- Python's built-in list comparison is dictionary order, which makes the brute force a one-liner and a perfect checker.
- Half of all lines start with 1, a quarter with 2, and so on. So for a random `k` the first number is small, and the answers are long: about `n / 2` numbers on average.

### Common mistakes

- `1 << (n - j)` as a 32-bit shift.
- Putting `[j]` after its longer lists.
- A block loop that stops at `n - 1`.
- `k < block` instead of `k ≤ block` (or `k >= block` instead of `k > block` for skipping).
- Recursing with `k` instead of `k - 1`, forgetting that `[j]` used one position.
- Reusing the same `out` for two questions without clearing it.
- In JavaScript, reading `k` as a `Number`: values past `2^53` are rounded.

### Edge cases our tests check

`n = 1`; the whole books for `n = 2`, 3 and 4 in order; the first and last line; the last list of the block of 1 and the list `[2]` right after it; block edges deep inside the book; the longest answer; `n = 31` to `n = 33`, where 32-bit shifts break; `n = 60` with `k = 2^60 - 1`, `2^59` and `2^59 + 1`; and 1000 random questions with answers of every length.

### Interview follow-ups

- "Given a list, find its line number." Go the other way: for each number `x` of the list, add the sizes of the blocks skipped before it and 1 for the list that ends at it. This is the rank function our test generator uses.
- "Only lists of exactly `m` numbers." The block of `j` then has `C(n - j, m - 1)` lists, so binomial coefficients replace the powers of two.
- "Print the next list after a given one, in `O(1)` amortised." If the last number is below `n`, append `last + 1`; otherwise remove `n`, and increase the new last number by 1.
- "What if `n` could be 100?" `2^99` does not fit in 64 bits, but `k` still does if it is bounded by `10^18`. Cap every block size at `2 · 10^18`: a bigger block always contains `k`, so the comparisons stay correct.
- "Lists that may repeat numbers (multisets) or must skip neighbours." Count the block sizes for the new rule first; the descent stays the same.
- "Answer many questions for the same `n` faster." Each question is already `O(n)`, and the block sizes are just shifts, so there is nothing to precompute. If the block sizes were expensive (binomials, say), you would compute a table of them once and reuse it for every question.

**Reflection links a new idea to an old one: the lesson's "print at every node" recursion writes the subsets in dictionary order, and the previous chapter taught us to find call `k` of a tree by its subtree sizes. Here the subtrees are blocks of `2^(n-j)` lists, and the leap of faith trusts the smaller book of `j+1..n`.**
