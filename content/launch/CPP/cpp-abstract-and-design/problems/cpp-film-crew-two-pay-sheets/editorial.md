## Problem

**Why does the same stunt artist get two different amounts?**

```text
Input        Output
2 2          200 200 200 200
C 100        400 550 400 550
S 200 3 50
1 2
2 2
```

Member 2 has rate 200, three stunts and fee 50. The real object pays `400 + 150 = 550`. The paper sheet holds a copy of type `Crew`, so only `400` is left.

## Understand The Problem

- A `vector<Crew>` stores `Crew` objects, never `Stunt` objects.
- A parameter `Crew c` is also a new `Crew` object.

> **Note:** virtual does not help a copy: the copy really is a `Crew`.

## Coming Up With The Solution

### Example 1: a short shoot

Take a stunt artist with rate 50, two stunts of 10, for one day. Through `const Crew&` the call finds `Stunt::pay`: 70. Passed by value, a new `Crew` is built from the base part with rate 50 only, and its `pay` gives 50.

**Why this example?** the same object, the same function call, two answers.

### Brute force

Keep the stunt data beside each member and write the two sums by hand. It gives the numbers but teaches nothing about the types.

### Optimal

Make `pay` virtual and override it in `Stunt`. A call through a pointer or a reference looks at the real object. A copy into a base variable cuts off everything `Stunt` added, and this is called slicing.

## Writing The Solution

Make one `Crew`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(n).

Common mistake: forgetting `virtual`, so even the real list pays only the daily rate.

**Keep polymorphic objects behind pointers or references, or they get sliced.**
