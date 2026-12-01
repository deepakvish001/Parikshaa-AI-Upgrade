## Problem

**`n ≤ 8` friends each give one gift and get one gift. Nobody gives to themselves or to their roommate. Print how many ways there are, and every way in dictionary order.**

```text
Input    Output
3        2
0 0 0    2 3 1
         3 1 2
```

Nobody has a roommate. If friend 1 gives to 2, friend 2 must give to 3 (giving to 1 would leave friend 3 with only themselves), and friend 3 gives to 1: `2 3 1`. If friend 1 gives to 3, then 2 gives to 1 and 3 gives to 2: `3 1 2`. So there are 2 ways.

## Understand The Problem

Let's not jump to code. This is a revision problem, so first let's read the limits and ask which tool they point to. `n ≤ 8` is tiny, and a way is an **arrangement**: each friend is used exactly once as a receiver. That is the signal for **permutations** with a `used` array. The two rules are checked **when we place** a receiver, so bad branches die early: that is **pruning**.

> **Note:** In an interview, ask your questions before you write code. Here three questions decide everything: "is the roommate relation always both ways?", "what do we print when there is no way?" and "what exactly is dictionary order here?"

Let's break the statement into its **key parts**:

- A way gives every friend **one receiver**, and every friend is a receiver **once**. So a way is a **permutation** of `1` to `n`.
- **`p_i != i`**: nobody gives to themselves.
- **`p_i != roommate(i)`**: nobody gives to their roommate. A friend who lives alone has roommate `0`, which matches nobody.
- We print the **count first**, then the ways in **dictionary order**.
- If there is no way, we print **only `0`**.

Before any logic, let's write the shape of the function we will fill in:

```cpp
void giveFrom(int i) {
    // all friends have chosen: record p[1..n]
    // for v = 1 to n:
    //     skip v if it is taken, or v == i, or v == roommate of i
    //     choose v for friend i, mark it taken
    //     giveFrom(i + 1)
    //     unmark v
}
```

We don't know every line yet. But we know the shape: **choose, explore, unchoose**, with the rules checked at the moment of choosing.

### Questions about the input

- How big is `n`? **At most 8.**
- Can `n` be 1? **Yes.** One friend must give to someone else, and there is nobody. The answer is `0`.
- Is the roommate relation both ways? **Yes.** If 3 names 5, then 5 names 3.
- Can a friend have no roommate? **Yes**, written as `0`.

### Questions about the output

- How many ways at most? With `n = 8` and no roommates, **14833**. Each way is 15 characters plus a newline, so the output is about 240 KB.
- Which order? **Dictionary order** of the lists `p_1 … p_n`.
- What if there is no way? **Print `0`** and nothing else.

> **Note:** The output size decides the limit. `n = 9` would have 133496 ways, more than 2 MB of output. That is why `n` stops at 8. When a problem asks you to print every answer, always check how many answers there can be.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
n = 3, no roommates   ->  2 ways: 2 3 1, 3 1 2
```

**Why this example?** It is the first sample. Watch the dead end: if friend 1 gives to 2 and friend 2 gives to 1, then friend 3 is left with only friend 3, which is not allowed. The search has to back up.

```text
n = 4, roommates 1-2   ->  4 ways: 3 4 1 2, 3 4 2 1, 4 3 1 2, 4 3 2 1
```

**Why this example?** It is the second sample, and it shows the roommate rule doing real work. Without it, 4 friends would have 9 ways. With it, friends 1 and 2 must both give to `{3, 4}`.

```text
n = 2, roommates 1-2   ->  0
```

**Why this example?** Friend 1 cannot give to 1 (self) or to 2 (roommate). Nobody is left. The answer is `0` and nothing else is printed. It also shows the search ending without ever reaching the base case.

Some observations:

- A way is built **friend by friend**: first choose `p_1`, then `p_2`, and so on. Each choice is a level of the recursion tree.
- If we try receivers in **increasing order** at every level, the ways come out in **dictionary order** by themselves. The first level decides `p_1`, so all ways with smaller `p_1` come first, and inside them the second level does the same.
- A receiver that is **already taken** cannot be used again. A `used` array answers that in `O(1)`.
- The two rules depend only on `i` and `v`. So they can be checked **before** going deeper, which cuts whole subtrees.

### Brute force

The most direct idea: make every permutation of `1` to `n`, and keep the ones that follow both rules.

```python
from itertools import permutations
ways = []
for perm in permutations(range(1, n + 1)):
    if all(perm[i - 1] != i and perm[i - 1] != room[i] for i in range(1, n + 1)):
        ways.append(perm)
```

`itertools.permutations` gives the orders in dictionary order when its input is sorted, so the kept ways are in the right order too. It is correct and short. But it builds all `n!` orders, `40320` for `n = 8`, and checks each one at the end. An order that already breaks a rule at friend 1 is still built to the end, 7 more places, before it is thrown away.

### Optimal

Let's build the way **place by place** and check the rules **while placing**. That is the permutation template from chapter 3, plus a rule check.

`giveFrom(i)` assumes friends `1` to `i − 1` already have receivers, marked in `used`. Trust `giveFrom(i + 1)` to list every way that finishes the current choices:

- **Base case:** `i > n`. Everyone has chosen, so `p[1..n]` is a valid way. Record it.
- **Otherwise:** for `v` from `1` to `n`:
  - skip `v` if `used[v]`, or `v == i`, or `v == roommate[i]`;
  - **choose:** `p[i] = v`, `used[v] = true`;
  - **explore:** `giveFrom(i + 1)`;
  - **unchoose:** `used[v] = false`.

```python
def give_from(i):
    if i > n:
        ways.append(" ".join(map(str, p[1:])))
        return
    for v in range(1, n + 1):
        if used[v] or v == i or v == room[i]:
            continue
        p[i] = v
        used[v] = True
        give_from(i + 1)
        used[v] = False
```

Why is every way found exactly once? A way is one list `p_1 … p_n`. The search reaches it by choosing `p_1` at level 1, `p_2` at level 2, and so on. Each choice is allowed: `p_i` is not taken (a permutation has no repeats), not `i`, not the roommate. So the path exists. And there is only one path, because each level fixes one value. Why only valid ways? Every placed value passed both rules and the `used` check, so the list at the base case is a permutation that keeps both rules.

Why don't we need `p[i] = 0` in the undo? Because `p[i]` is always written again before it is read: the next loop turn writes a new `v`, and a deeper call reads only `p[1..i]` after they were set. The `used` mark, on the other hand, **is** read by other branches, so it **must** be undone.

Now let's draw the recursion tree for the first sample, `n = 3`, no roommates. Each line is a call, with the choices made so far:

```text
giveFrom(1)                     p = _ _ _
  1 -> 2: giveFrom(2)           p = 2 _ _
    2 -> 1: giveFrom(3)         p = 2 1 _    3 is self, 1 and 2 taken: dead end
    2 -> 3: giveFrom(3)         p = 2 3 _
      3 -> 1: giveFrom(4)       p = 2 3 1    base case: record "2 3 1"
  1 -> 3: giveFrom(2)           p = 3 _ _
    2 -> 1: giveFrom(3)         p = 3 1 _
      3 -> 2: giveFrom(4)       p = 3 1 2    base case: record "3 1 2"
```

8 calls, 2 ways. Friend 1 never tries 1 (self). Friend 2 never tries 2. Inside `p = 3 _ _`, friend 2 skips 3 because it is taken. Here are the stack frames on the way to the first way, from the bottom frame to the top one:

```text
step 1  [gf(1)]                          choose 1 -> 2, used = {2}
step 2  [gf(1), gf(2)]                   choose 2 -> 1, used = {1, 2}
step 3  [gf(1), gf(2), gf(3)]            no receiver fits: return
step 4  [gf(1), gf(2)]                   undo 2 -> 1, choose 2 -> 3, used = {2, 3}
step 5  [gf(1), gf(2), gf(3)]            choose 3 -> 1, used = {1, 2, 3}
step 6  [gf(1), gf(2), gf(3), gf(4)]     base case: record "2 3 1"
```

Step 4 is the heart of backtracking: the frame of friend 2 **undoes** its old choice before it makes a new one. Without that undo, friend 1 would look taken forever.

Let's also hand run the second sample, `n = 4` with friends 1 and 2 as roommates. We write, for each friend, the receivers the loop tries and why each one is skipped or taken, on the path to the first way:

```text
friend  tries                                   takes   p so far
1       1 self, 2 roommate, 3 ok                3       3 _ _ _
2       1 roommate, 2 self, 3 taken, 4 ok       4       3 4 _ _
3       1 ok                                    1       3 4 1 _
4       1 taken, 2 ok                           2       3 4 1 2   record
```

After recording `3 4 1 2`, the frame of friend 4 finds nothing else (3 is taken, 4 is self) and returns. Friend 3 undoes 1 and tries 2, which gives `3 4 2 1`. Then friend 2 has nothing left, friend 1 undoes 3 and tries 4, and the same two endings follow: `4 3 1 2` and `4 3 2 1`. The four ways come out in dictionary order without any sorting.

There is one small design point. The output wants the **count first**, but we only know the count after the search. So we keep the ways in a list (or a string builder) and print the count, then the list. Another option is to run the search twice, once to count and once to print, but storing 240 KB is cheaper and simpler.

How much does checking early save? For `n = 8` with no roommates, the brute force builds all `40320` orders. Our search makes **45741 calls** in total, counting every partial way, and finds 14833 ways. With four roommate pairs it makes 17005 calls for 4752 ways. A search that checks nothing until the end would make 109601 calls, one for every partial order. Small numbers either way, because `n ≤ 8`, but the habit of checking at the moment of choosing is what makes the bigger puzzles of this chapter possible.

> **Note:** time = calls × work per call. Each call loops over `n` receivers, and each recorded way costs `O(n)` to write. So the work is about `O(calls · n)`, a few hundred thousand steps here. The output itself, up to 14833 lines, is the biggest part.

Now the wrong turns. There are four, and each one is a mistake learners really make.

**Wrong turn 1: forgetting the roommate.** Someone writes only `v == i` as the rule. The code still runs and prints neat ways, but some of them have a friend giving to their roommate. The second sample catches it: it prints 9 ways instead of 4. **Lesson: before coding, list every rule of the statement and point at the line that checks each one.**

**Wrong turn 2: the swap method.** A common way to make permutations is to swap `p[i]` with each later place and recurse. It does make every permutation once. But after a swap the tail is no longer sorted, so the order of the output is **not** dictionary order once `n ≥ 4`: for 4 friends with no roommates, it prints `4 3 2 1` before `4 3 1 2`, and `4 1 2 3` last, while dictionary order puts `4 1 2 3` first of the three. **Lesson: for dictionary order, choose the next value from smallest to largest with a `used` array, and never reorder what is left.**

**Wrong turn 3: no undo.** Someone sets `used[v] = true` and forgets `used[v] = false` after the call. Then every friend who was ever a receiver stays "taken", even after the search backs up, and almost every later branch is empty. For `n = 3` the dead end under `2 1 _` already marks 1 and 2 for good, so the search finds nothing and prints just `0`. **Lesson: every change made before a call is undone after it. Write the undo line at the same moment as the change line.**

**Wrong turn 4: the last friend not checked.** In a filter like the brute force, someone writes the check as `for i in range(1, n)`, which stops at `n − 1`. Then friend `n` may give to themselves. For `n = 3` this keeps `2 1 3` too, wrongly: friend 3 gives to themselves. **Lesson: check loop bounds on the last element. "1 to n" in Python is `range(1, n + 1)`.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Do we try receivers in **increasing** order? Yes, `v = 1` to `n`.
- Do we skip **taken**, **self** and **roommate**? Yes, all three in one condition.
- Is a roommate of `0` harmless? Yes, no friend is numbered `0`.
- Is every `used[v] = true` **undone** after the call? Yes.
- Do we print the **count first**? Yes, the ways are collected, then printed after the count.
- For no way at all, do we print **only `0`**? Yes, the list is empty.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step. Look at the dead end under `2 1 _`, the undo, and the two ways that are recorded.

[[visual:hostel-gift-dry-run]]

### What is the time complexity?

The search makes at most one call per partial way, at most `1 + 8 + 8·7 + … + 8! = 109601` calls for `n = 8`, and in fact far fewer because of the rules. Each call does `O(n)` work. So the time complexity is `O(n · n!)` in the worst case, which is the size of the output anyway. The brute force is also `O(n · n!)`, but it always does the full amount.

### What is the space complexity?

The recursion is `n + 1` frames deep, and `p` and `used` take `O(n)`. Storing the ways for printing takes `O(n · ways)`, about 240 KB at most, the same as the output.

### Interesting observations

- With no roommates at all, a way is a **derangement**: a permutation that moves every element. Their counts are `0, 1, 2, 9, 44, 265, 1854, 14833` for `n = 1` to `8`. Each is close to `n! / e`, so about a third of all orders survive.
- Roommates only remove ways. With four pairs at `n = 8` there are 4752 ways, about a third of the 14833.
- The rules of this problem only look at friend `i` and receiver `v`. If a rule looked at two receivers at once, say "friends next to each other may not swap gifts", the check would need `p` of earlier friends too. The template stays the same: check at the moment of choosing.
- A smarter prune is possible: if some friend still without a receiver has no allowed receiver left, stop. For `n ≤ 8` it is not needed.

### How to test it yourself

Compare with the brute force for every `n` from 1 to 8 and many roommate pairings. Check the count line **and** the order of the lines: a solution with the swap method has the right count and the wrong order. For `n = 4` and no roommates you should get 9 ways starting with `2 1 4 3`. Also test `n = 1` and `n = 2` with a pair: the answer is a single `0`.

### Common mistakes

- Checking only "not yourself" and forgetting the roommate.
- Making permutations by swapping, which breaks dictionary order.
- Marking a receiver as used and never unmarking it.
- A loop bound that skips the last friend.
- Printing nothing, instead of `0`, when there is no way.

### Edge cases our tests check

`n = 1`, answer `0`; `n = 2` with and without a pair; every `n` from 3 to 8 with no roommates (the derangements); four roommate pairs at `n = 8`; one pair at the start, the middle and the end; an odd `n` with someone living alone; and the largest output, 14833 ways.

### Interview follow-ups

- "Only count the ways, `n ≤ 20`." Listing is too slow then. Count with inclusion and exclusion, or with a DP over which receivers are used (a bitmask of `2^20` states).
- "Print only the `k`-th way in dictionary order." Count the ways under each first choice and skip whole blocks, as in the chapter 3 problem on the `k`-th arrangement.
- "Each friend also may not give to the friend who gave to them." That is a rule on two places at once: when friend `i` chooses `v` and `v < i`, check that `p_v != i`.

**Reflection: to list arrangements under a rule, build them place by place in increasing order, check the rule at the moment of choosing, and undo every choice on the way back. The order of your loop is the order of your output.**
