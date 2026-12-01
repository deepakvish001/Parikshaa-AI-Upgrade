## Problem

**Each order needs `a[i]` minutes at the printer and then `b[i]` minutes at the packing table. Each station handles one order at a time, and both handle the orders in the same order. Choose that order so that the last order is packed as early as possible, and print that minute.**

```text
Input      Output
1          21
4
5 9
4 1
8 5
1 2
```

Send the orders in the order `(1, 2)`, `(5, 9)`, `(8, 5)`, `(4, 1)`. The printer finishes them at minutes 1, 6, 14 and 18. The table finishes them at 3, 15, 20 and 21. No order does better than 21; printing the shortest first ends at 24.

## Understand The Problem

Let's not jump to code. With two numbers per order, it is tempting to sort by one of them, or by their difference, and hope. This problem is the classic case where every simple key fails except one, and that one comes from a careful swap. If we understand the problem with a system first, we make fewer mistakes later.

> **Note:** In an interview, ask: "can the second station take the orders in a different order than the first?" Here the answer is no: one pile, one order. (It turns out that allowing it would not help anyway, but asking shows you see the two stations.)

Let's break the statement into its **key parts**:

- Two stations **in a row**: first the **printer**, then the **table**.
- Order `i` needs **`a[i]`** minutes printing and then **`b[i]`** minutes packing.
- Each station does **one order at a time**, with no splitting.
- An order can be packed **only after** it is printed.
- **Both stations use the same order**, which we choose.
- We want the **earliest minute the table finishes the last order**.
- `t` fests, each on its own.

Before any logic, let's write the shape of the function we will fill in:

```python
def fastest_finish(print_time, pack_time):
    # print_time[i]: minutes order i needs at the printer
    # pack_time[i]:  minutes order i needs at the packing table
    # return:        the earliest minute at which every order is packed
    ...
```

We don't know the body yet. But we know it gets one fest and returns one number.

### Questions about the input

- How many orders? **1 to `10^5`**, and `10^5` over the whole file.
- Are they sorted? **No.**
- Can `a[i] = b[i]`? **Yes.** Can two orders be equal? **Yes.**
- How big are the numbers? Up to **`10^9`** minutes each.

### Questions about the stations

- Does the printer ever wait? **No.** It never needs anything from the table, so it prints the orders back to back, and it finishes the `k`-th order at `a[1] + ... + a[k]` (in our chosen order).
- Does the table ever wait? **Yes.** It must wait until an order is printed. So the table finishes order `k` at `max(table finish of order k - 1, printer finish of order k) + b[k]`.
- Is the answer at least `sum of a + (the b of the last order)`? **Yes**, and also at least `(the a of the first order) + sum of b`: the table cannot start before the first print ends.

### Questions about the method

- May we try every sequence? **Correct, but `n!` sequences**, hopeless beyond about 10 orders.
- May we sort? **Yes.** The orders are a set; we choose the sequence. The question is only **by what**.
- Is there a known safe way to find a sort key? **Yes**: swap two neighbours, compute what changes, and read off the rule. We used it for the parathas and for the project files.
- Is the answer "sum of `b` plus the time the table stands idle"? **Yes**, and that view is useful: the table always packs for exactly `sum of b` minutes, so the best sequence is the one that makes the table **wait the least**.

### Questions about the output

- One number per fest. It can reach `10^5 · 10^9 + 10^9`, about `10^14`, or with both sums about `2 · 10^14`. **Use 64 bits.**
- Several orders can be best; we print only the minute.

> **Note:** Questions are short but important; if one answer changes, the solution changes. With three stations in a row instead of two, no simple rule is known to be always best, and the problem becomes very hard. Two is special.

Now we understand the input and the output. Let's move towards a solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
(3, 3)              ->  6
```

**Why this example?** One order: print 3, pack 3, done at 6. Our code must handle `n = 1`.

```text
(1, 2) (2, 4)       ->  7
```

**Why this example?** It breaks the tempting key "print minus pack, smallest first". Here `1 - 2 = -1` and `2 - 4 = -2`, so that key puts `(2, 4)` first: printed by 2, packed by 6; then `(1, 2)` printed by 3, packed by 8. The other order: `(1, 2)` printed by 1, packed by 3; `(2, 4)` printed by 3, packed by 7. So 7 beats 8.

```text
(2, 1) (3, 2)       ->  6
```

**Why this example?** It breaks "shortest print first". That rule sends `(2, 1)` first: printed by 2, packed by 3; then `(3, 2)` printed by 5, packed by 7. The other way: `(3, 2)` printed by 3, packed by 5; `(2, 1)` printed by 5, packed by 6. When an order packs quickly, it should go **late**, whatever its print time.

```text
(4, 1) (1, 4)       ->  6
```

**Why this example?** It shows the idea in its purest form. Put the order with the quick print and the long pack first: `(1, 4)` is printed by 1, and the table works on it from 1 to 5 while the printer does `(4, 1)` from 1 to 5; then `(4, 1)` is packed from 5 to 6. The other way round, the table sits idle for 4 minutes at the start and the work ends at 9.

We will use the first sample, `(5, 9) (4, 1) (8, 5) (1, 2)`, for the hand runs. It has orders of both kinds (print faster than pack, and the other way), and four simple rules give four different answers on it: 24, 23, 22 and the best, 21.

Some observations:

- The **printer** never idles. Its finish times depend only on the order of the `a` values.
- The **table** idles only when it waits for the printer. Idle table time is wasted time, so we want the table to get work **early** and **keep** getting work.
- An order with a **short print** gets to the table soon: good at the **start**.
- An order with a **short pack** frees the table soon: good at the **end**, because after the last print the table still has to pack the last order.

### Brute force

Let's start from index 0, as on paper. With `n` orders there are `n!` orders of the orders (let's call them **sequences** to avoid the double word). For each sequence, run two clocks:

```python
best = None
for seq in permutations(orders):
    printer = 0
    packer = 0
    for a, b in seq:
        printer += a
        packer = max(packer, printer) + b
    if best is None or packer < best:
        best = packer
```

Let's run a few sequences of the first sample by hand. Call the orders `A = (5, 9)`, `B = (4, 1)`, `C = (8, 5)`, `D = (1, 2)`.

```text
seq A B C D:  printer 5, 9, 17, 18    table 14, 15, 22, 24   -> 24
seq D B A C:  printer 1, 5, 10, 18    table 3, 6, 19, 24     -> 24
seq D A C B:  printer 1, 6, 14, 18    table 3, 15, 20, 21    -> 21
```

The last sequence gives 21, and trying all 24 sequences confirms that 21 is the best. Look at the table in that sequence: after `D` it waits only until minute 6, when `A` is printed, and from then on it never waits again.

This is our `solutions/brute.py`, and the same code on big inputs is our TLE solution `solutions/wrong-try-orders.py`: correct, but `n!` explodes. 10 orders give 3628800 sequences; 30000 orders are beyond any computer.

Let's look at the **complexity boxes**:

- `O(n log n)`: sort by the right key, then run the clocks once. Great, if a key exists.
- `O(n)`: no sort. Not likely: the sequence matters, and the input is in no order.
- `O(n! · n)`: what we have.

> **Note:** Don't decide yet which observation will help; look at all of them. "Short print good at the start, short pack good at the end" is the seed of the key.

### Optimal

Let's try the natural keys first, and check each one against the brute force.

**Wrong turn 1: "shortest print first".** It feeds the table as early as possible. Run it on `(2, 1) (3, 2)`: it prints `(2, 1)` first and ends at 7. **But this is a wrong answer!** The answer is 6. A short pack at the end matters more than a short print at the start.

**Wrong turn 2: "print minus pack, smallest first".** It is the key that splits students into two halls in the lesson, and it seems to capture both numbers. Run it on `(1, 2) (2, 4)`: the differences are -1 and -2, so `(2, 4)` goes first, and it ends at 8. **But this is a wrong answer too!** The answer is 7. The difference says how much an order "helps the table", but not when.

**Wrong turn 3: "longest pack first".** It gives the table big jobs early. Run it on `(1, 2) (2, 3)`: `(2, 3)` first ends at 7; `(1, 2)` first ends at 6. **Wrong again.**

The lesson for our toolbox: **with two numbers, guessing a key is a coin toss. Derive the key from the swap of two neighbours.**

So let's swap. Take two orders `i` and `j` next to each other, `i` just before `j`. When the pair starts, the printer is free at minute `P` and the table at minute `Q` (with `Q ≥ P`, or the table could be idle; it does not matter). After the pair, the **printer** is free at `P + a[i] + a[j]` in both sequences. So only the **table's** finish time can change. Let's compute it.

With `i` first, the table finishes `j` at the largest of three "chains" of work:

```text
Q + b[i] + b[j]                   the table was busy, then packs both
P + a[i] + b[i] + b[j]            i is printed, then both are packed
P + a[i] + a[j] + b[j]            both are printed, then j is packed
```

With `j` first:

```text
Q + b[j] + b[i]
P + a[j] + b[j] + b[i]
P + a[j] + a[i] + b[i]
```

The first line is the same in both. In the other two lines, subtract the common part `P + a[i] + a[j] + b[i] + b[j]`. With `i` first we are left with `max(-a[j], -b[i])`, which is `-min(a[j], b[i])`. With `j` first we are left with `-min(a[i], b[j])`.

Let's check the formula on numbers before we trust it. Take `(1, 2)` and `(2, 4)` with `P = Q = 0`. With `(1, 2)` first, the three chains are `0 + 2 + 4 = 6`, `0 + 1 + 2 + 4 = 7` and `0 + 1 + 2 + 4 = 7`: the table finishes at 7, as in our hand run. With `(2, 4)` first, they are `4 + 2 = 6`, `2 + 4 + 2 = 8` and `2 + 1 + 2 = 5`: the table finishes at 8. And the rule says `min(1, 4) = 1 ≤ min(2, 2) = 2`, so `(1, 2)` first is at least as good. It agrees.

So **`i` first is at least as good as `j` first when `min(a[i], b[j]) ≤ min(a[j], b[i])`**. That is the swap rule, and it is a famous result called **Johnson's rule** for two stations in a row.

It is easy to apply in this form:

1. **Group 1**: orders with `a < b` (they print faster than they pack). Put them **first**, sorted by **`a` ascending**.
2. **Group 2**: orders with `a ≥ b`. Put them **after**, sorted by **`b` descending**.

Why does this sorted sequence follow the swap rule for every neighbour pair `i` then `j`? Three cases:

- **Both in group 1, `a[i] ≤ a[j]`.** `min(a[i], b[j]) ≤ a[i]`. And `a[i] ≤ a[j]` and `a[i] < b[i]`, so `a[i] ≤ min(a[j], b[i])`. The rule holds.
- **Both in group 2, `b[i] ≥ b[j]`.** `min(a[i], b[j]) ≤ b[j]`. And `b[j] ≤ b[i]` and `b[j] ≤ a[j]`, so `b[j] ≤ min(a[j], b[i])`. The rule holds.
- **`i` in group 1, `j` in group 2.** `min(a[i], b[j])` is at most `a[i] < b[i]` and at most `b[j] ≤ a[j]`, so it is at most `min(a[j], b[i])`. The rule holds.

Now the usual finish. Take a best sequence. Bubble-sort it into Johnson's sequence: each step swaps two neighbours that are in the wrong order for Johnson's sequence, which means the later one should come first, and by the three cases the swap rule says the swap never makes the table later. The printer is unaffected. And a table that is free **earlier** (or at the same time) can never make any later order finish later. So Johnson's sequence is at least as good as the best one: it **is** a best sequence.

Why is "the table is free earlier" always good for the rest? Every later order finishes on the table at `max(table, printer) + b`. If `table` is smaller or equal, the `max` is smaller or equal, so this order finishes no later, and by the same reasoning every order after it too. The printer clock is not touched by the swap at all. So a swap that makes the pair end no later on the table makes **the whole sequence** end no later. This small monotone step is what lets a local swap prove a global answer.

A **recap**:

1. Split the orders: `a < b` into group 1, the rest into group 2.
2. Group 1 by `a` ascending, then group 2 by `b` descending.
3. Run the clocks: `printer += a`, `table = max(table, printer) + b`.

Here is the pseudocode:

```text
front = orders with a < b, sorted by a ascending
back  = orders with a >= b, sorted by b descending
printer = 0, table = 0
for each order (a, b) in front then back:
    printer = printer + a
    table = max(table, printer) + b
return table
```

Let's run it by hand on the first sample, from index 0. Group 1 (`a < b`): `(5, 9)` and `(1, 2)`, sorted by `a`: `(1, 2) (5, 9)`. Group 2 (`a ≥ b`): `(4, 1)` and `(8, 5)`, sorted by `b` descending: `(8, 5) (4, 1)`.

```text
order (1, 2):  printer 0 + 1 = 1     table max(0, 1) + 2 = 3
order (5, 9):  printer 1 + 5 = 6     table max(3, 6) + 9 = 15
order (8, 5):  printer 6 + 8 = 14    table max(15, 14) + 5 = 20
order (4, 1):  printer 14 + 4 = 18   table max(20, 18) + 1 = 21
answer: 21
```

That is 21, the same as the brute force. Watch the table: it waits from 3 to 6 for `(5, 9)`, and after that the printer is always ahead of it, so it never waits again. Johnson's sequence keeps the table busy.

Let's run `(1, 2) (2, 4)`, the trap for the difference key. Both are in group 1, sorted by `a`: `(1, 2) (2, 4)`.

```text
order (1, 2):  printer 1    table 3
order (2, 4):  printer 3    table 7
answer: 7
```

And `(2, 1) (3, 2)`, the trap for shortest print first. Both are in group 2, sorted by `b` descending: `(3, 2) (2, 1)`.

```text
order (3, 2):  printer 3    table 5
order (2, 1):  printer 5    table 6
answer: 6
```

And `(1, 2) (2, 3)`, the trap for longest pack first. Both in group 1, by `a`: `(1, 2) (2, 3)`.

```text
order (1, 2):  printer 1    table 3
order (2, 3):  printer 3    table 6
answer: 6
```

And `(4, 1) (1, 4)`, where the groups do all the work. `(1, 4)` is in group 1 and `(4, 1)` in group 2, so the sequence is `(1, 4) (4, 1)`:

```text
order (1, 4):  printer 1    table 5
order (4, 1):  printer 5    table 6
answer: 6
```

The table waits only for the first minute. While it packs `(1, 4)` for 4 minutes, the printer finishes `(4, 1)` in exactly those 4 minutes, and the last pack takes 1 minute.

**Remaining problem #1: orders with `a = b`.** We put them in group 2. Putting them in group 1 would also be fine: for such an order the swap rule holds either way. Any choice is correct as long as it is the same every time inside one sort.

**Remaining problem #2: the table clock.** The table finishes at `max(table, printer) + b`, never just `table + b` (it may have to wait for the print) and never `printer + b` (it may still be busy with the last order).

**Remaining problem #3: 64-bit clocks.** Both clocks can pass `2147483647` after three orders of `10^9` minutes. Use `long long` in C and C++, `long` in Java. In JavaScript, every value here stays below `2^53`, so a `Number` is exact.

**Remaining problem #4: the sort comparator in C.** A single comparator must put group 1 before group 2, sort group 1 by `a` ascending and group 2 by `b` descending. Our C reference does exactly that in `johnson()`.

**Remaining problem #5: "same order on both stations".** The statement forces it, but it is worth knowing that it costs nothing. For two stations it is a known fact that some best schedule uses one sequence for both: if the table packs two neighbouring orders in the other order than they were printed, printing them in the table's order instead never delays the table, because the order the table needs first is then ready sooner. So searching over sequences is enough.

## Writing The Solution

If the examples and the pseudocode are done, this part is easy. Some sanity checks before we write:

- Is group 1 **`a < b`**, sorted by **`a` ascending**? Yes.
- Is group 2 **`a ≥ b`**, sorted by **`b` descending**? Yes.
- Does group 1 come **before** group 2? Yes.
- Is the table clock **`max(table, printer) + b`**? Yes.
- Are both clocks **64-bit**? Yes.
- Does one order work? Yes: `a + b`.

[[code-tabs]]

> **Note:** See how short the loop is: two clocks and a `max`. The real work was the swap of two neighbours, written out as three chains of work. It looked messy, but almost everything cancelled, and what was left was a clean rule. That is what neighbour swaps usually do.

> **Note:** Three plausible keys failed here on examples with only two orders. Whenever a greedy needs a key, test it on all pairs of tiny orders against the brute force before trusting it. Two orders with numbers from 1 to 5 are only 625 cases, and they found every counter-example in this editorial.

## Testing / Reflection

Let's watch the code on the first sample, in Johnson's sequence. Each order is printed, then packed as soon as both the order and the table are ready.

[[visual:tshirt-dry-run]]

### What is the time complexity?

Splitting and sorting cost `O(n log n)`. Running the clocks is `O(n)`. The time complexity is `O(n log n)` per fest, and `O(N log N)` over the file with `N ≤ 10^5`, against `n!` for the brute force.

### What is the space complexity?

The two groups and the sequence: `O(n)`. The clocks are two numbers.

### Interesting observations

- The printer's finish times do not depend on how we interleave packing: only the **table** decides the answer. That is why the swap compared table times only.
- Johnson's rule reads like a story: start with orders that reach the table quickly and give it a lot to do (short print, long pack); end with orders that leave the table quickly (short pack).
- The key is **not** one number per order. It is a rule comparing two orders, `min(a[i], b[j])` against `min(a[j], b[i])`, turned into a sort by splitting into two groups.
- In the paratha problem the first station was a shared tawa and the second step ran in parallel; there the best key was the second step alone, longest first. Here the second step is a shared station too, and the key needs both numbers. One change in the setting, a different rule.
- Counting idle time makes the answer easy to explain: in the first sample the table packs for `9 + 1 + 5 + 2 = 17` minutes and waits for 4 (from 0 to 1 and from 3 to 6), and `17 + 4 = 21`. Every other sequence makes the table wait longer.
- If all orders had `a < b`, the answer would simply sort by `a`; if all had `a ≥ b`, by `b` descending. The two groups are the two halves of one idea.

### Common mistakes

- **Shortest print first.** Our `mixed` tests mix quick-print and quick-pack orders.
- **The difference key `a - b`.** Our `ratio` tests are full of pairs like `(1, 2) (2, 4)`.
- **Group 2 by `b` ascending.** The orders that pack quickest must go **last**, so group 2 is by `b` **descending**.
- **Forgetting the `max`.** `table + b` ignores waiting for the printer; `printer + b` ignores waiting for the table.
- **`int` clocks.** Our boundary test has three orders of `10^9` minutes.
- **Not resetting the clocks between fests.** The second fest would start at the first fest's finish minute.
- **Putting group 2 before group 1.** The orders that pack quickly would come first and leave the table idle at the end of the day.
- **Trying all sequences.** Correct, but even 15 orders are too many.

### Edge cases our tests check

One order, two equal orders, the largest values with clocks past `2147483647`, a tiny print with a huge pack against the reverse, the three traps `(1, 2) (2, 4)`, `(2, 1) (3, 2)` and `(1, 2) (2, 3)`, orders with `a = b`, a fest where every order is in group 1, one where every order is in group 2, and `2000` small fests in one file.

### Interview follow-ups

- "Print the sequence." Return group 1 then group 2, as indices.
- "The table may pack the orders in a different order than they were printed." For two stations this never helps: some best schedule uses the same order on both. Johnson's rule stays the answer.
- "There are three stations in a row." The problem becomes hard in general. A good answer mentions that Johnson's rule extends only in special cases, and offers a brute force or a heuristic for the rest.
- "There are two printers and one table." Now it is a different, harder problem; ask about the limits before you design.
- "Each order also has a deadline." Then the question changes from "finish early" to "finish on time", and Johnson's rule no longer answers it; ask what exactly must be minimised.
- "The printer needs 2 minutes to set up the screen before every order." Then each order simply needs `a + 2` minutes at the printer. Replace every `a` by `a + 2` and apply Johnson's rule to the new numbers: the groups may change, because an order with `a < b` can become one with `a + 2 ≥ b`.
- "Some orders must be printed before others." Precedence constraints break the simple sort; the honest answer is that the problem changes, and a DP over small sets may be needed.

**Reflection links a new idea to an old one: swap two neighbours, write down what changes, and let the algebra hand you the key; for two stations in a row it gives Johnson's rule, the same exchange argument that gave the ratio key and the difference key in the lesson, but this time the answer is a rule about pairs, made into a sort with two groups.**
