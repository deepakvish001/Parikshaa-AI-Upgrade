## Problem

**An auto fare has three slabs: a flat 30 rupees for the first 2 km, 15 for each km from 3 to 10, and 12 for each km after 10. For each of `t` rides, print the fare, using a function `fare(km)` and a function `solve()` that handles one ride.**

```text
Input          Output
3              30
2              150
10             186
13
```

The 2 km ride is all flat: `30`. The 10 km ride is `30 + 8 × 15 = 150`. The 13 km ride pays `150` for its first 10 km and `3 × 12 = 36` for the rest: `186`.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Here the most important questions are about the edges: "Is 2 km still flat? Is km 10 charged at 15 or at 12?" One wrong answer changes every long fare.

Let's break the statement into its **key parts**:

- We get `t` **rides**, one per line.
- Each ride is **one whole number**: its length in km.
- For each ride we print **one number: the fare in rupees**.
- The fare is built from **slabs**. Each km belongs to exactly one slab, and the first 2 km are paid together as one flat 30.
- The problem asks for **two functions**. `fare(km)` does the money. `solve()` does one test case: read, call `fare`, print.

Before any logic, let's write the shape of the code:

```cpp
long long fare(long long km) {
    // return the fare of one ride
}

void solve() {
    // read one km, print fare(km)
}
```

We don't know the body of `fare` yet. But we know what goes in (one km), what comes out (one fare), and that `main` only has to call `solve()` `t` times.

### Questions about the ride

- Can `km` be 0? **No**. The smallest ride is 1 km.
- Can `km` be 1? **Yes**, and it still pays the full 30.
- Is km 2 in the flat slab? **Yes**.
- Is km 10 in the 15-rupee slab? **Yes**. The 12-rupee slab starts at km 11.
- How long can a ride be? **Up to 10^6 km.** The biggest fare is about 1.2·10^7, which fits in a 32-bit `int`, but we use `long long` / `long` to keep the habit safe.

> **Note:** Questions like "Is km 10 in or out?" look small. In slab problems they are the whole problem: every wrong answer we will see below is an edge that was counted one km off.

### Questions about the output

- One line per ride, in the order of the input.
- Only the number, no "Rs" and no spaces.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
2   ->  30
```

**Why this example?** It is the last km of the flat slab. If our code thinks the flat slab is only km 1, this ride comes out wrong.

```text
10  ->  150
```

**Why this example?** It is the last km of the 15-rupee slab. The 15-rupee km are km 3, 4, 5, 6, 7, 8, 9 and 10: that is **8 km**, not 7 and not 10. So `30 + 8 × 15 = 150`.

```text
13  ->  186
```

**Why this example?** It goes through all three slabs. It checks that the first 10 km are paid at their own prices and only the last 3 km are paid at 12.

We will use all three for our hand run, because each one ends in a different slab.

Some observations:

- A ride always pays the flat 30, because every ride is at least 1 km.
- The number of 15-rupee km in a ride that ends at km `km` (between 3 and 10) is `km - 2`: we count km 3 to km `km`.
- Every ride longer than 10 km pays the same amount for its first 10 km: `30 + 8 × 15 = 150`.

### Brute force

The most direct idea: walk the ride one km at a time, like the meter does.

```python
def fare(km):
    cost = 30
    for step in range(3, km + 1):
        if step <= 10:
            cost += 15
        else:
            cost += 12
    return cost
```

This is correct, and it is a good way to check our answers by hand. But a 10^6 km ride takes 10^6 steps, and we can get 5·10^4 rides. That is about 5·10^10 steps: far too slow.

### Optimal

The loop adds the same price again and again inside one slab. Adding 15 eight times is just `8 × 15`. So we can jump over a whole slab with one multiplication.

**The key insight: find which slab the ride ends in, then use one formula for that slab.**

```python
def fare(km):
    if km <= 2:
        cost = 30
    elif km <= 10:
        cost = 30 + (km - 2) * 15
    else:
        cost = 30 + 8 * 15 + (km - 10) * 12
    return cost
```

And `solve()` is three lines: read `km`, call `fare(km)`, print the answer.

Let's run it by hand on the three examples, starting from the first:

- `fare(2)`: is `2 <= 2`? Yes. `cost = 30`.
- `fare(10)`: is `10 <= 2`? No. Is `10 <= 10`? Yes. `cost = 30 + (10 - 2) × 15 = 30 + 120 = 150`.
- `fare(13)`: is `13 <= 10`? No. `cost = 30 + 120 + (13 - 10) × 12 = 150 + 36 = 186`.

> **Note:** Check the formulas where two slabs meet. `fare(10)` by the middle formula is 150, and the long formula at 10 would give `150 + 0 = 150` too. When the two sides agree at the edge, the slabs are joined correctly.

A wrong turn worth seeing: a common first try reads "km 3 to 10" and writes `(km - 3) * 15`. Try `fare(3)`: it gives `30 + 0 = 30`, but km 3 must cost 15 more, so the answer is 45. **Lesson: to count the km from `a` to `b`, use `b - a + 1`. Test the first km of every slab.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does every path of `fare` set `cost`? Yes: one branch per slab, and `else` catches the rest.
- Is `<=` used at both edges? Yes: `km <= 2` and `km <= 10`.
- Does `solve()` read exactly one number and print exactly one line? Yes.
- Does `main` call `solve()` `t` times? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: which slab each ride ends in, the cost, and what `solve` prints.

[[visual:auto-fare-dry-run]]

### What is the time complexity?

`fare` does at most two comparisons and one formula, so each ride is `O(1)` and the time complexity is `O(t)` overall. The brute force is `O(km)` per ride, which is too slow for long rides.

### What is the space complexity?

`O(1)` extra. We only keep the output text, which is `O(t)` characters.

### Interesting observations

- The brute force walked the meter; the optimal one **jumps whole slabs** with multiplication. This is the same idea as replacing "add 15 eight times" with `8 × 15`.
- `solve()` makes `main` tiny. When a problem has `t` test cases, putting one case in `solve()` keeps each part short and easy to test.
- The edges 2, 3, 10 and 11 are the four rides that catch almost every slab bug.

### Common mistakes

- Counting the 15-rupee km as `km - 3`. A 3 km ride then costs 30.
- Adding 9 km of 15 for long rides instead of 8. Every ride over 10 km costs 15 too much.
- Charging the whole long ride at 12 (`km * 12`). An 11 km ride then costs 132 instead of 162.
- Using `<` instead of `<=` and then a formula that does not match at the edge.

### Edge cases our tests check

Rides of 1, 2, 3, 9, 10, 11 and 12 km, the longest ride of 10^6 km, many rides that sit only on the edges, and long inputs of 5·10^4 rides.

### Interview follow-ups

- "What if the city adds a fourth slab, say 10 per km after 50 km?" Add one more `else if` and one more fixed amount for the first 50 km.
- "What if the slab prices come from input?" Keep the edges and prices in variables, and the same formulas still work.

**Reflection links a new idea to an old one: a slab formula is just a loop of equal additions, folded into one multiplication.**
