## Problem

**Given the room numbers `a[1..n]` that `n` students asked for, a move pushes 1 student 1 room up. Print the fewest moves so that all students end in different rooms.**

```
Input:
6
3 1 3 2 5 1

Output:
6
```

Sorted, the requests are `1 1 2 3 3 5`. The students end in rooms `1 2 3 4 5 6`. The pushes are `0 + 1 + 1 + 1 + 2 + 1 = 6`: the second 1 moves to 2, which pushes the 2 to 3, which pushes the first 3 to 4, and so on up the corridor.

## Understand The Problem

Let's not jump to code. The statement is short, but the moves interact: 1 push can start a chain of more. So let's take it apart slowly.

- **A move is "+1 to 1 student".** Never "-1", never a jump. A student who asked for room `r` ends in some room `b ≥ r`, and that costs exactly `b - r` pushes. The order of the pushes does not matter, only where each student ends.
- **The goal is "all different".** In the end, no 2 students share a room. Rooms nobody uses are fine.
- **We want the fewest total pushes.** Not the fewest students moved: the total count of +1 steps.

That first point gives a useful way to see the answer:

```
pushes = (sum of the final rooms) - (sum of the requested rooms)
```

The second sum is fixed by the input. **So the task is really: choose different final rooms, each at least its student's request, with the smallest possible sum.**

**A picture that helps.** Draw the corridor as a line of doors and put a mark on each requested door, 1 mark per student. A door with 2 marks has 1 student too many. That extra student must walk right until an empty door. If the next door already has its own mark, the walker takes it and the owner of that mark becomes the extra one, or, the same thing, the walker keeps going. Either way, a pile of marks spreads to the right like water poured into a gutter that only flows 1 way: it fills each empty door it meets, 1 student per door, and stops when nobody is left over. The pushes are the total distance the water flows.

> **Note:** In an interview, ask "can a number only go up, or also down?" first. With moves in both directions, the best answer changes completely (it becomes a median-style problem). Here it is only up, and that one word decides the method.

The shape of the solution, before we know it:

```
read n and a[1..n] -> sort? -> walk once with 1 running number -> print 1 number
```

### Questions about the input

- How many students? **From 1 to 2 · 10^5.**
- How big is a request? **From 1 to 10^9.**
- Can requests repeat? **Yes,** that is the whole problem. All `n` can be the same.
- Are the requests sorted? **No.** Any order.
- Can a student go past room 10^9? **Yes.** The corridor is long enough, so a final room can be up to about `10^9 + 2 · 10^5`.

### Questions about the output

- What do we print? **1 number, the fewest pushes.**
- What if all requests are already different? **Print 0.**
- How big can it get? The worst case is all `n` students asking for the same room. They end in `r, r + 1, ..., r + n - 1`, costing `0 + 1 + ... + (n - 1) = n(n - 1) / 2`. For `n = 2 · 10^5` that is `19999900000`, about `2 · 10^10`. **That needs 64 bits:** `long long` in C++, `long` in Java. A final room still fits in an `int`, but the total does not.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's solve a few by hand.

**Example 1:** Sample 1, `3 1 3 2 5 1` → `6`.

**Why this example?** It has 2 pairs of equal requests, and a push that lands on a room someone else asked for (the second 1 lands on 2). It shows a chain: 1 clash pushes several students.

**Example 2:** `10 4 7 1` → `0`.

**Why this example?** Nothing clashes. A solution must not push anyone just because the input is not sorted.

**Example 3:** `1 1 10 10 10` → `4`.

**Why this example?** It has 2 separate clusters with free rooms between them. The chain from the 1s stops at room 2 and does not reach the 10s. A solution that carries a push too far would print more.

**Example 4:** 5 requests of `1000000000` → `10`.

**Why this example?** All requests equal, the worst case in miniature: `0 + 1 + 2 + 3 + 4`. It also sends students past room `10^9`, which is allowed.

Let's start from index 0 and do Example 1 by hand. Which student should get which room? Nobody can move down, so the student with the smallest request has the least choice in a sense: every room below their request is useless to them. Let's sort the requests and give rooms from the smallest request up.

Sorted: `1 1 2 3 3 5`. We keep 1 number, `need`, the smallest room the next student may take. At the start every room is free, so `need = 0` (any room is fine).

- `a[0] = 1`: room 1 is allowed (`1 ≥ 0`). Room 1, 0 pushes. Now `need = 2`.
- `a[1] = 1`: room 1 is taken; the first allowed room is 2. Room 2, `2 - 1 = 1` push. `need = 3`.
- `a[2] = 2`: room 2 is taken; room 3. `3 - 2 = 1` push. `need = 4`.
- `a[3] = 3`: room 4. `1` push. `need = 5`.
- `a[4] = 3`: room 5. `2` pushes. `need = 6`.
- `a[5] = 5`: room 6. `1` push. `need = 7`.

Total: `0 + 1 + 1 + 1 + 2 + 1 = 6`. And Example 3, sorted `1 1 10 10 10`:

- `1` → room 1, 0. `need = 2`.
- `1` → room 2, 1. `need = 3`.
- `10` → `10 ≥ 3`, so room 10, 0. `need = 11`.
- `10` → room 11, 1. `need = 12`.
- `10` → room 12, 2. `need = 13`.

Total 4. The gap from 3 to 9 absorbed the first chain: the third student did not care that `need` was 3, because their own request was higher.

Observations:

- **Each student gets `max(a[i], need)`: the larger of their own request and `need`.** Either their own room is still free, or they go to the first allowed room above.
- **`need` is 1 more than the room just given, not 1 more than the request.** In Example 1, the student who asked for 2 got room 3, so the next student is compared with 4, not with 3.
- **After sorting, no student ever needs to jump over another.** The final rooms come out in the same order as the requests.
- **The pushes add up as `sum(final) - sum(requests)`.** So minimising pushes is the same as minimising the sum of the final rooms.

**A wrong turn first.** "Clashes only happen between equal requests, so fix each group alone." `c` students asking for room `v` go to `v, v + 1, ..., v + c - 1`, costing `0 + 1 + ... + (c - 1)`. On Example 1 the groups are `1 1` (1 push) and `3 3` (1 push), total 2. **But this gives the wrong answer!** The answer is 6. The student pushed from 1 to 2 now clashes with the student who asked for 2, who did not clash with anyone before. **Lesson: a push can create a new clash. You must carry the effect of every student to the next one, which means walking in sorted order with a running value.**

**A second wrong turn.** Someone sorts, walks the list, but sets `need = a[i] + 1` after each student, "1 more than this request". On `1 1 1` the first student gets 1 and `need = 2`, the second gets 2 and `need = 1 + 1 = 2` again, so the third also gets 2. The program prints 2, and 2 students share room 2. **But this gives the wrong answer!** The answer is 3. **Lesson: the running value must describe the rooms already given out, so it is built from `target`, the room the student actually got.**

**A third wrong turn.** Everything is correct, but `moves` is an `int`. On `2 · 10^5` equal requests the true total is `19999900000`, and an `int` wraps around to a wrong, sometimes negative, number. **Lesson: when a total can grow like `n^2`, check `n^2 / 2` against `2^31 − 1` before choosing the type.**

**Recap.** So far we have 3 facts. (1) Sorting lets us hand out rooms in the same order as the requests. (2) Each student takes `max(a[i], need)`. (3) `need` is the room just given plus 1. Together they are already the whole algorithm; the rest is checking that it is the best, and that it is fast.

### Brute force

The plain way follows the warden: take the students in any order, and walk each one up 1 room at a time until the room is free.

```
taken = empty set
moves = 0
for each request r (in input order):
    while r is in taken:
        r = r + 1
        moves = moves + 1
    add r to taken
print moves
```

Is it even right? It does not sort, and it might seem that the order of the students matters. It does not, and that is a nice fact. Whatever the order, each student ends in the lowest free room at or above their request at that moment. One can show that the **set of rooms taken at the end is the same for every order**. Here is a short reason: a room `t` ends up taken exactly when some window of rooms ending at `t` has at least as many requests inside it as it has rooms, and that test does not mention any order. Since the final set is the same, `sum(final) - sum(requests)` is the same, so every order gives the same total, and it equals the sorted greedy's total.

How slow is it? Each push is 1 step of the inner loop. With all `2 · 10^5` requests equal, the pushes are `0 + 1 + ... + (n - 1) ≈ 2 · 10^10` set lookups. The C++ version with an `unordered_set` runs for more than 10 seconds on our largest tests against a 1 second limit. Random requests from a small range are just as bad, because almost every room clashes.

Where is the waste? The walk moves 1 room per step, even through a long run of taken rooms. But after sorting, we know exactly where the run of taken rooms ends: at `need - 1`. So we can jump there in 1 step.

### Optimal

**Step 1: sort the requests.**

**Step 2: walk once, keeping `need`.**

```
sort a
need = 0, moves = 0
for i = 0 .. n - 1:
    target = max(a[i], need)
    moves = moves + (target - a[i])
    need = target + 1
print moves
```

Let's put Example 1 in a table:

| i | a[i] | need before | target | pushes | moves | need after |
|---|---|---|---|---|---|---|
| 0 | 1 | 0 | 1 | 0 | 0 | 2 |
| 1 | 1 | 2 | 2 | 1 | 1 | 3 |
| 2 | 2 | 3 | 3 | 1 | 2 | 4 |
| 3 | 3 | 4 | 4 | 1 | 3 | 5 |
| 4 | 3 | 5 | 5 | 2 | 5 | 6 |
| 5 | 5 | 6 | 6 | 1 | 6 | 7 |

The answer is 6, as by hand.

**C++.**

```cpp
sort(a.begin(), a.end());
long long need = 0, moves = 0;
for (int i = 0; i < n; i++) {
    long long target = max(a[i], need);
    moves += target - a[i];
    need = target + 1;
}
cout << moves << '\n';
```

`a` is a `vector<long long>`, so `max(a[i], need)` compares 2 values of the same type. With `vector<int>` and a `long long need`, `max` would not compile, and a cast in the wrong place would bring the overflow back.

**Java.**

```java
Arrays.sort(a);
long need = 0, moves = 0;
for (int i = 0; i < n; i++) {
    long target = Math.max(a[i], need);
    moves += target - a[i];
    need = target + 1;
}
System.out.println(moves);
```

`a` is a `long[]`, sorted with `Arrays.sort`, which is fast on primitives. Sorting an `Integer[]` with a comparator would also work but is slower because every value is boxed.

**Why is it correct?** Let the sorted requests be `a[0] ≤ a[1] ≤ ... ≤ a[n-1]`, and look at any valid final allotment. First, we may assume the student with the `i`-th smallest request gets the `i`-th smallest final room. If 2 students cross, one with a smaller request in a higher room, swap their rooms: both still end at or above their requests, the set of rooms is unchanged, and so is the sum. For example, with requests 2 and 5, the allotment "the 2 goes to room 7, the 5 stays in room 5" costs `5 + 0 = 5`. Swapped, "the 2 goes to room 5, the 5 goes to room 7" costs `3 + 2 = 5` as well, and both students are still at or above their requests. Crossing never helps, and uncrossing never hurts. So any valid allotment can be written as rooms `b[0] < b[1] < ... < b[n-1]` with `b[i] ≥ a[i]`. Being different and sorted means `b[i] ≥ b[i - 1] + 1`. So every valid allotment has

```
b[0] >= a[0],   b[i] >= max(a[i], b[i - 1] + 1)
```

The greedy picks exactly `target[i] = max(a[i], target[i - 1] + 1)`, the smallest value these rules allow, at every step. By induction, `target[i] ≤ b[i]` for every valid allotment and every `i`. So the greedy's sum of final rooms is the smallest possible, and so is its number of pushes.

**The same idea with counting, for small values.** The lesson's counting sort fits here too. If the requests were at most, say, `10^6`, we could count how many students asked for each room, then walk the rooms from 1 upward with a "carry": the students still waiting for a room. At room `v`, the waiting students are `carry + count[v]`; 1 of them takes room `v`, and the rest move on to `v + 1`, adding `carry + count[v] - 1` pushes. That is O(n + range), no comparison sort at all.

Let's run it on Example 1. The counts are `count[1] = 2`, `count[2] = 1`, `count[3] = 2`, `count[5] = 1`, and 0 elsewhere.

- Room 1: waiting `0 + 2 = 2`. 1 takes room 1, carry 1, pushes `+1`.
- Room 2: waiting `1 + 1 = 2`. 1 takes room 2, carry 1, pushes `+1`.
- Room 3: waiting `1 + 2 = 3`. 1 takes room 3, carry 2, pushes `+2`.
- Room 4: waiting `2 + 0 = 2`. 1 takes room 4, carry 1, pushes `+1`.
- Room 5: waiting `1 + 1 = 2`. 1 takes room 5, carry 1, pushes `+1`.
- Room 6: waiting `1 + 0 = 1`. 1 takes room 6, carry 0.

The pushes add up to `1 + 1 + 2 + 1 + 1 = 6`, the same answer. Here every push is counted at the door it crosses, not at the student who makes it: "how many students walk past door `v`" is exactly the carry. Both ways count the same steps. With requests up to `10^9` the range is too big for an array, so we sort.

**Complexity boxes.** The brute force is O(n^2) in the worst case. A single pass with O(1) per student would be O(n), but the pass needs the requests in order, and sorting costs O(n log n). That is fine for `2 · 10^5`. For small ranges, the counting version reaches O(n + range).

## Writing The Solution

If the table is clear, the code is 6 lines. Sanity checks first:

- Is the array sorted before the walk?
- Is `need` built from `target`, not from `a[i]`?
- Is `target` the larger of `a[i]` and `need`, so an early free room is never wasted and no taken room is reused?
- Are `need`, `target` and `moves` 64-bit, and is `a` the same type so `max` works?
- Does an input with all different requests print 0?

**What each variable means, at the top of every loop step.** `need` is 1 more than the highest room given so far, or 0 before the first student; every room below `need` that anyone could still want is taken. `moves` is the number of pushes for the students `a[0..i-1]` and nothing else. If you can say these 2 sentences about your own code, the loop body writes itself: the new student cannot go below `need`, has no reason to go above `max(a[i], need)`, and after them the highest room given is `target`. Bugs in this problem almost always break 1 of these 2 sentences.

**About the input size.** The largest tests have `2 · 10^5` numbers, up to 800 KB of input, so C++ uses `ios::sync_with_stdio(false)` and `cin.tie(nullptr)`, and Java uses the small `In` class. The output is a single number.

**Test it against the brute force.** A stress loop with up to 10 requests from a range of 1 to 5 makes clashes in almost every test. It finds the "equal groups only" bug and the `need = a[i] + 1` bug within a few tries, because both fail on as little as `1 1 2` or `1 1 1`. It cannot find the `int` overflow, because small tests have small totals; that needs a test with many equal requests on purpose, which is why the hidden tests have several with `2 · 10^5` equal requests.

[[code-tabs]]

The C++ and Java code match line by line: read, sort, walk with `need`, print. The Python version is the same walk on a sorted list; Python integers never overflow, so it needs no special type. The C version uses `qsort` with a comparator that returns `(x > y) - (x < y)`, which avoids the overflow of `x - y`. In JavaScript the total is at most about `2 · 10^10`, far below `2^53`, so plain numbers are exact.

## Testing / Reflection

Let's run the code on Sample 1. We watch each student, in sorted order, take a room and pass `need` to the next one.

[[visual:hostel-rooms-dry-run]]

The students get rooms 1, 2, 3, 4, 5 and 6, with 0, 1, 1, 1, 2 and 1 pushes, and `need` climbs from 2 to 7. The total is 6.

**A check by sums.** The final rooms are `1 + 2 + 3 + 4 + 5 + 6 = 21` and the requests are `3 + 1 + 3 + 2 + 5 + 1 = 15`. The difference is `21 - 15 = 6`, the same as the number of pushes. This is a cheap way to check any hand run: if the 2 numbers disagree, a room was given out twice or a push was counted wrong.

**Time complexity:** O(n log n) for the sort and O(n) for the walk, so O(n log n) in all. For `n = 2 · 10^5` that is a few million steps, against about `2 · 10^10` for walking 1 room at a time.

**Space complexity:** O(n) for the array. The walk itself uses 3 variables.

Interesting observations:

- **Sorting gave us the order of the final rooms.** Once sorted, students never need to cross, so 1 running value describes everything that came before.
- **The answer is a difference of sums.** `sum(final) - sum(requests)`; minimising pushes means minimising the final rooms, and the greedy does that at every single position.
- **The running value is about results, not inputs.** `need = target + 1` carries the chain; `need = a[i] + 1` breaks it.
- **The order of arrival does not change the final set of rooms.** That is why the slow brute force is still correct in any order.
- **Gaps absorb chains.** A free stretch of rooms stops a run of pushes, and `max(a[i], need)` is what notices it.

How we tested it:

- The brute force, walking 1 room at a time in input order, checked all small tests.
- `1 1 2` and every sample catch fixing equal groups alone.
- `1 1 1`, 5 equal requests and long "every room twice" runs catch `need = a[i] + 1`.
- `1 1 10 10 10` and clusters with gaps check that a chain stops where it should.
- `2 · 10^5` equal requests (answer `19999900000`) catch `int`.
- `2 · 10^5` requests from a small range catch walking 1 room at a time.
- Requests near `10^9` check rooms past `10^9`, so a solution that caps the room at `10^9` or stores rooms in a fixed-size array fails there.

Common mistakes:

- Fixing each group of equal numbers on its own.
- Setting `need = a[i] + 1` instead of `target + 1`.
- Forgetting to sort, then comparing each number only with its neighbour in the input.
- Keeping the total in `int`.
- Walking 1 step at a time with a set, which is correct but O(n^2).

Related problems in this chapter: `strongest-triangle-frame` (sort, then neighbours decide), `dense-rank-scoreboard` (sort with indexes, then a running value gives each element its rank) and `laddoo-for-children` (sort, then a greedy that gives each small item the smallest thing that fits).

Interview follow-ups:

- **What if you must print each student's final room, in input order?** Sort `(request, index)` pairs instead of plain requests, walk the same way, and store `target` at `room[index]`. Among equal requests any order gives the same total.
- **What if the rooms only go up to `M`?** Run the same greedy and check that the last `target` is at most `M`; if it is larger, it is impossible, because the greedy rooms are the smallest possible at every position.
- **What if a move can go up or down by 1?** Then the best final rooms are no longer "as low as allowed". For distinct targets the classic trick is to subtract `i` from the `i`-th sorted value and solve a "make non-decreasing" problem, which needs more than this greedy.
- **What if the question is the fewest students moved, not the fewest pushes?** Then the answer is `n` minus the number of different requests: 1 student per requested room stays, and every other student can walk past the largest request to a door nobody asked for. Pushes are a different cost, and that is why the statement must say which one it counts.
- **What if the values are small, like at most `10^6`?** Use the counting version with a carry: O(n + range), no comparison sort.
- **What if each push has a cost that depends on the student?** Then who gets pushed matters, not only how far, and a priority queue that keeps the most expensive waiting student in place does the job.

**Revision card:** sort; `need = 0`; for each `a[i]`: `target = max(a[i], need)`, `moves += target - a[i]`, `need = target + 1`; 64-bit total; O(n log n); never `need = a[i] + 1`.

**When moves only go one way, sort first and let each element take the smallest value the elements before it still allow.**
