## Problem

**Bit `i` of a mask stands for student `i`. Print every mask with exactly `k` set bits among bits `0` to `n − 1`, in increasing order, each with the names of its students from bit `0` up. Then print how many there are.**

```text
Input              Output
3 2                3 asha ravi
asha ravi zoya     5 asha zoya
                   6 ravi zoya
                   3
```

Mask 3 is `011`: bits 0 and 1, so asha and ravi. Mask 5 is `101`: asha and zoya. Mask 6 is `110`: ravi and zoya. The other masks from 0 to 7 have 0, 1 or 3 bits set. So there are `C(3, 2) = 3` teams.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. With bitmasks, the most useful question is always: "which end is bit 0?" On paper we write binary numbers with the highest bit on the left, but bit 0 is the **rightmost** digit. Mixing the two is the most common bitmask bug.

Let's break the statement into its **key parts**:

- There are **`n` students**, numbered from `0`, each with a **name**.
- A team is a **mask**: **bit `i` is 1 when student `i` is in the team**. Bit `i` is worth `2^i`.
- We want only teams of **exactly `k` students**: masks with exactly `k` set bits.
- The lines go in **increasing mask order**. This is important: it is not the order of names, and not the order you get from choosing positions one by one.
- Each line is the **mask in decimal**, then the names **from bit 0 upward**.
- The last line is the **number of teams**, which is `C(n, k)`.
- Every mask from `0` to `2^n − 1` must be checked, **the last one included**.

Before any logic, let's write the shape of the two functions we will fill in:

```cpp
int countBits(int mask, int n) {
    // how many of bits 0 .. n - 1 are 1
}

string teamLine(int mask, const vector<string>& names) {
    // the mask, then names[i] for every set bit i, from i = 0 up
}
```

And the main loop goes over every mask and keeps the ones with `countBits(mask, n) == k`. We don't have every line yet, but the plan is already clear: no recursion is needed, one loop does it.

### Questions about the input

- Can `k` equal `n`? **Yes.** Then the only team is the full mask `2^n − 1`.
- Can `k` be 0? **No**, `k` is at least 1.
- How big is `n`? **At most 16**, so there are at most `2^16 = 65536` masks.
- Can two names be equal? **No.** Names are 1 to 5 lowercase letters, all different.
- Does `1 << n` fit in an `int`? **Yes.** `1 << 16 = 65536`, far below `2^31`.

> **Note:** Small questions like "can `k` equal `n`?" look silly, but they point straight at the last mask, `2^n − 1`. A loop that stops one mask early only fails when `k = n`, so you must test it on purpose.

### Questions about the output

- How many lines? **`C(n, k) + 1`**. The most is `C(16, 8) = 12870` teams.
- How big is the output? Each line has a mask of up to 5 digits and up to 8 names of up to 5 letters, so up to about 53 characters: at most about 700 KB.
- Is there always an answer? **Yes.** `1 ≤ k ≤ n`, so `C(n, k) ≥ 1`.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
n = 1, k = 1, names: om
mask 0 = 0    0 bits
mask 1 = 1    1 bit   -> 1 om
answer: 1 om, then 1
```

**Why this example?** It is the smallest case, and the only team is the **full mask** `2^1 − 1 = 1`. A loop that runs `mask < 2^n − 1` never reaches it and prints nothing but `0`.

```text
n = 3, k = 2, names: asha ravi zoya
mask  binary  bits set   team
  3    011    0, 1       asha ravi
  5    101    0, 2       asha zoya
  6    110    1, 2       ravi zoya
answer: 3 teams
```

**Why this example?** It is the first sample. Read the binary column from the **right**: the rightmost digit is bit 0, asha. Mask 6 is `110`, so bit 0 is off and asha is not in the team.

```text
n = 4, k = 2, names: asha ravi zoya dev
mask  binary  team
  3    0011   asha ravi
  5    0101   asha zoya
  6    0110   ravi zoya
  9    1001   asha dev
 10    1010   ravi dev
 12    1100   zoya dev
answer: 6 teams
```

**Why this example?** It is the second sample, and it shows the order is **not** the "choose the first student, then the second" order. If you pick positions one by one you get (0, 1), (0, 2), (0, 3), (1, 2) and so on: asha with dev would come third. In mask order it comes fourth, after ravi and zoya, because dev is bit 3, worth 8, and `8 + 1 = 9` is bigger than `4 + 2 = 6`.

We will use the first sample for the hand run and the dry run: 8 masks are few enough to check every one.

Some observations:

- Every subset of the students is **exactly one** mask from `0` to `2^n − 1`, and every such mask is one subset. So looping over masks visits every subset once.
- The team of a mask is read off its bits: student `i` is in when `(mask >> i) & 1` is 1.
- The size of the team is the number of 1 bits, the **popcount**.
- The loop already goes in increasing mask order, so **no sort is needed**: we just skip the masks of the wrong size.
- The count at the end must equal `C(n, k)`, a free self-check: `C(3, 2) = 3`, `C(4, 2) = 6`, `C(16, 8) = 12870`.

### Brute force

The first idea many people have is to choose the `k` positions directly, with a library or with a recursion that picks students one by one. Python gives it for free:

```python
for pick in combinations(range(n), k):
    mask = sum(1 << i for i in pick)
    teams.append((mask, line))
teams.sort()
```

Let's run it by hand on the second sample. `combinations(range(4), 2)` gives `(0, 1), (0, 2), (0, 3), (1, 2), (1, 3), (2, 3)`, with masks `3, 5, 9, 6, 10, 12`. That is **not** increasing: 9 comes before 6. So we must sort by mask, and only then print. This is our `brute.py`: correct, but it needs a list of all the teams and a sort, and it hides the simple fact that the masks themselves are already in order.

### Optimal

Loop over **every** mask in increasing order and keep the ones with `k` bits.

```python
for mask in range(1 << n):
    ones = count_bits(mask, n)
    if ones == k:
        lines.append(team_line(mask, names))
```

`count_bits` walks over the bits `0` to `n − 1` and adds 1 for each set bit:

```python
def count_bits(mask, n):
    ones = 0
    for i in range(n):
        if (mask >> i) & 1:
            ones += 1
    return ones
```

`team_line` walks over the same bits in the same order and adds the name of each set bit:

```python
def team_line(mask, names):
    parts = [str(mask)]
    for i in range(len(names)):
        if (mask >> i) & 1:
            parts.append(names[i])
    return " ".join(parts)
```

Why is this correct? Every team of `k` students is exactly one mask with `k` set bits, so it is printed exactly once. The loop visits masks in increasing order, so the lines are in increasing mask order. And inside a line, `i` goes up from 0, so the names are in index order.

#### The hand run, mask by mask

Let's go through the first sample from `mask = 0`, the way the loop does. Bits are written as bit 2, bit 1, bit 0.

```text
mask 0 = 000   ones = 0   skip
mask 1 = 001   ones = 1   skip
mask 2 = 010   ones = 1   skip
mask 3 = 011   ones = 2   keep: bit 0 asha, bit 1 ravi    -> "3 asha ravi"
mask 4 = 100   ones = 1   skip
mask 5 = 101   ones = 2   keep: bit 0 asha, bit 2 zoya    -> "5 asha zoya"
mask 6 = 110   ones = 2   keep: bit 1 ravi, bit 2 zoya    -> "6 ravi zoya"
mask 7 = 111   ones = 3   skip
teams = 3
```

Eight masks, three kept, and the count matches `C(3, 2) = 3`. Notice that mask 7, the full mask, is checked too: here it is skipped because it has 3 bits, but with `k = 3` it would be the only team.

#### How this connects to the recursion of this chapter

The pick-or-skip recursion builds the same subsets as a tree. If it decides **student `n − 1` first** and goes **skip before take**, its leaves come out in exactly the increasing mask order, because the highest bit is decided first, just like the leftmost digit of a number. That is the same pattern as the first problem of this chapter, read with the bits the other way round. A recursion that decides student 0 first and takes before it skips gives the `combinations` order instead, which is not our order. So the bitmask loop is the simplest tool here: it gives the right order with no tree and no stack at all.

#### Why the count must be C(n, k)

The last line is a free check on the loop, so let's see why it must be `C(n, k)`. Split the teams of `k` students by the **last** student, bit `n − 1`.

- Teams **without** student `n − 1` are teams of `k` chosen from the first `n − 1` students: `C(n − 1, k)` of them. Their masks are all below `2^(n−1)`.
- Teams **with** student `n − 1` need `k − 1` more from the first `n − 1`: `C(n − 1, k − 1)` of them. Their masks are all `2^(n−1)` or more.

So `C(n, k) = C(n − 1, k) + C(n − 1, k − 1)`, Pascal's rule. It also tells us something about the order: the loop prints **all** teams without the last student first, then all teams with it. In the second sample, the first three lines (masks 3, 5, 6) have no dev, and the last three (9, 10, 12) all have dev. That is the skip-then-take split of the first problem of this chapter, made on the highest bit.

#### Why the loop cannot skip or repeat a team

Two different teams differ in at least one student, so their masks differ in at least one bit, so they are different numbers. And every number from `0` to `2^n − 1` is visited exactly once by `mask++`. So every team of `k` students is printed once, no team is printed twice, and nothing else is printed, because we check the size of every mask. The proof is three sentences, and it is the whole reason bitmask loops are so reliable: the subsets are just the numbers.

#### A wrong turn worth seeing

On paper, mask 3 for three students is `011`, and we read it left to right. So it is tempting to say "the first digit is student 0":

```cpp
if ((mask >> (n - 1 - i)) & 1) line += " " + names[i];   // wrong
```

For the first sample this prints `3 ravi zoya` instead of `3 asha ravi`: the masks are right and the count is right, but every line names the wrong students. **Lesson: bit `i` is `(mask >> i) & 1`, and bit 0 is the rightmost digit. Never read a mask from the left.**

The second wrong turn is the loop bound. `range((1 << n) - 1)` in Python, or `mask < (1 << n) - 1` in C++, stops at `2^n − 2`. It looks careful ("the last mask is `2^n − 1`, so stop before it"), but it is one short. Only the full mask is lost, and only a test with `k = n` notices: for `n = 3, k = 3` the program prints just `0`. **Lesson: `range(1 << n)` and `mask < (1 << n)` already stop after `2^n − 1`. Test the last value of every loop.**

The third wrong turn is in counting bits:

```java
for (int i = 0; i < n - 1; i++)   // wrong: bit n - 1 is never looked at
```

For the first sample, bit 2 (zoya) is never counted. Mask 5 = `101` looks like a team of 1 and is dropped, mask 6 is dropped too, and mask 7 = `111` looks like a team of 2 and is printed with all three names. The output is `3 asha ravi`, `7 asha ravi zoya` and the count 2. **Lesson: the bits of an `n`-student mask are 0 to `n − 1`, so the loop is `i < n`.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does the mask loop include `2^n − 1`? Yes: `mask < (1 << n)`.
- Is bit `i` read as `(mask >> i) & 1`, never from the left? Yes.
- Does `countBits` look at all of bits `0` to `n − 1`? Yes: `i < n`.
- Are the names added from `i = 0` upward? Yes.
- Is the count printed after the teams? Yes, and it equals `C(n, k)`.
- Is the output collected and printed once? Yes: up to 12871 lines.
- Could we use a built-in popcount? Yes: `__builtin_popcount(mask)` in C++, `Integer.bitCount(mask)` in Java, `bin(mask).count("1")` in Python. We write our own here so the bit test is in plain sight.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample. The frames show each mask being checked and its count of set bits, and the three masks with two bits adding their lines.

[[visual:masks-dry-run]]

### What is the time complexity?

The loop visits `2^n` masks and spends `O(n)` on each to count its bits, so the time complexity is `O(2^n · n)`. For `n = 16` that is about a million bit tests: instant. Writing the `C(n, k)` lines costs `O(C(n, k) · k)` on top, which is less.

### What is the space complexity?

Besides the output, only a few integers: `O(1)`. The brute force needs `O(C(n, k))` to hold all teams before the sort.

### Interesting observations

- **Mask order is binary counting.** The highest student changes slowest; student 0 flips on every step. Over all `2^n` masks, each student is in exactly half of them.
- Teams of size `k` and teams of size `n − k` are mirror images: flip every bit of a mask and you get the team of the students left out. So `C(n, k) = C(n, n − k)`.
- The smallest mask with `k` bits is `2^k − 1` (students 0 to `k − 1`), and the largest is `2^n − 2^(n−k)` (the last `k` students). In the second sample those are 3 and 12.
- The `combinations` order is the dictionary order of the **index lists**; the mask order is the dictionary order of the index lists **read from the highest index**. They agree only when `k = 1` or `k = n`.

### Common mistakes

- Reading the mask from the left, so student 0 is the highest bit.
- Stopping the loop at `2^n − 2` and losing the full mask.
- Counting bits only up to `n − 2`.
- Writing `1 < n` or `2^n` for `1 << n` (in C++ and Java, `^` is XOR, not power).
- Printing names in the order of the mask's written digits instead of from bit 0.
- Using a signed shift on a negative number in Java or C++: our masks are never negative, but if you ever use bit 31, use `>>>` in Java or an `unsigned` type in C++.

### Edge cases our tests check

`n = 1, k = 1`, `k = n` for several `n` (only the full mask), `k = 1` (powers of two), `k = n − 1`, `n = 16` with `k = 1`, `k = 8`, `k = 15` and `k = 16`, names in falling dictionary order (the order is by mask, not by name), names that look alike, and the largest output, `C(16, 8) = 12870` lines with 5-letter names.

### Interview follow-ups

- "Visit only the masks with `k` bits, not all `2^n`." There is a known bit trick, often called Gosper's hack, that turns a mask into the next larger mask with the same popcount in `O(1)`. Then the work is `O(C(n, k))`.
- "`n` is 40." `1 << 40` does not fit in an `int`: use `1LL << n` or `1L << n`. But `2^40` masks are too many to loop over, so you would need a smarter idea anyway.
- "Print the teams in the order of first student, then second." Use the recursion that picks students in index order, or `combinations`, with no sort.
- "Count only, `n` up to 60." The answer is `C(n, k)`: compute it with Pascal's triangle, no loop over masks.
- "Give the `j`-th team in mask order without listing the others." Use Pascal's rule from above, from the highest bit down: if `j` is at most `C(n − 1, k)`, the last student is out and you go on with `n − 1`; otherwise the last student is in, you subtract `C(n − 1, k)` from `j`, and go on with `n − 1` and `k − 1`. That is `O(n)` steps.

**Reflection links a new idea to an old one: a subset is a list of yes/no choices, and a list of yes/no choices is a binary number; the pick-or-skip tree and the mask loop are the same 2^n subsets, and the bit order decides which of them comes first.**
