## Problem

**`n` meetings, each from second `s` up to second `e` (a meeting that ends at `t` frees its room for one that starts at `t`). Rooms are numbered 1, 2, 3, …, and each meeting, taken in order of start, gets the lowest-numbered room that is free at its start. Print how many rooms are used, and the room of every meeting.**

```
Input:
4
0 60
30 90
60 120
90 150

Output:
2
1 2 1 2
```

The 1st meeting takes room 1. The 2nd starts at 30, while room 1 is busy, so it takes room 2. The 3rd starts at 60, the very second the 1st ends, so room 1 is free again. The 4th starts at 90, when the 2nd ends, and takes room 2. 2 rooms are enough.

## Understand The Problem

This is a revision problem, so the statement does not name a container. Let's read it slowly and pin down every rule.

Break the statement into parts:

- **A meeting holds its room from `s` up to, but not including, `e`.** So a meeting `[0, 60)` and a meeting `[60, 120)` never overlap. They can share a room.
- **Meetings are taken in order of start.** For equal starts, the 1 that comes first in the input goes first.
- **A meeting takes the lowest-numbered room that is free at its start.** Room numbers are 1, 2, 3, and so on, without end. So a new number is used only when every room used so far is busy.
- **The number of rooms used is the largest room number given out.**
- **The rooms are printed in input order,** not in the order we process the meetings.

The shape of the solution, before we know it:

```
sort meetings by start -> for each: free the rooms whose meeting has ended -> give the lowest free room
print the number of rooms, then the rooms in input order
```

> **Note:** Taking meetings in order of start and always using a free room if there is one gives the smallest possible number of rooms. At any moment, the rooms in use are exactly the meetings that are running then. A new room is opened only when every open room holds a running meeting, so at that second that many meetings overlap, and no plan can use fewer rooms.

### Questions about the input

- How many meetings? **From 1 to 5 · 10^4.**
- How big are the times? **From 0 to 10^6 seconds, with `s < e`.** We compare times and never add them, so an `int` is safe.
- Is the input sorted? **No.** Meetings can come in any order, and many can start at the same second.

### Questions about the output

- Line 1: the number of rooms used.
- Line 2: `n` room numbers, the room of meeting 1, meeting 2, and so on, in input order.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work a few small cases by hand.

**Example 1:** the sample above → `2`, then `1 2 1 2`.

**Why this example?** Every reuse happens on the exact second a meeting ends: room 1 is freed at 60 and taken at 60. A program that treats the end time as still busy opens a 3rd room and prints `3`.

**Example 2:** `[0, 100)`, `[0, 10)`, `[0, 10)`, `[20, 30)`, `[25, 35)` → `3`, then `1 2 3 2 3`.

**Why this example?** At second 20, rooms 2 and 3 are both free, and the meeting must take room 2, the lower one. At 25, only room 3 is free. Room 1 stays busy all the time with the long meeting. A program that only checks the room that ends *last* sees room 1, still busy, and wrongly opens new rooms.

**Example 3:** `[50, 60)`, `[10, 20)`, `[20, 50)` → `1`, then `1 1 1`.

**Why this example?** The input is not in time order. Sorted by start, the meetings form a chain: 10 to 20, 20 to 50, 50 to 60. 1 room is enough. The output is still in input order.

What did our hands do? We walked through the meetings by start time. At each start we asked 2 questions. 1st: "which busy rooms have finished by now?" We checked the room that finishes **earliest** first, because if even that one is still busy, all the others are too. 2nd: "of the free rooms, which has the **lowest** number?"

Observations:

- We need the meetings sorted by start, once.
- Among the busy rooms, we always want the 1 that ends **earliest**.
- Among the free rooms, we always want the **lowest** number.
- Both are "give me the smallest, again and again, while items keep coming and going". That is a min-heap, 2 times.

### Which tool and why

Let's compare candidates for the 2 questions.

| Tool | "who has ended by now?" | "lowest free room" | worst case here |
|---|---|---|---|
| array of room end times, scanned | O(R) per meeting | inside the same scan | about 1.25 · 10^9 checks |
| min-heap of (end, room) + min-heap of free rooms | O(log R) each | O(log R) | fast |
| min-heap of (end, room) + ordered set of free rooms | O(log R) each | O(log R) | fast |
| max-heap of (end, room) | wrong: top is the latest end | | wrong answer |

Here `R` is the number of rooms, up to `n`.

- **Scanning all rooms** is the simplest correct idea: keep the end time of each room, and for each meeting walk rooms 1, 2, 3, … until 1 is free. But when all 5 · 10^4 meetings overlap, every walk checks every room. That is about 1.25 · 10^9 checks.
- **2 min-heaps** answer both questions in O(log R). The busy heap holds (end, room) pairs, earliest end on top. The free heap holds room numbers, lowest on top.
- **An ordered set** (C++ `set<int>`, Java `TreeSet<Integer>`) for the free rooms works just as well: its 1st element is the lowest free room. A heap is enough here, because we only ever need the smallest.
- **A max-heap** for the busy rooms is the classic slip. Its top is the meeting that ends **last**, which is the wrong end.

> **Note:** For "the smallest, again and again", say which end you need before you write the heap. C++ `priority_queue` is a max-heap by default, and you need `greater<>` for a min-heap. Java `PriorityQueue` is a min-heap by default. Python `heapq` is always a min-heap.

### Brute force

First something we are sure is correct. Sort the meetings by start. Keep a list `ends`, where `ends[r]` is when the last meeting in room `r + 1` ends. For each meeting, walk the rooms from the lowest number up, and take the first whose end is at most the start. If none is free, add a new room.

```
ends = empty list
for each meeting (s, e), in order of start:
    r = the first index with ends[r] <= s, or len(ends) if there is none
    if r == len(ends): append a new room
    ends[r] = e;  the meeting gets room r + 1
print len(ends), then the rooms in input order
```

This is clearly correct, and our `brute` checks the small tests with it. But each meeting may walk all `R` rooms. With 5 · 10^4 meetings that all overlap, that is about 1.25 · 10^9 checks. Our `wrong-scan-rooms` does exactly this and runs far past its limit.

### Optimal

Use 2 min-heaps:

```
sort the meeting numbers by start (equal starts keep input order)
busy = min-heap of (end, room);  free = min-heap of room numbers;  opened = 0
for each meeting i in that order:
    while busy is not empty and top(busy).end <= s[i]: move top(busy).room into free
    if free is not empty: r = pop(free)  else: opened += 1; r = opened
    room[i] = r;  push (e[i], r) into busy
print opened, then room[0..n-1]
```

Why is this correct? Before meeting `i` is placed, the loop moves every room whose meeting ended at or before `s[i]` from `busy` to `free`. It stops at the first room on top that is still running. Because `busy` is a min-heap on end time, every room below that top ends even later, so it is still running too. After the loop, `free` holds exactly the rooms that are free at `s[i]`, and `busy` holds exactly the busy ones. Popping `free` gives the lowest free room, which is what the rule asks for. If there is none, every room used so far is busy, so the lowest free room is the next new number, `opened + 1`.

A room that was freed earlier stays in `free` until someone takes it. That is fine: once a room is free, it stays free until it is given out again.

Each meeting is pushed into `busy` once and popped from it at most once. Each room number enters `free` at most once for each meeting that used it, and leaves it at most once for each meeting that takes it. So the whole loop is O(n log n), plus the O(n log n) sort.

Now the tempting wrong turn. Read "a meeting runs from `s` to `e`" as a closed interval and write the loop test as `top(busy).end < s[i]`. Run it on Example 1. The 3rd meeting starts at 60, and room 1's meeting ends at 60. Is 60 < 60? No, so room 1 stays "busy", and the program opens room 3. **But this gives the wrong answer!** The answer is 2 rooms, `1 2 1 2`. The program prints 3 rooms. The statement says the room is free at the very second the earlier meeting ends, so the test must be `<=`.

The 2nd wrong turn is the heap's default. In C++, `priority_queue<pair<int, int>> busy;` looks natural. Run Example 2 with it. At second 20, the busy rooms end at 100, 10 and 10. The top of a max-heap is (100, 1), the meeting that ends **last**. 100 is not at most 20, so the loop frees nothing, even though rooms 2 and 3 are free. The program opens room 4 and then room 5. The fix is `priority_queue<pair<int, int>, vector<pair<int, int>>, greater<pair<int, int>>>`, or `greater<>` since C++14.

Now let's look at each language.

**C++.** Both heaps need `greater<>`: `busy` holds `pair<int, int>` (end, room), and pairs compare by end first, which is what we want. `freeRooms` holds `int`. `top()` reads, `pop()` removes and returns `void`, so read the top before you pop it. Never call `top()` on an empty heap: both loops check `empty()` first. To sort the meeting numbers by start and keep input order for equal starts, use `stable_sort` on an index array (or sort pairs `(s, i)`). The reference reads with `cin` after `ios::sync_with_stdio(false)` and builds the output in 1 `string`.

**Java.** `PriorityQueue` is a min-heap by default. For `busy` we store `int[]{end, room}` and pass the comparator `(a, b) -> Integer.compare(a[0], b[0])`. For the free rooms, a plain `PriorityQueue<Integer>` is already a min-heap. `peek()` and `poll()` return `null` on an empty queue, and unboxing that `null` into an `int` throws a `NullPointerException`, so check `isEmpty()` first. To sort meeting numbers, the reference uses an `Integer[]` with `Arrays.sort` and a comparator. For objects, `Arrays.sort` is stable, so equal starts keep input order. Do not write the comparator as `s[a] - s[b]`: it happens to be safe here, but subtraction overflows when values are far apart, and `Integer.compare` never does.

**Python.** `heapq` is a min-heap on plain lists. Tuples `(end, room)` compare by end first. `sorted(range(n), key=...)` is stable, so equal starts keep input order.

**JavaScript and C.** Neither has a heap type. The JavaScript reference has a small `Heap` class with a "less" function, used 2 times. Its sort comparator returns a number, `S[a] - S[b] || a - b`, never a boolean. The C reference has 2 array heaps and sorts the meeting numbers with `qsort`, breaking ties by the meeting number.

## Writing The Solution

If the plan is clear, the code is short. Sanity checks first:

- Are the meetings taken in order of start, with equal starts in input order?
- Is a room freed when its end is **at most** the new start, not strictly less?
- Is the busy heap a **min**-heap on end time?
- Does a meeting take the **lowest** free room, and open a new room only when none is free?
- Is the 2nd line printed in input order?
- Is the top of each heap read only when the heap is not empty?

[[code-tabs]]

The C++ and Java code follow the plan line by line. They sort the meeting numbers by start, then for each meeting they move finished rooms from `busy` to the free heap, take the lowest free room or open a new 1, and push the meeting's end into `busy`. C++ uses 2 `priority_queue`s with `greater<>`, and Java 2 `PriorityQueue`s, 1 with an end-time comparator. The Python version uses `heapq` for both heaps.

## Testing / Reflection

Let's run the Python code on a small input: `[0, 30)`, `[10, 20)`, `[20, 40)`, `[30, 50)`, `[15, 25)`. Watch the 2 heaps and the rooms.

[[visual:rooms-dry-run]]

By start, the order is 0, 10, 15, 20, 30. The meeting at 0 opens room 1, the meeting at 10 opens room 2, and the meeting at 15 opens room 3, since nothing has ended yet. At 20, room 2's meeting ends, so room 2 is freed and taken again. At 30, room 3 (which ended at 25) and room 1 (which ends at 30) are both freed, and the lower one, room 1, is taken. The answer is 3 rooms, and in input order the rooms are `1 2 2 1 3`.

**Time complexity:** O(n log n). Sorting is O(n log n). Each meeting is pushed into and popped from each heap at most once, at O(log n) each.

**Space complexity:** O(n) for the arrays and the 2 heaps.

Interesting observations:

- **The greedy by start time is optimal.** A new room opens only when every open room holds a running meeting, so the number of rooms equals the largest number of meetings running at the same moment.
- **Half-open intervals decide the touching case.** `<=` versus `<` is the whole difference between 2 rooms and 3 in Example 1.
- **Both heaps must be min-heaps.** 1 for "who ends first", 1 for "lowest number". The C++ default would break the 1st.
- **A heap is enough for the free rooms,** because we only ever take the smallest. An ordered set would also work, and would be needed if we had to pick, say, the lowest free room above some number.

How we tested it:

- The brute force, which walks the rooms in order for each meeting, checked every small test.
- Tests with back-to-back meetings catch the closed-interval mistake.
- Tests with a long meeting next to short ones catch the max-heap mistake, because the long one sits on top and blocks the freeing loop.
- Tests where all 5 · 10^4 meetings overlap make the room-scanning program run far past its limit.
- Tests with many equal starts and unsorted input check the processing order and the output order.

Common mistakes:

- Treating a meeting as busy at its end second.
- Using C++ `priority_queue` without `greater<>` for end times.
- Forgetting to sort by start, or losing input order when you sort.
- Printing the rooms in processing order instead of input order.
- Calling `top()` or `peek()` on an empty heap.
- Opening a new room when a lower-numbered room is free.

Related problems in this chapter: `min-first-dispatch` (another min-heap that must hand out the smallest first) and `nearest-free-desk` (giving out the right free place when several are free).

Interview follow-ups:

- **What if only the number of rooms is asked?** Sort the starts and the ends separately and sweep: +1 at each start, −1 at each end, with ends before starts at the same second. The largest running total is the answer.
- **What if every room needs `g` seconds of cleaning after a meeting?** Push `(e + g, room)` into `busy` instead of `(e, room)`. Nothing else changes.
- **What if the times can be up to 10^18?** The plan is the same, but the times need `long long` in C++ and `long` in Java. In JavaScript, 10^18 is beyond 2^53, so use `BigInt` or compare the times as strings of equal length.

**Revision card:** for "fewest rooms, lowest free room first", sort by start and keep 2 min-heaps: busy (end, room) and free room numbers. Before each meeting, pop every busy room with `end <= s` into free; take the lowest free room or open `opened + 1`. C++ needs `greater<>` on both heaps, Java's `PriorityQueue` is already a min-heap, Python `heapq` always is. `[s, e)` means a room ending at `t` is free at `t`: test with `<=`.

**Say which end of the heap you need, and say whether the end second is busy, before you write a line.**
