## Problem

**Print every way to pay exactly `k` rupees with the given coin values, where each value can be used any number of times. Write each way with its coins in non-decreasing order, list the ways in dictionary order, and then print how many there are.**

```text
Input        Output
2 6          2 2 2
3 2          3 3
             2
```

Sorted, the coins are 2 and 3. Three 2s make 6. Two 3s make 6. Every other try either goes over 6 or gets stuck with 1 rupee left, which no coin can pay. So there are 2 ways.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask two questions for any "reach the target" problem: "Can I use the same item more than once?" and "Is `2 3` different from `3 2`?" Here the answers are "yes" and "no". The first one decides where the next call starts; the second one decides whether we list combinations or orders.

Let's break the statement into its **key parts**:

- There are **`m` coin values**, all different, given **in any order**.
- Each value can be used **any number of times**: there is no limit on the coins.
- A **combination** adds up to **exactly `k`**. Paying more is not allowed.
- **Order does not matter**: `2 3` and `3 2` are one combination, written once, in **non-decreasing** order.
- The combinations come in **dictionary order**.
- If there is **no** combination, the output is only the line `0`.
- `findCombos` must be **recursive**, it works on the **sorted** coins, the next call keeps the **same start position** (so a coin can repeat), and the loop **stops** at the first coin that is bigger than what is left.

Before any logic, let's write the shape of the function we will fill in:

```cpp
int findCombos(const vector<int>& coins, int start, int left, vector<int>& cur, string& lines) {
    // base case: left == 0: cur is one combination: write it, return 1
    // for i from start: if coins[i] > left, stop (the coins are sorted)
    //     push coins[i], recurse with start = i and left - coins[i], pop
    // return the number of combinations found below this call
}
```

We don't know every line yet. But we know what goes in (the coins given so far, what is still to pay, and the smallest coin we may use next) and what comes out (lines added, and a count).

### Questions about the input

- Are the coins sorted? **No.** We must sort them ourselves.
- Can two coins have the same value? **No.** All values are different.
- Can a coin be bigger than `k`? **Yes.** It is simply never used.
- Can there be no combination at all? **Yes.** For example coins `2 4` and `k = 9`.
- How big is `k`? **At most 60.** So a combination has at most 60 coins.
- How many combinations can there be? **At most 6000**, the statement promises it. That keeps the output under 750 KB.

### Questions about the output

- How many lines? **One per combination, and one for the count.**
- Is the order inside a line free? **No.** Non-decreasing.
- Is the order of the lines free? **No.** Dictionary order.
- What if there is none? **Only `0`.**

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
coins 2 4, k = 9
0
```

**Why this example?** It has no answer. Every coin is even, so every sum is even, and 9 is odd. A good search ends quickly and prints only the count. It also reminds us that "no combination" is a normal case, not an error.

```text
coins 3 2, k = 6    (sorted: 2 3)
2 2 2
3 3
2
```

**Why this example?** It is the first sample. It shows the **reuse**: `2 2 2` uses the same coin three times. It also shows a dead end: after `2 2` only 2 is left, and the 3 is too big. Because the coins are sorted, we know right there that every later coin is too big as well.

```text
coins 5 1 2, k = 5    (sorted: 1 2 5)
1 1 1 1 1        starts with 1
1 1 1 2
1 2 2
5                starts with 5
4
```

**Why this example?** It is the second sample. The input is not sorted, but the output is in dictionary order. The lines come in blocks by their first coin. The block "starts with 1" is every way to pay the remaining 4 with coins of **at least 1**; the block "starts with 5" is every way to pay 0 with coins of at least 5, which is just the empty rest.

We will use the first sample for the hand run and the dry run: it has every kind of step and stays small enough to keep in your head.

Some observations:

- Writing each combination in non-decreasing order gives it **one** form. So if we only build non-decreasing lists, each combination appears exactly once.
- In a non-decreasing list, the next coin is **at least the last coin**. On the sorted coins that means: the next coin's position is **at least the last coin's position**, the same position included. That is the start index, and it stays at `i`.
- Every coin is at least 1, so `left` goes down at every step. After at most `k` coins it reaches 0 or gets stuck. The recursion is at most `k + 1` calls deep.
- On sorted coins, once a coin is bigger than `left`, all later coins are too. So the loop can **break**, not just skip.

### Brute force

Try every non-decreasing list of coins, for every length `r`, and keep the ones whose sum is `k`. Python's `combinations_with_replacement(coins, r)` gives exactly the non-decreasing lists of length `r`. The longest useful length is `k` divided by the smallest coin. At the end, sort the found lists.

Let's run it by hand on the first sample, coins `2 3`, `k = 6`:

```text
r = 1:  (2) = 2     (3) = 3
r = 2:  (2, 2) = 4  (2, 3) = 5  (3, 3) = 6  keep
r = 3:  (2, 2, 2) = 6  keep   (2, 2, 3) = 7  (2, 3, 3) = 8  (3, 3, 3) = 9
found: (3, 3), (2, 2, 2)   sorted: (2, 2, 2), (3, 3)
count = 2
```

```python
found = []
for r in range(1, k // coins[0] + 1):
    for combo in combinations_with_replacement(coins, r):
        if sum(combo) == k:
            found.append(combo)
found.sort()
```

This is our `brute.py`. It is correct, but it builds a lot of lists only to throw them away: here 9 lists for 2 answers. With coins `1 2 3 4 7` and `k = 60`, `r` goes up to 60 and there are millions of lists. It also needs a sort at the end, because it finds the short answers first. We want a search that only goes where an answer is still possible and writes the answers already in order.

### Optimal

Let's use the **leap of faith**. We make one promise:

> `findCombos(start, left, cur)` prints, in dictionary order, every combination that begins with the coins in `cur` and pays the remaining `left` with coins from position `start` on, and returns how many it printed.

With that promise the function is short:

- **Base case:** `left == 0`. The bill is paid: write `cur` as a line and return `1`.
- **Recursive case:** for every `i` from `start`: let `c = coins[i]`. If `c > left`, **break**. Otherwise push `c`, call `findCombos(i, left − c, cur)`, add its count to `ways`, and pop `c`. Return `ways`.

```python
def find_combos(coins, start, left, cur, lines):
    if left == 0:
        lines.append(" ".join(map(str, cur)))
        return 1
    ways = 0
    for i in range(start, len(coins)):
        c = coins[i]
        if c > left:
            break
        cur.append(c)
        ways += find_combos(coins, i, left - c, cur, lines)
        cur.pop()
    return ways
```

Before the first call we **sort** the coins. That one line makes the output order right and the break safe.

Why is each combination printed once? The search only builds lists whose coin positions never go down, which on sorted coins means non-decreasing lists. Each combination has exactly one non-decreasing form, and the search reaches it by exactly one path.

Why is the order right? The loop tries coins from small to big, and by the promise the call for coin `c` prints everything that continues with `c` before the loop moves on. So the lines come in blocks by the coin at this place, smaller first. Inside a block the same rule holds one level down. That is dictionary order. Could a shorter answer be a prefix of a longer one and land in the wrong place? No: both add up to `k` and every coin is positive, so one can never be a prefix of the other.

Why is the break safe? The coins are sorted. If `coins[i] > left`, then every `coins[j]` with `j > i` is even bigger. None of them can be used now, so nothing is lost by stopping the loop.

Why may we trust the smaller calls? Every call has a smaller `left` than its caller, because `c ≥ 1`. When `left` reaches 0 we are in the base case, which is surely right. If `left` is still positive but every coin is too big, the loop does nothing and returns 0, which is also right: no way to pay. That is induction on `left`.

#### Three problems, three start rules

It helps to put this problem next to the two before it in this chapter.

```text
seating orders   loop from 0 every time, skip used ones     -> orders (permutations)
teams of k       loop from p + 1 (after the last pick)      -> groups, each item once
coin combos      loop from i (the last pick itself)         -> groups, items reusable
```

The code of the three functions is almost the same. Only the place where the loop starts changes, and that one choice decides what we list.

#### The recursion tree for the first sample

Each node shows `left` and `cur`. An edge is a coin given. A node marked `stop` is where the loop breaks because the next coin is too big.

```text
                        left 6, []
                   2 /             \ 3
           left 4, [2]             left 3, [3]
           2 /      \ 3                | 3
   left 2, [2 2]    left 1, [2 3]     left 0, [3 3]
      2 |  3: stop    2: stop           write "3 3"
   left 0, [2 2 2]
   write "2 2 2"
```

The leaves that reach `left 0`, read left to right, are the output lines. Node `left 1, [2 3]` starts at position 1 (the coin 3) because its last coin was a 3, so it cannot go back to the 2; and 3 is more than 1, so it stops at once. The tree has 7 calls and 2 answers.

#### The stack frames, step by step

```text
f(start=0, left=6, cur=[])       i = 0: give 2, cur=[2]
  f(start=0, left=4, cur=[2])      i = 0: give 2, cur=[2, 2]
    f(start=0, left=2, cur=[2, 2])   i = 0: give 2, cur=[2, 2, 2]
      f(start=0, left=0)               leaf: write "2 2 2", returns 1
    f(left=2)                        ways = 1; pop; i = 1: coin 3 > 2, break; returns 1
  f(left=4)                        ways = 1; pop; i = 1: give 3, cur=[2, 3]
    f(start=1, left=1, cur=[2, 3])   i = 1: coin 3 > 1, break; returns 0
  f(left=4)                        ways = 1; pop; loop ends, returns 1
f(left=6)                        ways = 1; pop; i = 1: give 3, cur=[3]
  f(start=1, left=3, cur=[3])      i = 1: give 3, cur=[3, 3]
    f(start=1, left=0)               leaf: write "3 3", returns 1
  f(left=3)                        ways = 1; pop; loop ends, returns 1
f(left=6)                        ways = 2; pop; loop ends, returns 2
```

The last line prints `2`. Every push has its pop in the same frame, so `cur` is empty at the end.

> **Note:** `left` is passed **by value**, so it repairs itself: the caller still has its own `left` after the call returns. Only `cur` is shared and needs the pop. In Java, pop with `cur.remove(cur.size() - 1)`, by index; `cur.remove(Integer.valueOf(c))` would remove the **first** coin with that value, which is a different place when a value repeats.

#### A wrong turn worth seeing

The first mistake is to copy the team-picking code exactly and call `findCombos(i + 1, ...)`. Then each coin value can be used only once. On the first sample nothing works: 2 then 3 makes 5, 3 alone makes 3, and the output is just `0`. On coins `1 2` with `k = 10` the answer is 6 ways, and this code finds none. **Lesson: "reusable" means the next call may pick the same coin again, so it starts at `i`, not `i + 1`.**

The second mistake is to start every call at position 0. The code still finds every way to pay, but each one in **every order**. On the second sample it prints `1 1 1 2`, `1 1 2 1`, `1 2 1 1`, `1 2 2`, `2 1 1 1`, `2 1 2`, `2 2 1` among others, 9 lines instead of 4. On coins `1 2` with `k = 60` it would try to print more than 2 trillion orders. **Lesson: to list groups, never let the next coin be smaller than the last one.**

The third mistake is to keep the break but forget the sort. The break says "this coin is too big, so all later coins are too big", which is only true on sorted coins. On coins `50 1 3` with `k = 4`, the loop sees 50 first, breaks, and prints `0`, although `1 1 1 1` and `1 3` exist. On the second sample the count happens to be right, but `5` is printed first, so the order is wrong. **Lesson: a break that relies on sorted input needs the sort. Either sort, or use `continue` instead of `break` and give up the speed.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Are the coins sorted before the first call? Yes.
- Is the base case `left == 0`, checked before the loop? Yes.
- Is the test `c > left` (strictly bigger), so a coin equal to `left` is still used? Yes.
- Does the next call get `i`, not `i + 1` and not `0`? Yes.
- Is it `break`, and is that safe because of the sort? Yes.
- Is there one pop for each push, by index in Java? Yes.
- Is the count printed even when it is 0? Yes, as the only line.
- In C, is the buffer large enough? 6000 lines of at most 120 characters fit in `6000 × 121` bytes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, coins `3 2` and `k = 6`. The frames show each coin being given, the two leaves where nothing is left, and the two places where the loop stops early.

[[visual:coin-dry-run]]

### What is the time complexity?

Each call is one non-decreasing list of coins with sum at most `k`, and each call runs its loop for at most `m` coins. The calls that reach `left = 0` are the answers; the others either lead to an answer or are short dead ends, cut by the break. For the largest output in our tests, coins `1 2 3 4 7` with `k = 60`, the search makes 76498 calls for 5416 answers, and a line has at most 60 coins. So the time is about the size of the output times a small factor, a few milliseconds. The time complexity has no neat formula, but it can never be below the size of the output, which we must write anyway. The brute force, by contrast, would build millions of lists for the same test.

### What is the space complexity?

The stack holds at most `k + 1` frames and `cur` holds at most `k` coins, so the search uses `O(k)`. The collected output is at most 6000 lines.

### Interesting observations

- The three start rules of this chapter (0 with a used array, `p + 1`, `i`) cover orders, groups without reuse, and groups with reuse.
- The count alone is the classic **coin change** count, which the next stage solves with a table instead of a search. Our validator uses that table to check the limit of 6000.
- The first line uses the smallest coin as many times as any combination can; the last line starts with the biggest coin that can begin a combination.
- A coin bigger than `k` is never used, and a coin equal to `k` is always one line on its own.

### Common mistakes

- Passing `i + 1`: no reuse, answers lost.
- Passing `0` every time: orders instead of combinations.
- `break` without sorting: real answers cut, and the wrong order.
- `c >= left` instead of `c > left`: the coin that pays the rest exactly is skipped.
- Forgetting the count line when there is no answer.
- In Java, removing by value instead of by index.

### Edge cases our tests check

A single coin of 1; no combination at all (all even coins and an odd bill, or every coin too big); a coin equal to the bill; unsorted coins; the biggest coin first in the input; coins in falling order; exactly one combination with two different coins; coin 1 next to big coins; `k = 60` with only coin 1 (the longest line); and coins `1 2 3 4 7` with `k = 60`, the longest output, 5416 lines.

### Interview follow-ups

- "Each coin can be used at most once, but some values repeat in the input." Pass `i + 1`, and to avoid repeated lines skip `coins[i]` when `i > start` and `coins[i] == coins[i − 1]`. That is `unique-order-totals` in this chapter.
- "Only count the ways, `k` up to `10^5`." The search is too slow; use the coin change table: `ways[s] += ways[s − c]` for each coin `c`.
- "The fewest coins to pay `k`." A different question with the same tree; the table version is a classic too.
- "Each coin value has a limited count." Keep a counter per value and stop reusing when it runs out.
- "Order does matter: `2 3` and `3 2` are different." Then starting at 0 is exactly right, and the count is the number of compositions.

**Reflection: the coin problem is the team problem with one number changed, `i` instead of `i + 1`; and the break works only because of a sort, which reminds us that every shortcut in a search rests on something we know about the input.**
