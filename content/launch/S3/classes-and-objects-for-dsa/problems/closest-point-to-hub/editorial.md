## Problem

**A courier hub in Pune stands at (hx, hy) on a city grid. There are n delivery points. A rider can only move along the streets, so the distance from the hub to (x, y) is |x − hx| + |y − hy|. Print the points from the nearest to the farthest; on equal distance, the smaller x comes first, and on equal x too, the smaller y.**

```
Input:
0 0 5
3 4
-2 1
0 -3
5 0
1 1

Output:
1 1
-2 1
0 -3
5 0
3 4
```

The distances are 7, 3, 3, 5 and 2. So (1, 1) comes first with 2. Then come (−2, 1) and (0, −3), both with distance 3; −2 is smaller than 0, so (−2, 1) goes first. Then (5, 0) with 5, and last (3, 4) with 7.

## Understand The Problem

Let's not jump to code. Let's read slowly and ask questions first.

> **Note:** In an interview, a sorting problem is really a question about one rule: "when does point a come before point b?" Say that rule out loud, complete, before you write any code.

Break the statement into parts:

- **There is one hub and n points.** The hub is not one of the points; it is only the place we measure from.
- **Distance is the street distance**, also called the Manhattan distance: walk |x − hx| steps along one street and |y − hy| steps along the other. It is not the straight-line distance.
- **The order has 3 levels.** First by distance. If the distances are equal, by x. If x is equal too, by y. All 3 go from small to large.
- **We print the points themselves,** not the distances.

The shape of the solution, before we know it:

```
hub, list of points -> the same points, in the order of the rule
```

### Questions about the input

- How many points? **1 to 4 · 10^4.**
- How large are the coordinates? **From −10^9 to 10^9**, for the hub and for every point. They can be negative.
- Can 2 points be the same? **Yes.** Then both are printed, one after the other.
- Can a point be exactly at the hub? **Yes.** Its distance is 0, so it comes first.

### Questions about the output

- How big can a distance be? The hub can be at (−10^9, −10^9) and a point at (10^9, 10^9). Then the distance is 2 · 10^9 + 2 · 10^9 = **4 · 10^9**. That is above the 32-bit limit 2147483647. Even one part, x − hx, can be 2 · 10^9, which is already too big for an `int`.
- Is the order always unique? We will prove it below. The short answer is **yes**: 2 different points never end in a tie, and 2 equal points print the same text in any order.

Now we know the input, the output and the 2 dangers: the size of the distance and the tie rule. Let's find the solution.

## Coming Up With The Solution

Let's try a few small inputs by hand.

**Example 1:** hub (0, 0), points (3, 4), (−2, 1), (0, −3), (5, 0), (1, 1) → (1, 1), (−2, 1), (0, −3), (5, 0), (3, 4).

**Why this example?** It has all kinds of distances and one tie, at distance 3. The tied points differ in x, so the second level of the rule decides.

**Example 2:** hub (10, 10), points (12, 10), (10, 12), (10, 8), (8, 10) → (8, 10), (10, 8), (10, 12), (12, 10).

**Why this example?** All 4 points are at distance 2. They sit on a small diamond around the hub, and the input lists them in exactly the reverse of the right order. Two of them have the same x (10), so even the third level of the rule is used: (10, 8) before (10, 12). A sort that only looks at the distance keeps the input order and prints the wrong answer.

**Example 3:** hub (−10^9, −10^9), points (10^9, 10^9), (−10^9, 10^9), (10^9, −10^9) → (−10^9, 10^9), (10^9, −10^9), (10^9, 10^9).

**Why this example?** It uses the largest numbers. The distances are 4 · 10^9, 2 · 10^9 and 2 · 10^9. In 32 bits, 4 · 10^9 wraps around to a small number, so the farthest point would wrongly be printed first.

**Example 4:** hub (2, 2), points (2, 2), (2, 2), (3, 3) → (2, 2), (2, 2), (3, 3).

**Why this example?** Two points are equal and both sit on the hub. Both have distance 0, both must be printed, and their order does not matter because the lines are the same.

Observations:

- Every point needs 3 values: x, y and its distance d. These belong together, so this is a good place for a small type of our own, `Point`.
- The rule compares (d, x, y) **level by level**, like words in a dictionary: look at the first letter, and only on a tie look at the next one.
- We compute d once per point. It does not change while we sort.

### Brute force

The simplest correct method is to pick the best point again and again. Find the point that comes first under the rule, print it, remove it, and repeat with the rest. This is called selection sort.

```
left = all points
while left is not empty:
    best = left[0]
    for each p in left:
        if p comes before best: best = p
    print best
    remove best from left
```

It is clearly correct: each time we print the smallest remaining point. But let's count the steps. The first round looks at n points, the next at n − 1, and so on. That is about n · n / 2 comparisons in all. For n = 4 · 10^4 that is 8 · 10^8 comparisons. In Python one comparison takes far more than a nanosecond, so this would run for minutes, while the limit is 3 seconds. Even in C++ it is too close to the limit to trust.

> **Note:** The brute force is still useful. It is short and obviously right, so we use it on small tests to check the fast solution.

### Optimal

Sorting n items with a good algorithm takes about n · log₂ n comparisons. For n = 4 · 10^4 that is about 4 · 10^4 · 16 ≈ 6.4 · 10^5. That is more than 1000 times less work than the brute force. Every language already has such a sort: `sort` in C++, `Arrays.sort` in Java, `list.sort` in Python. Our only job is to tell the sort **when one point comes before another**. That is exactly where our own type helps.

**Step 1: the type.** A `Point` holds x, y and d. We compute d when the point is made, in the constructor, so the sort never has to compute it again.

**Step 2: the rule.** We write the rule once, inside the type.

In C++, we give `Point` an `operator<`. It answers one question: "does this point come strictly before `o`?"

```
bool operator<(const Point& o) const {
    if (d != o.d) return d < o.d;
    if (x != o.x) return x < o.x;
    return y < o.y;
}
```

Then `sort(pts.begin(), pts.end())` uses it with no extra arguments. A shorter way to write the same rule is `return tie(d, x, y) < tie(o.d, o.x, o.y);`, which compares the 3 values level by level for you.

In Java, a type that has a natural order `implements Comparable<Point>` and writes `compareTo`. It returns a negative number if this point comes first, 0 if they are equal, and a positive number if `o` comes first:

```
public int compareTo(Point o) {
    if (d != o.d) return Long.compare(d, o.d);
    if (x != o.x) return Long.compare(x, o.x);
    return Long.compare(y, o.y);
}
```

Then `Arrays.sort(pts)` uses it. If a class needs several different orders, you write a separate `Comparator` instead, for example `Comparator.comparingLong(Point::d).thenComparingLong(Point::x).thenComparingLong(Point::y)`, and pass it to the sort. Here one natural order is enough, so `Comparable` fits.

In Python, there is a shortcut. Tuples already compare level by level, so we store each point as the tuple (d, x, y) and call `sort()`. The tuple **is** the rule.

**Why is the answer unique?** Suppose 2 points have the same d and the same x. Then |y − hy| is the same for both, so either the y values are equal, or they are mirror images around hy. If they are equal, the 2 points are the same point and print the same line. If they are mirror images, they differ, and the third level picks the smaller y. So any 2 different points are never tied, and the sorted order is fully fixed.

Now the first tempting wrong turn. The statement says "sort by distance", so it is tempting to compare only d. **But this gives the wrong answer!** Look at example 2. All 4 points have d = 2, so the comparison says they are all equal. Java's `Arrays.sort` for objects is stable: equal items keep their input order. So it prints (12, 10), (10, 12), (10, 8), (8, 10), the exact reverse of the right answer. C++ `sort` is not stable, so it may print the tied points in any order at all, which is worse: the bug may pass one test and fail the next.

> **Note:** Never rely on the input order for ties. Write every level of the rule into the comparison, so the result does not depend on how the sort works inside.

The second wrong turn is about the size. It is tempting to keep x, y and d in `int`, because each coordinate fits. But x − hx can be 2 · 10^9, and d can be 4 · 10^9. In example 3 the distance 4 · 10^9 wraps around in 32 bits and becomes a small negative number, so the farthest point is printed first. The fix is the same as in the earlier problems of this chapter: make the fields 64-bit, `long long` in C++ and `long` in Java. In C++, use `llabs` for a `long long`, not `abs`.

The third wrong turn hides inside the comparison itself. Many people write a Java comparator as `return (int) (a.d - b.d);`, "the difference tells the sign". **But this gives the wrong answer too!** The difference of 2 distances can be up to 4 · 10^9. The cast to `int` throws away the high bits. For example, with the hub at (−10^9, 0), the point (10^9, −10^9) has d = 3 · 10^9 and the point (−10^9, 0) has d = 0. The difference 3 · 10^9 becomes −1294967296 as an `int`, so the comparison says the far point comes first. `Long.compare(a, b)` compares without subtracting, so it can never overflow. The same rule holds for a `qsort` compare function in C: compare with `<` and `>`, never by subtracting.

> **Note:** A C++ `operator<` must be strict: it returns false when the 2 points are equal. Writing `<=` breaks the rules `sort` depends on, and it can even crash. In Java, `compareTo` must return 0 for equal points and must agree in both directions: if a comes before b, then b comes after a.

**Value or reference: what does the sort move?** This is where C++ and Java really differ.

- In C++, `vector<Point>` holds the points themselves, one after another in memory. When `sort` swaps 2 points, it copies 24 bytes each way: 3 `long long` fields. That is cheap, and the data stays close together, which is fast for the computer.
- In Java, `Point[]` holds **references**. Each `Point` object lives somewhere else in memory. When `Arrays.sort` swaps 2 entries, it swaps 2 references and does not touch the objects. Because `Point` is a `record`, its fields can never change, so it is safe for many references to point at the same object.

There is one more C++ detail. In the output loop the reference writes `for (const Point& p : pts)`. Without the `&`, each turn of the loop would copy a point. It would still be correct, only a little slower. With `const&` we read each point where it is.

**Why compute d once?** We could compute the distance inside `operator<` every time. It would be correct, but the sort calls the comparison about n · log₂ n times, so it would compute the same distances over and over. Storing d as a field means each distance is computed exactly once, n times in all.

## Writing The Solution

If the rule and the types are clear, the code is short. Sanity checks first:

- Are x, y and d all **64-bit**? Is `llabs` used in C++?
- Does the comparison use **all 3 levels**, d then x then y, all from small to large?
- Is the C++ `operator<` strict (`<`, never `<=`)? Does Java use `Long.compare`, never a subtraction?
- Is d computed **once**, when the point is made?
- Is the input read fast and the output printed once? There can be 4 · 10^4 lines each way.

[[code-tabs]]

The C++ and Java code is the same plan line by line: read, make a `Point` per line, sort, print. C++ defines `operator<` inside the `struct`, and `sort` finds it. Java's `record Point` writes the constructor and the getters `x()`, `y()`, `d()` for us, and `implements Comparable<Point>`. For input, the Java reference reads bytes by hand. `StreamTokenizer` would also work here, because every number fits exactly in a `double`, but the hand reader is exact for any `long` and avoids `Scanner`, which is slow. Python sorts tuples. JavaScript passes a comparator to `sort`; its `a.d - b.d` is safe because JavaScript numbers are exact up to 2^53, far above 4 · 10^9. C uses `qsort` with a compare function that uses `<` and `>`.

> **Note:** Look at what the main loop does not contain: no distance formula and no tie rule. Both live in the type. If the rule changes, you change one method.

## Testing / Reflection

Let's run the code on the hub (1, 1) and 5 points. Watch each point get its distance, then the sort, then the output.

[[visual:hub-dry-run]]

The point (1, 1) is on the hub, so it gets d = 0 and comes first. The points (1, −1) and (−1, 1) both have d = 2; the smaller x, −1, goes first. The points (4, 1) and (2, 3) both have d = 3; the smaller x, 2, goes first. The input order did not matter at all.

**Time complexity:** O(n log n) for the sort, and O(n) to read, compute the distances and print. For n = 4 · 10^4 that is well under a million comparisons. The brute force was O(n²), about 8 · 10^8 comparisons.

**Space complexity:** O(n) for the points and the output.

Interesting observations:

- **A sort only needs one question answered:** does a come before b? Once our type answers it, every sort in the library works for us.
- **The tie rule is part of the order.** Leaving it out does not make the answer "a bit wrong"; it makes it depend on the input order and on the sort's insides.
- **The comparison can overflow too.** Not only the distance; the subtraction inside a comparator is a second, quieter place for the same bug.
- **C++ moves values, Java moves references.** Both sort correctly; they just do different work underneath.

How we tested it:

- The brute force checked every small test, including ties, equal points and points on the hub.
- Tests with corners at ±10^9 catch `int` distances. A test whose 2 distances differ by more than 2^31 catches the subtracting comparator.
- Tests that list tied points in the reverse of the right order catch a missing tie rule, for a stable sort as well as an unstable one.
- Large tests with 4 · 10^4 points catch the O(n²) method.

Common mistakes:

- Sorting by d only.
- Keeping x, y or d in `int`, or using `abs` on a `long long`.
- `return (int) (a.d - b.d)` in a Java comparator.
- `<=` inside a C++ `operator<`.
- Using the straight-line distance instead of the street distance.

Related problems in this chapter: `edge-list-sort` (sorting your own type by several fields) and `duplicate-point-pairs` (a point type used to find equal points).

Interview follow-ups:

- **What if only the k nearest points are needed, with k much smaller than n?** Sorting everything is still correct, but you can do less. Keep a max-heap of size k with the same comparison: push each point, and when the heap grows past k, drop its largest. That is O(n log k). In C++, `partial_sort` or `nth_element` with the same `operator<` also works.
- **What if the distance is the straight-line one?** Compare the **squared** distance (x − hx)² + (y − hy)² instead. It gives the same order, needs no square root and no floating point, and stays exact. But it can reach (2 · 10^9)² · 2 = 8 · 10^18, which is close to the 64-bit limit 9.2 · 10^18. It still fits, just barely.
- **What if the farthest points come first, ties still by smaller x?** Flip only the first level: compare `o.d` with `d`, and keep the x and y levels as they are. This is why writing the rule level by level matters.
- **What if there are several hubs, and each point uses its nearest hub?** Compute d as the smallest distance over all hubs, in the constructor. The comparison does not change at all.

**Revision card:** Point(x, y, d) with 64-bit fields and d = |x − hx| + |y − hy| computed once; order by (d, x, y), all ascending; C++ strict `operator<`, Java `Comparable` with `Long.compare`; d reaches 4 · 10^9.

**Teach your type one rule, "who comes first", and every sort in the library will use it for you.**
