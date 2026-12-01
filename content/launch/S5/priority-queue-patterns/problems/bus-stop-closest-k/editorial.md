## Problem

**`n` students live at points `h[i]` on one road. The van stops at `T` and has `k` seats. Give the seats to the `k` students closest to `T`; on equal distance the smaller roll number wins. Print their roll numbers, closest first.**

```text
Input                 Output
6 3 10                3 6 2
4 13 10 7 16 12
```

The distances are `6 3 0 3 6 2`. Roll 3 is at the stop, roll 6 is 2 away, and rolls 2 and 4 are both 3 away. Only one seat is left for them, and roll 2 has the smaller number.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask about ties before you write anything. "Closest k" sounds simple, but the order of equal items decides both **who** is picked and **in which order** they are printed. A one-line question saves a wrong answer.

Let's break the statement into its **key parts**:

- Each student has a **distance** `|h[i] - T|` and a **roll number** `i`.
- We pick the **`k` smallest** students, where "smaller" means a smaller distance, and on a tie a smaller roll.
- So the real key is the **pair `(distance, roll)`**, compared first by distance, then by roll.
- We print the picked rolls **in that same order**: closest first, not in roll order.
- Points go from `-1500000000` to `1500000000`. A distance can reach `3000000000`, which is **more than `2^31 - 1`**.

Before any logic, let's write the shape of the function we will fill in:

```cpp
vector<int> closestK(const vector<long long>& h, long long T, int k);  // k rolls, closest first
```

We do not know the method yet, but we know what goes in and what comes out.

### Questions about the input

- Can a student live exactly at the stop? **Yes.** His distance is 0.
- Can several students live at the same point? **Yes.** They all have the same distance.
- Can two students be at the same distance on opposite sides of the stop? **Yes.** `T - 3` and `T + 3` are both 3 away.
- Can `k = n`? **Yes.** Then everyone gets a seat, but the order still matters.
- Is the input sorted by position? **No.** Houses come in roll order, in any places.

### Questions about the output

- How many numbers do we print? **Exactly `k`.**
- In which order? **By `(distance, roll)`**, the same order that picks them.
- Is there always an answer? **Yes.** `1 ≤ k ≤ n`.

### Questions about the numbers

- Does a distance fit in a 32-bit `int`? **No.** `1500000000 - (-1500000000) = 3000000000`.
- Does a single point fit in an `int`? **Yes.** `1500000000 < 2147483647`. Only the difference overflows, which is exactly why this bug hides so well.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
n = 6, k = 3, T = 10, h = 4 13 10 7 16 12   ->  3 6 2
```

**Why this example?** It is the first sample. It has a student at the stop, a tie between rolls 2 and 4 for the last seat, and a tie between rolls 1 and 5 far away. It is small enough to run by hand.

```text
n = 2, k = 1, T = 7, h = 4 10   ->  1
```

**Why this example?** Both students are 3 away, and only one seat exists. Roll 1 must keep the seat even though roll 2 arrives later with the same distance. This is the case where a careless `<=` goes wrong.

```text
n = 3, k = 2, T = 1500000000, h = -1500000000 1499999999 -1400000000   ->  2 3
```

**Why this example?** The distances are `3000000000`, `1` and `2900000000`. In a 32-bit `int`, both big distances wrap round to about `1.3 · 10^9`, and the order between them flips. Only 64-bit arithmetic prints `2 3`.

Some observations:

- The answer is the first `k` students in the order of the pair `(distance, roll)`.
- The roll numbers are all different, so no two pairs are equal. The order is strict and the answer is unique.
- We read students one by one. At any moment, only the best `k` seen so far can still end up in the answer: a student who is already beaten by `k` others can never come back.

### Brute force

The most direct idea: compute every pair, sort all of them, take the first `k`.

```python
order = sorted(range(1, n + 1), key=lambda r: (abs(h[r - 1] - T), r))
print(" ".join(map(str, order[:k])))
```

Let's run it on the first sample. The pairs are `(6,1) (3,2) (0,3) (3,4) (6,5) (2,6)`. Sorted: `(0,3) (2,6) (3,2) (3,4) (6,1) (6,5)`. The first three rolls are `3 6 2`. Correct.

This costs `O(n log n)`. With `n = 50000` that is fast, so here the brute force would even pass. But it does more work than needed: it puts all `50000` students in order when we only need the best `k`. When `k` is small and `n` is huge, or when the students arrive as a stream that never ends, sorting everything is not possible. The lesson's top-k idea fixes exactly this.

### Optimal

Keep a **max-heap of at most `k` pairs**. The top of a max-heap is the **worst** student we are keeping: the farthest, and on a tie the larger roll. That is the student who should leave first when somebody better arrives.

For each student, in roll order:

1. Push the pair `(distance, roll)`.
2. If the heap now holds `k + 1` pairs, pop the top. The worst one of the `k + 1` loses his seat.

At the end the heap holds exactly the `k` best pairs. A heap is not sorted, so we pop them one by one: they come out worst first, and we fill the answer from the back.

```python
def closest_k(h, T, k):
    heap = []
    for i in range(len(h)):
        roll = i + 1
        d = abs(h[i] - T)
        heapq.heappush(heap, (-d, -roll))
        if len(heap) > k:
            heapq.heappop(heap)
    kept = sorted((-nd, -nr) for nd, nr in heap)
    return [roll for d, roll in kept]
```

Python's `heapq` is a **min-heap**, so we store `(-d, -roll)`. The smallest stored pair is then the one with the largest distance, and on a tie the largest roll: the worst student, as we want. In C++, `priority_queue<pair<long long, int>>` is already a max-heap by the pair, so we store `(d, roll)` as it is.

Why is "push, then pop if too big" right? After step 2, the heap holds the best `k` of all students seen so far. When the next student comes, the best `k` of the bigger group are among the old `k` plus him, so it is enough to compare him with them. The pop throws away the worst of these `k + 1`, which is never in the best `k`.

Let's run it by hand on the first sample, from index 0. Here `k = 3` and `T = 10`:

```text
i  roll  h   d   heap after push (worst first)   pop?
0  1     4   6   (6,1)                           no
1  2     13  3   (6,1) (3,2)                     no
2  3     10  0   (6,1) (3,2) (0,3)               no
3  4     7   3   (6,1) (3,4) (3,2) (0,3)         yes: (6,1) leaves
4  5     16  6   (6,5) (3,4) (3,2) (0,3)         yes: (6,5) leaves
5  6     12  2   (3,4) (3,2) (2,6) (0,3)         yes: (3,4) leaves
```

The heap ends with `(3,2) (2,6) (0,3)`. Popping gives roll 2, then 6, then 3, worst first; filled from the back, the answer is `3 6 2`.

Look at the last row. Rolls 2 and 4 are both 3 away. The pair `(3,4)` is bigger than `(3,2)`, so roll 4 is on top and leaves. We wrote no special code for the tie: the pair order did it.

> **Note:** "Bigger is worse" is the whole trick of a top-k heap. To keep the `k` **smallest**, use a **max**-heap, because you must see the worst kept item quickly. To keep the `k` **largest**, use a **min**-heap. The lesson calls this the reversed heap.

### Wrong turns

A first wrong turn is a replace rule that compares only distances. A common way to write top-k is "if the heap is full and the new distance is `<=` the top's distance, pop the top and push the new one". On `2 1 7` with houses `4 10`, roll 1 is kept, roll 2 comes with the same distance 3, and `3 <= 3` lets him in. The code prints `2` instead of `1`. **Lesson: when ties have a rule, compare the whole key, here the pair `(distance, roll)`. Never compare half of it with `<=` and hope.**

A second wrong turn is an `int` distance in Java or C++. The points fit in an `int`, so the code looks safe. But on the second sample, `1500000000 - (-1500000000)` wraps to `-1294967296`, and its absolute value `1294967296` is smaller than the true distance `1500000000` of roll 3. The code seats roll 1, who lives at the far end of the road. **Lesson: check the range of every difference, not only of the inputs.**

A third wrong turn is printing in roll order. The heap gives the right set, and it is tempting to sort the rolls before printing. On the first sample this prints `2 3 6` instead of `3 6 2`. **Lesson: read the output order in the statement as carefully as the choice rule.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is the heap a **max**-heap by `(distance, roll)`? Yes: the top is the student to drop.
- Do we pop only when the size is `k + 1`? Yes, so the heap never holds more than `k + 1`.
- Is the distance a 64-bit number? Yes, `long long` or `long`.
- Is the answer filled from the back while popping? Yes, because pops come out worst first.
- Does the Java comparator use `Long.compare`, not `a[0] - b[0]`? Yes. A subtraction of two distances near `3 · 10^9` overflows even in a comparator.

A few notes on the languages:

- **C++**: `priority_queue<pair<long long, int>>` compares pairs by the first item, then the second. That is our key as it is. Use `llabs`, not `abs`, on a `long long`.
- **Java**: `PriorityQueue` is a min-heap, so the comparator reverses both comparisons: `Long.compare(b[0], a[0])`, then the rolls the same way.
- **Python**: `heapq` is a min-heap of tuples; store `(-d, -roll)` to turn it into a max-heap.
- **C**: there is no heap in the library, so we write `heap_push` and `heap_pop` over two arrays, with one `bigger` function that holds the whole comparison.
- **JavaScript**: the same hand-written heap over `[distance, roll]` arrays. Distances stay below `2^53`, so numbers are exact.

[[code-tabs]]

The heart of every version is the same three lines: compute the distance, push, pop if the heap has `k + 1`.

## Testing / Reflection

Let's watch the code on the first sample, step by step: each student joins the heap, and whenever there are four, the worst kept one loses his seat.

[[visual:van-seat-dry-run]]

### What is the time complexity?

Each of the `n` students is pushed once and popped at most once, and each push or pop costs `O(log k)`, because the heap never holds more than `k + 1` pairs. The final pops cost `O(k log k)`. So the time complexity is **O(n log k)**.

| method | time | extra space | works on a stream? |
|---|---|---|---|
| sort all pairs | `O(n log n)` | `O(n)` | no |
| size-k max-heap | `O(n log k)` | `O(k)` | yes |
| quickselect, then sort `k` | `O(n + k log k)` on average | `O(n)` | no |

With `n = 50000` and `k = 3`, the heap does about `50000 · 2 = 100000` cheap steps, while the sort does about `50000 · 16 = 800000` comparisons. Here both are fine. The difference grows with `n`, and on a stream the sort is not even possible.

### What is the space complexity?

The heap holds at most `k + 1` pairs, and the answer holds `k` rolls: **O(k)** extra space, apart from the input itself.

### Why the pair order is enough

Every roll number appears once, so no two pairs are equal. That means "the `k` smallest pairs" is one exact set, and "sorted by pair" is one exact order. Any correct method must print the same line, which is why the checker can compare the output exactly. If the statement had said "on a tie, any of them", the output would not be unique, and the problem would need a special checker. Unique answers are a design choice, and a tie rule is how a statement makes one.

### Interesting observations

- Roll numbers arrive in increasing order. So a new student always **loses** a tie against everybody already in the heap. That is why a strict `<` on distance alone would also be correct as a replace rule, while `<=` is wrong. Using the whole pair saves you from having to think about it.
- The heap does not care where the stop is. Only the distances matter, so a negative `T` needs no special code.
- If `k = n`, nothing is ever popped during the loop. The heap is then just a slow way of sorting, and the final pops give the full order.
- The same code finds the `k` farthest students if you flip it: keep the `k` largest distances in a **min**-heap.
- A student at the stop has distance 0. Nothing can beat him except another student at the stop with a smaller roll.

### How to test your own code

Before you submit, try these small cases by hand:

- `6 3 10` with `4 13 10 7 16 12`: must print `3 6 2`.
- `2 1 7` with `4 10`: must print `1`. A `<=` replace prints `2`.
- `5 3 0` with `-2 2 -1 1 0`: must print `5 3 4`. Pairs on both sides tie.
- `4 2 7` with `7 7 7 7`: must print `1 2`. Everyone ties.
- `3 2 1500000000` with `-1500000000 1499999999 -1400000000`: must print `2 3`. An `int` distance prints `2 1`.

Then compare with the brute force on a few hundred random tests with points from `-20` to `20`. Small points make many equal distances, and ties are where top-k code breaks.

### Common mistakes

- Pushing all students into a **min**-heap and popping `k` times. It works, but `n` pushes cost `O(n log n)` and the heap holds everyone; it misses the point of top-k.
- Replacing the top on `<=` with distances only.
- Keeping the distance in a 32-bit `int`.
- In Java, writing the comparator as `(a, b) -> (int)(b[0] - a[0])`. The cast of a difference near `3 · 10^9` to `int` flips its sign.
- Printing the heap's array directly. A heap array is not sorted; only its top is special.
- Sorting the final rolls by roll number.

### Edge cases our tests check

One student; a student at the stop; `k = 1` and `k = n`; everyone at the same point; pairs at equal distance on both sides of the stop; a later student who ties the kept one; a negative stop; distances of `3 · 10^9` that overflow an `int`; and large tests with `50000` students and many ties.

### Interview follow-ups

- "Students keep arriving all day. After each one, print the current `k` closest." Keep the same heap forever. The set is always the heap; printing it in order costs `O(k log k)` each time, so ask how often it must be printed.
- "Print the `k`-th closest student only." The top of the heap at the end is exactly that student. That is the lesson's k-th element idea.
- "Now the van can stop anywhere. Choose `T` to make the total distance of the `k` closest as small as possible." Sort the houses: the best `k` are always `k` neighbours in sorted order, and the best stop for them is their middle house. That is a sliding window over the sorted houses.
- "There are two stops, and each student goes to the nearer one." The distance becomes `min(|h - T1|, |h - T2|)`; the heap code does not change at all, only the key.
- "Can you do it in `O(n)` on average?" Yes, with quickselect on the pairs, then sort only the first `k`. Say that it needs all the data in memory, unlike the heap.

**Reflection: to keep the `k` best of many, hold them in a heap whose top is the worst one you keep. Compare whole keys, pair by pair, and give every difference 64 bits.**
