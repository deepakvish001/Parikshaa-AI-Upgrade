**Parity** means odd or even. Many 800 problems give an operation and ask: "can you reach this goal?" Look for an **invariant**, something the operation never changes. If the start and the goal differ in it, the answer is NO.

Parity is the most common invariant:

| Operation | Effect | What never changes |
|---|---|---|
| add 2 to 1 number | it grows by 2 | whether that number is odd |
| flip 2 lamps | the lit count changes by −2, 0 or +2 | whether the lit count is odd |
| move 1 unit between 2 numbers | the sum changes by 0 | the sum |

An invariant proves NO. For YES you still need a way to reach the goal, often a sweep from left to right.

> **Note:** In both C++ and Java, `-3 % 2` is `-1`, not `1`. When numbers can be negative, test "odd" with `x % 2 != 0`, never with `x % 2 == 1`.

**The first question to ask yourself:** "What does 1 operation do to the sum, to a count, or to odd and even?"
