## Problem

**How can three questions about two attendance sets be answered without spoiling the sets?**

```text
Input             Output
3 virat asha om   1 om
2 om jai          2 asha virat
                  3 asha jai virat
                  3 asha om virat
                  2 jai om
```

om is the only common name. Taking Tuesday away from Monday leaves asha and virat, and adding jai gives the players who came once. Both days print unchanged.

## Understand The Problem

- A repeated name on one day counts once.
- `onlyFirst(a, b)` depends on which set is first.
- The given sets are printed at the end, so any change to them shows.

> **Note:** `retainAll` and `removeAll` change the set they are called on and only read their argument.

## Coming Up With The Solution

### Example 1: a small squad

Let Monday be {kiran, dev} and Tuesday {dev, sia}. `both` copies Monday and retains Tuesday: {dev}. `onlyFirst` copies Monday and removes Tuesday: {kiran}. The same call turned round gives {sia}, so `onlyOnce` is {kiran, sia}. Monday and Tuesday still hold two names each.

**Why this example?** it uses each method once and shows that the originals stay whole.

### Brute force

Keep lists and, for each name, search the other list. With 20000 names on each day that is up to 400000000 comparisons.

### Optimal

Start each answer with a copy made by `new HashSet<>(a)`. `retainAll(b)` throws out whatever `b` does not have, which leaves the common players. `removeAll(b)` throws out whatever `b` has, which leaves those only in `a`. For `onlyOnce`, take `onlyFirst(a, b)` and `addAll` the players of `onlyFirst(b, a)`. Each step is about linear in the sizes.

## Writing The Solution

Make one `Attendance`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(m + t) on average, plus sorting for printing and the extra space is O(m + t).

Common mistake: writing `Set<String> result = a` and then calling `retainAll`; this is not a copy, only a second name for Monday's set.

**Copy first, then let `retainAll` or `removeAll` cut the copy.**
