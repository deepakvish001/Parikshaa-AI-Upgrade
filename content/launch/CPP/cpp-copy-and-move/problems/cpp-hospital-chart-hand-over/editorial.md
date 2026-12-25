## Problem

**Which class hands its readings and its stamp on without copying either?**

```text
Input   Output
2 2     stamp moved
3 5     chart moved 1
1 9     0 0 1 3
1 1 2   1 3 5 7
3 2     left 0
```

The move builds the stamp member first, so `stamp moved` is printed, then the body prints `chart moved 1`. Desk 1 is left with ward 0 and size 0; desk 2 has ward 1 and readings 5, 6, 7.

## Understand The Problem

- A hand over must cost the same for 1 reading and for 500000.
- The old chart is still alive: it can be looked at, moved again or destroyed.

> **Note:** `std::move` moves nothing by itself; it only lets the move constructor be chosen.

## Coming Up With The Solution

### Example 1: two hand overs

Desk A holds readings 4 and 5 of ward 3. `handOver` calls the move constructor: the stamp is moved, the pointer and the length 2 go to the new chart, and A gets a null pointer and length 0. Handing A over again moves an empty chart: the same two lines are printed, with ward 0.

**Why this example?** an emptied chart is still a valid object.

### Brute force

Make new memory, copy each reading and delete the old array. The output is the same, but 15000 hand overs of 500000 readings are billions of copies.

### Optimal

In the initialiser list take `o.len` and `o.r`, and write `stamp(std::move(o.stamp))`. In the body set `o.len = 0` and `o.r = nullptr`, so the old destructor frees nothing. `handOver` is one line with `std::move(c)`.

## Writing The Solution

Make one `Chart`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) a hand over and the extra space is O(k * len).

Common mistake: writing `stamp(o.stamp)`. Here `o` has a name, so it is an lvalue and the stamp is copied.

**A name is always an lvalue; say `std::move` again at every step.**
