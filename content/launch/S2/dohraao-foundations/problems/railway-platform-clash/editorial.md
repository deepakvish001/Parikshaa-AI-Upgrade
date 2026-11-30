## Problem

**We get `n` trains, each with an arrival and a departure time `HH:MM` on one day. A train is at the station from its arrival minute up to, but not including, its departure minute. Print the largest number of trains at the station at the same minute.**

```text
Input          Output
3              2
10:00 10:30
10:15 11:00
10:30 10:45
```

From `10:15` to `10:29` the first two trains are both at the station. At `10:30` the first train has left and the third has arrived, so there are again two, never three.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later. This chapter asks for Polya's four steps on every problem: understand, plan, code, check. We start with step one.

> **Note:** This is a revision problem, so the statement does not name the tool. Two clues hide in it: "on the same day" and "minute". A day has only `24 · 60 = 1440` minutes. When the values we care about are that few, one box per value is a plan worth trying.

Let's break the statement into its **key parts**:

- There are `n` **trains**. Each has an **arrival** and a **departure**.
- Times are `HH:MM` on a 24-hour clock, all on **one day**.
- A train is at the station at minute `x` when **arrival ≤ x < departure**. The arrival minute counts; the departure minute does **not**. This is important.
- We want the **largest count** of trains at one minute, not the minute itself.
- The answer is at least 1, because every train is at the station for at least one minute.

We write the whole program ourselves, so let's write its shape first:

```cpp
int main() {
    // read n
    // for each train: read "HH:MM HH:MM", turn both into minutes of the day
    // find the minute with the most trains at the station
    // print that number
    return 0;
}
```

We do not know yet how to find that minute fast. Let's ask questions about the input first.

### Questions about the trains

- How many? **Up to `10^5`.**
- Can two trains have exactly the same times? **Yes**. Then they need two platforms.
- Can a train stay the whole day? **Yes**: `00:00 23:59` is allowed.
- Can a train stay only one minute? **Yes**: `09:05 09:06` is there only at `09:05`.

### Questions about the times

- Is the format always `HH:MM` with two digits each? **Yes**: `09:05`, never `9:5`.
- What is the range? **`00:00` to `23:59`.** As minutes after midnight that is `0` to `1439`.
- Is the departure always after the arrival? **Yes**, on the same day. No train crosses midnight.

> **Note:** "Does the last minute count?" is the question that decides this problem. Whenever a statement gives a range, check both ends: here the start is in and the end is out. Write it down as `a ≤ x < d` before writing any code.

### Questions about the output

- One number. It is between 1 and `n`.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

This is step two of Polya: the plan. Let's look at a few examples first.

```text
10:00 10:30, 10:15 11:00, 10:30 10:45   ->  2
```

**Why this example?** Train 1 leaves at `10:30` exactly when train 3 arrives. A solution that also counts the departure minute says 3 here. It tests the one rule that matters most.

```text
23:00 23:59, 00:00 23:59, 09:05 09:06, 14:40 18:00   ->  2
```

**Why this example?** It uses the first and the last minutes of the day, a stay of one minute, and times after `14:40`. Times like `23:59` are where a wrong conversion goes out of range.

```text
08:10 08:20, 08:10 08:20, 08:10 08:20   ->  3
```

**Why this example?** Three trains with the same times. The answer is `n`, the largest it can be.

We will use the first example for our hand run. It is small, and it has the "leaves as another arrives" case.

Some observations:

- A time `HH:MM` is the minute `HH · 60 + MM` of the day. `10:30` is `630`, not `1030`.
- There are only **1440** minutes. For each one we could count the trains present.
- The count of trains changes **only** at an arrival (it goes up by 1) or at a departure (it goes down by 1). Between those minutes it stays the same.
- The busiest minute is always some **arrival** minute: the count only goes up at arrivals.

### Brute force

The first idea that fits in our head: for every minute of the day, look at every train and count the ones present.

```python
best = 0
for m in range(1440):
    here = 0
    for a, d in trains:
        if a <= m < d:
            here += 1
    best = max(best, here)
```

It is correct and very easy to check. But it costs `1440 · n` checks, which for `n = 10^5` is `1.44·10^8`. That may pass in C++, but it is slow in Java and far too slow in Python.

The last observation gives another brute force: check only the arrival minutes. For each train, count the trains present at its arrival. That is `n · n` checks, `10^10` for `n = 10^5`, which is even worse.

Both ideas repeat work. When train 2 arrives at `10:15`, nothing changed for trains 1 and 3, yet the brute force looks at them again.

### Optimal

Let's use the third observation. Instead of counting the trains at each minute again, we write down only **how the count changes**:

- at the arrival minute `a`, the count goes **up by 1**;
- at the departure minute `d`, the count goes **down by 1**.

Keep an array `diff` with one box per minute, plus one spare box. For each train, `diff[a] += 1` and `diff[d] -= 1`. Then walk the minutes from `0` to `1439` with a running total `cur`: at minute `m` add `diff[m]` to `cur`. Now `cur` is exactly the number of trains at the station at minute `m`, and the biggest `cur` is the answer.

```python
diff = [0] * 1441
for a, d in trains:
    diff[a] += 1
    diff[d] -= 1
cur = 0
best = 0
for m in range(1440):
    cur += diff[m]
    best = max(best, cur)
```

Why is `cur` right? A train with times `a` and `d` adds 1 to `cur` when the walk reaches `a`, and takes it away again when the walk reaches `d`. So it is counted at the minutes `a, a + 1, ..., d - 1` and at no other minute. That is exactly the rule `a ≤ x < d`. The `-1` at `d` is what keeps the departure minute out.

This is a **count array** from the frequency chapter, indexed by the minute, together with a **running total**, the simplest traversal pattern of all. We call such an array a **difference array**: it stores the changes, and the running total turns the changes back into counts.

There is no sorting here. The index of the array **is** the time, so walking the boxes from left to right already visits the minutes in order.

Let's run it by hand on the first example, from the first train. The minutes are `10:00 = 600`, `10:30 = 630`, `10:15 = 615`, `11:00 = 660` and `10:45 = 645`.

- Train 1, `600` to `630`: `diff[600] = 1`, `diff[630] = -1`.
- Train 2, `615` to `660`: `diff[615] = 1`, `diff[660] = -1`.
- Train 3, `630` to `645`: `diff[630] = -1 + 1 = 0`, `diff[645] = -1`.

Now the walk. Every box before `600` is 0, so `cur` stays 0.

- Minute `600`: `cur = 0 + 1 = 1`. `best = 1`.
- Minute `615`: `cur = 1 + 1 = 2`. `best = 2`.
- Minute `630`: `diff[630] = 0`, so `cur` stays 2. One train left and one arrived at the same minute.
- Minute `645`: `cur = 2 - 1 = 1`.
- Minute `660`: `cur = 1 - 1 = 0`.

The answer is `best = 2`, the expected output. Look at minute `630` again: the `+1` and the `-1` met in one box and cancelled. That is the statement's rule in action.

> **Note:** When you have a fast idea, test it on the one example that breaks the obvious wrong version. Here that is "one leaves as another arrives". If the hand run gives 2, the boundary rule is right; if it gives 3, the `-1` is in the wrong box.

Let's recap what we found:

1. A day has only 1440 minutes, so one box per minute is cheap.
2. The count changes only at arrivals and departures.
3. `+1` at the arrival, `-1` at the departure, and a running total gives the count at every minute.
4. The `-1` at the departure minute itself keeps that minute out.

Now the wrong turns, because each one is a real mistake.

**Wrong turn 1: the departure minute counted as busy.** If we put the `-1` at `d + 1`, the train is counted at `d` too. On the first example, minute `630` then has trains 1, 2 and 3, and the answer becomes 3. **Lesson: read `<` or `≤` from the statement, and put the boundary in the matching box.**

**Wrong turn 2: `HH:MM` read as the number `HHMM`.** It is tempting to turn `10:30` into `1030` by dropping the colon. That keeps the order of the times, so on early times the answer may even be right. But `23:59` becomes `2359`, while our array has only 1440 minutes, so the index runs past its end: Java throws `ArrayIndexOutOfBoundsException`, and in C++ it is undefined behaviour. **Lesson: a clock time is hours times 60 plus minutes. Check the conversion on the largest value, `23:59 → 1439`.**

**Wrong turn 3: an array of exactly 1440 boxes.** The walk only reads boxes `0..1439`, but a train that departs at `23:59` writes `diff[1439]`, which is fine. So 1440 boxes would be enough here. We still keep one spare box: if the rule ever changes, say to "busy until the departure minute", the `-1` moves to `d + 1 = 1440` and the code stays safe.

**Wrong turn 4: the brute force in Python.** `1440 · n` checks feel small, but for `n = 10^5` Python needs far more than the time limit. And the "check only arrival minutes" version, `n · n`, is worse still.

## Writing The Solution

This is step three: code. If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is a time turned into `HH · 60 + MM`? Yes, in one small function `toMinutes`, used for both times.
- Does the `-1` go into `diff[d]`, not `diff[d + 1]`? Yes.
- Does the walk run over minutes `0..1439`? Yes.
- Do `cur` and `best` start at 0? Yes, and the answer is at least 1 anyway.
- Is the time read as one word and then cut into its parts? Yes: `substr(0, 2)` and `substr(3, 2)` in C++, `substring(0, 2)` and `substring(3, 5)` in Java, slices in Python. In C, `scanf("%d:%d", ...)` reads the two numbers around the colon directly.

The two parts of a time have two digits each, like `09`. Reading `"09"` with `stoi`, `Integer.parseInt` or `int()` gives 9, so a leading zero is no problem.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

This is step four: check. Let's watch the code on the first sample: first the three trains write their changes, then the walk turns the changes into counts.

[[visual:railway-platform-clash-dry-run]]

### What is the time complexity?

Each train does two writes, `O(n)`. The walk visits 1440 minutes, `O(1440)`. So the time complexity is `O(n + 1440)`, about `10^5` steps, compared with `1.44·10^8` for the minute-by-minute brute force.

### What is the space complexity?

`O(1440)` for the `diff` array. We do not even need to store the trains: each one is used once, when it is read.

### Interesting observations

- The **range of the values** chose the method. Because there are only 1440 possible times, an array indexed by time is small and already in time order. If the times were up to `10^9`, we could not make one box per time, and we would need sorting, which comes in the next stage.
- A difference array is a **log of changes**, and the running total is the **state** at each moment. The same pair appears whenever many ranges add to many positions.
- The answer is the same if we walk only the minutes where `diff[m] != 0`, because `cur` changes nowhere else. Our references do exactly that, which is why the dry run has so few steps.
- The busiest minute is always an arrival minute. That fact is true and useful in the proof, but using it directly gives the slow `n · n` method. A true observation is not always a fast plan.

> **Note:** A good mistake-diary entry names the rule, not only the bug. "I put `-1` at `d + 1`" is a bug; "for `a ≤ x < d` the change goes at `d`, for `a ≤ x ≤ d` it goes at `d + 1`" is a rule you can use in every future range problem.

### Common mistakes

- Counting the departure minute, with the `-1` at `d + 1`.
- Turning `HH:MM` into `HH · 100 + MM`, which leaves gaps and goes past 1439.
- Swapping arrival and departure when reading, which makes every count negative.
- Walking only to minute `1438` and missing a change at `1439`. Our tests have trains that arrive at `23:58`.
- Printing the minute instead of the number of trains.

### How can we test it ourselves?

Write the brute force that counts every minute directly, and compare it with the fast version on many small random timetables of 1 to 8 trains. Make some trains touch, with one arriving exactly when another leaves, because that is where the boundary bugs live. Add some times after `14:40` and some at `00:00` and `23:59`. If the two programs ever differ, print the timetable: it is usually small enough to check by hand.

### Edge cases our tests check

A single train, a stay of one minute, trains that touch at one minute, many identical trains, trains staying the whole day `00:00–23:59`, every time after `14:40`, a rush hour where everything overlaps, timetables where nothing overlaps, and the largest timetables our input size allows.

### Interview follow-ups

- "Which minute is the busiest?" Remember the first `m` where `cur` reaches its best; print it back as `HH:MM` with `m / 60` and `m % 60`.
- "Each platform needs 5 minutes of cleaning after a train leaves." The train blocks its platform until `d + 5`, so the `-1` goes at `d + 5`; make the array a little bigger.
- "Times are given in seconds." The day has 86400 seconds, still a small array.
- "The timetable covers a whole year, with times up to `10^9`." Too many boxes. Sort the arrival and departure events and sweep them in order, a method for the next stage.

**Reflection links a new idea to an old one: a count array from the frequency chapter, indexed by the minute, plus the running total from array traversal, answers the whole timetable in one walk, as long as we put the `-1` exactly where the statement's range ends.**
