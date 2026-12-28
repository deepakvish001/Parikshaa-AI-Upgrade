## Problem

**Find the best road of tags that keeps the BIO rule and every tag fixed by the clerk, or say where it breaks.**

```text
Input            Output
2                6.000000
3 1              1 2 0
-1 -1 -1         4.000000
0.00 0.00 0.00   0 0 0
0.00 0.00 1.00
0.00 0.00 0.00
1.00 0.00 5.00
1.00 0.00 3.00
2.00 0.00 0.00
3 1
-1 0 -1
0.00 0.00 0.00
0.00 0.00 1.00
0.00 0.00 0.00
1.00 0.00 5.00
1.00 0.00 3.00
2.00 0.00 0.00
```

In sample 1 the free choice would be `2 2 0`, which starts with an `I`. The best allowed road is `1 2 0` with total 6.

## Understand The Problem

- The first word has no neighbour, so it needs its own check.
- A lock changes the words around it too, not only its own word.
- The answer can be impossible even though every single word has a tag.

> **Note:** Repairing a road afterwards is not the same as searching among allowed roads. The repaired road is allowed, but it need not be the best allowed one.

## Coming Up With The Solution

### Example 1: a repair that costs

One type, every step scores 0. Word 0: `O` 3, `B` 0, `I` 0. Word 1: `O` 0, `B` 1, `I` 4. The free road `O I` is not allowed. Repairing it to `O B` gives 3 + 1 = 4. Also `B I` gives 0 + 4 = 4, and `O O` gives 3. With `I` at 5 instead, `B I` gives 5 and beats the repair.

**Why this example?** It shows that one good `I` can change the word before it.

### Brute force

Listing the allowed roads grows by several times with each word, so it ends after about ten words.

### Optimal

Give forbidden steps, forbidden first tags and tags ruled out by a lock the score minus infinity. The usual search then never keeps them, because any real total is larger. When all totals of a word are minus infinity, no road reaches it, and it is the first such word.

## Writing The Solution

Read the input, call `best_allowed`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n · K^2) and the extra space is O(n · K).

Common mistake: Using a big fine instead of minus infinity. Strong scores can pay it, and an impossible case looks possible.

**Do not repair the answer: close the forbidden roads before you search.**
