## Problem

**Order ids arrive 1 by 1. After each order, print the earliest id so far that has appeared exactly once, or `NONE`.**

```
Input:
7
412 87 412 905 87 33 905

Output:
412
412
87
87
905
905
33
```

412 is on the screen until it comes again. Then 87 takes over, then 905, and at the end only 33 is still single.

## Understand The Problem

This is a classic "design it live" interview question: the input is a stream, and the answer must be ready after every item. The interviewer scores the 4 parts of the rubric: problem solving, coding, communication and testing. Here the problem solving part starts before any data structure: the statement leaves 3 small rules that a careful candidate checks out loud.

**Questions to ask first.**

1. **Input format: what does an id look like?** The first line has `n`. The second line has `n` ids, each a string of 1 to 8 digits. The ids look like numbers, so the next question is the important one.
2. **Is an id a number or a string? Is `0450` the same as `450`?** The statement says they are different orders, compared exactly as written. So we keep ids as strings and print them exactly as given. This question uncovers the first trap: code that reads ids into an `int` merges 0450, 00450 and 450 into 1 order, and prints 450 for all of them.
3. **Ranges: how many orders?** `n` is up to 80000. The output has `n` lines, so it must be built in 1 buffer and printed once.
4. **Edge cases: when the shown id comes again, who takes over?** The earliest id that is **still** single, even if it arrived long ago. Ids that arrived after the shown one are waiting in line. This question uncovers the second trap: code that keeps only 1 candidate and forgets the line.
5. **Edge cases: can an id come 3 times? Is it single again then?** It can, and it is not: "exactly once" means a count of 1, and 3 is not 1. This question uncovers the third trap: a set that toggles an id in and out brings it back on the third copy.
6. **Output format: what if no id is single?** Print `NONE` on that line. Every line has something on it.
7. **Expected complexity?** After each order we may not walk all earlier orders again: 80000 walks of up to 80000 steps is 6.4·10^9. The interviewer expects O(n) in total, or close to it.

> **Note:** 3 of these 7 questions are about words that look harmless: "id", "takes over" and "exactly once". Each one hides a bug that passes the first sample.

How the start of the interview can sound: "So ids are strings and I print them as given; 0450 and 450 are different. After each order I show the first id, by first arrival, whose count is 1 right now. An id that came twice or more is never shown again, and if nothing is single I print NONE. I will aim for O(n) overall."

The shape of the solution, before we know it:

```
for each order: update its count -> find the first single id by arrival -> print it or NONE
```

## Coming Up With The Solution

We think aloud, from the slowest correct idea to the fast one. First, 3 examples by hand.

**Example 1:** `412 87 412 905 87 33 905`.

**Why this example?** The shown id changes 3 times, and each time the next one is already waiting. Let's keep 2 things on paper: the count of each id, and the ids in order of first arrival.

```
order  id    counts after                 first arrivals      screen
1      412   412:1                        412                 412
2      87    412:1 87:1                   412 87              412
3      412   412:2 87:1                   412 87              87
4      905   412:2 87:1 905:1             412 87 905          87
5      87    412:2 87:2 905:1             412 87 905          905
6      33    ... 905:1 33:1               412 87 905 33       905
7      905   ... 905:2 33:1               412 87 905 33       33
```

The screen is always the first entry of "first arrivals" whose count is 1.

**Example 2:** `7 7 7 31 31`.

**Why this example?** It has a third copy and a `NONE`. After order 2, 7 has count 2, so nothing is single: `NONE`. After order 3, 7 has count 3: still not single, still `NONE`. Order 4 brings 31, so the screen shows 31, and order 5 takes it away again: `NONE`.

**Example 3:** `0450 450 0450 00450 450`.

**Why this example?** It is built for question 2. As strings these are 3 different ids. 0450 is shown first, repeats on order 3, and then 450 is shown. 450 repeats on order 5, and 00450 is shown, with its 2 zeros. If you read the ids as numbers, all 5 orders are "450": the screen would show 450 once and then `NONE`.

Edge cases from the questions, written down before any code:

- 1 order: the screen shows it.
- 1 id that comes 5 times: the id, then `NONE` 4 times.
- Ids that repeat in the same order they came (`1 2 3 1 2 3`): the screen ends at `NONE`.
- A third copy while other ids wait.
- Ids that differ only in leading zeros.

### Brute force

Say it out loud: "The direct way is to keep a count for every id and a list of ids by first arrival. After each order, walk that list from the start and stop at the first id with count 1."

```
for each order x:
    if x is new: append x to history
    count[x] = count[x] + 1
    answer = NONE
    for y in history:
        if count[y] == 1: answer = y; stop
    print answer
```

It is correct: it checks exactly the definition, in the order of first arrival. It also handles the third copy and leading zeros without effort, if counts are kept by string.

Now its cost. In the best case the walk stops at once. But think of the worst case, which the interviewer will ask about: the first 40000 orders are 20000 ids, each coming twice in a row, and the next 40000 orders are all new ids. After each of the new orders, the walk passes 20000 repeated ids before it finds a single one. Each id costs 1 dictionary lookup, so that is about 40000 · 20000 = 8·10^8 lookups at the very least, plus the cost of the loop itself. In Python that is close to a minute, against a limit of 3 seconds.

Let's see the waste on Example 1 itself. After order 5, the walk checks 412 (count 2), then 87 (count 2), then finds 905. After order 6 it checks 412 and 87 again, and finds 905 again. After order 7 it checks 412, 87 and 905, and finds 33. The id 412 was checked 5 times after it had already repeated, and its count could never change back to 1. On 7 orders that is harmless. On 80000 orders it is the whole running time.

### Optimal

Look at what the brute force repeats. The walk passes the same repeated ids again and again: 412 is checked after every order, long after it repeated. But once an id has count 2, it can **never** be single again: counts only grow. So when the walk passes such an id, we can throw it away for good.

That turns the history list into a **queue**:

```
q = empty queue of ids; count = empty map
for each order x:
    count[x] = count[x] + 1
    if count[x] == 1: push x to the back of q
    while q is not empty and count[front of q] > 1:
        pop the front of q
    print front of q, or NONE if q is empty
```

Why is it correct? The queue holds ids in order of first arrival, so its order is the order the answer is chosen in. We only remove an id when its count is above 1, and such an id can never be the answer again. So after the pops, every id in front of the answer is gone for a good reason, and the front, if any, has count 1: it is the first single id by first arrival. If the queue is empty, no id is single: `NONE`.

Why is it fast? The `while` loop looks like it could walk far. But each id is pushed once (on its first arrival) and popped at most once. So over the whole run, all pops together are at most the number of different ids, at most `n`. Each order costs O(1) on average plus its share of the pops: O(n) in total. This "each item leaves once" argument is called **amortised** cost, and saying it out loud is how you answer the interviewer's "but there is a loop inside a loop".

Compare this with finding the first single letter of a word you already have in full. There you can count everything first and then walk once: 2 passes, no queue. In a stream you must answer before the rest arrives, and an answer can be taken away by a later order. The queue is what lets you keep the right answer ready without looking at the past again. Telling the interviewer "this is the stream version, so 2 passes are not allowed" shows that you see why the problem is shaped the way it is.

On Example 1: 412 is pushed, then 87. Order 3 makes 412 count 2, and the `while` pops it. Order 5 makes 87 count 2, and the `while` pops it. Order 7 pops 905. 33 is at the front. 3 pops in all for 7 orders.

**Wrong turn 1: keep only 1 candidate.** It is tempting to keep just "the id on the screen". When a new id arrives and the screen is empty, show it; when the shown id repeats, clear the screen. **But this gives the wrong answer!** On Example 1, after `412 87 412`, the screen is cleared and shows `NONE`, while 87 is single and waiting. The waiting line is the whole point, and question 4 is how you find out.

**Wrong turn 2: a set that toggles.** Some keep a set of "single ids": add an id when it is not in the set, remove it when it is. That is right for the first 2 copies. On the third copy, the id is not in the set, so it is added back, and pushed to the queue again. On Example 2 the third 7 brings 7 back on the screen, where the answer is `NONE`. Question 5 kills this bug: a count, not a yes or no.

**Wrong turn 3: read the ids as numbers.** In C++ `cin >> x` with `long long x`, or in Java `Integer.parseInt`, both turn 0450 into 450. Every count is then merged, and even a correct answer is printed without its zeros. On Example 3 line 1 is 450 instead of 0450. Question 2.

**Wrong turn 4: rescan from the start.** That is the brute force. It passes all small tests and runs out of time on the test with many early repeats.

> **Note:** The queue works because of 1 fact you can say in 1 sentence: "a count never goes down, so a repeated id is out forever". When a fact makes something final, a structure can throw that thing away, and the cost drops.

**C++.** Use `unordered_map<string, int>` for counts and `deque<string>` for the queue. Call `cnt.reserve(...)` once, so the map does not rehash many times. Read with `cin >> x` into a `string`. Append each answer and `'\n'` to 1 output string. Do not write `cnt[q.front()]` in a way that creates entries for ids you never saw; here every id in the queue is already in the map, so it is safe.

**Java.** Use `HashMap<String, Integer>` with `merge(x, 1, Integer::sum)` to count, and an `ArrayDeque<String>` for the queue. Read with `BufferedReader` and `StringTokenizer`; never parse the id. Compare ids with `equals`, never `==`: 2 equal strings read from input are 2 different objects. Build the output in a `StringBuilder`.

**Python and JavaScript.** Keep the ids as the strings from `split()`. In Python use `collections.deque`; `list.pop(0)` would shift the whole list every time. In JavaScript an array with a moving `head` index works as a queue.

## Writing The Solution

Say the plan in 2 sentences, then type: "Counts by string, a queue of first arrivals. After each order I pop repeated ids from the front, and print the front or NONE." Sanity checks before running:

- Are ids kept and printed as strings?
- Is an id pushed only when its count becomes exactly 1?
- Does the `while` pop on count `> 1`, so a third copy stays out?
- Is the output built once, not flushed `n` times?

[[code-tabs]]

The C++ code counts in an `unordered_map<string, int>`, keeps first arrivals in a `deque<string>`, and adds 1 line per order to `out`. The Java code is the same with `HashMap` and `ArrayDeque`. The Python code uses a dictionary and a `deque`, and adds each answer to the list `out`.

## Testing / Reflection

First, let's watch the code on sample 1.

[[visual:order-dry-run]]

Orders 1 and 2 push 412 and 87; the screen shows 412. Order 3 is the second 412: its count is 2, the `while` pops it, and 87 is on screen. Order 4 pushes 905. Order 5 is the second 87: it is popped, and 905 is shown. Order 6 pushes 33. Order 7 is the second 905: it is popped, and 33 is the answer.

**How to test it.** Each clarify answer becomes 1 test:

- Leading zeros: `0450 450 0450 00450 450` must keep 3 ids and print the zeros.
- A third copy: `7 7 7 31 31` must give `NONE` after the third 7.
- The waiting line: `3 4 5 6 3` must fall back to 4 after the second 3.
- Everything repeats: `1 2 3 1 2 3` must end with `NONE`.
- 1 order: `0` prints `0`.

Think of the OA with partial scores. The 1-candidate bug passes every test where repeats are rare, and may still keep a third of the points. The number bug passes every test without leading zeros. The rescan passes all small tests. Each of them looks like "most tests pass", and none of them tells you why the rest fail. A careful set of 5 hand tests, built from the questions, finds all 3 in 2 minutes.

Then the stress test against the brute force, on small ids so that repeats and third copies are common:

```
for i in $(seq 1 500); do
  echo "$i 10 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  python3 reference.py < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; cat t.in; break; }
done
```

Our queue agreed with the brute force on all 500 tests. The toggle version failed within the first few seeds, as soon as an id came a third time.

> **Note:** Random tests rarely make the worst case for speed. The rescan needs many repeated ids at the start and many new ids after them. Build that test by hand (our generator calls it `pairs`), and time it.

We did. On the `pairs` test with 80000 orders, the rescan in Python took about 48 seconds on our machine. The queue took about 0.05 seconds on the same input, about 1000 times faster. Both print the same 80000 lines. That gap is the difference between a correct idea and a correct idea with the right cost, and it is exactly what the "expected complexity" question was asking about at the start.

**Time complexity:** O(n) on average: each order does a constant number of map operations, and each id is pushed and popped at most once.

**Space complexity:** O(n) for the counts and the queue.

Interview follow-ups:

- **What if the screen shows the latest single id instead of the earliest?** Then ids must be removed from the middle when they repeat: keep a doubly linked list of single ids with a map from id to its node, and remove the node in O(1) when its count reaches 2.
- **What if an order can be cancelled, so a count goes down?** Then a repeated id can become single again, and our "out forever" fact breaks. An ordered set of (first arrival, id) for the single ids handles it in O(log n) per change.
- **What if we only need the answer at the end?** Count everything, then 1 pass over the first arrivals: no queue needed.
- **What if ids are long, say 100 characters each?** The method does not change, but each hash and each comparison now reads the whole id. Say the cost as O(n · L) for ids of length L, and store each id once, with the queue holding references or indexes instead of copies.
- **What if there are 10^9 orders and little memory?** The counts need memory for every different id; ask how many different ids there can be before promising anything.

**Revision card:** counts by string plus a queue of first arrivals; after each order pop the front while its count is above 1; print the front or `NONE`. Each id is popped once: O(n).

**A count never goes down, so a repeated id is out forever: when something is final, throw it away once instead of walking past it every time.**
