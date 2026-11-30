## Problem

**A shop has `n` items with prices. Print a price list where every line is the item number (starting at `1`), a colon, a space and the price, using a function `printNumbered(a)`.**

```text
Input              Output
5                  1: 40
40 15 120 15 60    2: 15
                   3: 120
                   4: 15
                   5: 60
```

The price `40` sits in box `0` but is item `1`. The price `60` sits in box `4`, the last box, and is item `5`.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. For an output problem, the exact format is part of the answer: one wrong space is a wrong answer.

Let's break the statement into its **key parts**:

- We get `n` **prices**, in board order.
- We print **`n` lines**, one per item. Not one less.
- Each line is **number, colon, space, price**: `3: 120`.
- The **important part**: numbers start at `1`, but array boxes start at `0`. The number we print is not the box index.

Before any logic, let's write the shape of the code:

```cpp
void printNumbered(const vector<int>& a) {
    // for every box: print its item number, ": ", and the price
}
```

We don't know the body yet. But we know what goes in (the array, which we only read) and what comes out (lines on the screen).

### Questions about the prices

- Can two prices be equal? **Yes**. Each item still gets its own line.
- How big can a price be? **Up to 10^6.** An `int` is enough.
- Can the list have just one item? **Yes**, `n` can be `1`.

### Questions about the output

- What is the first number? **`1`.**
- What is the last number? **`n`**, for the item in box `n - 1`.
- How many spaces after the colon? **Exactly one.** None before it.

> **Note:** Asking "what is the last line?" is a quick way to check a loop. If you can say the last line out loud (`5: 60`), you can check that your loop really prints it.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
40 15 120 15 60   ->  1: 40 ... 5: 60
```

**Why this example?** It is a normal list with five items, and two of them have the same price `15`. Equal prices must not change the numbering.

```text
7   ->  1: 7
```

**Why this example?** It is the smallest list. There is only one box, box `0`, and it must print as item `1`.

```text
10 20 30 40 50 60 70 80 90 100   ->  ... 10: 100
```

**Why this example?** With ten items the last number has two digits. Nothing special happens in our code, but it is a good check that we print numbers, not single characters.

We will use the first example for the hand run: five boxes are enough to see the pattern, and few enough to keep in our head.

Some observations:

- Every item is printed **once, in order**. That is one loop over all boxes, `i = 0` to `n - 1`.
- The item number and the box index always differ by exactly `1`: **number = index + 1**.
- The price is just `a[i]`. We don't change it.

### Brute force

The most direct idea does not think about indexes at all. Keep a separate counter `number`, start it at `1`, and add `1` after every item.

```python
number = 1
for p in prices:
    print(str(number) + ": " + str(p))
    number += 1
```

This is correct. But it keeps **two things in step**: the loop moves through the prices, and `number` must move with it. If one line is moved by mistake (for example `number += 1` before the print), the whole list shifts. The index already tells us the position, so we can use it directly.

### Optimal

Let's use the index. The loop variable `i` is the box number, and the item number is `i + 1`.

```python
def print_numbered(a):
    n = len(a)
    for i in range(n):
        print(str(i + 1) + ": " + str(a[i]))
```

Let's run it by hand on `40 15 120 15 60`, starting from index 0:

- `i = 0`: `a[0] = 40`, number `0 + 1 = 1`. Print `1: 40`.
- `i = 1`: `a[1] = 15`, number `2`. Print `2: 15`.
- `i = 2`: `a[2] = 120`, number `3`. Print `3: 120`.
- `i = 3`: `a[3] = 15`, number `4`. Print `4: 15`.
- `i = 4`: `a[4] = 60`, number `5`. Print `5: 60`. Then `i = 5`, and `5 < 5` is false, so the loop stops.

A wrong turn worth seeing: someone remembers "the last index is `n - 1`" and writes the loop as `for (i = 0; i < n - 1; i++)`. On our example it stops after `i = 3`, so `5: 60` is never printed. The last index is `n - 1`, and that is exactly why the condition is `i < n`: it lets `i` reach `n - 1`. **Lesson: "last index `n - 1`" and "loop while `i < n`" say the same thing. Mixing them loses the last item.**

> **Note:** The other common slip is printing `i` instead of `i + 1`. The list then starts at `0: 40`. Every price is right and every number is wrong, which is easy to miss if you only look at the prices.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does the loop run for `i = 0` to `n - 1`? Yes, `i < n`.
- Do we print `i + 1`, not `i`? Yes.
- Is the format `number: price` with one space? Yes, we print `": "` between them.
- Is the output fast for `4·10^4` lines? We build the text and print it once (C++ and Java), or write each line to a buffered stream (Python).

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample: the pointer `i` walks the boxes, and each step prints one numbered line.

[[visual:numbered-list-dry-run]]

### What is the time complexity?

One loop over `n` boxes, `O(1)` work per box, so the time complexity is `O(n)`.

### What is the space complexity?

`O(n)` for the array of prices and the output text. The loop itself needs `O(1)` extra.

### Interesting observations

- The index `i` does two jobs: it picks the box `a[i]` and, with `+ 1`, it gives the number people see.
- `i < n` and "last index `n - 1`" are the same fact. Learn them as a pair.
- In the brute force, the counter and the loop could drift apart. Using the index removes that risk.

### Common mistakes

- Printing `i` instead of `i + 1`, so the list starts at `0:`.
- Using `i < n - 1` or `i <= n - 2`, so the last item is lost.
- Using `i <= n`, so the loop reads `a[n]`, a box that does not exist.
- Writing `3 : 120` or `3:120`: the spaces must match exactly.

### Edge cases our tests check

One item, two items, all prices equal, prices equal to the item numbers, item numbers with two and more digits, the smallest and largest prices, and long lists of `4·10^4` items.

### Interview follow-ups

- "Print the list from the last item to the first, but keep each item's own number." Loop `i` from `n - 1` down to `0` and still print `i + 1`.
- "Number only the items that cost more than `100`, as `1, 2, 3, ...`." Now the number is not `i + 1`; you need a separate counter, which is the brute force idea used for the right reason.

**Reflection links a new idea to an old one: an index is a position counted from `0`, and adding `1` turns it into the position people count from `1`.**
