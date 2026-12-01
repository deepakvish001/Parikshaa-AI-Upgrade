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

In our own words: a sweet shop in Indore packs namkeen for a wedding. Small packets take 1 unit of space, big packets take 2 units, and a carton has `c` units. A packet cannot be cut in half or put in 2 cartons. We want the smallest number of cartons. Empty space inside a carton is allowed, but every carton we use counts, even a nearly empty one.

The phrases that matter:

- **"size 1" and "size 2".** Only 2 sizes. A small packet fits into any free unit. A big packet needs 2 free units in the same carton.
- **"at most `c`".** A carton does not have to be full. But a carton with an odd `c` can never be filled with big packets alone: `c = 5` takes 2 big packets and leaves 1 unit empty.
- **"`2 ≤ c`".** Every carton can take at least 1 big packet, so there is always an answer.
- **"`x`, `y` up to 10^9".** The total size `x + 2y` can reach 3 · 10^9. That is more than an `int` holds, so in C++ and Java we use 64-bit numbers. There are up to 10^4 orders, and we can afford only a few steps for each.

**The clue in the statement.** "Fewest cartons" with only 2 packet sizes and huge counts says: there is no time to place packets one by one, so the answer must be a formula. The way to find such a formula is to look for every reason why fewer cartons cannot work, the lower bounds, and then show that the largest of them can always be reached. That is a greedy with a proof. The danger is to stop after the first lower bound, because it fits every sample.

> **Note:** For a "fewest boxes" problem, collect all the reasons why the answer cannot be smaller. Each reason is a lower bound. If you can also build a packing that uses exactly the largest bound, you have the answer.

## Coming Up With The Solution

**The first question to ask:** what stops us from using fewer cartons? The first answer is space. `B` cartons have `B · c` units in all, and the packets need `x + 2y` units. So `B · c ≥ x + 2y`, and `B ≥ ceil((x + 2y) / c)`. Let us see whether this bound alone is the answer.

**Example 1:** `x = 3`, `y = 2`, `c = 4` → 2.

**Why this example?** It is the first sample. The total is 7, and `ceil(7 / 4) = 2`. Can 2 cartons do it? Put both big packets in carton 1: `2 + 2 = 4`, full. Put the 3 small packets in carton 2: 3 of 4 units. Yes. Here the space bound is the answer.

**Example 2:** `x = 10`, `y = 0`, `c = 3` → 4.

**Why this example?** Only small packets. `ceil(10 / 3) = 4`, and 4 cartons hold `3 + 3 + 3 + 1`. With only size 1, any free unit can be used, so the space bound is always reached.

**Example 3:** `x = 0`, `y = 3`, `c = 3` → 3.

**Why this example?** The space bound says `ceil(6 / 3) = 2`. But a carton of size 3 holds only 1 big packet: 2 big packets need 4 units. So 3 big packets need 3 cartons, and each of them wastes 1 unit. The space bound is **not** the answer here. This is the case the samples do not show.

**Example 4:** `x = 2`, `y = 3`, `c = 3` → 3.

**Why this example?** The same 3 big packets as Example 3, plus 2 small packets. We still need 3 cartons for the big packets. But the 3 wasted units are free for small packets: the 2 small packets go into 2 of the gaps. So 3 cartons are enough, and we do not need a 4th carton for the small ones. Small packets should fill the holes that big packets leave.

**Example 5:** `x = 0`, `y = 5`, `c = 5` → 3.

**Why this example?** A carton of size 5 holds at most 2 big packets. 5 big packets need `ceil(5 / 2) = 3` cartons. The space bound says only `ceil(10 / 5) = 2`.

So there is a second reason why fewer cartons cannot work. A carton takes at most `floor(c / 2)` big packets, because each one needs 2 units. So `B` cartons take at most `B · floor(c / 2)` big packets, and we need `B ≥ ceil(y / floor(c / 2))`.

Here are both bounds for a few orders with only big packets, so that we can see when they differ:

| `y` | `c` | space bound | big-packet bound | true answer |
|---|---|---|---|---|
| 4 | 4 | 2 | 2 | 2 |
| 3 | 3 | 2 | 3 | 3 |
| 5 | 5 | 2 | 3 | 3 |
| 7 | 7 | 2 | 3 | 3 |
| 6 | 2 | 6 | 6 | 6 |

With an even `c` the 2 bounds agree. With an odd `c` the big-packet bound can be larger.

**The tempting wrong turn.** The space bound feels like the whole story: "fill every carton to the top, only the last one is partly empty". The code `(x + 2y + c - 1) / c` is 1 line, and it prints the right answer for all the samples. **But this gives the wrong answer!** On `x = 0`, `y = 3`, `c = 3` it prints 2, and the true answer is 3. The greedy "every carton is full" is not always possible: with an odd `c` and too few small packets, cartons full of big packets have a hole that nothing fills. The guess was never proved; it only fit the examples we happened to try.

### Brute force

To check any formula, we need a solution that is plainly correct. We fill cartons 1 at a time. 1 carton can hold any `i` small and `j` big packets with `i + 2j ≤ c`. We keep the set of all pairs `(small packed, big packed)` that can be reached with the cartons so far, never counting more than `x` or `y`. The first number of cartons that reaches `(x, y)` is the answer.

```
reach = {(0, 0)}; boxes = 0
while (x, y) not in reach:
    boxes += 1
    reach = {(min(x, a + i), min(y, b + j))
             for (a, b) in reach for every (i, j) with i + 2j <= c}
answer boxes
```

It tries every possible content of every carton, so it cannot miss a better packing. But the set can hold `(x + 1) · (y + 1)` pairs, and for `x`, `y` up to 10^9 that is hopeless. We run it only for values up to 12.

### Optimal

The answer is the larger of the 2 lower bounds:

```
half = c / 2                      (integer division)
by_space = ceil((x + 2y) / c)
by_big = ceil(y / half)
answer = max(by_space, by_big)
```

**Proof, part 1: fewer cartons cannot work.** Any packing into `B` cartons has room for the total size, so `B ≥ by_space`. And each carton holds at most `half` big packets, so `B ≥ by_big`. So `B ≥ max(by_space, by_big)`.

**Proof, part 2: `B = max(by_space, by_big)` cartons always work.** We build the packing in 2 steps.

1. **Big packets first.** Put them into the `B` cartons in turn, at most `half` per carton. This works because `B · half ≥ y`, since `B ≥ by_big`.
2. **Then small packets, into any free unit.** The free space left is `B · c - 2y`. Since `B ≥ by_space`, we have `B · c ≥ x + 2y`, so the free space is at least `x`. A small packet fits into any single free unit, so all `x` small packets find a place.

Both parts together show that `max(by_space, by_big)` is exactly the fewest number of cartons. The order "big first, small after" matters in the proof: big packets are the picky ones, since they need 2 units in 1 carton, while small packets can go anywhere.

**The construction on Example 4.** `x = 2`, `y = 3`, `c = 3`, so `half = 1` and `B = 3`. Step 1 puts 1 big packet into each of the 3 cartons: each carton now has 2 of 3 units used. Step 2 has 3 free units, 1 in each carton, and 2 small packets to place: they go into cartons 1 and 2. Carton 3 keeps 1 empty unit. Nothing is left over, and we used exactly `B` cartons.

**Checking the examples.** Example 3: `by_space = 2`, `by_big = ceil(3 / 1) = 3`, answer 3. Example 4: `by_space = ceil(8 / 3) = 3`, `by_big = 3`, answer 3. Example 5: `by_space = 2`, `by_big = ceil(5 / 2) = 3`, answer 3. Example 1: `by_space = 2`, `by_big = ceil(2 / 2) = 1`, answer 2.

**When does `by_big` win?** For an even `c`, `half · 2 = c`, so `by_big = ceil(2y / c) ≤ by_space`: the space bound is always the answer. Only an odd `c` can make `by_big` larger, and only when there are not enough small packets to fill the 1-unit holes. That is exactly why random samples with even cartons never reveal the bug.

**Why not just simulate?** A natural program fills 1 carton at a time: as many big packets as fit, then small packets in the rest, then the next carton. This simulation is actually correct, because it follows our construction carton by carton. But it runs once per carton, and the answer can be 1500000000 cartons for 1 order. With 10^4 orders that is far too slow. The formula gives the same number in a few operations. A simulation is a good way to check the formula on small inputs, and that is what our brute force does in a more careful way.

**Ceiling without floating point.** For positive whole numbers, `ceil(p / q)` is `(p + q - 1) / q` with integer division. Never use `ceil((double)p / q)`: with `p` up to 3 · 10^9 a `double` is exact, but the habit breaks for 64-bit values above 2^53.

> **Note:** A greedy is only a guess until you prove 2 things: no answer can be smaller (lower bounds), and your construction reaches that number. If you cannot write the second part, look for a counterexample instead.

**C++ details.** Read `x`, `y` and `c` as `long long`. Then `x + 2 * y + c - 1` is computed in 64 bits; it reaches about 4 · 10^9, past the `int` limit of 2147483647. Print with 1 string built in the loop.

**Java details.** Use `long` for all 3 values and for both bounds. `int x + 2 * y` with `x = y = 10^9` wraps to a negative number. Read with `BufferedReader` and `StringTokenizer`.

## Writing The Solution

A checklist from the statement, before typing:

- Do we take the maximum of both bounds, not only the space bound?
- Is `half` computed with integer division, `c / 2`?
- Are all sums done in 64 bits in C++ and Java?
- Do we print 1 number per line, 1 line per order?

[[code-tabs]]

All 5 versions compute the 2 bounds with integer ceiling division and print the larger one. None of them places packets one by one; the proof tells us that the formula is exact.

## Testing / Reflection

Let us watch the code on sample 1: the orders `3 2 4`, `0 5 2`, `10 0 3` and `1 1 5`.

[[visual:carton-bounds-dry-run]]

For `3 2 4`, the space bound is 2 and the big-packet bound is 1: answer 2. For `0 5 2`, both bounds are 5. For `10 0 3`, the space bound is 4 and the big-packet bound is 0: answer 4. For `1 1 5`, both bounds are 1. In all 4 orders the space bound is at least as big as the other, which is exactly why the space-only guess passes this sample.

First, run the samples. Then check by hand some orders picked to break each wrong idea:

- `0 3 3`: odd `c` and only big packets. Answer 3, the space-only guess says 2.
- `2 3 3`: the small packets fit into the holes. Answer 3. Packing small and big packets in separate cartons says 4.
- `1000000000 1000000000 2`: the total size is 3 · 10^9. Answer 1500000000. An `int` sum wraps around.
- `1 0 1000000000`: 1 small packet in a giant carton. Answer 1.

The hidden tests also contain whole files of orders with an odd `c` and many big packets, built so that the big-packet bound wins; and orders with `x` and `y` close to 10^9, so that the total size passes 2^31. Each wrong idea meets at least 1 test made for it.

Then the stress test: the brute force against our solution on many random orders with `x` and `y` from 0 to 8 and `c` from 2 to 8.

```
for i in $(seq 1 300); do
  echo "$i 20 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  ./ref < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; cat t.in; break; }
done
```

All 300 rounds matched. With the space-only program in place of `./ref`, the loop stopped in the first round: among 20 random small orders there was already one with an odd `c` and more big packets than the small ones could balance. This is the real value of a brute force: it does not believe in our greedy, it simply tries every packing.

> **Note:** If your formula passes the samples, still ask: "which input would make my formula too small?" Then build that input by hand, or let a brute force on tiny inputs find it for you.

**Time complexity:** O(1) per order, O(t) in total.

**Space complexity:** O(1).

Interesting observations:

- **2 lower bounds, 1 answer.** The fewest cartons is the maximum of "enough space" and "enough slots for big packets".
- **The picky items go first.** Big packets need 2 units together; small packets fit anywhere. Placing the picky ones first is what makes the construction work.
- **Even `c` hides the problem.** With an even carton size the space bound is always the answer, so a bug can survive many tests.

Common mistakes:

- Printing only `ceil((x + 2y) / c)`.
- Packing small and big packets in separate cartons, which wastes the holes.
- Computing `x + 2y` in a 32-bit `int`.
- Using `c / 2.0` or `ceil` with doubles instead of integer ceiling division.

**The trap this problem trains: an unproven greedy that fits the samples.** "Fill every carton completely" is a natural greedy, and the 3 samples agree with it. But it is not always possible, and `0 3 3` shows it: 2 cartons have 6 units, yet only 1 big packet fits per carton. Before every submit, write down why your greedy cannot be beaten (the lower bounds) and how it is reached (a construction); if 1 of the 2 is missing, try small inputs against a brute force until you find the case it misses.

Related problems: `any-valid-split` in this chapter also rests on a greedy that is proved before it is trusted, and `greedy-coin-gifts` from earlier in S3 is a greedy that is correct only because of a short exchange proof.

Interview follow-ups:

- **What if there are also packets of size 3?** Then big packets of size 3 and 2 compete for space in a carton, and the bounds are no longer enough on their own; place size-3 packets first, then size 2, then size 1, and check small cases with a brute force before trusting a formula.
- **What if `c = 1` were allowed?** Then a big packet fits in no carton at all. The answer would be `-1` (impossible) when `y > 0`, and simply `x` when `y = 0`. Our formula would divide by `half = 0`, which is why the statement starts at `c = 2`; in your own problems, always check what a formula does at the smallest allowed value.
- **What if every carton must be completely full?** Then the total `x + 2y` must be a multiple of `c`, and with an odd `c` every carton needs at least 1 small packet. The answer becomes a feasibility check plus the formula.
- **What if we must print the content of each carton?** Follow the construction: deal big packets round robin, at most `half` per carton, then pour small packets into the free units. It runs in O(B) for `B` cartons, which is only practical when the answer is small.

**Find every lower bound, take the largest, and prove a packing reaches it: a greedy that only fits the samples is still a guess.**
