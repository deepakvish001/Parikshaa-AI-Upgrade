You want 2 values that add up to T. For a value x, its partner must be exactly `T - x`. That partner is the **complement**. So the question "is there a pair?" becomes "have I already seen `T - x`?", and a hash map answers that in O(1) on average.

```text
seen = empty map             # value -> how many times so far
for each x in a, left to right:
    pairs += seen[T - x]     # 1. look for the partner among earlier values
    seen[x] += 1             # 2. only then add x
```

**Why look first?** At the moment you look, the map holds only the values before x. So every pair is found once, from its right end, and x never pairs with itself. If you add x first and T = 2x, then x finds its own copy and counts a pair that does not exist.

What the map stores depends on the question:

- **Does a pair exist?** A set of earlier values is enough.
- **Which positions?** Map each value to its **first** index. Do not overwrite it with later ones, or "the earliest pair" breaks.
- **How many pairs?** Map each value to its count.

**Worked example 1** shows 2 shapes of the idea. Meena runs a cloth shop in Jaipur with 6 kurtas and 6 dupattas. A customer has exactly T rupees for 1 of each. Both items come from 2 different lists, so nothing can pair with itself. Put every dupatta price in a map, then for each kurta add `freq[T - k]`. For T = 1000 the combos are 700 + 300 (2 dupattas cost 300), 450 + 550 (2 kurtas cost 450) and 900 + 100: 5 combos.

Then the gift bags come from 1 list, `500 250 750 500 300 700 500`, with T = 1000. Looking first gives 5 pairs: the 3 copies of 500 make 3 pairs, plus 250 + 750 and 300 + 700. Adding first gives 8, because each 500 also pairs with itself. For T = 1050 both orders give 1, because no whole x has 2x = 1050. The bug hides there. Only a test with T = 2x catches it.

> **Note:** The complement need not come from a sum. For `a[i] XOR a[j] = t`, the partner of x is `x XOR t`. For a gap, ask which value is exactly d away. Always ask: given x, which exact value completes it?
