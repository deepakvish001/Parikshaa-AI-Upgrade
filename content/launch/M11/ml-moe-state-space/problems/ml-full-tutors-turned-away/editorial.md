## Problem

**Give every tutor the same few seats, seat the wishes rank by rank, and mix only the answers of the seated ones.**

```text
Input         Output
1             1 2 1 0
3 1 3 2 50    1 1
1.00          3.958356
2.00          0.000000
3.00          2.420473
2.0 1.0 0.0
2.0 1.0 0.0
2.0 0.0 1.0
1.00
2.00
3.00
0.00
10.00
0.00
```

One seat a tutor. Question 1 comes second to tutor 0 and second to tutor 1, so it gets nothing and its answer is 0.

## Understand The Problem

- The order is by rank first and by question second.
- A dropped wish loses its weight; the rest of the answer does not grow.
- A real layer adds the unchanged question back afterwards, so a question with no seat passes through as it was.

> **Note:** The limit exists because every machine needs tables of a fixed size. Too few seats lose answers, too many waste memory on empty rows.

## Coming Up With The Solution

### Example 1: three questions, two tutors

k is 2 and percent 60: 60 x 3 x 2 / 200 = 1.8, so 2 seats. Questions A and B want tutor 0 first and tutor 1 second, C the other way round. First wishes: A and B fill tutor 0, C takes a seat at tutor 1. Second wishes: A takes the last seat at tutor 1, B is dropped there, C is dropped at tutor 0. Everyone has at least one seat.

**Why this example?** Question by question, A and B would fill both tutors and C would leave with nothing.

### Brute force

Keep a counter of free seats for each tutor and walk through all n x k wishes. That is right, but slow in Python.

### Optimal

Turn the table of wishes and flatten it, so that all first wishes come first. Sort this line by tutor with a stable sort: each tutor's wishes now stand side by side in their old order. Position minus the start of the tutor's block is the place in the queue. A place below the number of seats is seated. Carry this back to the old order, set the other weights to 0 and mix.

## Writing The Solution

Read the input, call `seat_questions`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n (E log E + k log(n k) + k d)) and the extra space is O(n (E + k)).

Common mistake: Working out the seats with floats. In floats 1.1 x 10 is slightly more than 11, and the ceiling gives 12. Whole numbers are safe.

**A queue for every group is one stable sort and one subtraction.**
