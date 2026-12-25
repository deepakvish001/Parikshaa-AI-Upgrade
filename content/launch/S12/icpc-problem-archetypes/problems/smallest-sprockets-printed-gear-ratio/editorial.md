## Problem

**Find the fraction with the smallest denominator that rounds to the printed value.**

```text
Input   Output
1       3 7
43 2
```

For 0.43 the range is 0.425 to 0.435. Two flips lead to a range that holds 3, and folding back gives 3 / 7.

## Understand The Problem

- The range is `[(2x-1)/(2*10^d), (2x+1)/(2*10^d))`.
- The smallest `q` comes with the smallest `p` as well.
- All numbers stay below about `4 * 10^18` if the products are checked with care.

> **Note:** Rounding up of a half makes the lower end part of the range and the upper end not.

## Coming Up With The Solution

### Example 1: the ratio 3.14

Take 3.14, the range 3.135 to 3.145. No whole number fits. Both ends have floor 3, so take off 3 and flip: the new range is above about 6.89 and up to about 7.41. Now 7 fits, so y = 7 and the answer is 3 + 1/7 = 22/7.

**Why this example?** One flip is enough, so the folding back is easy to see.

### Brute force

Try every `q` in turn and check whether a `p` fits. With `d = 17` the answer `q` can be hundreds of millions, for 10^4 values.

### Optimal

If the range holds a whole number, the smallest one is the answer. If not, every number in it is `f + 1/y` with the same `f`, and a small denominator of `y` gives a small denominator of the whole. So subtract `f`, take reciprocals of the ends, swap which end is closed, and repeat. The steps are like the Euclidean algorithm, so there are about a hundred at most. Fold back with `p, q = f*p + q, p`.

## Writing The Solution

Read the input, call `smallestGear`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:smallest-sprockets-printed-gea-run]]

The time complexity is O(log(10^d)) for each value and the extra space is O(log(10^d)).

Common mistake: keeping the same end closed after flipping the range.

**The simplest fraction of an interval is found by walking the continued fraction of both ends together.**
