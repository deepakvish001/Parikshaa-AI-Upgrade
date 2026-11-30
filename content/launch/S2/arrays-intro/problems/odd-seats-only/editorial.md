## Problem

**Seats are numbered from 1, boxes from 0. Return a new array with the roll numbers at seats 1, 3, 5, ..., which are the boxes 0, 2, 4, ..., using a loop that jumps by 2 inside a function `oddSeats(a)`.**

```text
Input                                          Output
10                                             4417 8820 7701 3398 5274
4417 2093 8820 1356 7701 6045 3398 9162 5274 1180
```

Seat 1 (box `0`) holds `4417`, seat 3 (box `2`) holds `8820`, and so on up to seat 9 (box `8`), which holds `5274`. Seat 10 is even, so `1180` is not printed.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Here the key question is about counting: "is seat 1 box 0 or box 1?"

Let's break the statement into its **key parts**:

- We get `n` and then `n` **roll numbers**, seat 1 first.
- We want the **odd seats**: seat 1, 3, 5, .... Seats are **story numbers that start at 1**.
- Seat `s` lives in **box `s - 1`**. So the odd seats are the **even boxes** `0, 2, 4, ...`. This is the part that is easy to get wrong.
- We **return a new array** of size `(n + 1) / 2`. The harness prints it.

Before any logic, let's write the shape of the code we will fill in:

```cpp
vector<int> oddSeats(const vector<int>& a) {
    int n = a.size();
    vector<int> res((n + 1) / 2);
    // copy boxes 0, 2, 4, ... of a into res
    return res;
}
```

We don't know the loop yet. But we know its size: one box of `res` for each odd seat.

### Questions about the row

- Can the row be empty? **No**. There is at least 1 seat.
- How long can it be? **Up to 10^5 seats.**
- Can `n` be odd? **Yes**. Then the last seat, seat `n`, is odd too and must be printed.
- Can `n` be even? **Yes**. Then the last seat is even, and the last box we print is `n - 2`.

### Questions about the roll numbers

- What range? **From 1 to 10^6.** A plain `int` is enough.
- Can two be equal? **Yes**. We print by seat, so repeats are fine.

> **Note:** "How many answers are there?" is a good question for every problem that builds a new array. Here it is `(n + 1) / 2`: `5` for `n = 10`, `3` for `n = 5`, `1` for `n = 1`.

### Questions about the output

- One line, single spaces, seat order. The harness prints it.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
n = 10: 4417 2093 8820 1356 7701 6045 3398 9162 5274 1180  ->  4417 8820 7701 3398 5274
```

**Why this example?** An even row. The last seat is even, so the loop must stop before box `10`, which does not exist.

```text
n = 5: 1000000 3 1 8 1000000  ->  1000000 1 1000000
```

**Why this example?** An odd row. The last seat, seat 5, is odd and must be included. It also has repeats.

```text
n = 1: 7  ->  7
```

**Why this example?** The smallest row. Seat 1 is odd, so the answer is never empty.

We will use the first example for our hand run, because it has the trap at the end.

Some observations:

- Seat `s` and box `i` are linked by `i = s - 1`. Odd `s` means even `i`.
- The boxes we want start at `0` and go up by `2`.
- The count of odd seats is `(n + 1) / 2`, rounded down.

### Brute force

The most direct idea: walk every seat with a seat counter that starts at `1`, and keep the roll number when the seat number is odd.

```python
seat = 1
for r in rolls:
    if seat % 2 == 1:
        picked.append(r)
    seat += 1
```

This is correct. But it visits every seat, even the ones we throw away, and it needs a second counter next to the box index. We can jump straight to the boxes we want.

### Optimal

We use the "every second box" loop from the lesson: start at `i = 0`, keep going while `i < n`, and step `i += 2`. A second index `j` fills `res` one box at a time.

```python
def odd_seats(a):
    n = len(a)
    res = [0] * ((n + 1) // 2)
    j = 0
    for i in range(0, n, 2):
        res[j] = a[i]
        j += 1
    return res
```

In C++ and Java the loop is `for (int i = 0; i < n; i += 2)`. Let's run it by hand on the first example, where `n = 10`, starting from index 0:

- `i = 0`, `j = 0`: `res[0] = a[0] = 4417` (seat 1).
- `i = 2`, `j = 1`: `res[1] = a[2] = 8820` (seat 3).
- `i = 4`, `j = 2`: `res[2] = a[4] = 7701` (seat 5).
- `i = 6`, `j = 3`: `res[3] = a[6] = 3398` (seat 7).
- `i = 8`, `j = 4`: `res[4] = a[8] = 5274` (seat 9). Now `i = 10`, and `10 < 10` is false, so the loop stops.

The answer is `4417 8820 7701 3398 5274`, five numbers, which is `(10 + 1) / 2 = 5`.

A wrong turn worth seeing: "odd seats, so odd indexes", and the loop starts at `i = 1`. On our example it prints `2093 1356 6045 9162 1180`, the **even** seats. Another slip is `i <= n`: with `n = 10` the loop reaches `i = 10` and reads `a[10]`, a box that does not exist. **Lesson: translate the story number into a box number first (`i = s - 1`), and only then write the loop.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does `i` start at `0`, not at `1`? Yes.
- Is the condition `i < n`, not `i <= n`? Yes.
- Does `i` grow by `2` and `j` by `1`? Yes.
- Is `res` of size `(n + 1) / 2`, so an odd `n` keeps its last seat? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: which box of `a` is picked and where it goes in `res`.

[[visual:odd-seats-dry-run]]

### What is the time complexity?

The loop runs `(n + 1) / 2` times, and each step is one copy, so the time complexity is `O(n)`. Reading the input is also `O(n)`.

### What is the space complexity?

`O(n)` extra for `res`, about half the size of `a`.

### Interesting observations

- "Odd" in the story is "even" in the code. The `- 1` between seats and boxes flips the parity.
- A loop does not have to step by `1`. `i += 2` visits exactly the boxes we want and nothing else.
- The size `(n + 1) / 2` and the loop `i < n` agree: both count the odd seats, for odd and even `n`.

### Common mistakes

- Starting at `i = 1`, which picks the even seats.
- Using `i <= n`, which reads box `n` when `n` is even. Java stops with `ArrayIndexOutOfBoundsException`.
- Making `res` of size `n / 2`, which drops the last seat when `n` is odd.

### Edge cases our tests check

A row of 1 seat, 2 seats, 3 and 4 seats, long rows of odd and even length, every roll number equal, and the biggest roll number `1000000`.

### Interview follow-ups

- "Now print the even seats." Start at `i = 1` this time, which is exactly the bug from before.
- "Print every third seat, starting from seat 1." Start at `i = 0` and step `i += 3`; the count is `(n + 2) / 3`.

**Reflection links a new idea to an old one: a loop with a step is the normal loop, and the only new thinking is where it starts and where it stops.**
