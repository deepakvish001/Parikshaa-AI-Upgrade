## Problem

**For each shipment of sock bundles, where bundle `i` holds `a_i` socks of colour `c_i`, print how many pairs of the same colour Farhan can make, and the fewest extra socks he must buy so that no sock is left without a partner.**

```
Input:
3
3
1 5
2 4
1 2
1
3 1
4
4 3
5 3
4 3
5 1

Output:
5 1
0 1
5 0
```

In the first shipment, colour 1 has 5 + 2 = 7 socks and colour 2 has 4. That gives 3 + 2 = 5 pairs, and 1 sock of colour 1 is left alone, so Farhan buys 1 more. The second shipment is a single sock: 0 pairs, 1 sock to buy. In the third shipment, colour 4 has 6 socks and colour 5 has 4: 3 + 2 = 5 pairs, and nothing is left over.

## Understand The Problem

In our own words: a mill sends Farhan bundles of socks. Each bundle has 1 colour and a count. Bundles of the same colour may arrive more than once, and they are not next to each other in the list. Farhan pairs socks of the same colour. We print 2 numbers per shipment: the number of pairs, and how many socks are left with no partner. Each lonely sock needs exactly 1 bought sock of its colour, so the number of lonely socks is also the fewest socks to buy.

The phrases that matter:

- **"Several bundles may have the same colour".** This is the heart of the problem. The 2 bundles `1 5` and `1 2` in the first sample are both colour 1. Alone, each bundle leaves 1 lonely sock. Together they make 7 socks, which is 3 pairs and only 1 lonely sock. So we must add up the socks of each colour first, and pair them after.
- **"`1 ≤ c_i ≤ 100`".** There are at most 100 colours. That is a very small number. We can keep 1 counter for every colour in a plain array of size 101.
- **"`1 ≤ a_i ≤ 10^9`" and "the sum of `n` is at most `2 · 10^5`".** A single bundle fits in a 32-bit `int`. But a colour can appear in many bundles. 2 · 10^5 bundles of 10^9 socks each make 2 · 10^14 socks. That number does not fit in an `int`.
- **"`t` shipments".** Each shipment starts again from an empty warehouse. Socks of shipment 1 never pair with socks of shipment 2.

What is the fewest number of socks to buy? A colour with an even total pairs up fully. A colour with an odd total has exactly 1 lonely sock, and buying 1 sock of that colour fixes it. Buying fewer cannot work, because that lonely sock has no partner. So the answer is the number of colours whose total is odd.

Here is the third shipment of sample 1 as a small table. It shows how the 2 answers come from the totals per colour, and not from the bundles:

| colour | bundles | total | pairs | lonely |
|---|---|---|---|---|
| 4 | 3 and 3 | 6 | 3 | 0 |
| 5 | 3 and 1 | 4 | 2 | 0 |
| all | 4 bundles | 10 | 5 | 0 |

Each of the 4 bundles has an odd count, and yet no sock is lonely in the end. The lonely sock of 1 bundle finds its partner in another bundle of the same colour.

**The clue in the statement.** 3 small things in the statement point to the tool. First, "the same colour may appear in several bundles": we need to group by colour, which means a count per colour. Second, "colours from 1 to 100": the colour itself can be an index into an array, so we need no map and no sorting. Third, "up to 10^9 socks per bundle" together with "up to 2 · 10^5 bundles": the totals can grow past 2 · 10^9, so every counter must be 64-bit. When a statement gives you small labels and big counts, think "frequency array of 64-bit counters".

> **Note:** A small range of labels, like colours 1 to 100, is a hint to use an array indexed by the label. A large count per item, like 10^9, is a hint that sums of those counts need `long long` in C++ and `long` in Java.

## Coming Up With The Solution

**The first question to ask:** does the order of the bundles matter? No. Pairs only care about colour. So we can collect the socks of each colour into 1 heap, and only then pair them. Let us test this idea on small cases.

**Example 1:** bundles `1 5`, `2 4`, `1 2` → `5 1`.

**Why this example?** It is the first sample, and it shows why we must merge by colour. Colour 1 has 5 + 2 = 7 socks: 3 pairs and 1 lonely sock. Colour 2 has 4 socks: 2 pairs. Total: 5 pairs, 1 sock to buy. If we paired each bundle on its own, the bundle `1 5` would give 2 pairs and 1 lonely sock, and `1 2` would give 1 pair. That is only 2 + 2 + 1 = 5 pairs here too, but 2 lonely socks of colour 1, which would make us buy 2 socks instead of 1.

**Example 2:** bundles `4 3`, `5 3`, `4 3`, `5 1` → `5 0`.

**Why this example?** Every bundle here has an odd count. Paired 1 bundle at a time, they would give 1 + 1 + 1 + 0 = 3 pairs and 4 lonely socks. Merged, colour 4 has 6 socks and colour 5 has 4. That is 5 pairs and 0 lonely socks. The difference is large: merging is not a detail, it changes both numbers.

**Example 3:** bundle `3 1` → `0 1`.

**Why this example?** It is the smallest shipment. 1 sock makes 0 pairs, and that sock needs 1 partner. Our counting must handle a colour with total 1 correctly: 1 / 2 is 0 and 1 % 2 is 1.

**Example 4:** bundles `7 1000000000` and `9 999999999` → `999999999 1`.

**Why this example?** The counts are huge. Colour 7 gives 500000000 pairs and colour 9 gives 499999999 pairs and 1 lonely sock. The total, 999999999, still fits in an `int`, which is below 2147483647. Now imagine the same shipment with 5 bundles of colour 7, each with 10^9 socks. The total is 5 · 10^9 socks, which is 2500000000 pairs. That does not fit in an `int`. The samples stop just below the limit; the hidden tests do not.

**The tempting wrong turn.** Many people write the right idea with `int` counters. The colour totals and the pair count all live in `int` variables, because each `a_i` fits. The code passes all the samples. **But this gives the wrong answer!** Take 3 bundles of colour 1 with 10^9 socks each. The true total is 3 · 10^9. An `int` can hold at most 2147483647, so the sum wraps around to a negative number, and the program prints a negative or a much too small count of pairs. The check "each value fits in `int`" was correct. The check that was missing is "does the sum fit?".

### Brute force

The brute force does exactly what Farhan would do by hand. Lay out every single sock as its colour. Sort the list, so socks of the same colour stand next to each other. Walk from the left: if the next sock has the same colour, the 2 make a pair and we skip both; otherwise the sock is lonely and we count it.

```
socks = []
for each bundle (c, a): add a copies of c to socks
sort socks
i = 0
while i < len(socks):
    if i + 1 < len(socks) and socks[i] == socks[i + 1]:
        pairs += 1; i += 2
    else:
        lonely += 1; i += 1
answer: pairs, lonely
```

It is plainly correct: it pairs as many neighbours as it can, and in a sorted list all socks of 1 colour are neighbours. But it makes 1 list entry per sock. A single bundle can have 10^9 socks, so this list could need 2 · 10^14 entries. We keep the brute force only for tiny tests, with at most 6 socks per bundle, to check our fast solution.

### Optimal

We never need the socks one by one. We only need the total per colour.

**Step 1: count.** Keep an array `cnt` of 101 counters, all 0 at the start of each shipment. For each bundle `(c, a)`, do `cnt[c] += a`.

**Step 2: pair.** For each colour `c` from 1 to 100, the number of pairs is `cnt[c] / 2` (integer division), and the number of lonely socks is `cnt[c] % 2`. Add these up over all colours.

```
for each shipment:
    cnt[1..100] = 0
    for each bundle (c, a): cnt[c] += a
    pairs = sum of cnt[c] / 2
    extra = sum of cnt[c] % 2
    print pairs, extra
```

**Why is this right?** For 1 colour with `s` socks, we can make at most `s / 2` pairs, since every pair uses 2 socks. And we can always make exactly that many, by taking the socks 2 at a time. What is left is `s % 2` socks: 0 if `s` is even, 1 if it is odd. Socks of different colours never pair, so the colours are independent, and the totals simply add up. For the extra socks: each lonely sock needs 1 new sock of its own colour, and 1 new sock can rescue only 1 lonely sock. So the fewest extra socks is exactly the number of lonely socks.

**How big can the numbers get?** This is the second half of the solution, and in C++ and Java it is not optional.

- 1 colour can collect all bundles of the shipment: at most 2 · 10^5 bundles, each with at most 10^9 socks. So `cnt[c]` can reach 2 · 10^14.
- The number of pairs is at most half of all socks: at most 10^14.
- The number of extra socks is at most 100, 1 per colour.

An `int` holds up to 2147483647, about 2.1 · 10^9. A `long long` in C++, or a `long` in Java, holds up to about 9.2 · 10^18. So `cnt` and `pairs` must be 64-bit. The variable `extra` would fit in an `int`, but there is no reason to save 4 bytes here.

> **Note:** "Each value fits in `int`" does not mean "the sum fits in `int`". Before you choose a type, multiply the largest value by the largest number of terms: here 10^9 times 2 · 10^5 is 2 · 10^14.

**C++ details.** Write `long long cnt[101] = {0};` inside the loop over shipments, so it is fresh every time. Read `a` into a `long long` as well; it is not needed for `a` alone, but it avoids mixing types. Use `ios::sync_with_stdio(false)` and `cin.tie(nullptr)`, and build the output in 1 string. Do not write `int cnt[101]`: signed overflow in C++ is undefined behaviour, and in practice the total wraps to a wrong number without any error message.

**Java details.** Write `long[] cnt = new long[101];` inside the loop. Java fills a new array with 0, so this is also the reset. Java `int` overflow is defined: it wraps silently, which is just as bad for us. Read with a fast byte reader or `StreamTokenizer`, and print once from a `StringBuilder`.

**Python and JavaScript.** Python integers grow as needed, so Python cannot overflow here. In JavaScript every number is a 64-bit floating point value, which holds whole numbers exactly up to 2^53, about 9 · 10^15. Our totals stay below 2 · 10^14, so plain numbers are exact.

**Cost.** We look at each bundle once, and then at 100 colours per shipment. With `t` up to 10^4, that is at most 10^6 steps for the colours, plus 2 · 10^5 for the bundles. Clearing 101 counters per shipment is cheap, and that is exactly why the colours are limited to 100.

## Writing The Solution

A checklist from the statement, before typing:

- Are the counters 64-bit in C++ and Java?
- Is the counter array fresh for every shipment?
- Do we merge bundles of the same colour before pairing?
- Do we print 2 numbers per line, separated by 1 space, 1 line per shipment?

[[code-tabs]]

The Python version uses a dictionary instead of an array, so that the dry run shows only the colours that appear. The idea is the same: 1 counter per colour, created fresh for each shipment. The C++, Java and C versions use an array of 101 `long long` or `long` counters and skip index 0.

## Testing / Reflection

Let us watch the code on sample 1: 3 shipments with 3, 1 and 4 bundles.

[[visual:sock-pairs-dry-run]]

In the first shipment, colour 1 goes to 5, then colour 2 to 4, then colour 1 to 7. The answer is 3 + 2 = 5 pairs and 1 extra sock. In the second shipment the dictionary starts empty again, colour 3 gets 1 sock, and the answer is `0 1`. In the third shipment colour 4 ends at 6 and colour 5 at 4, so the answer is `5 0`. The 3 lines match the expected output.

First, run the samples. Then check by hand a few cases picked to break each wrong idea:

- `1 1000000000`, `1 1000000000`, `1 1000000000`: 1 colour with 3 · 10^9 socks. The answer is `1500000000 0`. An `int` total breaks here.
- 2 shipments with the same colour, like `2 3` and then `2 3` again: each shipment alone gives `1 1`. A counter that is not cleared gives `3 0` for the second one.
- `6 1` and `6 1`: 2 bundles of 1 sock each. Merged, they make 1 pair and 0 extra. Paired bundle by bundle, they make 0 pairs and 2 extra.

Then the stress test: the brute force against our solution on many small random shipments, with colours 1 to 4 and 1 to 6 socks per bundle, so that the same colour repeats often.

```
for i in $(seq 1 300); do
  echo "$i 20 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  ./ref < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; cat t.in; break; }
done
```

All 300 rounds matched. The small tests can never catch the overflow, because their totals are tiny. For that we need the big tests: shipments with only 3 colours and counts close to 10^9, where every colour total passes 2^31. On those, the `int` version prints garbage while the brute force is far too slow to even run. So we check them against a second correct solution, like the Python one, which cannot overflow.

> **Note:** A stress test with small random values finds wrong logic, but it never finds overflow. Add at least 1 test where the values are at their maximum and the count is large, and compare it with a solution that cannot overflow.

**Time complexity:** O(n + 100) per shipment, so O(sum of `n` + 100 · `t`) in total.

**Space complexity:** O(100) for the counters, besides the input.

Interesting observations:

- **Merge first, pair after.** Pairs depend only on the total of each colour, never on how the socks were split into bundles.
- **The answer to "fewest to buy" is a parity count.** A colour needs 1 extra sock exactly when its total is odd.
- **A small label range turns a map into an array.** With colours 1 to 100, the colour is the index.

Common mistakes:

- Pairing each bundle on its own, without merging bundles of the same colour.
- Keeping 1 counter array for the whole input and never clearing it between shipments.
- Printing the answers of 1 shipment on 2 lines, or with no space between them.
- Storing a colour total or the pair count in a 32-bit `int`.

**The trap this problem trains: int overflow of a total.** Each `a_i` fits in `int`, so an `int` counter feels safe, and every sample passes. But the sum of 3 bundles of 10^9 is already 3 · 10^9, and an `int` wraps around without any warning, so the hidden test gets a wrong number of pairs. Before every submit, find the largest value and the largest number of terms, multiply them, and compare with 2 · 10^9. If it is bigger, use `long long` in C++ and `long` in Java for the sum.

Related problems: `handshake-total` in this chapter also has a count that grows past the `int` range, and `same-badge-pairs` from earlier in S3 counts pairs of equal labels, with the same 64-bit trap.

Interview follow-ups:

- **What if the colours go up to 10^9?** An array of 10^9 counters is too big. Use a hash map from colour to count, or sort the bundles by colour and add up runs of equal colours. The rest stays the same.
- **What if Farhan may also throw away socks instead of buying?** Then each lonely sock is either bought a partner or thrown away; the number of lonely socks, the count of odd colours, is the number of actions in both cases.
- **What if a pair may be any 2 socks whose colours differ by at most 1?** Then the colours are no longer independent, and the merge-then-pair idea needs a greedy walk over colours from 1 to 100, carrying a lonely sock forward to the next colour.

**Group by colour with a fresh array for each shipment, then use 64-bit counters for every total: a sum of many `int` values is not an `int`.**
