## Problem

**Merge `k` sorted lists (total `N` numbers) into one sorted list, in rounds: each round merges lists 1 and 2, 3 and 4, and so on, and an odd last list waits, for free, at the end of the next round. A merge of `p` and `q` numbers costs `p + q` moves. Print the final list and the total moves.**

```text
Input          Output
5              1 2 3 4 4 5 6 7 8 9 10
2 3 9          29
3 1 4 4
1 7
3 2 8 10
2 5 6
```

Round 1 costs `5 + 4`, round 2 costs `9`, round 3 costs `11`: `29` moves.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Here two questions matter: "what exactly counts as a move?" and "what happens to a list without a partner?". The final list is easy to get right in many ways; the move count is only right if you follow the rounds exactly.

Let's break the statement into its **key parts**:

- We get `k` lists, each **already sorted** from light to heavy. Some may be **empty**.
- We merge them in **rounds of pairs**, in their current order: (1, 2), (3, 4), ...
- An **odd last list waits**: it goes unchanged to the **end** of the next round's lists, and costs **0**.
- A merge of `p` and `q` numbers costs **`p + q`**: every number written into the new list is one move.
- We print **two lines**: the final sorted list, then the total moves.

Before any logic, let's write the shape of the functions we will fill in:

```cpp
vector<int> mergeTwo(const vector<int>& a, const vector<int>& b) {
    // two pointers: the usual merge of two sorted lists
}

vector<int> mergeRounds(vector<vector<int>> lists, long long& moves) {
    // while more than one list: one round of pairs, the odd list waits at the end
    // add p + q to moves for every merge
}
```

We don't know every line yet. But we already see that the problem has two parts that can go wrong separately: the merge itself, and the bookkeeping of the rounds.

### Questions about the input

- How many lists? **Up to 1000.**
- How many numbers in all? **Up to `7 · 10^4`.**
- Can a list be empty? **Yes.** It takes part in the rounds like any other list.
- Can weights repeat? **Yes**, inside a list and across lists.
- Is every list sorted? **Yes**, from light to heavy. We never need to sort a single list.

### Questions about the method

- Is the pairing fixed? **Yes.** Lists 1 and 2, then 3 and 4, in the current order of that round. We may not pick "the two smallest lists".
- Where does the waiting list go? **To the end** of the next round's lists.
- Does `k = 1` need a round? **No.** Zero rounds, zero moves.
- Do the moves depend on the weights? **No, only on the sizes.** A merge of `p` and `q` numbers always writes `p + q`, whatever the values.

### Questions about the cost

- Does a comparison cost anything? **No.** Only writes count. A merge of 2 and 3 numbers may make 4 comparisons or fewer, but it always writes 5 numbers.
- Is the final list "written" once more at the end? **No.** The last merge already produced it; printing is not a move.
- Does merging with an empty list cost anything? **Yes, the size of the other list**, because all its numbers are written into the new list.
- Does a list that waits in several rounds pay anything? **No**, never, however many times it waits.

### Questions about the output

- How big can the moves get? Each round writes each number at most once, and there are at most 10 rounds for `k ≤ 1000`, so at most **`7 · 10^5`**. It fits in an `int`; a 64-bit counter does no harm.
- What is the smallest answer? **0**, when `k = 1`.

> **Note:** The observation "the moves depend only on the sizes" is worth a lot. It gives a second, independent way to compute the second line: simulate the rounds on the list sizes alone, with no merging at all. Our brute force does exactly that.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
k = 1: [4, 4, 9]          ->  4 4 9,   0 moves
```

**Why this example?** It is the smallest case. No partner, no round. A loop that "always does one round" would be wrong here.

```text
k = 2: [], [1, 2, 3, 4]   ->  1 2 3 4, 4 moves
```

**Why this example?** An empty list still pairs. The merge writes the 4 numbers of the other list, so it costs 4. The empty list does not "disappear" before the round.

```text
k = 3: [1, 5], [2, 6], [3, 7]
round 1: [1, 5] + [2, 6] -> [1, 2, 5, 6]   cost 4;  [3, 7] waits
round 2: [1, 2, 5, 6] + [3, 7]              cost 6
total = 10
```

**Why this example?** The smallest odd count. The third list waits once, for free, and then joins in round 2.

Let's pick the first sample as our main example. It has 5 lists, so the waiting rule shows up twice (in rounds 1 and 2), the sizes are different (2, 3, 1, 3, 2), and it is small enough to do by hand. Let's number the lists from 1 as the statement does, and write the sizes in brackets:

```text
start:    A=[3, 9](2)   B=[1, 4, 4](3)   C=[7](1)   D=[2, 8, 10](3)   E=[5, 6](2)
round 1:  A+B -> [1, 3, 4, 4, 9](5)      cost 5
          C+D -> [2, 7, 8, 10](4)        cost 4
          E waits                         cost 0
          lists now: AB(5)  CD(4)  E(2)            moves = 9
round 2:  AB+CD -> [1, 2, 3, 4, 4, 7, 8, 9, 10](9)  cost 9
          E waits                         cost 0
          lists now: ABCD(9)  E(2)                 moves = 18
round 3:  ABCD+E -> [1, 2, 3, 4, 4, 5, 6, 7, 8, 9, 10](11)   cost 11
          lists now: one list                     moves = 29
```

Some observations:

- **Each round writes every number at most once.** A number in a merged pair is written once; a number in the waiting list is not written at all.
- **The number of lists goes `5 → 3 → 2 → 1`.** Each round turns `m` lists into `⌈m / 2⌉`. So there are about `log2 k` rounds.
- **The list `E` waited twice and was written only once**, at the very end. Waiting is cheap for the waiting list.

### Brute force

The most natural first idea is to merge one by one: start with list 1, merge list 2 into it, then list 3, and so on.

```python
acc = lists[0]
moves = 0
for t in range(1, k):
    moves += len(acc) + len(lists[t])
    acc = merge_two(acc, lists[t])
```

The final list is correct. But let's count its moves on the sample, from index 0:

```text
acc = A(2)
+ B(3):  acc has 5, cost 5
+ C(1):  acc has 6, cost 6
+ D(3):  acc has 9, cost 9
+ E(2):  acc has 11, cost 11
total = 31
```

**But that is the wrong answer!** The statement asks for 29, the cost of the rounds. The one-by-one method is a different process, so it has a different cost. It is also slower: the growing result is written again in every step. If all lists have the same size `N / k`, step `t` writes about `t · N / k` numbers, and the total is about `N · k / 2`. For `k = 1000` and `N = 7 · 10^4` that is about `3.5 · 10^7` writes: in Python, several seconds.

**Lesson: when a problem defines a cost, the process is part of the answer. Two methods that give the same list can have very different costs, and only one of them is asked for.**

What would be better? Look at the boxes:

- **`O(N log k)`**: each number is written once per level of a halving process, and there are `log2 k` levels.
- **`O(N log N)`**: throw all numbers together and sort. Fast enough for the list, but it gives no move count, and it ignores that the lists are already sorted.
- **`O(N · k)`**: the one-by-one method, or "pick the smallest of the `k` fronts" each time.

The rounds are exactly the `O(N log k)` box, so let's write them carefully.

### Optimal

The rounds are **bottom-up merge sort over lists**. In bottom-up merge sort, the runs of width 1 are merged in pairs into runs of width 2, then 4, and so on, and a run without a partner waits for the next pass. Here the "runs" are the given lists, already sorted, so we start directly at the merging.

**Step 1: merge two sorted lists.** This is the merge from the lesson: two pointers, take the smaller front, and copy the rest when one list runs out.

```python
def merge_two(a, b):
    out = []
    i, j = 0, 0
    while i < len(a) and j < len(b):
        if a[i] <= b[j]:
            out.append(a[i]); i += 1
        else:
            out.append(b[j]); j += 1
    out += a[i:]
    out += b[j:]
    return out
```

It writes exactly `len(a) + len(b)` numbers, so the cost of one merge is simply the sum of the sizes. If `a` is empty, the loop does nothing and the whole of `b` is copied: still `len(b)` writes.

**Step 2: one round.** Walk over the lists in steps of 2. For each pair `(t, t + 1)`, merge it, add the cost, and put the result in the next round's list. If the count is odd, the last list has no partner: put it, unchanged, at the end of the next round, and add nothing.

```text
mergeRounds(lists):
    moves = 0
    while number of lists > 1:
        nxt = empty
        for t = 0, 2, 4, ... while t + 1 < number of lists:
            nxt.append(mergeTwo(lists[t], lists[t + 1]))
            moves += size(lists[t]) + size(lists[t + 1])
        if number of lists is odd:
            nxt.append(last list)          # waits, costs 0
        lists = nxt
    return lists[0], moves
```

Note the loop test `t + 1 < number of lists`. It stops before a lonely last list, exactly like the test `lo + width < n` in the bottom-up merge sort of the lesson.

Now, how fast is it? Let's prove the two facts we saw in the example.

**Fact 1: one round writes at most `N` numbers.** Every number belongs to exactly one list. If that list is merged, the number is written once; if it waits, it is not written. So a round costs at most `N`.

**Fact 2: there are `⌈log2 k⌉` rounds.** A round turns `m` lists into `⌈m / 2⌉` lists. Starting from `k ≤ 1000`: `1000 → 500 → 250 → 125 → 63 → 32 → 16 → 8 → 4 → 2 → 1`, which is 10 rounds. In general, after `r` rounds there are at most `⌈k / 2^r⌉` lists, so `r = ⌈log2 k⌉` rounds are enough.

Together: **the total work and the total moves are at most `N · ⌈log2 k⌉`**, at most `7 · 10^4 · 10 = 7 · 10^5`. Compare that with `3.5 · 10^7` for one by one.

> **Note:** This is the same counting as for merge sort: a level of the tree writes at most `n` items, and there are about `log2` levels. With `k = N` lists of one number each, our rounds **are** bottom-up merge sort, and the moves are exactly its total writes.

Let's check fact 1 on the sample: round 1 wrote 9 of the 11 numbers (E waited), round 2 wrote 9 (E waited again), round 3 wrote all 11. Each round wrote at most 11. Good. And the total, `9 + 9 + 11 = 29`, is the answer again, counted a second way.

Now the merge itself, by hand, for the first pair of round 1, `A = [3, 9]` and `B = [1, 4, 4]`:

```text
i=0 (3), j=0 (1):  1 < 3, take 1 from B     out = [1]
i=0 (3), j=1 (4):  3 <= 4, take 3 from A    out = [1, 3]
i=1 (9), j=1 (4):  4 < 9, take 4 from B     out = [1, 3, 4]
i=1 (9), j=2 (4):  4 < 9, take 4 from B     out = [1, 3, 4, 4]
B is empty: copy the rest of A              out = [1, 3, 4, 4, 9]
written: 5 = 2 + 3
```

**Why this example?** It shows that the cost does not depend on how the pointers move. Four steps had a comparison and the last one was a plain copy, but each of the five numbers was written exactly once.

Now the second sample, with an empty list: `[5]`, `[]`, `[1, 2]`, `[3]`.

```text
round 1:  [5] + []      -> [5]          cost 1
          [1, 2] + [3]  -> [1, 2, 3]    cost 3
          lists now: (1) (3), even, nobody waits      moves = 4
round 2:  [5] + [1, 2, 3] -> [1, 2, 3, 5]   cost 4    moves = 8
```

**Why this example?** The empty list is paired with `[5]` like any list, and the merge writes the one number of its partner. If we removed empty lists before starting, the lists would be `[5], [1, 2], [3]`, the pairs would change, and the cost would be `3 + 4 = 7` instead of 8. Empty lists are real lists in this process.

Since the cost depends only on the sizes, we can also run the rounds on sizes alone. Here is the edge test with seven lists of one number each:

```text
sizes:   1 1 1 1 1 1 1          (7 lists)
round 1: 2 2 2, 1 waits         cost 6     (4 lists)
round 2: 4, 3                   cost 7     (2 lists: the 1 joined the 2 at the end)
round 3: 7                      cost 7     (1 list)
total = 20
```

Look at round 2: the lists were `2, 2, 2, 1`, an even count, so the waiting list of round 1 found a partner at once. A list waits at most until the count of lists becomes even, and it always stays at the end, so it is always paired with the last merged list of the round before.

Let's recap what we have so far:

1. `mergeTwo` is the two-pointer merge; it writes `p + q` numbers.
2. One round merges pairs `(0, 1), (2, 3), ...` and sends an odd last list, unchanged and free, to the end of the next round.
3. Each round writes at most `N` numbers, and there are `⌈log2 k⌉` rounds: `O(N log k)`.

Now the wrong turns. The first one: forgetting the odd list.

```cpp
for (size_t t = 0; t + 1 < lists.size(); t += 2)
    nxt.push_back(mergeTwo(lists[t], lists[t + 1]));
lists = nxt;   // the last list of an odd round is gone
```

On the sample, `E = [5, 6]` disappears in round 1, and the final list has only 9 numbers. **Lesson: when you pair things up, always ask "and what if the count is odd?". The loop test `t + 1 < size` quietly skips the last item, so you must handle it right after the loop.**

The second wrong turn: the waiting list goes to the **front** of the next round. The final list is still correct, because everything is still merged in the end. But the pairs change. On the sample, round 2 starts with `E(2), AB(5), CD(4)`: it merges `E + AB` for 7, and `CD` waits; round 3 merges `CD + EAB` for 11. Total `9 + 7 + 11 = 27`, not 29. **Lesson: in a process with a defined cost, the order of the items is part of the definition. "At the end" is not a detail.**

The third wrong turn: charging for the wait. The learner thinks "the waiting list is copied into the next round, so its numbers are written". But the statement says a waiting list goes on **unchanged** and costs nothing; in code we only move a reference to it, without writing its numbers. On the sample this adds `2 + 2 = 4` for the two waits of `E`, and prints 33. **Lesson: count exactly what the statement defines as a move, not what your code happens to do.**

The fourth wrong turn is the one-by-one method from the brute force: the right list, the wrong cost, and too slow for `k = 1000`.

There is one more tempting version: a **recursive** divide and conquer over the lists. Merge the lists `0..mid` recursively, the lists `mid + 1..k − 1` recursively, then merge the two results. It is also `O(N log k)` and gives the same final list. But its pairs are different! For our sample, with `mid = 2`, it merges `A + B` (5), then that with `C` (6), then `D + E` (5), then the two halves (11): total `27`. **Why this example?** It shows that even two `O(N log k)` methods can disagree on the cost. Top-down splits at the middle; bottom-up pairs neighbours from the left. Our statement defines the bottom-up rounds, so that is what we write. There is no recursion at all, just a loop.

## Writing The Solution

If the examples and the pseudocode are done, this part is easy. Some sanity checks before we write:

- Does `mergeTwo` copy the rest of **both** lists after the loop? Yes, two tail loops.
- Does an empty list work in `mergeTwo`? Yes: the loop is skipped and the other list is copied.
- Is the cost added as `size(a) + size(b)`, once per merge? Yes.
- Is the round loop `t + 1 < size`, stepping by 2? Yes.
- After the loop, if the size is odd, is the last list appended at the **end**, with **no** cost? Yes.
- Does the outer loop stop when one list is left, so `k = 1` makes no round? Yes.
- Is the output two lines: the numbers separated by spaces, then the moves? Yes.

Reading the input needs one small care. Each list line starts with its size `m`, and an empty list is a line with only `0`. If you read all tokens into one stream, read `m` and then exactly `m` numbers; never split by lines and assume every line has at least one weight. In Python, reading all tokens at once with `sys.stdin.buffer.read().split()` and walking a position pointer is both simple and fast.

Printing also matters for speed: the output can have `7 · 10^4` numbers on one line. Build the line once (a `join` in Python and JavaScript, a `StringBuilder` in Java, a `string` in C++) and print it with one call.

[[code-tabs]]

Notice how little code the rounds need: one loop, one `if`. The care went into the definition of a move and the place of the waiting list.

> **Note:** In C there are no growable lists, so the reference keeps an array of pointers `lists` and an array of sizes `size`. Each merge allocates exactly `p + q` numbers, frees the two old lists, and writes the new pointer back into the front part of the same arrays. The waiting list's pointer is simply moved, never copied.

## Testing / Reflection

Let's watch the code on the first sample. Every merge shows the list it built and its cost; every wait shows the list that goes on for free.

[[visual:merge-rounds-dry-run]]

### What is the time complexity?

Each round writes at most `N` numbers, and the merges do one comparison or one copy per written number. There are `⌈log2 k⌉` rounds. So the time complexity is **`O(N log k)`**, at most about `7 · 10^5` steps here. One by one would be `O(N · k)`.

```text
k       rounds    worst moves (N = 7 * 10^4)    one by one (about N * k / 2)
2       1         70000                          70000
16      4         280000                         560000
1000    10        700000                         35000000
```

How good is `N log k`? Think of the moves one number makes. In each round, a number is either written once or waits. When all `k = 2^r` lists have the same size, no round ever has an odd count, so every number is written in every one of the `r` rounds. So for equal sizes and `k` a power of two, the moves are exactly `N · log2 k`, and our bound is reached. For other cases the waiting lists save a little, as `E` did in the sample: it was written once instead of three times.

### What is the space complexity?

`O(N)`: the lists of the current round and the lists being built for the next one. The old lists can be freed as soon as they are merged.

### Interesting observations

- The moves depend only on the sizes of the lists, never on the values. A program can compute the second line without merging anything.
- With `k = N` lists of one number each, the rounds are exactly bottom-up merge sort, and the moves are its total writes.
- A waiting list is written fewer times than the others. In a round with an odd count, the last list saves one write per number.
- The rounds never look at the values to decide what to pair. That is why the cost is known before any merging starts, and why a wrong pairing never shows in the final list, only in the count.
- The same final list can come out of many processes (rounds, one by one, top-down, a heap). Only the cost tells them apart.
- Every round at least halves the number of lists, no matter what the sizes are. That is why the round count depends only on `k`.

### Common mistakes

- Dropping the odd last list.
- Putting the waiting list at the front of the next round.
- Adding the size of the waiting list to the moves.
- Merging one by one into a growing result: different moves and `O(N · k)`.
- Counting comparisons instead of writes: a merge makes at most `p + q − 1` comparisons but always `p + q` writes.
- Doing one round even when `k = 1`, or skipping empty lists before pairing (which changes the pairs).
- Forgetting the tail copy in `mergeTwo`, so the last numbers of the longer list are lost.

A good **stress test** here compares two independent programs: the real rounds, and the brute force that sorts all numbers with the library and simulates the rounds on the sizes only. They share no code, so a bug in the pairing or in the merge shows up as a difference.

### Edge cases our tests check

`k = 1` (no round), two equal weights, empty lists next to full ones, only one non-empty list among several empty ones, odd counts in several rounds (`k = 3, 5, 7, 513, 997, 999`), all weights equal, lists already in global order, one big list next to many small ones, 1000 lists of one number each (bottom-up merge sort), and `k = 1000` lists with `7 · 10^4` numbers, where merging one by one in Python runs out of time.

### Interview follow-ups

- "What if you may choose which two lists to merge each time, to make the cost as small as possible?" Then always merge the two **smallest** lists. That is the same greedy as building a Huffman code, done with a min-heap of sizes, and it is a later chapter.
- "Can you merge all `k` lists at once?" Yes, keep the `k` fronts in a min-heap and take the smallest each time: `O(N log k)` too, and every number is written exactly once. Its "moves" would be just `N`.
- "Can you do it recursively?" Yes, split the lists in halves and merge the two results. Same complexity, but different pairs, so a different cost: 27 instead of 29 on our sample.
- "What if the lists are too big for memory?" Rounds of pairs are how big files are sorted on disk: each round reads and writes everything once, so the number of rounds is what you pay for, and merging more than two lists per round cuts the rounds.
- "Can several people do the merging at the same time?" Yes, and this is a real strength of rounds. The merges inside one round touch different lists, so Bhavna could give each pair to a different clerk. With enough clerks a round takes as long as its biggest merge, and there are only `⌈log2 k⌉` rounds. The one-by-one method cannot be shared at all: every step needs the result of the step before.
- "What if each list is not sorted?" Sort each list first (with merge sort, `O(m log m)` for a list of size `m`), then run the rounds. In total that is still `O(N log N)`.
- "Print only the moves, for `k` up to `10^6`?" Simulate on the sizes only. Each round is `O(number of lists)`, and the lists halve, so the whole thing is `O(k)`.

**Reflection links a new idea to an old one: the rounds are bottom-up merge sort, started at the level where the runs are the given lists; the merge of two sorted lists and the "an odd run waits for the next pass" rule are the same as in the lesson, and they bring the cost down from `N · k` to `N log k`.**
