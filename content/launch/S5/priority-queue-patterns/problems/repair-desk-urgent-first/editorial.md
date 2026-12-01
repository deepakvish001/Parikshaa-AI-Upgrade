## Problem

**One technician repairs phones. Phone `j` arrives at minute `a[j]`, needs `d[j]` minutes of work and has urgency `u[j]`. He always works on the waiting phone that comes first by (higher urgency, earlier arrival, smaller number), and he pauses the current repair the moment a phone that comes before it arrives. Print the finish order, the total waiting time and the number of pauses.**

```text
Input          Output
1              2 4 3 1 5
5              13 1
0 5 1
2 2 3
3 1 2
3 4 3
12 1 1
```

Phone 1 starts at minute 0. At minute 2 the more urgent phone 2 arrives and pauses it. Phone 2 runs from 2 to 4; phone 4 arrives at 3 with the same urgency but later, so it does not pause phone 2. Then phone 4 runs from 4 to 8, phone 3 from 8 to 9, phone 1 finishes its last 3 minutes from 9 to 12, and phone 5 runs from 12 to 13.

## Understand The Problem

Let's not jump to code. A scheduler is a small machine with many rules, and every rule is a place for a bug. If we understand the problem with a system first, we make fewer mistakes later.

> **Note:** In an interview, ask about the **moments** at which something can change. Here: "can the technician switch phones in the middle of a minute, or only when a phone arrives?" The answer, only at arrivals and finishes, is what makes a fast solution possible.

Let's break the statement into its **key parts**:

- One technician, one phone on the table at a time.
- The order between phones is **fixed**: higher urgency first, then earlier arrival, then smaller number. It never changes while phones wait.
- **Preemptive**: a newly arrived phone that comes before the phone on the table takes its place at once. The paused phone keeps its **remaining** minutes.
- A phone that arrives **at the very minute** a repair ends does not pause it: the repair ends first.
- If nothing is waiting, the technician is **idle** until the next arrival.
- **Waiting time** of a phone = finish − arrival − work.
- Output: the finish order, then the total waiting time and the number of pauses.

Before any logic, let's write the shape of the function we will fill in:

```python
def run_desk(arrive, need, urg):
    # arrive[j], need[j], urg[j]: phone j + 1's arrival minute, work minutes, urgency
    # return: (phone numbers in finish order, total waiting minutes, number of pauses)
    ...
```

We don't know the body yet. But we know it gets one day and returns three things.

### Questions about the input

- Are the phones sorted by arrival? **No.** Phone numbers follow the input order, and arrivals can be in any order. We must sort, and keep the original numbers for the output and for ties.
- Can several phones arrive in the same minute? **Yes.** Then all of them are in the shop from that minute.
- How big are the numbers? Arrivals **up to `10^9`**, work **up to `10^6`** minutes, urgency **up to `10^6`**, and **up to `10^5`** phones.

### Questions about the rules

- Can an equally urgent phone pause the current one? **No.** On equal urgency the earlier arrival comes first, and the phone on the table arrived earlier (or at the same minute with a smaller number).
- Can a pause happen at a moment with no arrival? **No.** The order is fixed, so the phone on the table stays the best until something new arrives.
- When a phone is paused, does it lose its work? **No.** It keeps every minute already done.
- Does it count as a pause if a phone arrives at the minute the current one finishes? **No.**

### Questions about the order of work

- Must we know the whole future to decide what to do now? **No.** The decision at any moment depends only on the phones that have arrived. That is why a single pass over the arrivals, in time order, is enough.
- Can a phone that is waiting ever become better than the phone on the table without anything arriving? **No.** Keys never change, so the order among phones in the shop is frozen until a new phone comes in.
- Do days share anything? **No.** Every day starts at minute 0 with an empty desk and an empty heap. Our files hold up to `3000` days, so leftovers show up at once.

### Questions about the output

- The finish order: a permutation of `1..n`.
- The total waiting time: finishes go up to about `10^9 + 10^5 · 10^6 ≈ 1.0 · 10^11`. The total can reach about `5 · 10^15`. **64-bit.**
- The number of pauses: at most one per arrival, so at most `n − 1`.

> **Note:** Questions are short but important; if one answer changes, the solution changes. If arrivals at the finish minute counted first, phone 5 of the sample would still not pause phone 1 (it is less urgent), but in other tests the finish order would change.

Now we understand the input and the output. Let's move towards a solution.

## Coming Up With The Solution

Let's look at a few small examples first.

```text
phones (5, 3, 2)                       ->  1      wait 0, pauses 0
```

**Why this example?** One phone, no competition: it waits nothing. The answer must not depend on time 0: the desk is idle until minute 5.

```text
phones (0, 3, 1) (3, 2, 5)             ->  1 2    wait 0, pauses 0
```

**Why this example?** The urgent phone arrives **exactly** when phone 1 ends at minute 3. By the rule, phone 1 is finished first, so there is no pause. A program that handles the arrival first would "pause" a phone with 0 minutes left.

```text
phones (0, 5, 2) (1, 1, 2)             ->  1 2    wait 4, pauses 0
```

**Why this example?** Equal urgency. Phone 2 arrives later, so it waits until phone 1 is done at 5, finishes at 6, and waits 4 minutes. A program that pauses on "at least as urgent" gets the order `2 1`.

```text
phones (0, 10, 1) (1, 10, 2) (2, 10, 3)  ->  3 2 1  wait 30, pauses 2
```

**Why this example?** A chain of pauses: each new phone is more urgent, so phone 1 is paused at minute 1 and phone 2 at minute 2. Then the paused phones resume in the right order, phone 2 before phone 1, because a paused phone goes back into the waiting line with its old place in the order.

We will use the first sample for the hand run: it has a pause, an equal-urgency arrival that must not pause, several phones arriving in one minute, a long wait for the paused phone, and an arrival at the exact minute of a finish.

Some observations:

- Between two **events** (an arrival, or the end of the repair on the table), nothing changes: the same phone keeps being repaired. So we never need to look at single minutes.
- The phone on the table is always the **best** among the phones that have arrived and are not done. Every choice is "the best waiting phone": a heap question.
- When a phone is paused, it rejoins the waiting phones with a **smaller remaining time** but the **same key**. Its key never changes, only its remaining minutes.
- There are at most `n` arrivals and `n` finishes, so at most `2n` events.

### Brute force

Let's start from index 0, as a careful person would on paper, and play the day minute by minute. In every minute, among the phones that have arrived and still need work, take the first in the order and do one minute of its work. When the phone being worked on changes while the old one still needs work, count a pause.

```python
while len(done) < n:
    avail = [j for j in range(n) if arrive[j] <= now and rem[j] > 0]
    if not avail:
        now = min(arrive[j] for j in range(n) if rem[j] > 0)
        prev = -1
        continue
    best = min(avail, key=lambda j: (-urg[j], arrive[j], j))
    if prev != -1 and prev != best and rem[prev] > 0:
        pauses += 1
    rem[best] -= 1
    now += 1
    prev = best
    if rem[best] == 0:
        done.append(best + 1)
        wait += now - arrive[best] - need[best]
        prev = -1
```

Let's run it on the first sample for the first few minutes:

```text
minute 0-1: arrived {1}          best 1    rem1 5 -> 4
minute 1-2: arrived {1}          best 1    rem1 4 -> 3
minute 2-3: arrived {1, 2}       best 2    pause of phone 1    rem2 2 -> 1
minute 3-4: arrived {1,2,3,4}    best 2    (4 is equal but later)  rem2 1 -> 0, done 2 at 4
minute 4-5 ... 7-8: best 4       done 4 at 8
minute 8-9: best 3               done 3 at 9
minute 9-12: best 1              done 1 at 12
minute 12-13: best 5             done 5 at 13
```

The finish order is `2 4 3 1 5`, the waits are 0, 1, 5, 7 and 0, total 13, and there is 1 pause: the expected output. This is our `solutions/brute.py`.

It is correct, but every minute costs a scan of all phones. A day can last about `10^11` minutes, so even one step per minute is hopeless. Our tests give the brute force only small days.

A smarter brute force jumps from event to event, but still scans the whole waiting line to find the best phone at every event. That is `O(n)` per event and `O(n^2)` per day. With 60000 phones arriving in a burst, about `2 · 10^9` comparisons: our `wrong-scan-waiting.cpp` runs out of time on the anti tests.

Let's look at the **complexity boxes**:

- `O(n log n)`: sorting by arrival, plus a heap push and pop per event.
- `O(n)`: one pass, `O(1)` per event. Not possible: "the best waiting phone" changes all the time.
- `O(n^2)`: scanning the line at every event.
- `O(T · n)`: minute by minute.

> **Note:** Don't decide yet which observation will help; look at all of them. The two that matter most here are "nothing changes between events" and "a paused phone keeps its key".

### Optimal

The plan is an **event loop**, exactly like the print shop of the lesson, with one new piece: the phone on the table can be **interrupted**.

State:

- `order`: the phones sorted by `(arrival, number)`, and a pointer `nxt` to the next phone that has not arrived yet.
- `heap`: the waiting phones, keyed by `(−urgency, arrival, number)`. The smallest key comes first in the statement's order. The minus sign makes the higher urgency smaller.
- `rem[j]`: the minutes phone `j` still needs.
- `running`: the phone on the table, or none.
- `now`: the current minute.

The loop:

1. If the table is empty: if nothing is waiting, **jump** `now` to the next arrival (the desk was idle). Push every phone with arrival `≤ now`. Pop the best phone onto the table.
2. Let `end = now + rem[running]`, the minute it would finish if nothing interrupts.
3. If there is no next arrival, or `end ≤ next arrival`: the phone **finishes** at `end`. Record it, add its waiting time, clear the table.
4. Otherwise the next arrival comes first, at minute `t`. Work until `t`: `rem[running] −= t − now`, `now = t`. Push every phone that arrives at `t`. If the heap's best key is **smaller** than the key of the phone on the table, **pause**: push the running phone back (with its smaller `rem`), count a pause, and clear the table. Otherwise the phone on the table just goes on.

Why is it right to compare only the heap's **best** with the phone on the table? Every phone that waited before `t` was already worse than the phone on the table (otherwise it would be on the table). So the only phones that can beat it are the ones that just arrived, and the heap's top is the best of all waiting phones, new or old. If the top does not beat the running phone, nothing does.

**Another tempting idea: sort once by urgency.** Why not sort all phones by `(−urgency, arrival, number)` and repair them in that order? Because a phone cannot be repaired before it arrives. In the sample, phone 2 is the most urgent of the day, but at minute 0 it is not in the shop yet; the technician must start phone 1. The set of phones he may choose from **grows** over time, and the best of a growing set is the heap's question, not a sort's.

**Wrong turn #1: no pauses.** It is tempting to reuse the lesson's print shop as it is: when the table is free, take the best waiting phone and run it **to the end**. Run it on the chain example `(0, 10, 1) (1, 10, 2) (2, 10, 3)`. Phone 1 runs from 0 to 10, then phone 3 from 10 to 20, then phone 2 from 20 to 30. **But this is a wrong answer!** The statement says the urgent phone takes the table at once. The correct order is `3 2 1`. The lesson for our toolbox: **non-preemptive and preemptive scheduling look alike in code; the difference is one extra event, "an arrival interrupts", and it changes every answer.**

**Wrong turn #2: pausing on equal urgency.** If the pause test compares only urgencies with `≥`, the example `(0, 5, 2) (1, 1, 2)` pauses phone 1 for phone 2. **But this is a wrong answer!** Phone 1 arrived earlier, so it comes first. The lesson: **compare full keys, not just the first field.** A tuple comparison `(−urg, arrival, number) < (−urg, arrival, number)` does all three steps of the order at once.

Here is the equal-urgency example with the correct loop, to see the full key at work:

```text
now 0   push 1 (key -2,0,1), table: 1 (rem 5); end 5 > next arrival 1
        work until 1: rem1 = 4; push 2 (key -2,1,2)
        top (-2,1,2) < key of 1 (-2,0,1)?  no: arrival 1 > 0, no pause
now 1   end 5, no phone left: FINISHES at 5, wait 0
now 5   pop 2 (rem 1): FINISHES at 6, wait 6 - 1 - 1 = 4
answer: 1 2, wait 4, pauses 0
```

The two keys agree on urgency, and the second field, the arrival, decides. A comparison of urgencies alone would have said "equal, so pause", which is the wrong turn.

**Wrong turn #3: arrivals before finishes.** If step 3 uses `end < next arrival` instead of `≤`, the example `(0, 3, 1) (3, 2, 5)` goes to step 4: phone 1 works until minute 3, its `rem` becomes 0, phone 2 arrives, and it is better, so phone 1 is "paused" with 0 minutes left. Phone 2 runs from 3 to 5, and phone 1 "finishes" at minute 5. **But this is a wrong answer!** The finish order becomes `2 1`, phone 1's waiting time becomes 2, and a pause is counted that never happened. The lesson: **when two events share a minute, the statement decides their order, and the code must follow it exactly.**

And the same example traced with the wrong `<`:

```text
now 0   table: 1 (rem 3); end 3, next arrival 3: 3 < 3 is false -> go to the arrival
        work until 3: rem1 = 0; push 2 (key -5,3,2)
        top (-5,3,2) < key of 1 (-1,0,1): "PAUSE" 1 with rem 0
now 3   pop 2 (rem 2): FINISHES at 5, wait 0
now 5   pop 1 (rem 0): "FINISHES" at 5, wait 5 - 0 - 3 = 2
answer: 2 1, wait 2, pauses 1        (correct: 1 2, wait 0, pauses 0)
```

Every one of the three output numbers is now wrong, from a single character.

### Why the loop is correct

Let's state the invariant that the loop keeps, because every rule above is a piece of it. At the top of each round of the loop:

1. Every phone with arrival `≤ now` is either done, on the table, or in the heap, and every phone with arrival `> now` has not been pushed yet.
2. If a phone is on the table, it comes before every phone in the heap in the statement's order.
3. `rem[j]` is the work phone `j` still needs at minute `now`.

The first round starts with an empty desk at minute 0, so all three hold. Now look at one round.

- If the table is empty, we push every phone that has arrived and take the best: statement 2 holds by the choice of the best.
- If the phone on the table finishes before or at the next arrival, nothing else happens in between: no new phone arrives earlier, and no waiting phone is better. So the technician really works on it until `end`, exactly as the statement says. All three statements still hold at the new `now`.
- If an arrival comes first, the technician works on the same phone until that minute, for the same reason. Then the new phones join the heap. The only phones that might beat the one on the table are the new ones, and the heap's top is the best of all waiting phones, so comparing with the top is enough. If the top is better, the statement says the phone on the table is paused at once, and the next round puts the top on the table. If not, the same phone stays, and statement 2 still holds.

So the loop does exactly what the technician does, event by event, and the finish order, the waits and the pauses are his.

A **recap**:

1. Sort by arrival; a heap of waiting phones keyed by `(−urgency, arrival, number)`; an array of remaining minutes.
2. Table empty: jump over idle time, push arrivals, pop the best.
3. Run to the earlier of "finish" and "next arrival"; finishes win ties.
4. At an arrival: push the new phones; pause only if the top's key is smaller than the running phone's key.

Here is the pseudocode:

```text
sort phones by (arrival, number); nxt = 0; now = 0; running = none
while fewer than n phones are done:
    if running is none:
        if heap is empty: now = max(now, arrival of order[nxt])
        push every phone with arrival <= now; running = pop best
    end = now + rem[running]
    if no phone left to arrive or end <= arrival of order[nxt]:
        now = end; record running as done; wait += now - arrive - need
        running = none
    else:
        t = arrival of order[nxt]; rem[running] -= t - now; now = t
        push every phone with arrival == t
        if key(top) < key(running):
            push running; pauses += 1; running = none
```

Let's run it by hand on the first sample. Phones as `(arrival, work, urgency)`: 1 = `(0, 5, 1)`, 2 = `(2, 2, 3)`, 3 = `(3, 1, 2)`, 4 = `(3, 4, 3)`, 5 = `(12, 1, 1)`. Keys are `(−urgency, arrival, number)`.

```text
now 0   table empty, heap empty: jump to 0; push 1; table: 1 (rem 5)
        end 5 > next arrival 2 -> work until 2: rem1 = 3, now 2
        push 2 (key -3,2,2); top 2 < key of 1 (-1,0,1): PAUSE 1, push 1 (rem 3)
now 2   table empty: pop 2 (rem 2)
        end 4 > next arrival 3 -> work until 3: rem2 = 1, now 3
        push 3 (-2,3,3) and 4 (-3,3,4); top is 4: (-3,3,4) > (-3,2,2), no pause
now 3   end 4 <= next arrival 12: phone 2 FINISHES at 4, wait 4 - 2 - 2 = 0
now 4   table empty: pop 4 (rem 4); end 8 <= 12: FINISHES at 8, wait 8 - 3 - 4 = 1
now 8   pop 3 (rem 1); end 9 <= 12: FINISHES at 9, wait 9 - 3 - 1 = 5
now 9   pop 1 (rem 3); end 12 <= 12: FINISHES at 12, wait 12 - 0 - 5 = 7
now 12  table empty, heap empty: jump to 12; push 5; pop 5
        end 13, no phone left: FINISHES at 13, wait 0
answer: 2 4 3 1 5, wait 13, pauses 1
```

The same result as the minute-by-minute brute force, in 7 events instead of 13 minutes, and on a real day in `2n` events instead of `10^11` minutes.

Notice also what the loop never did: it never looked at minutes 5, 6 and 7 one by one while phone 4 was on the table, and it never compared phone 3 with phone 1 twice. Each decision was made once, at an event, from the top of the heap.

Look at three moments in this run. At minute 3, phone 4 has the **same urgency** as phone 2 but a later arrival, so its key is larger and phone 2 is not paused. At minute 9, phone 1 comes back from the heap with **3** minutes left, not 5. At minute 12, phone 1 ends exactly when phone 5 arrives; the test `end ≤ 12` lets phone 1 finish first.

Let's also run the chain example, `(0, 10, 1) (1, 10, 2) (2, 10, 3)`:

```text
now 0   push 1, table: 1 (rem 10); end 10 > 1: work until 1, rem1 = 9
        push 2; (-2,1,2) < (-1,0,1): PAUSE 1
now 1   pop 2 (rem 10); end 11 > 2: work until 2, rem2 = 9
        push 3; (-3,2,3) < (-2,1,2): PAUSE 2
now 2   pop 3 (rem 10); end 12, no phone left: FINISHES at 12, wait 0
now 12  pop 2 (rem 9): FINISHES at 21, wait 21 - 1 - 10 = 10
now 21  pop 1 (rem 9): FINISHES at 30, wait 30 - 0 - 10 = 20
answer: 3 2 1, wait 30, pauses 2
```

After phone 3 is done, the heap holds phones 1 and 2 with their remaining minutes. Their keys decide: phone 2 is more urgent, so it resumes first, even though phone 1 has waited longer.

And day 1 of the second sample, `(5, 2, 1) (0, 1, 1)`, where the desk is idle:

```text
now 0   table empty, heap empty: jump to 0 (phone 2 arrives at 0); push 2; pop 2
        end 1 <= next arrival 5: phone 2 FINISHES at 1, wait 0
now 1   table empty, heap empty: jump to 5; push 1; pop 1
        end 7, no phone left: FINISHES at 7, wait 0
answer: 2 1, wait 0, pauses 0
```

The minutes from 1 to 5 cost nothing: one assignment `now = 5` skips them. The input listed phone 1 first, but phone 2 arrived first, which is why we sort before the loop.

**Remaining problem #1: the idle jump.** When the table is empty and the heap is empty, `now` must jump to the next arrival. Without the jump, the loop would try to pop from an empty heap. With `max(now, ...)`, the jump never goes backwards.

**Remaining problem #2: several arrivals in one minute.** Push **all** phones that arrive at minute `t` before testing for a pause, so the best of them is compared with the phone on the table. Pushing one at a time and testing after each one can give the same answer, but only if you are careful to count at most one pause per minute; pushing all first is simpler and safe.

**Remaining problem #3: overflow.** Finish minutes reach about `10^11`, and the total wait about `5 · 10^15`. Use 64-bit integers for times and totals.

### The key in each language

The order "higher urgency, then earlier arrival, then smaller number" has to be written once per language, and each language has its own trap.

- **Python**: `heapq` is a min-heap of tuples, so the key `(-urg, arrive, j)` works directly: the minus turns "higher urgency first" into "smaller first", and tuples compare field by field.
- **C++**: a `tuple<long long, long long, int>` with `greater<>` gives the same min-heap. Comparing two keys with `<` compares all three fields.
- **Java**: a `PriorityQueue<Integer>` of phone numbers with a comparator that calls `Long.compare` on the urgency (reversed), then on the arrival, then `Integer.compare` on the number. A subtracting comparator is not needed and not safe.
- **C and JavaScript**: a hand-written heap with one `before(a, b)` function that answers "does phone `a` come before phone `b`?". The same function is used for the pause test, so the heap and the test can never disagree.

Using **one** definition of the order for both the heap and the pause test is the important part. If they were written twice, a small difference, such as forgetting the number in one of them, would make the code pause for a phone the heap does not think is better.

## Writing The Solution

If the examples and the pseudocode are done, this part is easy. Some sanity checks before we write:

- Are phones **sorted by (arrival, number)** before the loop? Yes.
- Is the heap keyed by the **full** key `(−urgency, arrival, number)`? Yes; in C++ a `tuple`, in Python a tuple, in Java a comparator with `Long.compare` and `Integer.compare`.
- Does a finish win a tie with an arrival (**`end ≤ next arrival`**)? Yes.
- Do we push **all** arrivals of a minute before the pause test? Yes.
- Does a paused phone go back with its **remaining** minutes, and is `rem` updated before it is pushed? Yes.
- Is the idle jump there for an empty table and an empty heap? Yes.
- Are times and the total wait **64-bit**? Yes.
- C and JavaScript carry a small hand-written heap of phone numbers with a "before" function.

[[code-tabs]]

> **Note:** A good habit for simulations: before coding, list every kind of event and, for each pair of events that can happen in the same minute, write which one goes first. Here the list is short (arrival, finish), and the one rule (finish first) decides a whole group of tests. Writing such rules down, instead of keeping them in your head, is one of the cheapest ways to avoid bugs.

> **Note:** See how short the loop is. The real work was seeing that only events matter, and writing down the exact rule for ties between a finish and an arrival before writing any code.

## Testing / Reflection

Let's watch the code on the first sample. Each step is an event: a finish, or an arrival that pauses the phone on the table.

[[visual:repair-desk-dry-run]]

### What is the time complexity?

Sorting costs `O(n log n)`. Each arrival pushes one phone. Each pause pushes one phone back, and there are at most `n − 1` pauses, because a pause needs an arrival. Each finish pops nothing extra beyond the pop that put the phone on the table. So there are at most about `3n` heap operations, each `O(log n)`. The time complexity is `O(n log n)` per day, a few million steps for the largest file.

### Counting the events

It is worth counting the rounds of the loop exactly, because a loop with "maybe" steps can hide a slow case. Each round ends in one of two ways: a finish, or an arrival minute (with or without a pause). There are exactly `n` finishes. There are at most `n` different arrival minutes. So the loop runs at most `2n` rounds. Inside a round, the work is one comparison and a few heap operations, plus the pushes of the phones that arrive, and over the whole day every phone is pushed at most once on arrival and at most once per pause. No round can loop without progress, because each round either finishes a phone or moves `now` forward to a new arrival.

### What is the space complexity?

The heap, the order and the remaining minutes take `O(n)`, and so does the output.

### Checking the answer by hand

Two quick checks catch many bugs in a scheduler without running a second program.

- **The last finish minute.** The technician never sits idle while a phone waits, so the last finish equals the total work plus the idle minutes. In the first sample the total work is `5 + 2 + 1 + 4 + 1 = 13`, there is no idle minute, and the last finish is 13. In the chain example the total work is 30, and the last finish is 30. If your simulation gives a later last finish with no idle time, it is losing minutes somewhere, for example by not keeping the work done before a pause.
- **The total wait.** Add up "finish − arrival" over all phones and subtract the total work. In the first sample: `(4 − 2) + (8 − 3) + (9 − 3) + (12 − 0) + (13 − 12) = 26`, and `26 − 13 = 13`, the expected total.

These checks do not prove the order is right, but they quickly show a lost minute or a phone that was finished twice.

### Interesting observations

- **Events, not minutes.** A simulation over time only needs the moments when something can change. Here those are arrivals and finishes, at most `2n` of them. The time between them is skipped in one subtraction. The same idea runs traffic simulations, bank queues and operating system schedulers: keep a clock, jump to the next event, and handle what happens there.
- **Pauses are bounded by arrivals.** Every pause happens at an arrival minute, and each arrival minute causes at most one pause. So there are fewer pauses than phones, and the extra heap work for pauses never exceeds the work for arrivals.
- **A paused job keeps its key.** Its priority, arrival and number never change; only its remaining work does. So pushing it back into the heap puts it exactly where it belongs, and no other part of the heap needs fixing.
- **Only arrivals can cause a pause.** With a fixed order, the job on the table can only lose its place when something new comes in. That turns "watch the order all the time" into "check once per arrival minute".
- **Ties between events are part of the problem.** A finish and an arrival in the same minute must be handled in the statement's order. One `≤` versus `<` choice decides several of our test outputs.
- **Sorting once is still needed.** The heap orders the waiting phones; the sorted arrival list tells us when the next phone comes. Two orders, two tools.
- **The heap holds the waiting line, the array holds the work.** Splitting what never changes (the key) from what changes (the remaining minutes) is what lets one heap serve the whole day. When both change, you need lazy deletion or a different structure.
- **Idle time costs nothing.** The jump `now = max(now, next arrival)` skips any gap in one step, however long. A minute-by-minute loop pays for every idle minute.
- Compare this with the lesson's print shop: the same heap, the same idle jump, the same "pop the best when the printer is free". The one new idea is the extra event "an arrival may interrupt".

### Common mistakes

- **No pauses at all.** That is the non-preemptive scheduler. Our chain tests catch it.
- **Pausing on equal urgency.** The full key decides; the earlier phone keeps the table.
- **`<` instead of `≤` at a finish.** An arrival at the finish minute must not pause a phone with 0 minutes left.
- **Forgetting to update `rem` before pushing a paused phone.** It would come back with its full work and finish too late.
- **Forgetting the minus sign in Python.** Without `-urg`, `heapq` would pop the **least** urgent phone first; every pause test would be backwards too.
- **Forgetting the idle jump.** The loop then pops from an empty heap.
- **Testing for a pause after each single arrival instead of after the whole minute's arrivals.** It can count two pauses in one minute.
- **Not sorting the arrivals.** Phones come in input order, not time order; the pointer `nxt` only works on a sorted list. Our `burst` and `ties` tests are shuffled.
- **Losing the phone number in the key.** Without it, two phones with equal urgency and equal arrival have equal keys, and different heaps may pop them in different orders. The statement fixes the order; the key must too.
- **`int` for the total wait.** Our `long` tests make it pass `2147483647` many times over.
- **Scanning the waiting list for the best phone.** Correct, but `O(n^2)`; our burst tests make it run out of time. With 60000 phones arriving within about 2000 minutes, the waiting line holds tens of thousands of phones for most of the day, and each choice scans all of them.

### How the tests were built

Small random days were checked against the minute-by-minute brute force. Special shapes target each mistake: `climb` (every new phone more urgent than the last, so pauses chain), `ties` (two urgency values and three arrival minutes, so the full key matters), `edge` (every phone arrives exactly when the previous one would end, half of them more urgent), `idle` (gaps where the desk is empty), `burst` (tens of thousands of phones in a short window: the anti test for scanning) and `long` (long repairs from minute 0: the anti test for 32-bit totals).

### Edge cases our tests check

One phone, two equal phones in the same minute, a pause in the first minute, the latest arrival and the longest repair, three longest repairs in a line, a pause one minute before the end of the longest repair, an urgent arrival at the very finish minute, an equally urgent later arrival, three arrivals in one minute, a phone paused twice, equal phones decided by number, a paused phone resuming before a newer one, idle gaps, arrivals out of input order, and a finish order that is the reverse of the numbers.

### Interview follow-ups

- "Print each phone's finish minute." Store it in an array when the phone finishes. The finish minutes also give each phone's waiting time directly.
- "Pausing costs one extra minute of setup when a phone comes back." Add 1 to `rem` when a phone is paused; the loop is unchanged.
- "How long was the desk idle in total?" Counting from minute 0, that is the last finish minute minus the total work, because the technician is never idle while a phone waits; or add up the jumps `next arrival − now` inside the loop.
- "There are two technicians." Then two phones can be on tables; the event loop needs both tables' end minutes, and a pause takes the worse of the two running phones. The heap of waiting phones stays the same.
- "Shortest remaining time first instead of urgency." The key becomes the remaining minutes, which **do** change for the running phone, but only for it: since the waiting phones' remaining times do not change, the same loop works with key `(rem, arrival, number)` computed when a phone is pushed.
- "Report the longest any single phone waited." Keep a maximum of `now − arrive − need` next to the total.
- "Phones can be cancelled while they wait." Mark the phone as cancelled; when it reaches the top of the heap, skip it. That is the lesson's lazy deletion, and it fits this loop without other changes.
- "A phone that has waited more than an hour gets one level more urgent." Now keys change while phones wait, so the heap's order goes stale. One answer is to add an event for every such promotion and push the phone again with its new key, skipping the old entry lazily; another is to change the problem to fixed keys if the interviewer allows. Explaining why the simple loop no longer works is the main point.
- "Round robin: every phone gets at most `q` minutes, then goes to the back." That is a queue, not a heap, and it is a different problem in this course.

**Reflection links a new idea to an old one: the lesson's event loop with a heap ran each job to the end; add one more event, "an arrival may interrupt", push the interrupted job back with its remaining minutes, and the same loop becomes a preemptive scheduler.**
