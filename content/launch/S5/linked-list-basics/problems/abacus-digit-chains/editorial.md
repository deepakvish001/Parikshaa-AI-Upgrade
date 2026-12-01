## Problem

**Two numbers are stored as linked lists of digits, units digit first. Build a new list with the digits of their sum, also units digit first, and print it. A number can have up to `10^5` digits.**

```text
Input              Output
1                  3 0 0 0 0 1
5 3
6 7 4 9 9
7 2 5
```

The lists are the numbers 99476 and 527. Their sum is 100003, which is the list `3 0 0 0 0 1`: one digit longer than either number.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, the first question is "which end is the units digit?" Here it is the **head**. That one fact decides the whole method: we can add while walking forward, exactly like adding on paper from the right.

Let's break the statement into its **key parts**:

- Each number is a **list of digits**, and the head is the **units** digit.
- We add them like on paper: column by column, with a **carry** from one column to the next.
- The two lists can have **different lengths**. A missing digit counts as `0`.
- The last column can **carry out**, which adds one more digit to the sum.
- The answer is a **new list**, built from the units digit onwards.
- Up to `10^5` digits: far too many for `int`, `long long` or `long`.

Before any logic, let's write the shape of the function we will fill in:

```cpp
int addLists(int a, int b) {
    // walk a and b together; each step is one column
    // append each sum digit to a new list; remember the carry
    // return the head of the new list
}
```

We don't know every line yet. But we know what goes in (two heads) and what comes out (a new head). The digits of the inputs are only read, never changed.

### Questions about the input

- Can a number be `0`? **Yes.** It is the one-digit list `0`.
- Can the lengths differ? **Yes**, by a lot: one number can have `10^5` digits and the other one digit.
- Can the first number be the shorter one? **Yes.** The code must not assume which one is longer.
- Are there leading zeros? **No**, except the number `0` itself.
- How big? **Up to `10^4` sums, with at most `2 · 10^5` digits in the whole input.**

### Questions about the output

- In which order do we print? **List order**: the units digit first, the same as the input.
- How many digits does the sum have? The length of the longer number, **or one more** if the last column carries.
- Can the sum have a leading zero? **No.** The sum of two numbers without leading zeros never gets one.

> **Note:** The output order is the list order, not the order you would read the number in. If you print `100003`, the answer is wrong; the expected line is `3 0 0 0 0 1`.

### Choosing what to store

We need three lists: the two numbers and the sum. One **array pool** can hold all of them: node `k` has the digit `val[k]` and the link `nxt[k]`, and `-1` means "no node". For the sum we use a **dummy head** and a **tail**, so each new digit is appended in `O(1)`. With real nodes, each digit is a small `Node` with `d` and `next`.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first. Each list is written units digit first.

```text
1 2 3  +  4        ->  5 2 3
```

**Why this example?** The lists have different lengths, and there is no carry. After the first column, the second list is finished, and the digits of the first list just continue: `2` and `3`.

```text
9 9  +  1          ->  0 0 1
```

**Why this example?** The carry starts in the first column, keeps going through the **rest** of the longer number (`9 + 1 = 10`), and comes out at the end as a new digit. Code that copies the rest of the longer list as it is prints `0 9 1`.

```text
5  +  5            ->  0 1
```

**Why this example?** Both lists end together, but the carry is still `1`. Code that stops when both lists end prints only `0`.

We will use the first sample for the hand run. It has a carry in the first column, a carry that runs through four more columns, a shorter second list, and a final carry.

Some observations:

- The heads are the units digits, so a forward walk visits the columns in exactly the order school addition needs.
- Each column needs only three things: the digit from `a` (or `0`), the digit from `b` (or `0`) and the carry. The carry is always `0` or `1`, because `9 + 9 + 1 = 19`.
- The new digit is `s % 10` and the new carry is `s / 10`.
- The answer is built in the same order as we walk, so we append at the **end** each time, which needs a tail pointer.

### Brute force

The most direct idea is to turn both lists into numbers, add them, and turn the sum back into a list. With `long long` this breaks at once: 20 digits already pass `9.2 · 10^18`. In Python, integers can be as big as you like, so this looks tempting:

```python
a = int("".join(reversed(digits_a)))
b = int("".join(reversed(digits_b)))
print(" ".join(reversed(str(a + b))))
```

It is correct, and we use it as the **checker** for small tests. But it has three problems. First, it needs big-number support, which C, C++ and Java's `long` do not have. Second, turning a string of `10^5` digits into an integer and back is slow, close to quadratic in the number of digits. Third, Python 3.11 and newer **refuse** these conversions above 4300 digits unless you lift the limit with `sys.set_int_max_str_digits`, so on a long test this brute force simply crashes. And above all, it skips the point of the exercise: the list already **is** the number, digit by digit.

### Optimal

So we do what we do on paper. Walk `a` and `b` together. In each column, add the two digits and the carry, write one digit, and carry the rest.

Here is one column with boxes and arrows. `a` stands on a `7`, `b` on a `2`, and the carry is `1`:

```text
a:      [6] -> [7] -> [4] -> ...        a points at 7
b:      [7] -> [2] -> [5] -> -1         b points at 2
sum:    dummy -> [3]                    tail at 3, carry = 1
        s = 1 + 7 + 2 = 10  ->  append 0, carry = 1
sum:    dummy -> [3] -> [0]             tail at 0
```

The loop runs while **either** list still has a digit. When one list has ended, its digit counts as `0` and its pointer stays at `-1`. When both have ended, one last check adds the final carry as a new digit.

```python
def add_lists(a, b):
    dummy = new_node(0)
    tail = dummy
    carry = 0
    while a != -1 or b != -1:
        s = carry
        if a != -1:
            s += val[a]
            a = nxt[a]
        if b != -1:
            s += val[b]
            b = nxt[b]
        carry = s // 10
        k = new_node(s % 10)
        nxt[tail] = k
        tail = k
    if carry > 0:
        k = new_node(carry)
        nxt[tail] = k
        tail = k
    return nxt[dummy]
```

Notice the `or` in the loop condition. With `and`, the loop would stop at the end of the shorter list, and we would need a second loop for the rest of the longer list, and we would have to remember to carry into it. With `or`, one loop does it all.

Let's run the first sample by hand: `6 7 4 9 9` plus `7 2 5`.

```text
column  digit of a  digit of b  carry in  s   new digit  carry out  sum so far
1       6           7           0         13  3          1          3
2       7           2           1         10  0          1          3 0
3       4           5           1         10  0          1          3 0 0
4       9           (0)         1         10  0          1          3 0 0 0
5       9           (0)         1         10  0          1          3 0 0 0 0
end     -           -           1         -   1          -          3 0 0 0 0 1
```

The list `b` ends after column 3, so in columns 4 and 5 its digit is `0`. The carry goes through both of those columns, and after column 5 the loop stops with `carry = 1`, which becomes the last digit. The answer `3 0 0 0 0 1` matches.

Now the second sample. `0 + 0`: one column, `s = 0`, digit `0`, no carry: `0`. `5 + 5`: one column, `s = 10`, digit `0`, carry `1`, then the final carry adds `1`: `0 1`. `1 2 3 + 4`: the first column gives `5`; then `b` has ended, so the next columns are `2 + 0` and `3 + 0`: `5 2 3`. Every case goes through the same lines.

With real nodes the loop reads almost word for word the same. In C++ it is `while (a || b)`, the digit is read as `if (a) { s += a->d; a = a->next; }`, and the append is `tail->next = new Node(s % 10); tail = tail->next;`. In Java, `a != null` replaces `a != -1`, and the dummy is a `new Node(0)` whose `next` is the answer. The array pool in our reference is just a way to keep all those nodes in two arrays, so that building `2 · 10^5` small objects is cheap in every language. Either way, each node is created once and linked once, and the input lists are only read.

> **Note:** The dummy head is doing quiet work here. Without it, the first digit of the sum would need its own `if` ("is the answer list still empty?"). With it, every digit, including the first and the final carry, is appended the same way: `nxt[tail] = k; tail = k`.

Why is this always right? Keep this true after every column: **"the sum list holds the lowest digits of `a + b` for the columns done so far, and `carry` is what those columns pass on to the next one."** At the start, no column is done and the carry is `0`: true. Each column adds exactly the digits of that column plus the incoming carry, writes `s % 10`, and passes `s / 10`: still true. When both lists are done, every higher digit of `a` and `b` is `0`, so the only thing left of the sum is the carry, which we append if it is not `0`.

Now three wrong turns worth seeing.

**Wrong turn 1: forget the final carry.** The loop is perfect, but nothing runs after it. `5 + 5` prints `0`, and the first sample prints `3 0 0 0 0`. **Lesson: when a loop carries something from step to step, ask what is still in hand when the loop ends.**

**Wrong turn 2: copy the rest without the carry.**

```cpp
while (a != -1 && b != -1) { ... }      // both lists
int rest = a != -1 ? a : b;
while (rest != -1) {
    append(val[rest]);                   // carry not added
    rest = nxt[rest];
}
```

On `9 9 + 1`, the first column gives `0` with carry `1`, then the rest `9` is copied as `9`, and the leftover carry is appended at the end: `0 9 1`. That is the number 190, not 100. **Lesson: the carry does not stop at the end of the shorter number. Either add it into the rest, or use one loop with `or` so the question never comes up.**

**Wrong turn 3: turn the lists into `long`.** A Java `long` holds about 19 digits. A 20-digit number overflows silently, and the "sum" is garbage. All small tests pass, which makes this bug dangerous. **Lesson: when the statement says `10^5` digits, the number is not a number type any more; it is a list, and the list is the right tool.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does the loop run while `a` **or** `b` has a digit? Yes.
- Does a finished list count as `0`, without reading past its end? Yes, each digit is read only under `if (a != -1)`.
- Is the new digit `s % 10` and the new carry `s / 10`? Yes.
- After the loop, is a remaining carry appended? Yes.
- Does the answer use a dummy head and a tail, and do we return the dummy's next? Yes.
- Is the pool big enough for both numbers, the sum and the dummies? Yes, `2^19` slots.
- Do we print in list order, units digit first? Yes.

[[code-tabs]]

The C version builds each list while it reads the digits, so it needs no temporary arrays; the C++, Java and JavaScript versions read the digits first and then build. Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample: each frame is one column, and the last frame is the final carry.

[[visual:digits-dry-run]]

### What is the time complexity?

The loop runs once per column, and the number of columns is the length of the longer list. Each column does a constant amount of work: two reads, one addition, one new node and one append. So the time complexity is `O(max(p, r))` for the addition, and `O(p + r)` with building the input lists. Over the whole input that is `O(2 · 10^5)`. The big-integer brute force needs slow conversions, close to `O(L^2)` for `L` digits.

### What is the space complexity?

The answer list has at most `max(p, r) + 1` nodes, and that memory is the output itself. Apart from it, we use a few variables (`s`, `carry`, `tail`), so the extra space is `O(1)`.

### Interesting observations

- The carry is never more than `1`. The biggest column is `9 + 9 + 1 = 19`, so a carry of `2` would be a sure sign of a bug.
- The sum has either `max(p, r)` or `max(p, r) + 1` digits. It is one longer exactly when the final carry is `1`.
- Storing the units digit first is what makes this easy. If the lists started at the leading digit, you would first need to reverse them, or use recursion or a stack, because the carry flows from the units upwards.
- The input lists are never changed. If memory were tight, you could write the sum digits into the longer list's own nodes and only add one node for the final carry.
- A column never looks at any other column except through the carry. That single number is the whole "memory" of the addition, which is why one pass is enough.
- The same loop works in any base: change `10` to `2` and the lists add binary numbers.
- This is how big-number libraries store numbers: as arrays of "digits" in a large base, lowest part first, with the same carry loop.

### Common mistakes

- Dropping the carry after the last column.
- Stopping at the end of the shorter list.
- Copying the rest of the longer list without adding the carry.
- Converting to a built-in integer, which overflows past 19 digits.
- Printing the sum in reading order (leading digit first) instead of list order.
- Reading `val[a]` after `a` has become `-1` (in C this reads outside the array).

### Testing against the brute force

The big-integer brute force (with the digit limit lifted) is a fine partner for small tests. Generate pairs with many `9`s so carries run far, pairs where one number is much shorter, pairs of equal length whose leading digits add up to `10` or more, and pairs where one number is `0`. The "final carry" bug needs a carry out of the last column, the "rest without carry" bug needs a carry into the longer number's rest, and the `long` bug needs a number with 20 or more digits. Our tests include all three, plus single sums with `10^5` digits.

### Edge cases our tests check

`0 + 0`, `0` plus a digit, `9 + 9`, `9 + 1`, a carry through six `9`s, the first number shorter, zeros inside the numbers, a 20-digit number, thousands of short sums with a final carry, a `10^5`-digit number plus a 1 to 3 digit number, and two `10^5`-digit numbers (the longest output, `100001` digits).

### Interview follow-ups

- "The lists start at the **leading** digit." Reverse both lists, add as here, and reverse the answer. Or push the digits on two stacks and pop them, which visits the columns from the units.
- "Subtract instead of add." The same walk with a **borrow** instead of a carry, plus removing leading zeros from the answer at the end.
- "Multiply by a single digit `m`." One list, one walk: `s = val * m + carry`, digit `s % 10`, carry `s / 10`; the carry can now be up to `8`.

**Reflection: when a number is a list with the units digit first, school addition is one forward walk with a carry: loop while either list has a digit, append each new digit at the tail, and never forget the last carry.**
