## Problem

**Each route joins depot `u` to depot `v` and has a net cost `w`. Print all the routes sorted by `w`, then by `u`, then by `v`.**

```
Input:
5
2 3 7
1 4 -5
3 1 7
2 1 7
4 2 0

Output:
1 4 -5
4 2 0
2 1 7
2 3 7
3 1 7
```

The cheapest route costs −5, so it comes first. Cost 0 is next. Then 3 routes cost 7, and the cost can't separate them. So `u` decides: the 2 routes with u = 2 go before the route with u = 3. Those 2 routes still tie on `u`, so `v` decides, and 2 1 7 goes before 2 3 7.

## Understand The Problem

Let's not jump to code. A sorting problem looks easy, so people rush it. Let's read slowly and ask questions first.

> **Note:** In an interview, ask "what decides the order when 2 items are equal?" before anything else. Half of all sorting bugs are about ties, and the other half are about the compare function itself.

Break the statement into parts:

- **A route is 3 numbers that belong together.** `u`, `v` and `w` describe one thing. If we sort the costs alone, we lose which depots they belong to.
- **The order has 3 levels.** First `w`. Only when `w` is equal, `u`. Only when `w` and `u` are both equal, `v`.
- **Nothing is removed.** 2 routes with the same `u`, `v` and `w` are both printed.
- **`w` can be negative.** A negative cost means the route earns money. Negative numbers sort before positive ones, as usual.

The shape of the solution, before we know it:

```
read m routes -> put them in order (w, then u, then v) -> print them
```

In graph language, a depot is a **node** and a route is an **edge** with a **weight**. A list like ours is called an **edge list**. Later chapters sort edge lists like this one as the first step of real graph algorithms, so this small skill will come back.

### Questions about the input

- How many routes? **From 1 to 10^5.**
- How big are `u` and `v`? **From 1 to 10^5.** They fit easily in an `int`.
- How big is `w`? **From −2 · 10^9 to 2 · 10^9.** A 32-bit `int` goes up to 2147483647, which is about 2.1 · 10^9. So `w` fits in an `int`, but only just. Keep this in mind.
- Can `u` equal `v`? **Yes.** That is a round trip from one depot. It changes nothing for sorting.
- Can 2 routes be exactly the same? **Yes.** Both stay in the output.

### Questions about the output

- Is the output unique? **Yes.** The order is fixed for any 2 routes that differ in at least 1 number. Routes that are equal in all 3 numbers print the same line, so their order does not matter.
- How much output is there? **`m` lines.** We build them in one string and print once.

Now we know the task: sort objects that have 3 fields, by a rule with 3 levels. Let's find the solution.

## Coming Up With The Solution

Let's sort a few small lists by hand.

**Example 1:** routes `2 3 7`, `1 4 -5`, `3 1 7`, `2 1 7`, `4 2 0` → `1 4 -5`, `4 2 0`, `2 1 7`, `2 3 7`, `3 1 7`.

**Why this example?** It uses all 3 levels of the rule. The costs −5 and 0 are decided by `w`. Among the cost-7 routes, u = 3 loses to u = 2 at the second level. The 2 routes with u = 2 need the third level.

**Example 2:** routes `5 6 2000000000`, `7 8 -2000000000`, `5 6 -1` → `7 8 -2000000000`, `5 6 -1`, `5 6 2000000000`.

**Why this example?** The costs sit at the very ends of the allowed range. By eye the order is obvious. But we will see below that a popular way to write the compare function gets it wrong.

**Example 3:** routes `3 3 10`, `1 2 10`, `1 2 10`, `1 1 10` → `1 1 10`, `1 2 10`, `1 2 10`, `3 3 10`.

**Why this example?** Every cost is the same, so the first level never decides anything. It also has 2 identical routes. A solution that removes duplicates, or that sorts by `w` only, fails here.

What did we do by hand each time? We looked at 2 routes and asked one question: **which of these 2 comes first?** To answer it we compared `w`. If the costs were different, we were done. If not, we compared `u`, and then `v`. This is the same way a dictionary orders words: compare the first letter, and look at the second letter only if the first letters match. The order is called **lexicographic order**.

Observations:

- A sort needs only one thing from us: a rule that says whether route `a` comes before route `b`.
- The rule looks at the 3 fields in a fixed order and stops at the first field that differs.
- The 3 numbers of a route must move together. So they should live together, in one object.

That last point is the lesson of this chapter. You could keep 3 arrays, `U[]`, `V[]` and `W[]`, and sort them "together". But library sort can't sort 3 arrays at once. You would end up sorting an array of positions and looking things up in 3 places. With one small type, `Edge`, each route is one value. Sorting an array of `Edge` keeps every `u` next to its `v` and its `w` for free.

### Brute force

The plain way is what you do with playing cards. Find the smallest route in the list, write it down, remove it, and repeat:

```
while routes are left:
    best = the first route left
    for each route r left:
        if r comes before best:      # compare w, then u, then v
            best = r
    print best and remove it
```

This is **selection sort**. It is clearly correct: every time, it prints the route that should come next. The question is speed.

The first pass compares about `m` routes, the next about m − 1, and so on. In all it is about m · (m − 1) / 2 comparisons. For m = 10^5 that is about 5 · 10^9 comparisons. At roughly 10^8 to 10^9 simple steps per second, that is several seconds in C++ and minutes in Python. The time limit is 1 second.

> **Note:** Any sort that compares every pair, like selection sort, bubble sort or insertion sort, is O(m^2). For m up to about 10^4 that can be fine. For 10^5 it is not. The library sort is O(m log m), and that is the one to use here.

The brute force is still useful. It is short, and on small lists we can trust it. We use it to check the fast solution.

### Optimal

Every language has a fast sort in its library. `std::sort` in C++ and `Arrays.sort` in Java make about m · log2(m) comparisons. For m = 10^5, log2(m) is about 17, so that is about 1.7 · 10^6 comparisons instead of 5 · 10^9.

The library already knows how to compare 2 `int` values. It does not know how to compare 2 routes. So we define the type and teach it our rule.

**The type.** A route is 3 `int` fields. In C++ we write a `struct`, because the fields are plain public data. In Java a `record` fits well: it is a small class whose fields never change, and Java writes the constructor and the getters `u()`, `v()`, `w()` for us.

**The rule in C++: `operator<`.** `std::sort` compares 2 objects with `<`. So we give `Edge` its own `operator<`:

```cpp
struct Edge {
    int u, v, w;
    bool operator<(const Edge& o) const {
        if (w != o.w) return w < o.w;   // first by cost
        if (u != o.u) return u < o.u;   // then by u
        return v < o.v;                 // then by v
    }
};
```

Read it as a sentence. "If the costs differ, the cheaper route comes first. Else, if the `u` values differ, the smaller `u` comes first. Else the smaller `v` comes first." When all 3 are equal, it returns `v < o.v`, which is false. That is right: an equal route does not come before another.

The rule must be **strict**: for 2 equal routes, both `a < b` and `b < a` must be false. Never write `<=` in it. With `<=`, an equal route would come "before" itself, and `std::sort` is allowed to read past the end of the array or crash.

**The rule in Java: `compareTo`.** `Arrays.sort` on objects calls `a.compareTo(b)`. It must return a negative number if `a` comes first, 0 if they are equal, and a positive number if `b` comes first:

```java
record Edge(int u, int v, int w) implements Comparable<Edge> {
    public int compareTo(Edge o) {
        if (w != o.w) return Integer.compare(w, o.w);
        if (u != o.u) return Integer.compare(u, o.u);
        return Integer.compare(v, o.v);
    }
}
```

`Integer.compare(x, y)` returns −1, 0 or 1. It only compares; it never subtracts.

Let's check the rule on Example 1. Compare `2 3 7` with `2 1 7`. The costs are both 7, so we go on. Both `u` values are 2, so we go on. Then 1 < 3, so `2 1 7` comes first. That matches the hand sort.

Now the tempting wrong turn. Many people learn to write `compareTo` like this, because it is short:

```java
public int compareTo(Edge o) {
    if (w != o.w) return w - o.w;   // looks clever
    if (u != o.u) return u - o.u;
    return v - o.v;
}
```

The idea is that w − o.w is negative when `w` is smaller and positive when `w` is bigger. On paper that is true. **But this gives the wrong answer!** Look at Example 2. Compare the route with w = 2000000000 against the route with w = −2000000000. The true difference is 2000000000 − (−2000000000) = 4000000000. That does not fit in an `int`, whose limit is 2147483647. Java does not stop with an error. It wraps around: 4000000000 − 2^32 = 4000000000 − 4294967296 = −294967296. The result is negative, so the sort thinks the route costing 2 · 10^9 is the **cheaper** one, and prints it first.

The trap only opens when the difference passes 2147483647. A cost of 2000000000 against −147483647 gives exactly 2147483647, which still fits. Against −147483648 the difference is 2147483648, one past the limit, and it wraps to −2147483648. Small tests never show this bug. That is why our tests include costs at both ends of the range.

When many such wrong answers meet inside one big sort, Java may even stop with `IllegalArgumentException: Comparison method violates its general contract!`. Its sort noticed that `a < b`, `b < c` and `c < a` all came out true, which is impossible for a real order.

> **Note:** Never compare by subtracting, in any language with fixed-size integers. In Java use `Integer.compare` or `Long.compare`. In C++ use `<`. The subtraction costs nothing to avoid and can cost you the whole problem.

The second wrong turn is to compare only the costs and forget the ties. The cost-7 routes of Example 1 would then come out in whatever order the sort leaves them. Java's object sort and Python's sort are **stable**: equal items keep their input order. So they would print `2 3 7`, `3 1 7`, `2 1 7`, the input order, which is wrong. `std::sort` in C++ is not even stable, so the order of ties could be anything. A rule with missing levels is a wrong rule.

**What about Python?** Python compares tuples the same way our `operator<` does: first element, then second, then third. So the tuple `(w, u, v)` is already a type with the right order built in. The Python reference stores each route as `(w, u, v)` and calls `sort()`. Note that `w` must go first in the tuple, because it is the first level of the rule. Python integers never overflow, so the subtraction trap does not exist there.

**Value or reference?** This differs between the 2 main languages, and it matters for big objects.

- In C++, `vector<Edge>` stores the 3 numbers of every route right inside the vector, one route after another. When `sort` swaps 2 routes, it copies their 12 bytes. Our `operator<` takes `const Edge& o`, a reference, so a comparison copies nothing. Without the `&`, every comparison would copy a whole `Edge`.
- In Java, `Edge[]` stores **references**. Each `new Edge(...)` is a separate object on the heap, and the array holds an arrow to it. When `Arrays.sort` swaps 2 entries, it swaps 2 arrows; the objects stay where they are. A record is immutable, so nobody can change a route by mistake while it is being sorted.

**Another order without changing the type.** Sometimes you need a second order for the same data. Then pass a compare function and leave the type alone. In C++: `sort(e.begin(), e.end(), [](const Edge& a, const Edge& b) { return a.u < b.u; });`. In Java: `Arrays.sort(e, Comparator.comparingInt(Edge::u));`. The rule from `operator<` or `compareTo` is the **natural order**; a comparator is any other order you want.

## Writing The Solution

If the rule is clear, the code is short. Sanity checks first:

- Does the rule compare **w, then u, then v**, and stop at the first field that differs?
- Is the rule **strict** in C++ (`<`, never `<=`)?
- Does Java's `compareTo` use `Integer.compare`, **not subtraction**?
- In Python, is the tuple in the order **(w, u, v)**, even though the output order is `u v w`?
- Is the input read fast? There can be 10^5 lines. The C++ reference reads the whole input with 1 `fread` and parses the numbers by hand. The Java reference reads bytes, and avoids `Scanner`, which is slow.
- Is the output built in one string and printed once?

[[code-tabs]]

The C++ and Java code match line by line: read 3 numbers, build 1 object, sort, print. C keeps the same idea with a `struct` and a `qsort` compare function that returns −1, 0 or 1 and never subtracts. In JavaScript the compare function returns `a.w - b.w`. That subtraction is safe there, because a JavaScript `Number` is a `double` that holds whole numbers exactly up to 2^53, and 4 · 10^9 is far below that. The same line is a bug in Java, where `int` stops at 2147483647.

> **Note:** The cost fits in an `int`, but a difference of 2 costs does not. "Does each value fit?" and "does each result fit?" are 2 different questions. Ask both.

## Testing / Reflection

Let's run the code on 4 routes: `3 1 5`, `1 2 -4`, `2 9 5` and `2 4 5`. We watch each route being stored, the sort, and the routes coming out in order.

[[visual:route-dry-run]]

The routes are read as the keys (5, 3, 1), (−4, 1, 2), (5, 2, 9) and (5, 2, 4). After the sort, cost −4 comes first. The 3 routes with cost 5 tie on the first level. On the second level, the 2 routes with u = 2 beat u = 3. On the third level, v = 4 beats v = 9. So the output is `1 2 -4`, `2 4 5`, `2 9 5`, `3 1 5`.

**Time complexity:** O(m log m) for the sort, about 1.7 · 10^6 comparisons for m = 10^5, plus O(m) to read and print. Each comparison looks at no more than 3 fields, so it is O(1).

**Space complexity:** O(m) for the routes and the output.

Interesting observations:

- **We never wrote a sort.** We wrote a type and a rule. The library did the rest, faster than a hand-written sort would.
- **The rule is the whole problem.** Every wrong solution here sorts correctly; it just sorts by a wrong rule.
- **Ties are part of the rule.** A problem that says "then by u, then by v" is telling you the levels of your `operator<`.

How we tested it:

- The brute force, a plain selection sort, checked every small test, with many equal costs and equal depots.
- Tests with costs near −2 · 10^9 and 2 · 10^9 catch the subtraction in `compareTo`. One test sits exactly on the edge: a difference of 2147483647 against 2147483648.
- Tests with only a few different costs catch a missing tie-break. Large tests with 38000 routes catch any O(m^2) sort.

Common mistakes:

- Returning `w - o.w` from `compareTo`.
- Comparing only `w`, or only `w` and `u`.
- Using `<=` inside `operator<`.
- Sorting the 3 arrays one by one, which breaks the routes apart.
- Putting `u` first in the Python tuple because the output starts with `u`.

Related problems in this chapter: `clock-time-sort` (a small type that is compared by 1 number made from 3 fields) and `fraction-ladder` (a type whose compare rule needs care with 64-bit arithmetic).

Interview follow-ups:

- **What if the most expensive route must come first?** Flip only the first level: `if (w != o.w) return w > o.w;` in C++, or `Integer.compare(o.w, w)` in Java. The tie levels stay as they are.
- **What if 2 routes count as the same when they join the same 2 depots, whichever way round?** Store each route with `u ≤ v` by swapping when needed, then sort. Equal routes now sit next to each other, and one pass finds them.
- **What if there are 10^7 routes in C++?** The sort is still fine, about 2.3 · 10^8 comparisons. Then the input reading becomes the slow part, which is why the reference already reads with `fread`.
- **Why does a graph algorithm want this list?** One classic way to build the cheapest network that connects all depots looks at the edges from cheapest to dearest. Its first line of code is exactly this sort.

**Revision card:** one `Edge` type, one rule (w, then u, then v), library sort in O(m log m); compare with `<` or `Integer.compare`, never by subtracting.

**Give the sort a type and a rule, and it does the rest. Get the rule exactly right, ties and overflow included, and the problem is solved.**
