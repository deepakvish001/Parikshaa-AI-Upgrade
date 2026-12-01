## Problem

**Two very long numbers are stored as chains of digit slips, the most significant digit first. Add them digit by digit, without turning them into integers, and give the sum as a new chain, again most significant digit first.**

```text
Input                 Output
2                     1032
3 2                   10
7 9 8
0 3 1
2 2
5 4
0 1
1 1
5
0
1 1
5
0
```

The first total starts at slip 2 (digit 9), goes to slip 3 (digit 8) and ends at slip 1 (digit 7): it is `987`. The second is slip 2 (digit 4), then slip 1 (digit 5): `45`. The sum is `1032`. The second pair is `5 + 5 = 10`.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, the first question here is "Why not just convert the numbers?" The honest answer: the numbers have up to `10^5` digits, far more than any built-in integer holds, and the point of the task is to work on the chains. Some languages have big integers, but the interviewer wants the list method.

Let's break the statement into its **key parts**:

- Each total is a **chain of slips**, one digit per slip.
- The chain starts at the **most significant** digit and ends at the units digit.
- We add the way we add on paper: **from the units digit**, with a **carry**.
- The two totals can have **different lengths**.
- The sum can be **one digit longer** than the longer total (`999 + 1 = 1000`).
- The sum must come out as a **chain**, most significant digit first.
- Totals can have **`10^5` digits**, so walking from the front to "the next digit from the back" again and again is too slow. This is important.

Before any logic, let's write the shape of the function we will fill in:

```cpp
int addLists(vector<int>& val, vector<int>& nxt, int headA, int headB, int freeSlot) {
    // make the slips of the sum in the slots freeSlot, freeSlot + 1, ...
    // return the first slip of the sum (most significant digit)
}
```

We don't know every line yet. But we know what goes in (the digits, the links, the two first slips, the first free slot) and what comes out (the first slip of the sum).

### Questions about the input

- Can the totals have different lengths? **Yes.** One can have `10^5 − 1` digits and the other one digit.
- Can a total be `0`? **Yes.** Then it is a single slip with `0`.
- Can a total start with `0` otherwise? **No.** There are no leading zeros.
- Are the slips numbered in order? **No.** The chain decides the order, not the slip numbers.
- How big? **Up to `10^4` pairs, `10^5` digits in total.**

### Questions about the output

- What do we print? **The digits of the sum**, with no spaces.
- Can the sum start with `0`? **Only if it is `0` itself.** Two totals with no leading zeros never give a sum with a leading zero.
- Can two answers be right? **No.** The sum is one number.

> **Note:** Each answer is a test: different lengths, a total of `0`, a carry out of the front (`999 + 1`), zeros inside a total (`1200`), and the sum `0 + 0 = 0`. Every one of them has broken real solutions.

### Choosing what to store

The input gives each total as an **array pool**: slip `i` is node `i`, `d[i]` is its digit and `next[i]` its arrow, with `0` as `null`. We put both totals into one pool: the first total uses slots `1 … n` and the second uses slots `n + 1 … n + m` (we add `n` to its slip numbers and its links). The slots after that are free, and the sum's slips are made there. With real nodes, each slip is a `Node` with a digit and one `next` pointer, and the sum's slips are new nodes.

The sum needs at most `max(n, m) + 1` slips, plus one **dummy** slip in front of it, so the pool has room for `n + m + max(n, m) + 2` slips.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
987 + 45     ->  1032
```

**Why this example?** The lengths differ, and there is a carry at three places. On paper we line up the units digits `7` and `5`, not the first digits `9` and `4`. We will use it for the hand run.

```text
999 + 1      ->  1000
```

**Why this example?** The carry runs through every digit and makes a **new** front digit. A loop that stops when both totals end loses it.

```text
1200 + 34    ->  1234
```

**Why this example?** The zeros inside `1200` are real digits on real slips. A solution that skips zeros, or treats `0` as "no slip", gets it wrong.

Some observations:

- On paper, addition goes from **right to left**: units, tens, hundreds. Our chains go from **left to right**.
- In a singly linked chain we can only walk forward. Reaching the units digit takes a walk over the whole chain.
- If the chains were **units first**, adding would be easy: walk both chains together, one place per step, with a carry. That is the "add numbers least significant first" problem from an earlier chapter.
- So: **reverse** both chains, add, and reverse the result back.

### Brute force

The most direct idea that respects the rule "no conversion" is to fetch each digit by walking from the front. For place `0` (units), walk to the last slip; for place `1` (tens), walk to the second last; and so on. Each new digit of the sum goes in **front** of the sum chain, so the sum comes out most significant first without any reversal.

```cpp
for (int pos = 0; pos < max(lenA, lenB) || carry != 0; pos++) {
    int s = carry + digitFromEnd(val, nxt, headA, lenA, pos) + digitFromEnd(val, nxt, headB, lenB, pos);
    int node = freeSlot++;
    val[node] = s % 10;
    nxt[node] = head;
    head = node;
    carry = s / 10;
}
```

It is correct. But `digitFromEnd` walks `len − 1 − pos` steps every time. Over all places that is about `n^2 / 2` steps for the first total and `m^2 / 2` for the second. With `n = m = 5 · 10^4` that is `2.5 · 10^9` steps: far too slow.

Let's count its steps on `987 + 45`, to feel the cost. For place `0` it walks 2 steps in the first total (to the slip with `7`) and 1 step in the second (to the `5`). For place `1` it walks 1 step and 0 steps. For place `2` it walks 0 steps in the first total, and the second has no digit there. Place `3` only uses the carry. That is 4 steps in all: nothing. But the count grows like a triangle: for a total of `n` digits it is `0 + 1 + … + (n − 1) = n (n − 1) / 2` steps. For `n = 10` it is 45; for `n = 1000` it is about half a million; for `n = 10^5` it is about `5 · 10^9`. The problem is not one walk, it is the same walk done again and again.

There is also a brute force that is fast but breaks the rule: walk each chain into a string and use Python's big integers (`int(a) + int(b)`). It is our **checker**, and in an interview it is fine to mention, but it is not the list method, and in C++ or Java there is no built-in big integer to lean on.

Here is a complexity check. Can we do better?

- We must read every digit at least once: `O(n + m)`.
- The brute force is slow only because it **cannot walk backwards**. If we turn the arrows around once, `O(n + m)` in total, every "next digit from the back" is one step away.

### Optimal

The plan has three steps.

**Step 1: reverse both totals.** With the three-pointer loop from this chapter, `987` (`9 → 8 → 7`) becomes `7 → 8 → 9`, and `45` becomes `5 → 4`. Now each chain starts at its units digit.

```text
before:  A: 9 -> 8 -> 7 -> 0        B: 4 -> 5 -> 0
after:   A: 7 -> 8 -> 9 -> 0        B: 5 -> 4 -> 0
            a                          b
```

**Step 2: add place by place.** Walk `a` and `b` together. At each place, `s = carry + (digit at a, or 0 if a is 0) + (digit at b, or 0 if b is 0)`. The new digit is `s % 10` and the new carry is `s // 10`. Each new digit goes on a new slip at the **end** of the sum chain. A dummy slip at the start means "the end" always exists, even before the first digit.

The loop runs **while `a`, `b` or the carry is not `0`**. The third part keeps the loop alive for one more round when the totals end with a carry left over.

Why a dummy? Without it, the first digit of the sum is special: there is no `tail` yet, so the code needs `if head_sum == 0: head_sum = node else: nxt[tail] = node`. With a dummy slip in front, `tail` starts at the dummy and every digit, the first one too, is "put after `tail`". At the end the real sum starts at `nxt[dummy]`. The dummy costs one slot, and its digit is never read.

How many slips can the sum need? If the longer total has `L` digits, it is less than `10^L`, and so is the shorter one, so the sum is less than `2 · 10^L`, which has at most `L + 1` digits. So the loop runs at most `L + 1` rounds, and the pool needs `L + 1` slips for the sum plus one for the dummy. That is where `n + m + max(n, m) + 3` comes from: slot `0` (the "none" mark), `n + m` slips of the totals, `max(n, m) + 1` slips of the sum, and the dummy.

**Step 3: reverse the sum.** We built the sum units first, `2 → 3 → 0 → 1`. One more reverse gives `1 → 0 → 3 → 2`, most significant first.

```python
def add_lists(val, nxt, head_a, head_b, free):
    a = reverse_chain(nxt, head_a)
    b = reverse_chain(nxt, head_b)
    dummy = free
    free += 1
    nxt[dummy] = 0
    tail = dummy
    carry = 0
    while a != 0 or b != 0 or carry != 0:
        s = carry
        if a != 0:
            s += val[a]
            a = nxt[a]
        if b != 0:
            s += val[b]
            b = nxt[b]
        node = free
        free += 1
        val[node] = s % 10
        nxt[node] = 0
        carry = s // 10
        nxt[tail] = node
        tail = node
    head_sum = reverse_chain(nxt, nxt[dummy])
    return head_sum
```

The helper `reverse_chain` is the usual loop: `after = nxt[cur]; nxt[cur] = prev; prev = cur; cur = after`, and it returns `prev`.

Let's run sample 1, first pair, by hand. The first total uses slots 1 to 3: `val[1..3] = 7 9 8`, `nxt[1..3] = 0 3 1`, head 2. The second uses slots 4 and 5: `val[4] = 5`, `val[5] = 4`, `nxt[4] = 0`, `nxt[5] = 4`, head `2 + 3 = 5`. The first free slot is 6.

Step 1. Reversing `2 → 3 → 1` sets `nxt[2] = 0`, `nxt[3] = 2`, `nxt[1] = 3`, and returns `a = 1` (digit 7). Reversing `5 → 4` sets `nxt[5] = 0`, `nxt[4] = 5`, and returns `b = 4` (digit 5).

Step 2. The dummy is slot 6, so `tail = 6` and the next free slot is 7.

```text
round  a (digit)  b (digit)  carry in  s   new slip  digit  carry out
1      1 (7)      4 (5)      0         12  7         2      1
2      3 (8)      5 (4)      1         13  8         3      1
3      2 (9)      0 (-)      1         10  9         0      1
4      0 (-)      0 (-)      1         1   10        1      0
```

After round 3 both totals are used up, but the carry is `1`, so round 4 runs and makes the slip with the digit `1`. Then all three are `0` and the loop stops. The sum chain is `7 → 8 → 9 → 10`, with digits `2 3 0 1`.

Step 3. Reversing it gives `10 → 9 → 8 → 7`, digits `1 0 3 2`. We print `1032`. It matches.

The second pair, `5 + 5`: both chains have one slip, so the reverses change nothing. Round 1 gives `s = 10`, digit `0`, carry `1`. Round 2 gives `s = 1`, digit `1`, carry `0`. The sum chain `0 → 1` reversed is `1 → 0`, and we print `10`.

Now sample 2. In `1200 + 34`, the reversed chains are `0 → 0 → 2 → 1` and `4 → 3`. The places give `0 + 4 = 4`, `0 + 3 = 3`, `2`, `1`, with no carry, so the sum `4 3 2 1` reversed is `1234`. The zeros were real digits and took part like any other. In `0 + 0`, one round gives digit `0` and carry `0`, so the sum is the single slip `0`. In `999 + 1`, the places give `10`, `10`, `10` (digit `0`, carry `1` each time) and then the carry alone makes the digit `1`: `0 0 0 1` reversed is `1000`.

Here is `999 + 1` as a table, because it is the case that breaks the most solutions. After the reverses the chains are `9 → 9 → 9` and `1`.

```text
round  digit of A  digit of B  carry in  s   digit  carry out
1      9           1           0         10  0      1
2      9           0 (ended)   1         10  0      1
3      9           0 (ended)   1         10  0      1
4      0 (ended)   0 (ended)   1         1   1      0
```

Round 4 runs only because of `carry != 0`: both totals have ended. The sum chain is `0 0 0 1`, and the reverse turns it into `1 0 0 0`.

> **Note:** The loop condition has three parts for a reason. `a != 0 or b != 0` handles different lengths: when one total ends, its digit counts as `0` while the other goes on. `carry != 0` handles the extra front digit. Drop either part and some test fails.

Why is this always right? After the reverses, slip `a` holds the digit of place `p` of the first total (or `a` is `0` if that total has fewer than `p + 1` digits), and the same for `b`. Before round `p` (counting from 0), this sentence is true: **the sum chain behind the dummy holds the digits of places `0 … p − 1` of the true sum, units first, and `carry` is what place `p − 1` passes on (0 or 1).** Round `p` adds the two digits of place `p` and the carry, writes `s % 10`, which is exactly the digit of place `p` in schoolbook addition, and passes `s // 10` on. Since `s ≤ 9 + 9 + 1 = 19`, the carry is always `0` or `1`. When the loop stops, both totals are used up and the carry is `0`, so no place of the sum is missing. The last reverse only changes the order of the slips, not their digits.

Now some wrong turns worth seeing.

**Wrong turn 1: losing the last carry.** A loop `while a != 0 or b != 0` stops as soon as both totals are used up. For `999 + 1` it writes `0 0 0` and never the final `1`, so it prints `000`. It passes every test without a carry out of the front, which is most random tests. **Lesson: after the last digit, ask "is anything still being carried?"; on paper you would write that `1` without thinking.**

**Wrong turn 2: adding from the front.** It is tempting to walk both chains from their first slips and add as you go, because that is the order the chains give you. For `987 + 45` this lines up `9` with `4` and `8` with `5`, as if the second total were `450`, and the carry then flows to the right, into the less significant digits. The result is `348`, nonsense. It only works when both totals have the same length and no place makes a carry. **Lesson: line numbers up by their units digit, never by their first digit.**

**Wrong turn 3: forgetting the last reverse.** The sum chain is built units first. Returning `nxt[dummy]` without reversing prints `2301` instead of `1032`. One-digit sums still come out right, which hides the bug on tiny tests. **Lesson: write down the order of every chain at every step ("units first" or "most significant first"), and check the order of what you return.**

**Wrong turn 4: walking from the front for every place.** It is the brute force above. It is correct and it passes small tests, which makes it dangerous: on `5 · 10^4` digits it takes billions of steps. **Lesson: when you keep walking a singly linked chain to reach "the next one from the back", turn the arrows around once.**

**Wrong turn 5: building the sum by prepending, then reversing too.** Putting each new digit in **front** of the sum is a fine idea: the sum then comes out most significant first and needs no last reverse. But some solutions prepend **and** reverse at the end, so the sum is printed backwards. **Lesson: pick one of the two ways (append and reverse, or prepend) and do only that.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Are both totals reversed, and do we keep the returned heads? Yes.
- Does a missing digit count as `0` once a total is used up? Yes.
- Is the loop condition `a != 0 or b != 0 or carry != 0`? Yes.
- Is the new digit `s % 10` and the new carry `s // 10`? Yes.
- Does each new slip get `nxt = 0` and go behind `tail`, with a dummy in front? Yes.
- Do we reverse the sum once and return that head? Yes.
- Is the pool big enough: `n + m + max(n, m) + 3` slots counting slot `0`? Yes.

The reading code puts the second total after the first in the pool: slip `j` of the second total becomes slot `n + j`, and every non-zero link gets `+ n`. That is all the "pool" needs.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample: one frame for each digit of the sum, and one for the final reverse.

[[visual:ledger-dry-run]]

### What is the time complexity?

Reversing the two totals costs `n + m` steps. The adding loop runs `max(n, m)` or `max(n, m) + 1` rounds, each `O(1)`. Reversing the sum costs at most `max(n, m) + 1` steps. Printing walks the sum once. So the time complexity is `O(n + m)` per pair, and `O(total digits)`, at most `10^5`, for the whole input. The brute force was `O(n^2 + m^2)`.

### What is the space complexity?

The sum itself needs `max(n, m) + 1` slips; that is the output, and we cannot avoid it. Beyond that we use a few variables (`a`, `b`, `carry`, `s`, `tail`, `node`) and one dummy slip: `O(1)` extra space. The reverses work in place.

### Interesting observations

- The two input totals are left **reversed** at the end. If the caller still needs them, reverse them back: two more `O(n)` passes. In this problem nobody needs them again, but in real code you would ask.
- Prepending each digit (new slip in front, `nxt[node] = head; head = node`) gives the sum most significant first with no last reverse. Both ways are `O(n + m)`; appending and reversing shows the reversal one more time, prepending saves a pass.
- The carry is never more than `1`, because `9 + 9 + 1 = 19`. For three totals it could be `2`.
- The sum never starts with `0` unless it is `0`. If the loop ends on a round with only the carry, that digit is `1`. Otherwise the last round used the front digit of the longer total, which is not `0` (no leading zeros), so its place sum is at least `1`, and if it made a carry, the extra round writes a `1`. Either way the front digit is not `0`, so we never need to strip zeros, unlike subtraction.
- The rounds after the shorter total ends are where the carry "ripples". In `1 + 99999` all five places are `10` until the extra round, so one digit of input can change every digit of the output.
- Zeros need no special care. A slip with `0` is a digit like any other; the only "nothing" is the link `0`.
- A **stack** of digits also works: push every digit of each total while walking forward, then pop to add from the units. That is `O(n + m)` time but `O(n + m)` extra memory, which is what reversing in place saves.
- With real nodes the loop reads `s = carry + (a ? a->d : 0) + (b ? b->d : 0); tail->next = new Node(s % 10); tail = tail->next; carry = s / 10;`.

### Common mistakes

- Stopping the loop when both totals end, and losing the last carry.
- Adding from the first slips without reversing.
- Forgetting to reverse the sum, or reversing a sum that was already built by prepending.
- Calling the reverse and ignoring the returned head.
- Reading past the end of the shorter total instead of counting its digit as `0`.
- Converting to a big integer, which the task forbids and C++ and Java cannot do directly.
- Making the pool too small for the extra front digit.

### Testing against the brute force

Python's big integers make a perfect checker for a stress test: walk each chain into a string, add with `int`, compare. Use short totals of random lengths from 1 to 8, with lots of 9s, and include a `0` total now and then. The lost-carry bug needs a carry out of the front, the from-the-front bug needs different lengths or any carry, and the missing reverse needs a sum of two or more digits, so make sure all three happen often. For speed, add one pair with `5 · 10^4` digits each and one with `10^5 − 10` digits against a short total.

### Edge cases our tests check

`1 + 1`; `0 + 7`; `9 + 9`; `1 + 99999` (the shorter total first, the carry runs to the front of the longer); `5000 + 5000 = 10000`; `10 + 90 = 100`; `123 + 0`; `909 + 91 = 1000`; four small pairs in one input; `0 + 0`; `1200 + 34`; `10^4` pairs of short totals; a total of nearly `10^5` nines plus a short total; and pairs of `5 · 10^4` digits each.

### Interview follow-ups

- "Don't change the input lists." Use two stacks instead of reversing, or reverse, add, and reverse the inputs back.
- "Subtract instead of add." Reverse, subtract place by place with a borrow, reverse back, and then strip the leading zeros from the front of the result, which the list makes easy.
- "Add without reversing and without extra memory." First pad the shorter list conceptually by walking the longer one `|n − m|` steps ahead, then add recursively from the front so the carry comes back up the call stack. The depth is `max(n, m)`, too deep for `10^5` in many languages.
- "Multiply by a single digit." The same loop with `s = carry + digit · k`, where the carry can now be up to `k − 1` (for `k = 9`: `9 · 9 + 8 = 89`, carry `8`).

**Reflection: a singly linked chain only lets you walk one way, so when the work must start at the far end, turn the arrows around once, do the work in the easy direction, and turn the result around at the end.**
