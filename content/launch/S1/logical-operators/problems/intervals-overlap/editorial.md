## Problem

**2 closed stretches on a line, `[a, b]` and `[c, d]`, with every number from -10^9 to 10^9. Print `YES` if they share at least one point, else `NO`.**

```text
Input:  10 40
        30 70
Output: YES
```

This looks like a problem with many cases. B can start before A, inside A or after A. B can also end before A, inside A or after A. Listing all of them gives a long and fragile chain of checks. The trick here is to flip the question. Do not ask "when do they meet?". Ask "when do they surely **not** meet?". That answer is short, and `!` with De Morgan's law turns it back into one clean `&&`.

## Understand The Problem

**Input.** 2 lines. Line 1 is Gang A's stretch `a b`, and line 2 is Gang B's stretch `c d`. The starter has already read the 4 numbers into `int` variables.

- Is `a` always the smaller end? **Yes.** The statement promises `a ≤ b` and `c ≤ d`, so we never need to swap.
- Can a stretch be a single point? **Yes**, when `a` is equal to `b`. Gang A then checks just one point.
- Do the ends count? **Yes.** Both ends are included, so stretches that only touch, like `[1, 5]` and `[5, 9]`, share the point 5.
- Can the numbers be large? Up to 10^9 in size, but we only compare them. Nothing is added, so `int` is enough.

**Output.** One word: `YES` or `NO`, in capital letters.

**Process.** Decide if some point lies in both stretches.

> **Note:** "Closed" means the ends belong to the stretch. That one word decides whether you write `<=` or `<`. When a statement says "both ends included", every comparison in your rule should keep the `=`.

## Coming Up With The Solution

Let us place some stretches by hand. Draw a small number line on paper for each one.

**Example 1:** `10 40` and `30 70` → `YES`

Why this example? It is the first sample. The stretches overlap from 30 to 40. This is the easy picture that everybody imagines first.

**Example 2:** `10 20` and `25 50` → `NO`

Why this example? It is the second sample. A ends at 20, and B only starts at 25. There is a gap between them, so no point is shared.

**Example 3:** `3 5` and `1 10` → `YES`

Why this example? B swallows A completely. B starts before A and ends after A, so neither end of B is inside A. Code that only asks "does B start inside A?" says `NO` here, which is wrong.

**Example 4:** `1 5` and `5 9` → `YES`

Why this example? The stretches only touch at 5. Both ends are included, so 5 is checked by both gangs. Code that uses `<` instead of `<=` misses this point.

**Observations.**

- They surely do not meet in only 2 ways: A ends before B starts (`b < c`), or B ends before A starts (`d < a`).
- So "no shared point" is `b < c || d < a`.
- Flip it with `!` and De Morgan's law: `!(b < c || d < a)` is `!(b < c) && !(d < a)`, which is `c <= b && a <= d`.
- Each part reads well in words. A must start no later than B ends. B must start no later than A ends.

### Brute force

Look at the starts one by one. If 2 stretches share a point, then the later of the 2 starts is inside both. So it is enough to ask whether `c` is inside A, or `a` is inside B:

```text
READ a, b, c, d
IF (a <= c AND c <= b) OR (c <= a AND a <= d):
    PRINT "YES"
ELSE:
    PRINT "NO"
```

This works, and it is a good checker. But it has 4 comparisons and 2 kinds of operators, with brackets that matter. It is easy to drop one half of it, and that is exactly the first wrong turn below.

### Optimal

```text
READ a, b, c, d
left_ok  ← a <= d
right_ok ← c <= b
IF left_ok AND right_ok:
    PRINT "YES"
ELSE:
    PRINT "NO"
```

Giving each part a name, like `left_ok`, is not needed, but it makes the rule easy to read and easy to print while you debug.

**A wrong turn: asking only if B starts inside A.** The test `a <= c && c <= b` feels natural, and both samples pass with it. But for `3 5` and `1 10` it prints `NO`, because B starts at 1, before A. When one stretch contains the other, the outer start is not inside the inner stretch, so a one-sided check misses it.

**Another wrong turn: `<` instead of `<=`.** The rule `a < d && c < b` is right when the ends do not count, but here they do. For `1 5` and `5 9` it asks `5 < 5`, gets false, and prints `NO`.

**A third wrong turn: `||` in place of `&&`.** The rule `a <= d || c <= b` is true for almost every input. For `1 2` and `5 6`, `a <= d` is 1 ≤ 6, which is true, so it prints `YES` even though there is a big gap.

> **Note:** When the "yes" side of a rule has many shapes, write the "no" side first. Here "no" has only 2 shapes, and De Morgan's law turns `!(X || Y)` into `!X && !Y` for you.

## Writing The Solution

Check these before you submit:

- Do both comparisons use `<=`, because the ends are included?
- Is it `a <= d` and `c <= b`, each start against the **other** stretch's end?
- Are the 2 parts joined with `&&`, not `||`?
- Do you print `YES` and `NO` in capital letters?
- Is there exactly one print on every path?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the first sample, `10 40` and `30 70`.

[[visual:overlap-dry-run]]

| Step | a | b | c | d | left_ok | right_ok | ans |
|---|---|---|---|---|---|---|---|
| read | 10 | 40 | 30 | 70 | – | – | – |
| left | 10 | 40 | 30 | 70 | true | – | – |
| right | 10 | 40 | 30 | 70 | true | true | – |
| decide | 10 | 40 | 30 | 70 | true | true | YES |

Then `YES` is printed. For the second sample, `right_ok` asks 25 ≤ 20, which is false, and one false part makes the whole `&&` false.

**What is the time complexity?** O(1): exactly 2 comparisons, whatever the input. The brute force is O(1) too, with 4 comparisons.

**What is the space complexity?** O(1): 4 numbers and 2 small `bool` boxes.

**Interesting observations.**

- The rule does not care which gang comes first on the line. Swap A and B, and the 2 parts just swap places.
- The shared part, when it exists, runs from the larger start to the smaller end. You will meet this idea again with `max` and `min`.
- The same test works for 2 bookings of a wedding hall, 2 trains at one platform, or 2 exam duties of a teacher.

**Common mistakes.**

- Checking only one start, so the "one inside the other" case is lost.
- Using `<` when the ends are included.
- Writing `||` where both conditions must hold.
- Comparing the wrong pair, such as `a <= c && b <= d`, which only describes one order of the stretches.

> **Note:** For 2 stretches, always test 4 shapes: overlapping, apart, one inside the other, and touching at one point. The samples cover only the first 2.

**Related problems.** `safe-divide-check` also joins 2 conditions with `&&`, with the guard first. `point-in-rectangle` checks a point against 2 ranges at once, one for each direction.

**Interview follow-up.** How do you print the length of the shared part? When the answer is `YES`, the shared part starts at the larger of `a` and `c` and ends at the smaller of `b` and `d`. Its number of points is `end - start + 1`. When the answer is `NO`, the length is 0.

**To test whether 2 closed stretches meet, check that each one starts no later than the other one ends: `a <= d && c <= b`.**
