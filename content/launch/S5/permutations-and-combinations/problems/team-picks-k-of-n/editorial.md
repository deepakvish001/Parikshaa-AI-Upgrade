## Problem

**From players `1` to `n`, print every team of exactly `k` players, each team with its numbers in increasing order, and the teams in dictionary order. Then print how many teams there are.**

```text
Input        Output
3 2          1 2
             1 3
             2 3
             3
```

Player 1 can go with player 2 or with player 3. Then player 2 can go with player 3. A team that starts with 3 would need a second player after 3, and there is none. So there are 3 teams.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, the first question for any "choose" problem is: "does the order inside a group matter?" If it does, you are listing orders (permutations). If it does not, you are listing groups (combinations), and `1 3` and `3 1` are the same answer. Here it does not.

Let's break the statement into its **key parts**:

- The players are the numbers **`1` to `n`**.
- A **team** has **exactly `k`** different players, and it is a **group**: the order inside does not matter.
- Each team is written **once**, with its numbers in **increasing order**. That is its one standard form.
- The teams come in **dictionary order**: compare the first numbers, then the second numbers, and so on.
- After the teams, print their **count**. It is the binomial number `C(n, k)`, but we will count the leaves of our recursion.
- `pickTeams` must be **recursive**, it must use a **start index** so that the next pick is always bigger than the last one, and it must not try a player that leaves **too few players after it**.

Before any logic, let's write the shape of the function we will fill in:

```cpp
int pickTeams(int n, int k, int start, vector<int>& cur, string& lines) {
    // base case: cur has k players: write one line, return 1
    // for p from start while enough players are left after p:
    //     push p, recurse with start = p + 1, pop p
    // return the number of teams found below this call
}
```

We don't know every line yet. But we know what goes in (the players picked so far, and the smallest number the next pick may have) and what comes out (lines added, and a count).

### Questions about the input

- Can `k` be 1? **Yes.** Then every player alone is a team: `n` lines.
- Can `k` equal `n`? **Yes.** Then there is exactly one team: everyone.
- Can `k` be 0 or more than `n`? **No.** `1 ≤ k ≤ n`.
- How big is `n`? **At most 17.**
- Why 17 and not more? **The output.** `C(17, 9) = 24310` teams of 9 numbers is about 528 KB. `C(18, 9) = 48620` teams would be more than 1 MB.

### Questions about the output

- How many lines? **`C(n, k) + 1`**: one per team and one for the count.
- Is the order inside a line free? **No.** Increasing.
- Is the order of the lines free? **No.** Dictionary order.
- Can the count overflow an `int`? **No.** It is at most 24310. But a formula that computes it from factorials can overflow, as we will see.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
n = 3, k = 3
1 2 3
1
```

**Why this example?** It is the case `k = n`. There is only one team, and a good search should find it without trying anything else. It is the example that shows why the prune matters.

```text
n = 3, k = 2
1 2
1 3
2 3
3
```

**Why this example?** It is the first sample. It shows the **start index**: after a team starts with 2, only 3 can come next, because 1 was already used as a first player. It also shows a first player that is never tried: 3.

```text
n = 5, k = 3
1 2 3        block "starts with 1": 6 teams
1 2 4
1 2 5
1 3 4
1 3 5
1 4 5
2 3 4        block "starts with 2": 3 teams
2 3 5
2 4 5
3 4 5        block "starts with 3": 1 team
10
```

**Why this example?** It is the second sample. The output is in blocks by the first player. The block for first player 1 is every team of 2 from the players `2` to `5`, each with 1 in front. That is the same problem again, smaller.

We will use the first sample for the hand run and the dry run: it has every kind of step and stays small enough to keep in your head.

Some observations:

- A team written in increasing order is **one** list, so listing increasing lists lists every team exactly once.
- In an increasing list, the next number is **bigger than the last one**. So the only thing the next pick needs to know is where to start: `start = last + 1`.
- The block for first player `p` is every team of `k − 1` from `p + 1` to `n`. So `C(5, 3) = C(4, 2) + C(3, 2) + C(2, 2) = 6 + 3 + 1 = 10`.
- If `p` is picked and `need` places are still empty (counting `p`'s place), the players after `p` must fill `need − 1` places. There are `n − p` of them, so we need `n − p ≥ need − 1`, that is `p ≤ n − need + 1`.

### Brute force

Python has a library function for exactly this. `itertools.combinations(range(1, n + 1), k)` gives every group of `k` numbers, each in increasing order, in dictionary order.

Let's run it by hand on the first sample:

```text
combinations([1, 2, 3], 2)
  (1, 2)
  (1, 3)
  (2, 3)
count = 3
```

```python
out = [" ".join(map(str, c)) for c in combinations(range(1, n + 1), k)]
out.append(str(len(out)))
```

This is our `brute.py`. Another brute idea comes from the last chapter: list all `2^n` subsets with pick or skip and keep those of size `k`. That works too, but it walks all `2^17 = 131072` subsets even when `k = 1`. Both ideas hide the recursion, and the next problems need it, so let's build it.

### Optimal

Let's use the **leap of faith**. We make one promise:

> `pickTeams(start, cur)` prints, in dictionary order, every team that begins with the players in `cur` and fills the rest from players `start` to `n`, and returns how many it printed.

With that promise the function is short:

- **Base case:** `cur` has `k` players. The team is full: write it as a line and return `1`.
- **Recursive case:** let `need = k − len(cur)`, the empty places. For every `p` from `start` up to `n − need + 1`: push `p`, call `pickTeams(p + 1, cur)`, add its count to `ways`, and pop `p`. Return `ways`.

```python
def pick_teams(n, k, start, cur, lines):
    if len(cur) == k:
        lines.append(" ".join(map(str, cur)))
        return 1
    need = k - len(cur)
    ways = 0
    for p in range(start, n - need + 2):
        cur.append(p)
        ways += pick_teams(n, k, p + 1, cur, lines)
        cur.pop()
    return ways
```

The `range` ends at `n − need + 2` because Python's `range` stops one before its end, so the last `p` is `n − need + 1`.

Why is every team printed exactly once? Every team has one increasing form `a1 < a2 < ... < ak`. The search makes exactly the choices `a1`, then `a2` from `a1 + 1`, and so on, so it reaches that form once. It can never build a list that is not increasing, because each pick starts after the last one. So no team appears in a second order.

Why is the order right? The loop tries `p` in increasing order, and by the promise the call for `p` prints all teams that continue with `p` before the loop moves on. So the lines come in blocks by the number at this place, smaller first: that is dictionary order.

Why is the prune safe? If `p > n − need + 1`, fewer than `need − 1` players come after `p`, so no team can be finished from there. Cutting those calls loses nothing. And it is exact: at `p = n − need + 1` the players after `p` are exactly enough, so that `p` must be tried.

Why may we trust the smaller calls? Each call has one empty place fewer than its caller. After `k` levels we reach the base case, which is surely right. That is induction on `need`.

#### Checking the promise on the second sample

Let's test the promise on `n = 5, k = 3` without following any call to the bottom. The top call tries `p = 1, 2, 3`. The call `f(2, [1])` is promised every team of 2 from players 2 to 5, each after 1: that is `1 2 3`, `1 2 4`, `1 2 5`, `1 3 4`, `1 3 5`, `1 4 5`, six lines. The call `f(3, [2])` is promised every team of 2 from players 3 to 5 after 2: three lines. The call `f(4, [3])` is promised the one team `3 4 5`. The top call prints the three blocks one after the other and returns 6 + 3 + 1 = 10. That is exactly the expected output, and we only had to trust each child once.

#### The recursion tree for the second sample

Each node shows `cur`. A node at depth `d` tries `p` from its start up to `n − need + 1`.

```text
                                  []  (p from 1 to 3)
              1 /                     2 |                   \ 3
            [1]  (p 2..4)              [2]  (p 3..4)          [3]  (p 4..4)
        2 /     3 |    \ 4          3 /      \ 4                | 4
    [1 2]      [1 3]   [1 4]     [2 3]      [2 4]            [3 4]
   3 / 4 | \5  4 / \5    | 5    4 / \ 5       | 5              | 5
 123 124 125  134 135   145    234 235      245              345
```

The 10 leaves, read **left to right**, are the 10 lines of the output. Notice the prune at work. The root never tries 4 or 5: a team starting with 4 would need two players after it. Node `[1 4]` tries only 5. With the prune, every call leads to at least one team; there are no dead ends.

#### The stack frames, step by step

Here is the first sample, `n = 3, k = 2`, as the call stack sees it.

```text
f(start=1, cur=[])          need = 2, p goes 1..2; p = 1: push, cur=[1]
  f(start=2, cur=[1])         need = 1, p goes 2..3; p = 2: push, cur=[1, 2]
    f(start=3, cur=[1, 2])      leaf: write "1 2", returns 1
  f(cur=[1])                  ways = 1; pop; p = 3: push, cur=[1, 3]
    f(start=4, cur=[1, 3])      leaf: write "1 3", returns 1
  f(cur=[1])                  ways = 2; pop; loop ends, returns 2
f(cur=[])                   ways = 2; pop; p = 2: push, cur=[2]
  f(start=3, cur=[2])         need = 1, p goes 3..3; p = 3: push, cur=[2, 3]
    f(start=4, cur=[2, 3])      leaf: write "2 3", returns 1
  f(cur=[2])                  ways = 1; pop; returns 1
f(cur=[])                   ways = 3; pop; loop ends (3 would leave no one), returns 3
```

The last line prints `3`. The stack is at most `k + 1 = 3` frames deep. Every push has one pop in the same frame, so `cur` is empty again at the end.

> **Note:** `start` is passed **by value**, so each call has its own. `cur` is **shared**, so we pop by hand. In the Java and C references `cur` is a fixed array with a `size`: the next pick at the same place simply overwrites `cur[size]`, so no pop is needed.

#### A wrong turn worth seeing

The first mistake is to copy the seating-order code from the last problem: loop `p` from 1 every time and skip the players already in `cur`. That lists **orders**. For the first sample it prints `1 2`, `1 3`, `2 1`, `2 3`, `3 1`, `3 2` and the count 6, each team `2! = 2` times. For `n = 17, k = 9` it would try to print 17 × 16 × ... × 9, almost 9 billion lines, and never finish. **Lesson: for groups, the start index is the whole trick. "Only bigger than the last pick" makes each group appear once, in its increasing form.**

The second mistake is the prune bound. It is easy to write `p <= n - need` by feel. Check it on the first sample: at the top `need = 2`, so `p` only goes to 1; below, `need = 1`, so `p` only goes to 2. The output is `1 2` and the count 1. Teams `1 3` and `2 3` are lost, because they use a player at the very edge of the bound. **Lesson: test a bound on the edge. At `p = n − need + 1` exactly `need − 1` players are left after `p`, which is exactly enough, so that `p` belongs in the loop.**

The third mistake is about the count. "The count is just `C(n, k) = n! / (k! (n − k)!)`, let me compute it." In Java with `int`, 13! = 6227020800 is already more than `2^31 − 1 = 2147483647`. The factorial silently wraps around, and for `n = 13, k = 6` the program prints a wrong number under 1716 correct lines. Even `long` stops at 20!. **Lesson: the safest count is the one the recursion already has: the number of leaves. If you need the formula, compute it as a product that is divided at each step, or with Pascal's rule, never with full factorials.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is the base case "`cur` has `k` players"? Yes.
- Does the first call use `start = 1`? Yes: the players are numbered from 1.
- Does the next call get `p + 1`, not `start + 1`? Yes. With `start + 1`, after the top call picks 2, the next call would start at 2 again and build `2 2`.
- Is the last `p` equal to `n − need + 1`, with `need` counted before the push? Yes.
- Is there exactly one pop for each push (or an overwrite in Java and C)? Yes.
- Is the count taken from the leaves? Yes.
- Is the output built in one buffer and printed once? Yes: up to 24311 lines.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, `n = 3, k = 2`. The frames show each pick, each full team being written, and each call returning how many teams start with its picks.

[[visual:team-dry-run]]

### What is the time complexity?

With the prune, every call leads to at least one team, and every team is at the end of a path of `k + 1` calls. So there are at most `(k + 1) · C(n, k)` calls. A leaf writes `k` numbers. So the time is `O(C(n, k) · k)`, the size of the output. The time complexity cannot be better, because the output itself has `C(n, k)` lines of `k` numbers.

How much does the prune save? Without it the search builds every increasing list of length up to `k`, even the ones that cannot finish. For `n = 17, k = 17` that is `2^17 = 131072` calls to print a single line. With the prune it is 18 calls, one per level.

### What is the space complexity?

The stack holds at most `k + 1` frames, and `cur` holds at most `k` numbers, so the search uses `O(k)`. The collected output is `O(C(n, k) · k)`.

### Interesting observations

- `C(n, k) = C(n, n − k)`: choosing who plays is the same as choosing who sits out. The output sizes for `k = 8` and `k = 9` with `n = 17` are the same count, 24310.
- The blocks give Pascal's rule: teams with player 1 are `C(n − 1, k − 1)`, teams without are `C(n − 1, k)`.
- The first team is `1 2 ... k` and the last team is `n − k + 1 ... n`.
- The seating-order loop starts at 0 and checks `used`; this loop starts at `start` and needs no `used` array at all, because every player before `start` is already decided.

### Common mistakes

- No start index: orders instead of teams, `k!` times too many lines.
- Passing `start + 1` instead of `p + 1` to the next call: a player can be picked twice.
- The prune bound one too small: teams at the edge are lost.
- Computing the count with factorials in `int`: overflow from 13!.
- Printing each line with a slow print in a 24311-line output.

### Edge cases our tests check

`n = k = 1`; `k = 1`; `k = n` (one team); `k = n − 1`; `n = 12` (12! still fits in `int`) and `n = 13` (it does not); `n = 17` with `k = 1`, `k = 8`, `k = 9` (the longest output, about 528 KB) and `k = 17`; and random `n` and `k` up to 17.

### Interview follow-ups

- "Players have skill values; print only the teams whose skills differ by at most `D`." Sort the skills and prune when the newest pick is already too far from the first one. That is `k-teams-with-skill-window` in this chapter.
- "Only the count." Use Pascal's rule `C(n, k) = C(n − 1, k − 1) + C(n − 1, k)` or the product `C(n, k) = C(n, k − 1) × (n − k + 1) / k`, which stays exact at every step.
- "The `r`-th team directly." Count the teams that start with 1: `C(n − 1, k − 1)`. If `r` is bigger, skip them and try 2, and so on.
- "Choose from a list with repeated values, no repeated teams." Sort and skip `a[i] == a[i − 1]` when `i > start`.
- "The same coin may be picked again." Then the next call gets `p`, not `p + 1`. That is `coin-combos-reusable`.

**Reflection: the seating orders and the teams use the same recursion; what changes is only where the loop starts, and that one number (0 with a used array, or `p + 1`) decides whether we list orders or groups.**
