## Problem

**A relay list is a chain from the fastest runner `h` to the slowest (`next[i]` = the runner just slower than `i`, `0` = none). Relink it in place into the order fastest, slowest, second fastest, second slowest, and so on, with `O(1)` extra memory, and print the new order.**

```text
Input                 Output
2                     5 4 2 3 7 6 1
7 5                   3 2 1 4
6 7 4 0 2 3 1
4 3
4 0 1 2
```

The first list, fastest to slowest, is `5 2 7 1 6 3 4`. We take `5` (fastest), `4` (slowest), `2`, `3`, `7`, `6`, and the middle runner `1` comes last: `5 4 2 3 7 6 1`. The second list `3 1 4 2` becomes `3 2 1 4`.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask what is allowed before you plan: "May I copy the nodes into an array?" Here the answer is no: the change must be in place, with `O(1)` extra memory. With an array the problem is a two-pointer exercise; without it, it becomes a lesson in cutting, reversing and weaving lists.

Let's break the statement into its **key parts**:

- The list is a **chain of links**, from fastest to slowest.
- The new order takes runners **from both ends in turn**: front, back, front, back.
- The **first runner stays first**. Only the links change.
- We must work **in place**, with `O(1)` extra memory: no array of nodes, no second list.
- The list can have **`10^5` runners**, so anything that walks to the back once per runner is too slow. This is important.

Before any logic, let's write the shape of the function we will fill in:

```cpp
void reorderLine(vector<int>& nxt, int head) {
    // relink the chain from head into L1, Ln, L2, Ln-1, ...
    // head stays the first runner, so nothing is returned
}
```

We don't know every line yet. But we know what goes in (the links and the head) and what comes out: nothing is returned, because the head does not change; all the work is inside `nxt`.

### Questions about the input

- Can a list have one runner? **Yes.** Then nothing changes.
- Can it have two? **Yes.** Then the order is fastest, slowest, which is the same as before.
- Can `n` be odd? **Yes.** Then the middle runner has no partner and runs last.
- Is the list `1, 2, 3, …`? **No.** It is whatever the chain says.
- How big? **Up to `10^4` lists, `10^5` runners in total.**

### Questions about the output

- What do we print? **All `n` runner numbers** in the new order.
- Can a runner be dropped? **No.** Every output line has `n` numbers.
- Can two answers be right? **No.** The order is fully fixed.

> **Note:** Each answer above is a test: `n = 1`, `n = 2`, odd `n` (one runner without a partner) and even `n`. The two kinds of `n` change where the middle is, and that is where most bugs live.

### Choosing what to store

The input is an **array pool**: runner `i` is node `i`, `nxt[i]` is its arrow, and `0` is `null`. With real nodes, each runner is a `Node` with one `next` pointer, and the steps are the same.

We will use a handful of names, all of them just runner numbers (so `O(1)` memory):

- `slow`, `fast`: the two walkers that find the middle;
- `second`: the first runner of the second half;
- `first`: where we are in the first half while weaving;
- `a_next`, `b_next`: the saved next runners of `first` and `second`.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
list 1 2, n = 2               ->  1 2
```

**Why this example?** With two runners the new order is the old one. A good method should handle it with no special case.

```text
list 1 2 3 4 5 6, n = 6       ->  1 6 2 5 3 4
```

**Why this example?** It is even and easy to read. Look at the answer's odd places: `1 2 3`, the first half in order. Its even places: `6 5 4`, the second half backwards. That is the whole idea.

```text
list 5 2 7 1 6 3 4, n = 7     ->  5 4 2 3 7 6 1
```

**Why this example?** It is odd and shuffled. The odd places hold `5 2 7 1`, the first **four** runners; the even places hold `4 3 6`, the last three backwards. So for odd `n` the first half gets the extra runner. We will use it for the hand run.

Some observations:

- The answer is two lists woven together: the **first half in order**, and the **second half reversed**.
- When `n` is odd, the first half has one more runner. In general the first half has `⌈n/2⌉` runners and the second half `⌊n/2⌋`.
- Reversing a list in place is the three-pointer loop from this chapter. Finding the middle in one pass is slow and fast from the previous chapter.
- Weaving two lists is like merging two sorted lists, except that we do not compare: we simply take one from each, in turn.

So the plan has three steps: **find the middle, reverse the second half, weave.** Each is `O(n)` and uses `O(1)` memory.

### Brute force

The most direct in-place idea follows the statement word by word: the fastest runner is already first; the slowest must come second. So walk to the end of the list, unhook the last runner and put it right after the first. Then the next runner to fix is the one after it, and again the slowest of the rest must come right after it.

```cpp
int cur = head;
while (cur != 0 && nxt[cur] != 0 && nxt[nxt[cur]] != 0) {
    int beforeLast = cur;
    while (nxt[nxt[beforeLast]] != 0) beforeLast = nxt[beforeLast];
    int last = nxt[beforeLast];
    nxt[beforeLast] = 0;
    nxt[last] = nxt[cur];
    nxt[cur] = last;
    cur = nxt[last];
}
```

It is correct and uses `O(1)` memory. But each round walks from `cur` to the end of the list. The first walk is about `n` steps, the next about `n − 2`, and so on: roughly `n^2 / 4` steps in total. For `n = 10^5` that is `2.5 · 10^9` steps. It will not finish in time.

Another brute force copies the runners into an array and reads them with two indices, one from each end. It is `O(n)` and it is our **checker**, but it breaks the rule of `O(1)` extra memory: it needs an array of `n` runners. (It is also a fine first answer in an interview, as long as you then say what it costs.)

Here is a complexity check. Can we do better?

- `O(n)` is the least we can hope for: every runner except the first may need a new arrow.
- The brute force is slow because it keeps looking for "the last runner". If the second half were **reversed**, the last runner would be at its front, then the second last, and so on. Taking "the next one from the back" would cost `O(1)`. That is the trick.

### Optimal

**Step 1: find the middle.** We want `slow` to stop on the **last runner of the first half**, so that the first half has `⌈n/2⌉` runners. Start both walkers at `head`. While `fast` can make two more steps, move `slow` one step and `fast` two:

```python
slow = head
fast = head
while nxt[fast] != 0 and nxt[nxt[fast]] != 0:
    slow = nxt[slow]
    fast = nxt[nxt[fast]]
```

Count it on small lists. For `n = 1` the loop does not run: `slow` is runner 1. For `n = 2` it does not run either: `slow` is runner 1, and the halves are 1 and 1. For `n = 3` it runs once: `slow` is runner 2, halves of 2 and 1. For `n = 4` it runs once: `slow` is runner 2, halves of 2 and 2. In general, after `j` rounds `slow` is the `(j+1)`-th runner and `fast` the `(2j+1)`-th, and the loop stops when the `(2j+2)`-th or the `(2j+3)`-th runner is missing, that is when `2j + 2 ≥ n`. So `j = ⌈n/2⌉ − 1`, and `slow` is runner number `⌈n/2⌉`: exactly the last of the first half.

**Step 2: cut and reverse.** The second half starts at `nxt[slow]`. We cut the link: `nxt[slow] = 0`. Now there are two separate lists. Then we reverse the second one with the usual loop and keep the **returned** head.

```text
before:  5 -> 2 -> 7 -> 1 -> 6 -> 3 -> 4 -> 0
                        slow
cut:     5 -> 2 -> 7 -> 1 -> 0       6 -> 3 -> 4 -> 0
reverse: 5 -> 2 -> 7 -> 1 -> 0       4 -> 3 -> 6 -> 0
                                     second
```

**Step 3: weave.** Take `first = head`. While the second list is not empty, put the front runner of the second list between `first` and its next runner:

```python
first = head
while second != 0:
    a_next = nxt[first]
    b_next = nxt[second]
    nxt[first] = second
    nxt[second] = a_next
    first = a_next
    second = b_next
```

Both `a_next` and `b_next` are saved **before** any arrow changes, for the same reason as in the reversal: the next two lines destroy the only arrows to them.

Why `while second != 0` and not `while first != 0 and second != 0`? Because the second half is never longer than the first. At every round the first list still has a runner for `first`. When the second list runs out, the rest of the first list (the middle runner, when `n` is odd) is already linked after the last woven runner, through `a_next`. So nothing is lost and no extra join is needed.

Here is the complete function:

```python
def reorder_line(nxt, head):
    slow = head
    fast = head
    while nxt[fast] != 0 and nxt[nxt[fast]] != 0:
        slow = nxt[slow]
        fast = nxt[nxt[fast]]
    second = nxt[slow]
    nxt[slow] = 0
    second = reverse_chain(nxt, second)
    first = head
    while second != 0:
        a_next = nxt[first]
        b_next = nxt[second]
        nxt[first] = second
        nxt[second] = a_next
        first = a_next
        second = b_next
```

Let's run the first list of sample 1 by hand. `next[1..7] = 6 7 4 0 2 3 1` and `head = 5`, so the list is `5 2 7 1 6 3 4`.

Step 1, the middle:

```text
round  slow  fast  nxt[fast]  nxt[nxt[fast]]
start  5     5     2          7
1      2     7     1          6
2      7     6     3          4
3      1     4     0          -      stop
```

`slow = 1`, the fourth runner, and `⌈7/2⌉ = 4`. The second half starts at `second = nxt[1] = 6`, and we cut: `nxt[1] = 0`.

Step 2, the reverse of `6 3 4`:

```text
cur  after  nxt[cur] = prev  prev
6    3      nxt[6] = 0       6
3    4      nxt[3] = 6       3
4    0      nxt[4] = 3       4
```

The reversed half is `4 3 6`, and `second = 4`.

Step 3, the weave:

```text
first  second  a_next  b_next  links set
5      4       2       3       nxt[5] = 4, nxt[4] = 2
2      3       7       6       nxt[2] = 3, nxt[3] = 7
7      6       1       0       nxt[7] = 6, nxt[6] = 1
1      0       -       -       stop
```

The walk from `5` is `5 → 4 → 2 → 3 → 7 → 6 → 1 → 0`. Runner 1 still points to `0` from the cut. We print `5 4 2 3 7 6 1`. It matches.

The second list, `3 1 4 2` (`next[1..4] = 4 0 1 2`): the middle loop runs once and stops with `slow = 1`, the second runner. The cut gives `3 1` and `4 2`; the reverse gives `2 4`. The weave sets `nxt[3] = 2`, `nxt[2] = 1`, then `nxt[1] = 4`, `nxt[4] = 0`. We print `3 2 1 4`.

And `n = 2`, the list `1 2`: the middle loop does not run, `slow = 1`, `second = 2`, the cut sets `nxt[1] = 0`, the reverse of one runner changes nothing, and the weave sets `nxt[1] = 2`, `nxt[2] = 0`. The list is `1 2` again, with no special case. For `n = 1`, `second = nxt[1] = 0`, so the reverse and the weave do nothing.

Let's also run the even example from the start, `1 2 3 4 5 6` (`next[1..6] = 2 3 4 5 6 0`, `head = 1`), because even `n` puts the middle in a different place.

```text
middle:  round  slow  fast        reverse of 4 5 6:   weave:
         start  1     1             nxt[4] = 0          nxt[1] = 6, nxt[6] = 2
         1      2     3             nxt[5] = 4          nxt[2] = 5, nxt[5] = 3
         2      3     5   stop      nxt[6] = 5          nxt[3] = 4, nxt[4] = 0
```

The loop stops with `slow = 3` because `nxt[5] = 6` exists but `nxt[6] = 0`. The halves are `1 2 3` and `4 5 6`, of equal size. The reversed half is `6 5 4`, and three rounds of weaving give `1 6 2 5 3 4`. In the last round `a_next` is `0`, so runner 4 gets `nxt[4] = 0` and ends the list. There is no runner left over in the first half, and none is needed.

Why give the extra runner to the first half and not the second? Look at what the answer needs. For `n = 5` the answer is `L1 L5 L2 L4 L3`: the first half `L1 L2 L3` sits at the odd places, three of them, and the reversed second half `L5 L4` at the even places, two of them. The odd places always outnumber or equal the even places, because the order starts with an odd place. If the first half were `L1 L2` and the second `L3 L4 L5`, the reversed half would be `L5 L4 L3`, and after `L1 L5 L2 L4` the first half is empty while `L3` still waits. You would need an extra join for it. With the extra runner in the first half, that join is never needed: the extra runner is already linked, at the end of the first half.

There is one more way to see the split. The middle loop stops `slow` at the **first** middle for even `n` (runner 3 of 6) and at **the** middle for odd `n` (runner 4 of 7). Both are runner number `⌈n/2⌉`. A loop written as `while fast != 0 and nxt[fast] != 0` with the same start stops one runner later for even `n`, at the second middle. For reorder that later stop still works if you cut **after** `slow` (the first half then has one runner more than needed, and that runner sits at the end of the first half, which is still correct); it fails only if you cut **before** `slow`. So the real rule is not "which loop", but "the first half must not be shorter than the second".

> **Note:** The cut `nxt[slow] = 0` is not decoration. Without it, the last runner of the first half still points into the second half, and after the reverse that runner (now the last of the reversed half) points to `0`, while the first half points to it. The weave then links runners in a loop, and the printing walk never ends.

Why is the result always right? Let the first half be `A1, A2, …, Am` with `m = ⌈n/2⌉`, and the reversed second half be `B1, B2, …, Bk` with `k = ⌊n/2⌋`, so `B1 = Ln`, `B2 = Ln−1`, and so on. Before round `r` of the weave, this sentence is true: **the list from `head` is `A1, B1, A2, B2, …, Ar−1, Br−1, Ar, Ar+1, …, Am`, then `0`; `first = Ar` and `second = Br`, and the rest of the B list `Br, …, Bk` is untouched.** Round `r` puts `Br` between `Ar` and `Ar+1` and moves both on, so the sentence holds for `r + 1`. After `k` rounds the list is `A1, B1, …, Ak, Bk`, followed by `Am` when `m = k + 1`. That is exactly `L1, Ln, L2, Ln−1, …`, with the middle runner last for odd `n`.

Now some wrong turns worth seeing.

**Wrong turn 1: throwing away the reversed head.** Writing `reverse_chain(nxt, second)` instead of `second = reverse_chain(nxt, second)` is very common. The reverse works, but `second` still names the old first runner of the second half, which is now its **last** runner and points to `0`. The weave puts that one runner after `head` and stops. On the first list it prints `5 6 2 7 1`: runners `3` and `4` are lost. **Lesson: a function that changes the head of a list must hand back the new head, and the caller must take it.**

**Wrong turn 2: cutting before the middle.** In the earlier chapter, deleting the middle node needed the runner **before** the middle, so many learners carry that habit here: they stop `slow` on the middle and cut just before it. For odd `n` the first half is then one runner **shorter** than the second. The weave runs out of the first half while the second still has a runner, and that runner is lost. On `1 2 3` the answer `1 3 2` turns into `1 3`. **Lesson: decide on paper which half gets the extra runner, then count your loop on `n = 3` and `n = 4`.**

**Wrong turn 3: forgetting the cut.** As the note above says, the first half keeps pointing into the second half and the weave builds a loop. The printing walk never stops, which looks like a time limit, not a wrong answer. **Lesson: when you split a list in two, end the first part with `0` at once.**

**Wrong turn 4: walking to the back every time.** It is the brute force above. It is correct, so small tests pass, and then a list of `10^5` runners takes billions of steps. **Lesson: if you keep fetching "the last one", reverse the list once so the last one comes first.**

**Wrong turn 5: weaving from the wrong side.** Some solutions start the weave with the reversed half, so the slowest runner goes first: `6 1 5 2 4 3` instead of `1 6 2 5 3 4`. Others write `nxt[first] = second` before they save `a_next`, so the line `a_next = nxt[first]` then reads `second` itself, and the next line points `second` at itself: a loop of one runner, and a printing walk that never ends. Both kinds of mistake are easy to see on `1 2 3 4`: the right answer is `1 4 2 3`, and any other order means the weave is wrong. **Lesson: write the two lines of the weave in a tiny table on paper (who points to whom, before and after) and copy the table into code.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Do `slow` and `fast` both start at `head`, and does the loop check `nxt[fast]` and `nxt[nxt[fast]]`? Yes.
- Is the second half `nxt[slow]`, and do we cut with `nxt[slow] = 0`? Yes.
- Do we keep the return value of the reverse? Yes.
- In the weave, are both nexts saved before any arrow changes? Yes.
- Does the weave stop when `second` is `0`? Yes.
- Do we leave `head` alone, since it stays first? Yes.

The reverse is the same small helper in every language: three pointers, return `prev`. The main function calls it once.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample: one frame for each cut and one for each runner woven in.

[[visual:relay-dry-run]]

### What is the time complexity?

The middle loop makes about `n / 2` rounds. The reverse touches each runner of the second half once: about `n / 2` steps. The weave makes `⌊n/2⌋` rounds. Printing walks the `n` runners once. So the time complexity is `O(n)` per list, and `O(sum of n)`, at most `10^5`, for the whole input. The brute force was `O(n^2)` per list.

### What is the space complexity?

Six runner numbers (`slow`, `fast`, `second`, `first`, `a_next`, `b_next`) and three inside the reverse: `O(1)` extra space. The array checker needs `O(n)`.

### Interesting observations

- The three steps are three earlier ideas: slow and fast find the middle, three pointers reverse, and the weave is a merge without comparisons.
- The head never changes, so the function returns nothing. In C++, Java and Python the caller's `head` is still right.
- For `n ≤ 2` all three steps run and change nothing. No `if` for small lists is needed.
- The weave never compares runners. It would work the same on any two lists where the second is not longer than the first.
- Doing the steps again on the result does **not** give back the old list. Reordering is not its own inverse: `1 2 3 4` becomes `1 4 2 3`, and then `1 3 4 2`.
- With real nodes the weave reads `aNext = first->next; bNext = second->next; first->next = second; second->next = aNext; first = aNext; second = bNext;`.

### Common mistakes

- Ignoring the return value of the reverse.
- Cutting before the middle runner, so the first half is shorter for odd `n`.
- Forgetting the cut and building a loop.
- Using `while (first != 0 && second != 0)` together with a wrong split, and losing the last runner of the second half.
- Changing `nxt[first]` before saving it, which loses the rest of the first half.
- Walking to the back of the list once for every runner.

### Testing against the brute force

The array checker (take from index `i` and index `j`, move them toward each other) is the natural partner for a stress test. Use shuffled lists, many small lists in one input, and both odd and even `n`, because the short-first-half bug only shows for odd `n ≥ 3` and the dropped-return bug shows for every `n ≥ 3`. Add one list of `10^5` runners to make the `O(n^2)` walk run out of time.

A small stress loop is enough: write a generator that prints a random `n` from 1 to 10 and a random order, run your solution and the array checker on it, and compare the two outputs. A thousand rounds take a second and will catch every wrong turn above except the slow one. Print the failing input when the outputs differ, and shrink it by hand: almost every bug in this problem already shows on a list of three or four runners. When you shrink, keep the parity of `n`: a bug that only shows for odd `n` disappears if you cut one runner too many.

### Edge cases our tests check

One runner; two runners; three runners in two orders; four and five runners in order and in reverse; eight and nine shuffled runners; lists of `1, 2, 3, 4` runners in one input; seven in order next to six in reverse; `10^4` lists of two or three runners; and single lists of about `10^5` runners, odd and even, shuffled and in order.

### Interview follow-ups

- "Undo the reorder." Take the runners at odd places as one list and at even places as another (one pass, like splitting into odd and even), reverse the even list, and join it after the odd list.
- "Do it with recursion instead of the reverse." A recursive helper can reach the back of the list and pair runners on the way back, but its depth is `n`, which is too deep for `10^5` runners in some languages.
- "Fastest, slowest, slowest-but-one, fastest-but-one…" Change the weave so it takes two from the reversed half after every second runner; the cut and reverse stay the same.
- "Do it with `O(n)` memory but no new nodes." Put the nodes in an array, then relink `arr[i]` to `arr[n − 1 − i]` and that one to `arr[i + 1]`, from both ends.

**Reflection: when a list must be read from both ends at once, cut it in the middle and reverse the back half, and the back comes to you in order, one link at a time.**
