## Problem

**A row of pillars of width 1 stands side by side. After the rain, water stands above a pillar up to the lower of the tallest pillar on its left and the tallest on its right. Print the total water for each row. Do it with a stack that fills the water in flat layers.**

```text
Input           Output
2               7
6               0
3 0 2 0 4 1
3
5 5 5
```

In `3 0 2 0 4 1` the water rises to level `3` between the `3` and the `4`: `3` units above each `0` and `1` unit above the `2`. A flat row `5 5 5` holds nothing.

## Understand The Problem

Let's not jump to code. There are two ways to look at the same water. The **column view** asks, for each pillar, "how high does the water stand above me?". The **layer view** asks, for each dip, "which flat slab of water does it hold, from which wall to which wall?". The statement gives the column view. The stack works with the layer view. Both add up to the same total, and seeing why is the heart of this problem.

> **Note:** In an interview, draw the pillars as bars on paper and shade the water. Then ask: "what decides the water level here, the left side or the right side?" The answer, "the lower of the two tallest walls", is the rule every method uses.

Let's break the statement into its **key parts**:

- Pillars stand in a row, each **1 unit wide**, touching each other.
- Water above pillar `i` stands up to **`min(tallest on the left, tallest on the right)`**, counting `i` itself on both sides.
- So the water above pillar `i` is that level **minus `h[i]`**, never negative.
- At the **ends** of the row the water runs off.
- Heights can be **`0`** (bare ground).
- We print the **total**, which can pass `2^31`.

Before any logic, let's write the shape of the function we will fill in:

```cpp
long long trappedWater(const vector<long long>& h) {
    // a stack of pillars that can still be a left wall
    // when a taller pillar comes, the pillar on top is a floor: fill one flat layer above it
    // the layer reaches from the new top (left wall) to the new pillar (right wall)
}
```

We don't know every line yet. But we know there is one pass, a stack of indices, and a 64-bit total.

### Questions about the input

- Can a row have 1 or 2 pillars? **Yes.** Then no water can stand: the answer is `0`.
- Can a height be `0`? **Yes.** It is just ground.
- How tall? **Up to `10^6`.**
- How many pillars? **Up to `10^5`** in all rows together.

### Questions about the water

- Can water stand above the tallest pillar? **No.** Its level is its own height, so it holds `0` above itself.
- Does water spill over the **lower** wall? **Yes.** The level is the minimum of the two tallest walls.
- How much water can there be? Up to about `10^5 · 10^6 = 10^11` units, if two very tall walls hold a long, low middle. That does not fit in an `int`.

> **Note:** "The heights fit in an `int`, so the answer does too" is the trap. The answer is a sum of up to `10^5` numbers, each up to `10^6`. Ask how big the **sum** can get, not only the inputs.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first. Pillars count from 0.

```text
h = 3 0 2 0 4 1        ->   7
```

**Why this example?** It is sample 1. The level between the `3` and the `4` is `3`, decided by the **left** wall, the lower one. The last pillar `1` has no taller pillar on its right, so it holds nothing.

```text
h = 2 0 3              ->   2
```

**Why this example?** The smallest case where the two walls differ. The water over the `0` reaches `2`, not `3`: it spills over the left wall. A method that fills up to the newest, taller wall gets `3`.

```text
h = 3 0 0 3            ->   6
```

**Why this example?** One flat pool, two pillars wide. A layer method must multiply the depth `3` by the **width** `2`. Forgetting the width gives `3`.

And two quick ones: a rising row `1 2 3 4 5` and a falling row hold `0`: there is never a taller wall on both sides.

Some observations:

- Water needs a wall on **both** sides. A pillar with nothing taller on one side holds nothing.
- The level above a pillar is decided by the lower of the two tallest walls.
- Water in a pool is **flat**: it forms horizontal slabs between two walls.

### Brute force

The column view gives a direct program. For every pillar, walk left to find the tallest pillar there, walk right to find the tallest there, and add `min(left, right) - h[i]`.

```python
for i in range(n):
    left_max = max(h[:i + 1])
    right_max = max(h[i:])
    total += min(left_max, right_max) - h[i]
```

It is correct, it is short, and it is our checker for small tests. But each pillar walks the whole row: about `n^2 = 10^10` steps for `10^5` pillars. Far too slow.

There is a well-known `O(n)` fix for the column view: compute all the left maximums in one pass and all the right maximums in another, and store them in two arrays. We will come back to it at the end. In this chapter we learn the **stack**, which fills the water layer by layer, and which also answers questions the column view cannot, like "how wide is each pool?".

### Optimal

Walk the pillars from left to right. Keep a stack of pillars that can still be the **left wall** of some pool. Their heights **never go up** from bottom to top: a pillar that is lower than the one after it is no longer a wall, it is a **floor**.

When pillar `i` arrives:

1. While the top pillar is **strictly lower** than `h[i]`, it is a floor. Pop it; call it `bottom`.
2. If the stack is now empty, there is no left wall: the water above `bottom` runs off to the left. Stop popping.
3. Otherwise the new top is the left wall, `left`. The water between `left` and `i`, above the floor `bottom`, forms one flat **layer**:
   - **width** `= i - left - 1` (the pillars strictly between the two walls),
   - **depth** `= min(h[left], h[i]) - h[bottom]` (from the floor up to the lower wall).
   Add `width · depth`.
4. After the pops, push `i`. It may be a wall for later pillars.

```python
for i in range(len(h)):
    while stack and h[stack[-1]] < h[i]:
        bottom = stack.pop()
        if not stack:
            break
        left = stack[-1]
        width = i - left - 1
        depth = min(h[left], h[i]) - h[bottom]
        water += width * depth
    stack.append(i)
```

**Why do the layers add up to the right total?** Picture the water as slabs. Each pop fills the slab that sits **directly on the floor `bottom`**, between the nearest walls that are taller than it: `left` on the stack below it, and `i`, the first taller pillar on the right. Everything between `left` and `i` is no higher than `h[bottom]`, because those pillars were floors popped earlier. So the slab from height `h[bottom]` up to `min(h[left], h[i])` is full of water across the whole width. The next pop fills the slab above it, with a wider width and a higher floor. Each unit of water is in exactly one slab: the one whose floor is the highest floor below it. So the slabs add up to the column total.

Let's run it by hand on sample 1, `h = 3 0 2 0 4 1`. The stack shows indices with their heights.

```text
i  h[i]  what happens                                               water  stack
0  3     push 0                                                     0      0:3
1  0     3 is not < 0; push 1                                       0      0:3 1:0
2  2     pop 1 (0 < 2): left 0, width 2-0-1 = 1,
         depth min(3,2)-0 = 2, layer 2                              2      0:3
         3 is not < 2; push 2                                       2      0:3 2:2
3  0     push 3                                                     2      0:3 2:2 3:0
4  4     pop 3 (0 < 4): left 2, width 4-2-1 = 1,
         depth min(2,4)-0 = 2, layer 2                              4      0:3 2:2
         pop 2 (2 < 4): left 0, width 4-0-1 = 3,
         depth min(3,4)-2 = 1, layer 3                              7      0:3
         pop 0 (3 < 4): no left wall, the rest runs off             7      (empty)
         push 4                                                     7      4:4
5  1     push 5                                                     7      4:4 5:1
```

The total is `7`. And here are the three layers, drawn on the pillars (`#` is brick, digits are the layers by the order they were filled, `.` is air):

```text
level 4   . . . . # .
level 3   # 3 3 3 # .
level 2   # 1 # 2 # .
level 1   # 1 # 2 # #
          0 1 2 3 4 5
```

Layer 1 is the `2 x 1` slab over pillar 1, filled when pillar 2 arrived. Layer 2 is the `2 x 1` slab over pillar 3, filled when pillar 4 arrived. Layer 3 is the `1 x 3` slab at level 3 over pillars 1, 2 and 3, filled right after, also by pillar 4. The column view counts the same squares: `3` over pillar 1, `1` over pillar 2, `3` over pillar 3.

> **Note:** The column view fills each pillar from the ground up; the stack fills each pool from the floor up, one slab at a time. They count the same squares in a different order. When two methods disagree on a small case, draw the squares.

#### A wrong turn: forgetting the width

Someone adds only `depth` for each pop, as if every slab were one pillar wide. On `3 0 0 3` the stack pops the second `0` (a slab of depth `0`, since the first `0` is the left wall) and then the first `0`, with `left = 0`: depth `3`, width `2`. Adding only the depth gives `3` instead of `6`. **Lesson: a slab is a rectangle. Its area is width times height, and the width comes from the two walls.**

#### A wrong turn: filling up to the new wall

Another try uses `h[i] - h[bottom]` as the depth: "the new pillar is taller, so the water reaches it". On `2 0 3` it gives `3` instead of `2`. The water spills over the left wall, which is lower. **Lesson: the level is set by the lower wall. Every pool has two walls, and you must look at both.**

#### A wrong turn: an `int` total

The stack is right, but `water` is an `int`. Two pillars of height `10^6` at the ends of `10^5` pillars of height `0` hold about `10^11` units, far past `2147483647`. **Lesson: when you add up many products, estimate the largest total before choosing the type.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Do we pop while the top is **strictly** lower than `h[i]`? Yes.
- After a pop, do we stop if the stack is empty? Yes: no left wall.
- Is the width `i - left - 1`? Yes.
- Is the depth `min(h[left], h[i]) - h[bottom]`? Yes, never negative.
- Is the total 64-bit? Yes: `long long` / `long`. In JavaScript a `Number` is exact up to `2^53`, which is enough.
- Does each row start with an empty stack? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: floors are popped, each pop fills one flat layer between two walls, and the total grows to `7`.

[[visual:monsoon-water-dry-run]]

### What is the time complexity?

Each pillar is pushed once and popped at most once, and each pop does a constant amount of work. So the time complexity is `O(n)` per row and `O(N)` in all, `N ≤ 10^5`: about `2 · 10^5` stack moves, against `10^10` steps for the scan-both-sides method.

### What is the space complexity?

The stack holds at most `n` indices: `O(n)`.

### Interesting observations

- The stack's heights never go up from bottom to top. Pillars waiting there are possible left walls, each lower than or equal to the one below it.
- A pop with an equal left wall gives a slab of depth `0`. It adds nothing, so popping on `<=` instead of `<` also gives the right total. We keep `<` so that equal pillars stay as walls, which is easier to picture.
- The tallest pillar of the row is never popped by a pillar after it (nothing after it is strictly taller). It stays on the stack as a wall for the rest of the row.
- Every slab is filled at the moment its right wall arrives. So a pool's water is complete as soon as its right wall is read; nothing later changes it.
- The total is at most `(n - 2) · max(h)`, and it is reached when two equal tall walls hold a row of zeros.

### Common mistakes

- Adding the depth without the width.
- Filling up to the new pillar instead of the lower wall.
- Not stopping when the stack is empty after a pop (reading `st.back()` of an empty stack).
- An `int` total.
- Pushing `i` before the pops, so the new pillar becomes its own left wall.
- Forgetting to clear the stack between rows in C or Java.

### Edge cases our tests check

Rows of 1 and 2 pillars, heights of `0`, all heights equal, rising and falling rows, a single pool between two walls of different heights (the lower one decides), a wide flat pool (the width), terraces of equal heights, tall spikes over flat ground, a bowl of `10^5` pillars whose total passes `2^31`, and `10^4` tiny rows in one input.

### A longer hand run: sample 2

Take `h = 4 1 1 0 2 1 3`, answer `10`. Pillars 1, 2 and 3 are pushed (heights `1, 1, 0`; the equal `1`s both stay). Pillar 4 (`2`) pops pillar 3 (`0`): left wall pillar 2 (`1`), width `1`, depth `min(1, 2) - 0 = 1`, layer `1`. Then it pops pillar 2 (`1`): left wall pillar 1 (`1`), width `2`, depth `min(1, 2) - 1 = 0`. Then pillar 1 (`1`): left wall pillar 0 (`4`), width `3`, depth `min(4, 2) - 1 = 1`, layer `3`. Pillar 5 (`1`) is pushed. Pillar 6 (`3`) pops pillar 5: left wall pillar 4 (`2`), width `1`, depth `min(2, 3) - 1 = 1`, layer `1`. Then pillar 4 (`2`): left wall pillar 0, width `5`, depth `min(4, 3) - 2 = 1`, layer `5`. Total: `1 + 0 + 3 + 1 + 5 = 10`. Draw the squares to see the five layers stacked in the pool.

### Why is the slow idea so slow?

For every pillar it walks the whole row twice. Nothing it learns about pillar `i` is reused for pillar `i + 1`, even though their left maximums differ by at most one pillar. The stack reuses everything: a floor, once filled over, is popped and never looked at again. On the anti tests the slow scan needs about `10^10` steps, which is minutes even in C++, while the stack finishes in milliseconds.

### Testing it yourself: a stress test

Make random rows of 1 to 10 pillars with heights from `0` to `4`, and compare with the brute force. Small heights make equal pillars and flat pools common. Each wrong turn above fails within a few dozen rows. For the `int` trap, small tests are useless: build one row of `10^5` pillars, `10^6` at both ends and `0` in between, and check that the answer is `99998 · 10^6`.

### How the tests were built

The generator makes rows of several shapes: random heights; a bowl, with two tall walls and a low middle, whose total passes `2^31`; rising and falling rows, which hold nothing; terraces of equal heights; tall spikes over flat ground, which make wide pools; and a short left wall with a tall right wall, where the left wall decides the level. Literal tests add `3 0 0 3` for the width, `2 0 3` for the lower wall, and the tiny rows.

### Another way: two arrays, or two pointers

The column view also has an `O(n)` solution: `leftMax[i]` = the tallest of `h[0..i]` in one pass, `rightMax[i]` = the tallest of `h[i..n-1]` in another, and the answer is the sum of `min(leftMax[i], rightMax[i]) - h[i]`. With two pointers moving inward, it even needs no arrays. Both are fine answers for this problem. The stack is worth knowing because it sees **pools**, not just columns: it knows each slab's two walls, so it can answer "how wide is the biggest pool?" or "which wall closes this pool?", and its pattern (pop the floor, look at the walls on both sides) is the same one we used for the histogram.

### In each language

- **C++**: `vector<int>` as the stack, `long long` for the total and for `width · depth`.
- **Java**: an `int[]` stack with a `top` index; make `width` and `depth` `long` so the product is computed in 64 bits.
- **Python**: a list as the stack; integers never overflow.
- **C**: static arrays for the heights and the stack; `long long` for the total.
- **JavaScript**: `Int32Array` for the stack; the total stays below `2^53`, so a plain number is exact.

### What the stack holds, in words

At pillar `i`, the stack holds the pillars before `i` that are **taller than or equal to every pillar after them**, up to `i - 1`. Read from the bottom, they are the tallest pillar so far, then the tallest after it, and so on: a staircase going down to the right. Every one of them can still be a left wall, because nothing after it is taller. Everything that is not on the stack has already been "drowned": a taller pillar came after it, and the water above it was filled up to the level of its walls.

When pillar `i` comes, it pops the steps of the staircase that are lower than itself. Each popped step is a floor, and the step under it is its left wall. The pops go from the lowest step upwards, so the slabs are filled from the bottom of the pool upwards, each one wider than the one before.

### Why strictly lower?

We pop only while the top is **strictly** lower than `h[i]`. If the top has the same height as `h[i]`, it is not a floor for `i`: no water can stand above it between it and `i`, because the water level between them would be at most their common height. So it stays as a wall, and `i` is pushed on top of it. Popping it anyway (with `<=`) would give a slab of depth `0`, harmless but useless. The strict version keeps the picture clean: the stack is a staircase of walls, and every pop is a real floor.

### Check yourself

Work these out with the stack before reading the answers.

- `5 0 5 0 5`: two pools of depth `5`, each one pillar wide. The answer is `10`. The middle `5` is pushed on top of the first `5` (equal heights), and becomes the left wall of the second pool.
- `1 0 0 2`: the left wall is lower. The first pop (the second `0`) gives a slab of depth `0`; the second pop (the first `0`) gives width `2`, depth `min(1, 2) - 0 = 1`. The answer is `2`.
- `0 2 0 2 0`: the zeros at the ends hold nothing (no wall outside them). The middle `0` holds `2`. The answer is `2`.
- `4 2 0 3 2 5`: the `3` fills two slabs (`2` over the `0`, then `1 · 2` over the `2` and the `0`), and the `5` fills two more (`1` over the second `2`, then `1 · 4` at level `4`). The answer is `2 + 2 + 1 + 4 = 9`. Check it with the column view: the water level is `4` above pillars 1 to 4, so the water is `2 + 4 + 1 + 2 = 9`.

If your count differs from the code's, draw the squares and colour each slab as the stack fills it. The two views must cover exactly the same squares.

### What happens when there is no left wall?

When a pop empties the stack, the popped pillar was the tallest so far, and nothing on its left is taller. Water above it would run off to the left, so there is no slab to fill. We stop popping (the `break`) and push `i`: the new pillar is now the tallest so far and the bottom of a fresh staircase. Note that the `break` leaves the `while` loop, not the `for` loop. In C, Java and JavaScript the code must not read `st[top]` after `top` became `-1`; the `break` guards exactly that.

### A bowl, step by step

Take the anti-test shape: pillar 0 has height `10^6`, the last pillar has height `10^6 - 5`, and the `10^5 - 2` pillars between them are low. Every low pillar is pushed and later popped by a slightly taller neighbour, filling thin slabs. When the last pillar arrives, it pops the whole staircase of the middle. The final pop before the left wall has a width of almost `10^5` and a depth of almost `10^6`: one slab of about `10^11` units. That single product already needs 64 bits, so even computing `width * depth` in 32 bits is wrong, not only the running total. In Java, `width` and `depth` are declared `long` for this reason.

### The same idea elsewhere

Popping a "floor" and looking at the walls on both sides is the histogram idea turned upside down. Whenever a problem talks about something trapped between a left and a right neighbour, such as water, light, or a span that ends at the first bigger value, try a stack: the element under the popped one is the left neighbour, and the element doing the popping is the right one.

### Interview follow-ups

- "Print the water above each pillar." Use the column view with the two arrays, or add each slab's depth to every pillar in its width (that is `O(n^2)` in the worst case, so the arrays are better).
- "The pillars stand on a 2D grid, and water flows in four directions." A very different problem: it needs a priority queue that grows the water from the outside border inwards.
- "How many separate pools are there?" Walk the column view and count the runs of pillars with water above them.
- "Which pillar closes the biggest pool?" Remember, for each run of pops, the right wall `i` and the water added; the stack already knows both walls of every slab.

**Reflection links a new idea to an old one: the lesson's histogram popped a bar and measured the rectangle under it between its two lower neighbours; here we pop a floor and measure the water above it between its two taller neighbours. The same stack, the same two walls, read upside down.**
