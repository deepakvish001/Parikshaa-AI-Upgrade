## Problem

**We get a row of `n` roll numbers and `q` requests "i j". Each request swaps the students in seat `i` and seat `j`, in the given order. We must print the row after the last request.**

```text
Input                  Output
6 4                    68 35 52 47 24 11
11 24 35 47 52 68
1 6
2 3
4 4
3 5
```

Seats 1 and 6 swap first, so 68 goes to the front. Then 2 and 3, then nothing for `4 4`, then 3 and 5.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In a revision set nobody tells you the pattern. Here the words "swap" and "seat `i`" are the clues: one array, changed in place, with numbers that start at 1.

Let's break the statement into its **key parts**:

- We get `n` **roll numbers**, one per seat, from seat 1 to seat `n`.
- Each request names **two seats**. The two students **trade places**.
- The requests run **in order**. A later request sees the row after the earlier ones.
- Seats are numbered **from 1**. Array boxes are numbered **from 0**. This is important.
- We print the row **once**, at the end.

We write the whole program ourselves, so let's write its shape first:

```cpp
void swapSeats(vector<int>& a, int i, int j) {
    // trade the students in seats i and j
}

int main() {
    // read n and q, read the row
    // for each request: read i and j, call swapSeats
    // print the row
    return 0;
}
```

The function takes the vector **by reference** (`&`), so the swap changes the row in `main`, not a copy.

### Questions about the row

- Can the row have one seat? **Yes**. Then every request is `1 1`.
- Can two roll numbers be equal? **Yes**. We move numbers, we never search for them.
- How long can it be? **Up to 5·10^4 seats.**

### Questions about the requests

- Can `i` be bigger than `j`? **Yes**. A swap does not care about the order.
- Can `i` equal `j`? **Yes**. Then nothing changes.
- Can a seat be `n`? **Yes**. That is the last box, `a[n - 1]`.

### Questions about the output

- One line, `n` numbers, single spaces. Roll numbers fit in an `int`.

## Coming Up With The Solution

Let's look at a few examples first.

```text
11 24 35 47 52 68 with 1 6, 2 3, 4 4, 3 5   ->  68 35 52 47 24 11
```

**Why this example?** It has a swap of the two ends, a swap of neighbours, a self swap, and a student (24) who moves twice.

```text
101 102 103 104 with 4 1, 4 2, 4 3          ->  104 101 102 103
```

**Why this example?** Every request uses seat 4, the last seat. It catches code that treats seat numbers as box numbers, and it shows that order matters.

```text
4 5 6 with 1 3, 1 3                         ->  4 5 6
```

**Why this example?** The same swap twice must give the start back. A broken swap does not undo itself.

Some observations:

- Seat `i` lives in box `i - 1`. Convert once, at the top of the swap.
- A swap touches only two boxes, so each request is `O(1)` work.
- We must **change** the row, not rebuild it.

### Brute force

The most direct idea: for each request, build a new row seat by seat. Seat `i` takes the old student from seat `j`, seat `j` takes the one from seat `i`, and every other seat keeps its student.

```python
new_row = []
for seat in range(1, n + 1):
    if seat == i:
        new_row.append(row[j - 1])
    elif seat == j:
        new_row.append(row[i - 1])
    else:
        new_row.append(row[seat - 1])
row = new_row
```

This is correct, and it even handles `i == j`. But it copies all `n` seats for every request: `5·10^4 · 5·10^4 = 2.5·10^9` copies at the limits. Too slow.

### Optimal

Change the two boxes in place. The trap is that writing one box destroys its old value, so we keep it in a spare variable first:

```python
def swap_seats(a, i, j):
    x = i - 1
    y = j - 1
    tmp = a[x]
    a[x] = a[y]
    a[y] = tmp
```

Let's run it by hand on the first sample, starting from request 0:

- `1 6`: `x = 0`, `y = 5`. `tmp = 11`, `a[0] = 68`, `a[5] = 11`. Row: `68 24 35 47 52 11`.
- `2 3`: `x = 1`, `y = 2`. `tmp = 24`, `a[1] = 35`, `a[2] = 24`. Row: `68 35 24 47 52 11`.
- `4 4`: `x = y = 3`. `tmp = 47`, `a[3] = 47`, `a[3] = 47`. No change.
- `3 5`: `x = 2`, `y = 4`. `tmp = 24`, `a[2] = 52`, `a[4] = 24`. Row: `68 35 52 47 24 11`.

That is the expected output.

Two wrong turns worth seeing. First, skipping the `- 1`: request `1 6` then swaps boxes 1 and 6, and box 6 does not exist in a row of six. Java throws `ArrayIndexOutOfBoundsException`; C++ silently reads garbage. Second, dropping `tmp`: `a[x] = a[y]; a[y] = a[x];`. After the first line both boxes hold 68, so the second line copies 68 back. Request `1 6` gives `68 24 35 47 52 68`, and roll 11 is lost forever. **Lesson: a swap is three moves through a spare box, and a 1-based number becomes a box with `- 1`, written in one place.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Are `x` and `y` both `- 1`? Yes.
- Is the old value saved in `tmp` **before** `a[x]` is written? Yes.
- Is the vector passed by reference in C++? Yes, `vector<int>&`.
- Do we print once, after all requests? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: `tmp` keeps one roll, then the two boxes trade.

[[visual:seat-swap-dry-run]]

### What is the time complexity?

Each request is three assignments, so the time complexity is `O(n + q)`: reading and printing the row plus `O(1)` per request.

### What is the space complexity?

`O(n)` for the row. The swap uses one extra variable.

### Interesting observations

- A self swap (`i == j`) is safe with `tmp`: the box gets its own value back.
- Many swaps that share one seat move a whole group, as in the second sample.
- In Java, the method gets a copy of the **reference**, so `a[x] = ...` still changes the caller's array.

### Common mistakes

- Forgetting `- 1` on the seat numbers.
- Swapping without `tmp`.
- Passing the vector by value in C++, so `main` never sees the swaps.

### Edge cases our tests check

One seat, only self swaps, the same swap twice, the bigger seat first, equal roll numbers, neighbour swaps that walk one student to the end, every request using the last seat, and rows of `5·10^4` seats.

### Interview follow-ups

- "After all requests, where is roll 24?" Walk the row once, a linear search.
- "Undo the last `k` requests." Apply them again in reverse order; each swap is its own undo.

**Reflection links a new idea to an old one: this is the swap from the reverse lesson, used on any two seats, with the 1-based to 0-based step from the very first array chapter.**
