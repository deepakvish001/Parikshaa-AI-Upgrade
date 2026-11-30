## Problem

**Given `m` lists, each sorted in non-decreasing order, print all their values together in non-decreasing order.**

```
Input:
3
2 1 4
3 -2 4 10
2 0 7

Output:
-2 0 1 4 4 7 10
```

There are 3 lists: 1 4, then −2 4 10, then 0 7. Together they hold 7 values. In sorted order they are −2 0 1 4 4 7 10. The value 4 appears in 2 lists, so it is printed 2 times.

## Understand The Problem

Let's not jump to code. Let's first read the statement slowly and pull out every fact we need.

Break the statement into parts:

- **Every list is already sorted.** Inside 1 list the values never go down. That is a gift, and a good solution uses it.
- **A list can be empty.** A branch with no transactions sends a line with only `0`. It adds nothing to the output.
- **Values can repeat**, inside 1 list and across lists. Every copy is printed.
- **Values are large in both directions.** Each one is between −2 · 10^9 and 2 · 10^9.
- **`N` is the total number of values**, the sum of all lengths. It is at least 1 and at most 10^5. The number of lists `m` can also be 10^5, for example 10^5 lists of 1 value each.

The shape of the solution, before we know it:

```
read the m lists -> repeatedly pick the smallest value not yet printed -> print them in order
```

> **Note:** Each value fits in a 32-bit `int`: an `int` holds −2147483648 to 2147483647, and our values stay within ±2 · 10^9. But the difference of 2 values can be `2 · 10^9 − (−2 · 10^9) = 4 · 10^9`, which does not fit. We never need a difference here, only a comparison. Keep it that way: a comparator that subtracts breaks on these values.

### Questions about the input

- How many lists? **From 1 to 10^5.**
- How long is a list? **From 0 up.** The total of all lengths is from 1 to 10^5.
- How big is a value? **From −2 · 10^9 to 2 · 10^9.** It fits in an `int`.

### Questions about the output

- How many numbers? **Exactly `N`**, on 1 line, separated by single spaces.
- Is the answer unique? **Yes.** A list of numbers has 1 sorted order, even with repeats.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's solve a few small cases by hand, and watch what our hands do.

**Example 1:** lists `1 4`, `−2 4 10`, `0 7` → `−2 0 1 4 4 7 10`.

**Why this example?** The lists interleave: the output jumps from list to list. The value 4 is in 2 lists. And the lists have different lengths, so 1 list runs out while another still has values.

**Example 2:** lists `−2000000000 2000000000`, `1999999999`, `−1999999999 0` → `−2000000000 −1999999999 0 1999999999 2000000000`.

**Why this example?** The values are near both ends of the range. A comparator that computes `a − b` gets a wrong sign here, because the difference passes 2^31. This example catches that bug in Java.

**Example 3:** lists `(empty)`, `5 5 5`, `(empty)`, `−3` → `−3 5 5 5`.

**Why this example?** 2 of the 4 lists are empty, and the code must not read a head from them. The list 5 5 5 is all copies of 1 value. And the last list, which comes after all the others in the input, holds the smallest value.

What did we do by hand in Example 1? We put a finger on the 1st value of every list: 1, −2 and 0. The smallest of all values must be under one of those fingers, because each list starts with its own smallest value. So we took −2 and moved that finger 1 step right, to 4. Now the fingers show 1, 4 and 0. We took 0 and moved its finger to 7. Then 1, 4, 7: we took 1, and the 1st list moved to 4. And so on, until every finger fell off the end of its list.

Observations:

- **The next value to print is always the smallest of the current heads.** A head is the first value of a list that is not printed yet. Every value not yet printed is at or after the head of its list, and each list is sorted, so nothing can be smaller than the smallest head.
- After we print a head, only 1 head changes: the next value of that same list takes its place, or that list is finished.
- So we need a container that holds up to `m` heads, gives the smallest one fast, and lets us add 1 new head fast. That is a **min-heap**, which C++ and Java call a priority queue.
- A heap entry must say more than the value. To find "the next value of the same list", it must remember which list it came from and its position in that list.

### Brute force

Let's first write something we are sure is correct. Keep 1 position per list. To print the next value, look at the head of every list and take the smallest.

```
at[i] = 0 for every list i
repeat N times:
    best = the list i with at[i] < length(i) and the smallest lists[i][at[i]]
    print lists[best][at[best]]
    at[best] += 1
```

This is clearly correct: it does exactly what our fingers did. But every one of the `N` steps looks at all `m` lists. That is `N · m` checks. With `m = N = 10^5`, each list holds 1 value, and the program makes 10^10 checks. We ran exactly this code in C++ on that test, and it took about 50 seconds against a limit of 1 second.

There is a 2nd simple idea that is actually fast enough here: put all `N` values in 1 array and sort it. That is O(N log N), about 1.7 · 10^6 steps for `N = 10^5`. Our brute force in Python does exactly that, and it is correct. But it throws away the fact that every list is already sorted, and it needs all values in memory at once. If the lists were live streams, for example each branch sending 1 transaction at a time, you could not sort them all at the end. The heap merge reads each list from the front only, so it works for streams too. And this chapter is about the heap.

Now the tempting wrong turn. We know a priority queue gives "the top element". In C++ we write `priority_queue<tuple<int, int, int>> pq;` with entries (value, list, position), push the 3 heads of Example 1, and loop: `top()`, `pop()`, print, push the next value. The 3 heads are (1, 0, 0), (−2, 1, 0) and (0, 2, 0). The 1st `top()` is (1, 0, 0), so the program prints 1. **But this gives the wrong answer!** The first value must be −2. A C++ `priority_queue` is a **max-heap** by default: `top()` is the largest element, not the smallest. Run to the end and this program prints `1 4 0 7 −2 4 10`. It takes the largest head every time, which is not even a sorted order in either direction.

> **Note:** In C++, `priority_queue<T>` is a max-heap: it uses `less<T>`, and `top()` is the largest element. For a min-heap write `priority_queue<T, vector<T>, greater<T>>`. In Java it is the other way round: `PriorityQueue<T>` is a min-heap by default, and `peek()` is the smallest. For a max-heap you pass `Collections.reverseOrder()`.

### Optimal

Keep the heads of all non-empty lists in a min-heap. Each entry is (value, list, position).

```
heap = (lists[i][0], i, 0) for every non-empty list i
while heap is not empty:
    (v, i, j) = take the smallest entry out of the heap
    print v
    if j + 1 < length(i): put (lists[i][j + 1], i, j + 1) into the heap
```

Why is it correct? At every moment the heap holds exactly 1 entry per list that still has values: its current head. We showed that the smallest head is the smallest value not yet printed. So each step prints the right value. Then the list it came from moves 1 step, and its new head goes into the heap. Every value enters the heap exactly once and leaves exactly once, so all `N` values are printed.

How fast is it? The heap never holds more than `m` entries. Each push and each pop is O(log m). There are `N` pops and at most `N` pushes, so the total is O(N log m). For `m = N = 10^5` that is about 10^5 · 17 steps, far below the 10^10 of the scan.

Now let's look closely at each language, because this chapter is about using the library well.

**C++: `priority_queue` with `greater<>`.** The reference uses `typedef tuple<int, int, int> Head;` and `priority_queue<Head, vector<Head>, greater<Head>> pq;`. A `tuple` compares element by element: first the value, then the list number, then the position. So `greater<Head>` puts the smallest value on top, and among equal values, the lower list number. The middle template argument `vector<Head>` is the container under the heap; you must write it because `greater<Head>` is the 3rd argument. Reading and removing are 2 calls, because `pop()` returns `void`:

```
auto [v, i, j] = pq.top();   // read the smallest head
pq.pop();                    // then remove it
```

Calling `top()` on an empty `priority_queue` is undefined behaviour, so the loop checks `!pq.empty()` first. A `pair<int, int>` would hold the value and the list, but we also need the position, so a 3-element `tuple` (or a small `struct` with its own `operator>`) is the natural fit.

**Java: `PriorityQueue<int[]>` with a comparator.** An `int[]` has no natural order, so Java needs a comparator. The reference writes:

```
PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) ->
        a[0] != b[0] ? Integer.compare(a[0], b[0]) : Integer.compare(a[1], b[1]));
```

`pq.add(...)` pushes, and `pq.poll()` removes and returns the smallest entry. On an empty queue `poll()` returns `null` instead of throwing, so the loop runs `while (!pq.isEmpty())`. Without a comparator, `new PriorityQueue<int[]>()` compiles, but the very 1st `add` throws `ClassCastException` (on Java 21, which we tested), because `int[]` is not `Comparable`.

Many people write the short comparator `(a, b) -> a[0] - b[0]`. Look at what it does in Example 2. The heap gets −2000000000, then 1999999999. To place the new entry, it computes `1999999999 − (−2000000000)`. The true result is 3999999999, but in `int` that wraps to `3999999999 − 4294967296 = −294967297`. A negative result means "the 1st is smaller". So the heap decides that 1999999999 is smaller than −2000000000 and moves it to the top. The program prints 1999999999 first. The values fit in `int`; their difference does not. `Integer.compare(a, b)` only compares, so it never overflows. The same goes for a max-heap: write `(a, b) -> Integer.compare(b[0], a[0])`, never `b[0] − a[0]`.

> **Note:** The tie-break on the list number does not change the output: equal values print the same digits whichever list they came from. We keep it so that the order of pops is fully fixed, which makes the program easy to trace and test. With `Integer.compare(a[0], b[0])` alone the answer is the same.

**Python: `heapq` with tuples.** `heapq` is a min-heap on a plain list. Tuples compare element by element, like C++ tuples, so `(value, list, position)` works directly, and Python ints never overflow. The reference builds the list of the first heads and calls `heapify` once, which is O(m), instead of `m` pushes. Then `heappop` and `heappush` do the rest.

**C and JavaScript: a small binary heap.** Neither language has a priority queue. Both references keep the heads in an array laid out as a binary heap: the children of slot `c` are `2c + 1` and `2c + 2`. A push puts the new head at the end and swaps it up while it is smaller than its parent. A pop moves the last head to the root and swaps it down to its smaller child. Both are O(log m), the same as the library heaps.

## Writing The Solution

If the plan is clear, the code is short. Sanity checks first:

- Is the heap a **min**-heap: `greater<Head>` in C++, the default order or a comparator in Java?
- Does the comparator use `Integer.compare`, not a subtraction?
- Are empty lists skipped when the first heads go in?
- Does each heap entry carry the list number and the position, so the next value can be found?
- In C++, is `top()` read before `pop()`?
- Is the output built in 1 string and printed once?

[[code-tabs]]

The C++ and Java code have the same 3 parts: read the lists, run the heap, print. In C++ the reader takes the whole input with 1 `fread` and handles the minus sign by hand. The values go into 1 `string` that is written with 1 `fwrite`. In Java a `DataInputStream` reads bytes and builds each number, again with care for the minus sign, and a `StringBuilder` collects the output for 1 `print`. In both, each loop step pops 1 entry and pushes at most 1, so the heap never grows past the number of lists.

## Testing / Reflection

Let's run the code on Example 1 and watch the heap.

[[visual:merge-dry-run]]

The 3 heads (1, 0, 0), (−2, 1, 0) and (0, 2, 0) go in. The smallest is −2 from list 2; it is printed, and list 2 offers 4. Now the heads are 1, 4 and 0: 0 from list 3 is printed, and list 3 offers 7. Heads 1, 4 and 7: 1 is printed, and list 1 offers 4. Heads 4, 4 and 7: the tie goes to list 1, so its 4 is printed, and list 1 is finished. Then the 4 of list 2 is printed, and list 2 offers 10. Heads 7 and 10: 7 is printed, list 3 is finished, and the last value 10 is printed. The output is −2 0 1 4 4 7 10.

**Time complexity:** O(N log m). Each of the `N` values is pushed once and popped once, on a heap of at most `m` entries. Reading and printing are O(N + m).

**Space complexity:** O(m) for the heap, plus O(N + m) for the lists and the output.

Interesting observations:

- **The smallest value left is always a head.** That is why `m` candidates are enough, not `N`.
- **A heap entry is a small record.** The value decides the order; the list and position tell you what to push next.
- **The default heap differs by language.** C++ gives the largest, Java and Python give the smallest. Know which one you hold before you call `top()` or `peek()`.
- **Compare, never subtract.** Values that fit in `int` can have a difference that does not.

How we tested it:

- The brute force, which sorts all values, checked every test.
- Tests with values within 1000 of ±2 · 10^9 in many lists catch the comparator `a[0] − b[0]`.
- Tests whose lists come in falling order catch a max-heap at once.
- A test with 10^5 lists of 1 value, and one with 5 · 10^4 lists of 2 values, catch the scan of all heads.
- Tests with many empty lists, 1 list only, and all-equal values cover the edges.

Common mistakes:

- `priority_queue<T>` without `greater<T>` in C++: a max-heap.
- `a[0] − b[0]` in a Java comparator with values near ±2 · 10^9.
- Pushing the head of an empty list, which reads past its end.
- Forgetting to push the next value of the list that was just popped, so that list stops after its 1st value.
- `int x = pq.pop();` in C++, which does not compile, because `pop()` returns `void`.

Related problems in this chapter: `smallest-token-heap` (a min-heap with push and pop) and `kth-largest-stream` (a heap of fixed size over a stream).

Interview follow-ups:

- **What if the lists are huge files on disk, and only 1 value of each fits in memory?** The heap merge already works that way: it needs only the current head of each list. This is how external sorting merges sorted chunks.
- **What if we only need the first `t` values of the merged order?** Stop after `t` pops. The cost is O(m + t log m) with `heapify`.
- **What if we want each value only once?** Remember the last printed value and skip a pop that equals it.
- **What if every list were sorted in non-increasing order and we want the merged list from largest to smallest?** Use a max-heap: the plain C++ `priority_queue`, or Java's `PriorityQueue` with `(a, b) -> Integer.compare(b[0], a[0])`.
- **Can we do it without a heap?** Yes: merge the lists in pairs, like the merge step of merge sort, round after round. Each round halves the number of lists and costs O(N), so this is also O(N log m).

**Revision card:** merge `m` sorted lists: a min-heap of (value, list, position), 1 head per non-empty list. Pop the smallest, print it, push the next value of that list. C++: `priority_queue<tuple<int,int,int>, vector<...>, greater<...>>`, read `top()` before `pop()`. Java: `PriorityQueue<int[]>` with `Integer.compare`. O(N log m). Traps: the C++ default is a max-heap, `a[0] − b[0]` overflows, and scanning all heads is O(N · m).

**The next smallest value is always one of the current heads, so keep only the heads in a min-heap and let each pop bring in the next value of its own list.**
