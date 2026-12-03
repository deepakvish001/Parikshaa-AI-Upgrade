## Problem

**For each order, there are `x` small snack packets of size 1, `y` big snack packets of size 2, and cartons that hold a total size of at most `c`. Print the fewest cartons that can hold all the packets.**

```
Input:
4
3 2 4
0 5 2
10 0 3
1 1 5

Output:
2
5
4
1
```

`3 2 4`: the total size is 3 + 2 · 2 = 7, so 1 carton of size 4 is not enough, and 2 cartons work: `2 + 2` in one, `1 + 1 + 1` in the other. `0 5 2`: each carton holds exactly 1 big packet, so 5 cartons. `10 0 3`: 10 small packets, 3 per carton, so 4 cartons. `1 1 5`: everything fits in 1 carton.

## Understand The Problem

Let's not jump to a solution. We will first understand the problem with a small system, because a calm reading now saves us from a wrong answer later.

> **Note:** In an interview, ask your questions before you write any code. In a contest, the statement is your only interviewer, so read it twice and write the answers to your questions on paper. A question that costs 10 seconds can save 30 minutes.

In our own words: a sweet shop in Indore packs namkeen for a wedding. Small packets take 1 unit of space and big packets take 2 units. A carton has room for `c` units. A packet cannot be cut in half, and it cannot sit in 2 cartons. Empty space inside a carton is allowed, but every carton we use costs money, even a nearly empty one. We want the smallest number of cartons.

Let us break the statement into parts and look at each part.

- **"Small packets of size 1" and "big packets of size 2".** There are only 2 sizes. A small packet fits into any free unit. A big packet needs 2 free units in the same carton. This difference will matter a lot.
- **"At most `c`".** A carton does not have to be full. But look at an odd `c`: a carton of size 5 takes 2 big packets and 1 unit stays empty unless a small packet fills it.
- **"Fewest cartons".** This is a minimum. For a minimum, we usually need 2 things: a reason why the answer cannot be smaller, and a way to reach it.
- **"`t` orders".** Each order is a separate small problem. The answer to 1 order does not change the answer to another.
- **"Print `t` lines".** The output is 1 number per order, in the same order as the input.

The function we will write looks like this:

```
function fewestCartons(x, y, c) { return boxes }
```

We do not know the solution yet. But we know the input (3 numbers per order), the output (1 number) and that the sizes are big, so the solution has to be a short formula or a very fast loop.

### Questions about the input

**Can the number of orders `t` be 0?** No. `1 ≤ t ≤ 10^4`. There is always at least 1 order, and there are at most 10,000 of them.

**Can `x` be 0?** Yes. An order can have only big packets, like `0 5 2`.

**Can `y` be 0?** Yes. An order can have only small packets, like `10 0 3`.

**Can both `x` and `y` be 0?** No. The constraints say `x + y ≥ 1`, so every order has at least 1 packet. That is why no answer is ever 0.

**How big can `x` and `y` be?** Up to 10^9 each.

**How big can `c` be?** From 2 up to 10^9.

**Can `c` be 1?** No. The smallest carton is 2, so every carton holds at least 1 big packet. This is important: it means a big packet can always be packed, so an answer always exists.

**Is `c` even or odd?** Both are possible. Keep this question in mind. A good problem setter does not choose a minimum like 2 for no reason, and an odd carton behaves differently from an even one.

**Can the total size overflow?** Yes. The total size is `x + 2y`, and it can be 10^9 + 2 · 10^9 = 3 · 10^9. A 32-bit `int` holds at most 2147483647, which is about 2.1 · 10^9. So 3 · 10^9 does not fit.

> **Note:** These questions look small, but they are important. If one answer changes, the solution changes. For example, if `c` were allowed to be 1, a big packet would fit nowhere and "no answer" would be possible. Always read the minimum of every number, not only the maximum.

### Questions about the output

**What does the output look like?** 1 whole number per order, 1 per line.

**What is the smallest answer?** 1, because every order has at least 1 packet.

**What is the largest answer?** If `c = 2` and `x = y = 10^9`, each carton holds 2 units. The total size is 3 · 10^9, so we need 1.5 · 10^9 cartons. That number alone fits in an `int`, but the sums on the way to it do not, so we use 64-bit numbers everywhere.

**Is the answer unique?** The number of cartons is unique. The way we fill them can differ, but we print only the count.

**Is there always an answer?** Yes, because `c ≥ 2`. Even 1 carton per packet is a valid packing, so the answer is at most `x + y`.

Now we have a basic understanding. Let us move to the solution.

> **Note:** If your solution fails later, come back to this part first. Most wrong answers come from a wrong reading of the input range, not from a wrong algorithm. Fix your system, not only your code.

## Coming Up With The Solution

We will not guess a formula. We will try small orders, look for patterns, and test every idea against them.

**The first question to ask:** what stops us from using fewer cartons? The first answer is space. `B` cartons have `B · c` units in all, and the packets need `x + 2y` units. So `B · c ≥ x + 2y`, which gives `B ≥ ceil((x + 2y) / c)`. Let us see if this bound alone is the answer. We try 6 examples, from easy to hard.

**Example 1:** `x = 3`, `y = 2`, `c = 4`. The answer is 2.

**Why this example?** It is the first sample, so it is a good place to begin. The total size is 3 + 4 = 7. One carton holds 4, so we need at least `ceil(7 / 4) = 2`. Can 2 cartons do it? Put both big packets in carton 1: `2 + 2 = 4`, full. Put the 3 small packets in carton 2: 3 of 4 units. Yes. In this example the space bound is the answer.

**Example 2:** `x = 10`, `y = 0`, `c = 3`. The answer is 4.

**Why this example?** Only small packets. This is the simplest kind of order, with nothing to think about except space. `ceil(10 / 3) = 4`, and 4 cartons hold `3 + 3 + 3 + 1`. A small packet fits into any free unit, so with only small packets the space bound is always reached.

**Example 3:** `x = 0`, `y = 3`, `c = 3`. The answer is 3.

**Why this example?** It is a tiny edge case: no small packets and an odd carton. The space bound says `ceil(6 / 3) = 2`. But a carton of size 3 holds only 1 big packet, because 2 big packets need 4 units. So 3 big packets need 3 cartons, and each one wastes 1 unit. The space bound is **not** the answer here. The samples never show this case.

**Example 4:** `x = 2`, `y = 3`, `c = 3`. The answer is 3.

**Why this example?** The same 3 big packets as Example 3, with 2 small packets added. We still need 3 cartons for the big packets. But now the wasted units are not wasted: the 2 small packets go into 2 of the 3 holes. So we do not need a 4th carton. The lesson: small packets should fill the holes that big packets leave.

**Example 5:** `x = 0`, `y = 5`, `c = 5`. The answer is 3.

**Why this example?** It is the same shape as Example 3, but bigger. A carton of size 5 holds at most 2 big packets, and 5 big packets need `ceil(5 / 2) = 3` cartons. The space bound says only `ceil(10 / 5) = 2`. Seeing 2 examples with the same trouble tells us this is a pattern, not an accident.

**Example 6:** `x = 1000000000`, `y = 1000000000`, `c = 2`. The answer is 1500000000.

**Why this example?** It is the largest case. The total size is 3 · 10^9 and every carton holds 2 units, so the answer is 1.5 · 10^9. This example tells us 2 things: we cannot place packets one by one, and we need 64-bit numbers.

Now we choose one example to work with. We pick **`x = 0`, `y = 3`, `c = 3`**. Why? It has a real answer, it is not trivial, it is small enough to hold in our head, and it already breaks the easy idea. A good chosen example is small, but not so small that it hides a problem.

**What do the examples show?**

- The answer is at least `ceil((x + 2y) / c)`, because the packets must fit in the total space.
- Sometimes the answer is larger than that (Examples 3 and 5).
- It was larger only with an odd `c` and only when there were few small packets (compare Examples 3 and 4).
- The answer is at least 1, and it can be as large as 1.5 · 10^9.
- Each order needs only a few operations, so the solution must be `O(1)` or close to it per order.

### Brute force

First we need a solution that is plainly correct, even if it is slow. We will use it to check every idea later.

Let us walk through the chosen example `0 3 3` from the start. We keep the set of all pairs `(small packed, big packed)` that can be reached with the cartons we have used so far. One carton can hold any `i` small and `j` big packets with `i + 2j ≤ c`. For `c = 3` these are `(0,0)`, `(1,0)`, `(2,0)`, `(3,0)`, `(0,1)` and `(1,1)`. We never count more than `x` or `y`, because extra packets do not exist.

- With 0 cartons: the set is `{(0,0)}`. The target is `(0,3)`. Not there yet.
- With 1 carton: since `x = 0`, only the big count changes. We can pack 0 or 1 big packets. The set is `{(0,0), (0,1)}`.
- With 2 cartons: `{(0,0), (0,1), (0,2)}`. Still no `(0,3)`.
- With 3 cartons: `(0,3)` appears. The answer is 3.

Here is the idea in pseudocode:

```
reach = {(0, 0)}; boxes = 0
while (x, y) not in reach:
    boxes += 1
    reach = {(min(x, a + i), min(y, b + j))
             for (a, b) in reach for every (i, j) with i + 2j <= c}
answer boxes
```

This brute force tries every possible content of every carton, so it cannot miss a better packing. That is why we trust it. Let us count its cost. The set can hold up to `(x + 1) · (y + 1)` pairs. One carton has about `c² / 4` possible contents. We repeat this for as many rounds as the answer. So the time is about `O(answer · x · y · c²)`, and the space is `O(x · y)`. For `x`, `y` and `c` near 10^9 this is hopeless. We run it only for values up to 12, and that is enough to check our other ideas. On the 4 orders of sample 1 and on Examples 1 to 5 it prints `2 5 4 1` and `2 4 3 3 3`, the answers we found by hand.

**What does this tell us about complexity?** Our cost has 4 factors multiplied together. The input is huge, so we need to reach `O(1)` or `O(log n)` per order. Let us recall what each complexity usually means:

- `O(n log n)`: sorting. Here there is nothing to sort in a single order.
- `O(n)`: one pass with a counter, set or map. There is nothing to scan: each order is just 3 numbers.
- `O(log n)`: binary search. This could work if we can answer "do `B` cartons suffice?" quickly.
- `O(1)`: a formula. This is the goal.

> **Note:** Do not worry about which of these boxes will help. Just keep them in mind. We will see below that 2 of them, the binary search and the formula, are very close relatives.

### A tempting wrong turn: only the space bound

The space bound feels like the whole story: "fill every carton to the top, only the last one is partly empty". The code is 1 line: `(x + 2y + c - 1) / c`. It prints the right answer for all of the samples. **But this gives the wrong answer!**

Let us run it on a few orders and compare with the true answer.

| `x y c` | space-only program | true answer |
|---|---|---|
| `3 2 4` | 2 | 2 |
| `10 0 3` | 4 | 4 |
| `2 3 3` | 3 | 3 |
| `0 3 3` | 2 | 3 |
| `0 5 5` | 2 | 3 |
| `0 7 7` | 2 | 3 |

It is right on `3 2 4`, `10 0 3` and `2 3 3`, and wrong on `0 3 3`, `0 5 5` and `0 7 7`. The greedy "every carton is full" is not always possible. With an odd `c` and too few small packets, a carton full of big packets has a hole that nothing can fill.

How rare is this bug? We checked every order with `x` and `y` from 0 to 8, `c` from 2 to 8, and `x + y ≥ 1`. There are 560 such orders, and the space-only program is wrong on 25 of them. All 25 have an odd `c`. That is 1 order in about 22, so a test file with only a few orders can miss it.

**The lesson:** a guess that fits the examples is not a proof. We made a guess, saw it work on 3 examples, and nearly stopped. Next time, we ask: "which input would make my answer too small?"

### A second wrong turn: separate cartons

Now we have learned that big packets are special. A new idea: "pack the big packets first in their own cartons, and then pack the small packets in new cartons". The formula would be `ceil(y / half) + ceil(x / c)` with `half = c / 2` rounded down.

Let us run it on sample 1. It prints `2 5 4 2`. The true answer is `2 5 4 1`. **Wrong again!** On `1 1 5`, the program uses 1 carton for the big packet and 1 carton for the small packet. But both fit together in 1 carton: `2 + 1 = 3 ≤ 5`.

This program is wrong on 216 of the 560 small orders, so it is a very bad idea, and even sample 1 shows it. The mistake is clear: the holes left by big packets are free space, and small packets should use them.

### A third wrong turn: small packets first

We learned that small packets must use the holes. So a third idea: "fill each carton to the top with small packets first, and put the big packets into whatever room is left". It sounds fair, because small packets are many and flexible.

It prints the right answer on sample 1: `2 5 4 1`. **But this gives the wrong answer!** Take `2 3 3`. The program puts both small packets into carton 1, which has 1 free unit left. A big packet needs 2 units, so it cannot go there. The 3 big packets need 3 new cartons, and the program prints 4. The true answer is 3: one big packet in each of 3 cartons, and the 2 small packets in the holes. Another failure is `4 3 5`: the program prints 3, and the true answer is 2. This program is wrong on 67 of the 560 small orders.

The small packets were poured in a way that destroyed the room for the big ones. A big packet needs 2 free units next to each other, and a small packet needs only 1. The picky one must choose its place first.

> **Note:** From these wrong turns we learn 3 things. The first idea ignored the shape of big packets. The second ignored the holes. The third filled the holes in the wrong order. The right solution has to respect all of them: big packets need 2 units together, and small packets fit into any hole. Our tool bag gets this line: "when items have 2 kinds, place the picky ones first, then fill the gaps with the flexible ones".

### Better

Let us try the idea from the last note directly. We fill cartons 1 at a time. In each carton, we put as many big packets as fit (at most `c / 2`, rounded down), and then fill the rest of that carton with small packets. We move to the next carton when this one is full or nothing is left.

Let us run it by hand on `7 5 5`. `half = 2`.

- Carton 1: 2 big packets (4 units), 1 free unit, so 1 small packet. Left: `x = 6`, `y = 3`.
- Carton 2: 2 big packets, 1 small packet. Left: `x = 5`, `y = 1`.
- Carton 3: 1 big packet (2 units), 3 free units, so 3 small packets. Left: `x = 2`, `y = 0`.
- Carton 4: 2 small packets. Left: nothing.

The answer is 4, and it matches the true answer. The simulation is correct, and here is why. It puts big packets into exactly `ceil(y / half)` cartons (call this `by_big`). If the small packets last through those cartons, every carton it opens is full except the last, so it uses `by_space` cartons. Otherwise it stops after `by_big` cartons. So it prints the larger of the 2 numbers. But it runs once per carton. For 1 order the answer can be 1,500,000,000, so the loop runs 1.5 · 10^9 times. With 10^4 orders that is 1.5 · 10^13 steps. At about 10^9 simple steps per second that is about 15,000 seconds, more than 4 hours. Far too slow. The time is `O(answer)` per order and the space is `O(1)`.

Now think about what the simulation tells us. If we can test "`B` cartons are enough" quickly, we can search for `B`. So the next question is: **when are `B` cartons enough?** That is the question the next part answers.

### Optimal

Each wrong turn looked at 1 reason for using many cartons. A correct answer must respect all of them. So we ask: what are all the reasons why `B` cartons might not be enough?

1. **Not enough space.** The cartons have `B · c` units, and the packets need `x + 2y`. We need `B · c ≥ x + 2y`.
2. **Not enough room for big packets.** A big packet needs 2 units in 1 carton, so a carton holds at most `half = floor(c / 2)` big packets. We need `B · half ≥ y`.

Written as bounds on `B`:

```
half = c / 2                      (integer division)
by_space = ceil((x + 2y) / c)
by_big = ceil(y / half)
answer = max(by_space, by_big)
```

We now prove that this is exactly the answer, in 2 parts.

**Part 1: fewer cartons cannot work.** Take any packing into `B` cartons. All packets sit inside the cartons, so the total size is at most `B · c`, and `B ≥ by_space`. Each carton holds at most `half` big packets, so all `y` big packets need `B · half ≥ y`, and `B ≥ by_big`. So any valid packing has `B ≥ max(by_space, by_big)`.

**Part 2: `B = max(by_space, by_big)` cartons always work.** We build a packing in 2 steps.

1. **Big packets first.** Put them into the `B` cartons, at most `half` per carton. This works because `B · half ≥ y`, since `B ≥ by_big`.
2. **Then small packets, into any free unit.** The free space left is `B · c - 2y`. Since `B ≥ by_space`, we have `B · c ≥ x + 2y`, so the free space is at least `x`. A small packet fits into any single free unit, so all `x` small packets find a place. It does not matter which cartons the free units are in.

Part 1 says the answer is at least `max(by_space, by_big)`. Part 2 says this many cartons are enough. So it is exactly the answer. The order "big first, small after" matters: big packets are picky, because they need 2 units in 1 carton, while small packets can go anywhere. If we placed small packets first, they could spoil the room for big ones, as the third wrong turn showed.

> **Note:** A greedy is only a guess until you prove 2 things: no answer can be smaller (lower bounds), and your construction reaches that number. If you cannot write the second part, look for a counterexample instead. In this problem the first wrong turn had the lower bound but no construction.

**Worked example A: `7 5 5`.** We computed this one by simulation, so let us now use the formula. `half = 2`. `by_space = ceil((7 + 10) / 5) = ceil(17 / 5) = 4`. `by_big = ceil(5 / 2) = 3`. The answer is `max(4, 3) = 4`. Why not 3? Three cartons have 15 units and the packets need 17. The construction for 4 cartons: deal the 5 big packets with at most 2 per carton: 2, 2, 1, 0. The used units are 4, 4, 2, 0, so the free units are 1, 1, 3, 5. That is 10 free units, and we need 7. Pour in the small packets: 1, 1, 3, 2. The cartons now hold 5, 5, 5 and 2 units, which adds up to 17. The program prints 4, and the brute force agrees.

**Worked example B: `0 7 7`.** `half = 3`. `by_space = ceil(14 / 7) = 2`. `by_big = ceil(7 / 3) = 3`. The answer is 3. Here the big-packet bound wins. Why can 2 cartons not work? They have room for at most 3 big packets each, 6 in all, and we have 7. The construction for 3 cartons: deal 3, 3, 1 big packets. No small packets are left to place, so the cartons are done. The first 2 cartons hold 6 of 7 units, and the last one holds 2 of 7. The program prints 3.

**Worked example C: `5 4 6`.** `half = 3`. `by_space = ceil((5 + 8) / 6) = ceil(13 / 6) = 3`. `by_big = ceil(4 / 3) = 2`. The answer is 3. Here the space bound wins. Construction: deal 3, 1, 0 big packets. The used units are 6, 2, 0, so the free units are 0, 4, 6. Pour in 5 small packets: 4 into carton 2, 1 into carton 3. The cartons hold 6, 6 and 1 units, which adds up to 13. The program prints 3.

We can check our earlier examples as well. Example 3: `by_space = 2`, `by_big = ceil(3 / 1) = 3`, answer 3. Example 4: `by_space = ceil(8 / 3) = 3`, `by_big = 3`, answer 3. Example 5: `by_space = 2`, `by_big = ceil(5 / 2) = 3`, answer 3. Example 1: `by_space = 2`, `by_big = ceil(2 / 2) = 1`, answer 2. Example 6: `half = 1`, `by_space = ceil(3000000000 / 2) = 1500000000`, `by_big = 1000000000`, answer 1500000000.

Here is a table with only big packets, so that we can see when the 2 bounds differ:

| `y` | `c` | space bound | big-packet bound | true answer |
|---|---|---|---|---|
| 4 | 4 | 2 | 2 | 2 |
| 3 | 3 | 2 | 3 | 3 |
| 5 | 5 | 2 | 3 | 3 |
| 7 | 7 | 2 | 3 | 3 |
| 6 | 2 | 6 | 6 | 6 |

**When does `by_big` win?** For an even `c`, `half · 2 = c`, so `by_big = ceil(2y / c) ≤ by_space`, and the space bound is always the answer. Only an odd `c` can make `by_big` larger, and only when there are not enough small packets to fill the 1-unit holes. That is exactly why random samples with even cartons never show the bug.

**The link with binary search.** The proof says: `B` cartons are enough if and only if `B · half ≥ y` and `B · c ≥ x + 2y`. Both conditions only get easier when `B` grows, so "enough" is monotone. We could binary search for the smallest `B` in about 31 steps, from 1 up to `x + y`. But each condition is also easy to solve for `B` by itself, and that gives the 2 ceilings above. The formula is the same answer without the loop.

**Ceiling without floating point.** For positive whole numbers, `ceil(p / q)` is `(p + q - 1) / q` with integer division. Never use floating point for it here. A real program that used `c / 2.0` as the size of `half` prints 2 for `0 3 3`, because `3 / 1.5 = 2`. It treats half a packet as real, and the true answer is 3. The same family of mistake is the ceiling `(y + half) / half`, which is 1 too large when `y` is a multiple of `half`: it prints 6 for `0 5 2` instead of 5, and fails sample 1.

**Recap.** We found 3 things.

1. Space gives a lower bound: `by_space`.
2. The shape of big packets gives a second lower bound: `by_big`.
3. The answer is the maximum of the 2, and a "big first, small after" packing reaches it.

**Pseudocode:**

```
for each order (x, y, c):
    half = c / 2
    by_space = (x + 2*y + c - 1) / c
    by_big = (y + half - 1) / half
    print max(by_space, by_big)
```

Everything is in 64-bit, and `half ≥ 1` because `c ≥ 2`, so there is no division by zero. If `y = 0`, `by_big = (0 + half - 1) / half = 0`, which is fine, because the maximum then takes `by_space`.

## Writing The Solution

If the examples and the pseudocode are done, this part is easy. Here is a checklist from the statement, before typing:

- Do we take the maximum of both bounds, not only the space bound?
- Is `half` computed with integer division, `c / 2`?
- Do we compute the ceilings with `(p + q - 1) / q`, never with floating point?
- Are all values and all sums in 64 bits in C++ and Java?
- Is every variable used, and is `t` read first?
- Do we print 1 number per line, 1 line per order, and nothing else?
- What happens if `y = 0`? Then `by_big = 0` and the answer is `by_space`.

**Reading the input in C++.** The input is 1 integer, then `t` lines with 3 integers. We read all numbers with `cin`, and we make the numbers `long long`. We also switch off the connection between `cin` and the C input functions:

```cpp
ios::sync_with_stdio(false);
cin.tie(nullptr);
int t;
cin >> t;
while (t--) {
    long long x, y, c;
    cin >> x >> y >> c;
    // ... compute and append to the answer
}
```

Without the first 2 lines, 3 · 10^4 numbers are still fast enough, but this habit costs nothing and saves us in larger problems. The type of `x`, `y` and `c` is the most important thing. If they were `int`, `x + 2 * y` (up to 3 · 10^9) would overflow; `2 * y` alone just fits, which makes the bug easy to miss. We also collect the answers in 1 `string` and print once at the end, so we do not flush the output 10^4 times.

**Reading the input in Java.** `Scanner` is slow, so we use `BufferedReader` with `StringTokenizer`, and a small helper that reads the next number as a `long`:

```java
static BufferedReader br;
static StringTokenizer st;

static long next() throws IOException {
    while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
    return Long.parseLong(st.nextToken());
}
```

The helper keeps reading new lines until there is another token. We call `next()` 3 times for each order and keep the results in `long` variables. In Java `int * int` overflows silently, so a `long` is the only safe type for `x + 2 * y`. We append every answer to a `StringBuilder` and print it once.

Now the final code. All 5 versions compute the 2 bounds with integer ceiling division and print the larger one. None of them places packets one by one, because the proof tells us that the formula is exact.

[[code-tabs]]

> **Note:** See how short this part is. The real work was in thinking: the code has 3 lines of logic. Most of our time went into the proof and the examples, and that is the right place to spend it.

## Testing / Reflection

Let us watch the code on 4 orders: `3 2 4`, `0 3 3`, `2 3 3` and `0 7 7`. The second one is the order this whole editorial is about.

[[visual:carton-bounds-dry-run]]

For `3 2 4`, `half = 2`, the space bound is `ceil(7 / 4) = 2` and the big-packet bound is `ceil(2 / 2) = 1`: answer 2, and the space bound wins. For `0 3 3`, `half = 1`, the space bound is `ceil(6 / 3) = 2` and the big-packet bound is `ceil(3 / 1) = 3`: answer 3, and now the big-packet bound wins. For `2 3 3`, `half = 1`, the space bound is `ceil(8 / 3) = 3` and the big-packet bound is 3: answer 3, a tie. For `0 7 7`, `half = 3`, the space bound is `ceil(14 / 7) = 2` and the big-packet bound is `ceil(7 / 3) = 3`: answer 3, the big-packet bound wins again. The space-only guess is right on the 1st and 3rd orders and wrong on the 2nd and 4th, which is why it passes the samples but fails here.

The real test starts after the samples. Let us pick orders that are made to break each wrong idea:

- `0 3 3`: odd `c` and only big packets. Answer 3. The space-only guess says 2.
- `2 3 3`: the small packets fit into the holes. Answer 3. Packing small and big packets in separate cartons says 4, and so does "small packets first".
- `1000000000 1000000000 2`: the total size is 3 · 10^9. Answer 1500000000. An `int` sum wraps around to -1294967296, and the Java program with `int` prints 1000000000.
- `1 0 1000000000`: 1 small packet in a giant carton. Answer 1.
- `1 0 2`: the smallest order. Answer 1.

We then ran the stress test: the brute force against our solution on 300 files of 20 random orders each, with `x` and `y` from 0 to 8 and `c` from 2 to 8.

```
for i in $(seq 1 300); do
  echo "$i 20 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  python3 reference.py < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; cat t.in; break; }
done
```

All 300 files matched. With the space-only program in place of the reference, 173 of the 300 files differed, and the very first file already did. This is the real value of a brute force: it does not believe in our greedy, it simply tries every packing.

**Common mistakes and their verdicts.** Each wrong program from this editorial gets a different verdict, and only the right one passes everything.

| Program | Verdict | Where it fails |
|---|---|---|
| Space bound only | Wrong Answer | passes all 3 samples; fails `0 3 3`, `0 5 5`, `0 7 7` and every odd `c` test with many big packets |
| Separate cartons for small and big | Wrong Answer | fails sample 1, at `1 1 5` |
| Small packets first | Wrong Answer | passes sample 1; fails `2 3 3` and `4 3 5` |
| Right formula in 32-bit `int` | Wrong Answer | fails sample 2, where `x + 2y` wraps: prints 2 instead of 3 |
| `c / 2.0` in the big-packet bound | Wrong Answer | `0 3 3` prints 2 instead of 3 |
| `(y + half) / half` as the ceiling | Wrong Answer | `0 5 2` prints 6 instead of 5, so sample 1 fails |
| One carton per loop step | Time Limit Exceeded | answers near 1.5 · 10^9 per order |

**Time complexity:** `O(1)` per order, `O(t)` in total. We do a fixed number of additions, divisions and 1 comparison per order, and `t` is at most 10^4.

**Space complexity:** `O(1)` besides the output, which has `t` numbers. We only keep a few `long` values.

**Interesting observations:**

- **2 lower bounds, 1 answer.** The fewest cartons is the maximum of "enough space" and "enough slots for big packets". Each bound alone is wrong on some inputs.
- **The picky items go first.** Big packets need 2 units together; small packets fit anywhere. Placing the picky ones first is what makes the construction work, and placing them last is what broke the third wrong turn.
- **Even `c` hides the problem.** With an even carton size the space bound is always the answer, so a bug can survive many tests. Only an odd `c` shows it.
- **A brute force on tiny inputs is a lie detector.** We did not trust our formula until it agreed with the brute force on all small orders.
- **The size of the numbers is part of the problem.** With `x`, `y` up to 10^9, the total size passes 2^31, so the type of the variable is a design decision.

### Two variants, solved

Let us solve 2 nearby questions with the same tools.

**Variant 1: how many small packets can we add for free?** Suppose we have only `y` big packets and cartons of size `c`. We use the fewest cartons for them, `B = ceil(y / half)`. How many small packets can join them without needing an extra carton? The free space is `B · c - 2y`, and a small packet takes any free unit, so the answer is exactly `B · c - 2y`. Check with `y = 3`, `c = 3`: `half = 1`, `B = 3`, free space `9 - 6 = 3`. So 3 small packets are free. We confirm with the program: `3 3 3` prints 3, and `4 3 3` prints 4. The 4th small packet really needs a new carton.

**Variant 2: how many big packets fit in `B` cartons?** Suppose we have `B` cartons of size `c` and `x` small packets. What is the largest `y` such that everything still fits in `B` cartons? Both conditions must hold: `y ≤ B · half` and `x + 2y ≤ B · c`, which is `y ≤ floor((B · c - x) / 2)`. So the answer is the smaller of the 2 numbers. Take `B = 3`, `c = 5`, `x = 4`: `B · half = 6` and `floor((15 - 4) / 2) = 5`. The largest `y` is 5. The program agrees: `4 5 5` prints 3, but `4 6 5` prints 4. Here the space condition is the tight one.

This is the same pair of bounds, read backwards. If a problem asks "how many fit", solve each bound for the unknown and take the smaller answer.

### Related problems

`any-valid-split` in this chapter also rests on a greedy that is proved before it is trusted, and `greedy-coin-gifts` from earlier in S3 is a greedy that is correct only because of a short exchange proof.

### Interview follow-ups

- **What if there are also packets of size 3?** Then big packets of size 3 and 2 compete for space in a carton, and the 2 bounds are no longer enough on their own. "Picky first" is no longer enough: placing size 3, then size 2, then size 1 is wrong. Take `c = 7`, 2 packets of size 3 and 4 packets of size 2. Largest first puts `3 + 3` in carton 1 (a hole of 1 unit), `2 + 2 + 2` in carton 2 and the last 2 in carton 3, so 3 cartons. But `3 + 2 + 2` twice needs only 2. The answer then needs a search over carton contents, like our brute force, or a new lower bound proved with a construction. Check any formula against the brute force first.
- **What if `c = 1` were allowed?** Then a big packet fits in no carton at all. The answer would be `-1` (impossible) when `y > 0`, and simply `x` when `y = 0`. Our formula would divide by `half = 0`, which is why the statement starts at `c = 2`. In your own problems, always check what a formula does at the smallest allowed value.
- **What if every carton must be completely full?** Then the number of cartons is forced: `B = (x + 2y) / c`. It is possible only if `c` divides `x + 2y` and, for an odd `c`, `x ≥ B`, because each carton then needs an odd number of small packets. Otherwise the answer is `-1`. The max formula does not apply here.
- **What if we must print the content of each carton?** Follow the construction: deal big packets round robin, at most `half` per carton, then pour small packets into the free units. It runs in `O(B)` for `B` cartons, which is only practical when the answer is small.
- **How would you prove it to an interviewer in one minute?** Say: "Any packing needs `B · c ≥ x + 2y` and `B · half ≥ y`, so the maximum of the 2 ceilings is a lower bound. The big packets first, then the small ones in free units, reaches it." Those 2 sentences are the whole proof.

**The trap this problem trains: an unproven greedy that fits the samples.** Before every submit, write down why your greedy cannot be beaten (the lower bounds) and how it is reached (a construction). If 1 of the 2 is missing, try small inputs against a brute force until you find the case it misses.

**Find every lower bound, take the largest, and prove a packing reaches it: a greedy that only fits the samples is still a guess.**
