## Problem

**A sleeper coach has 72 berths in blocks of 8, with the types `LB, MB, UB, LB, MB, UB, SL, SU` in every block. Inside a block the 1st faces the 4th, the 2nd the 5th, the 3rd the 6th and the 7th the 8th. For each asked berth, print its type and the berth that faces it.**

```text
Input          Output
4              LB 4
1 8 12 70      SU 7
               LB 9
               UB 67
```

Berth 12 is in the block 9 to 16. It is the 4th berth there, so it is `LB` and faces the 1st berth of **that** block, berth 9, not berth 1.

## Understand The Problem

Let's not jump to code. The story gives a pattern that repeats, and a rule that only works inside one copy of the pattern. Our job is to find "which copy" and "which place in the copy".

> **Note:** In an interview, when the data repeats in fixed blocks, say the two questions out loud: "which block?" and "which place in the block?". Almost every repeating-pattern problem is these two questions.

Let's break the statement into its **key parts**:

- **Input:** `q`, then `q` berth numbers on one line, each from 1 to 72.
- **Output:** `q` lines, each a type and a berth number.
- **Rule 1:** the coach is **9 blocks of 8**: 1 to 8, 9 to 16, ..., 65 to 72.
- **Rule 2:** the type depends only on the **place in the block**, by the list `LB, MB, UB, LB, MB, UB, SL, SU`.
- **Rule 3:** the facing berth is in the **same block**: 1st with 4th, 2nd with 5th, 3rd with 6th, 7th with 8th. It is important: the facing berth is never in another block.

Farhan and Nagpur are decoration.

Before any logic, let's write the shape of the code:

```cpp
const string TYPES[8] = {"LB", "MB", "UB", "LB", "MB", "UB", "SL", "SU"};
const int PARTNER[8] = {3, 4, 5, 0, 1, 2, 7, 6};

string berthType(int b) {
    // the type of berth b
}

int facingBerth(int b) {
    // the berth that faces b, in the same block
}
```

The two arrays write the story's rules as data. `PARTNER` is the facing rule with places counted from 0: box 0 faces box 3, box 6 faces box 7.

### Questions about the berths

- Can a berth number be 0 or more than 72? **No**. It is always 1 to 72.
- Can the same berth be asked twice? **Yes**. We answer each time.
- Are the numbers big? **No**. `int` is plenty here; the trap is in the counting, not in the size.

### Questions about the output

- One line per question: the type, a space, the facing berth.
- The facing berth is always a number from 1 to 72.

## Coming Up With The Solution

Let's solve small examples by hand first.

```text
1   ->  LB 4
```

**Why this example?** It is the simplest case: the first berth of the first block. The rule from the story applies directly.

```text
8   ->  SU 7
```

**Why this example?** It is the last berth of a block, a side berth. It checks the 7↔8 rule and the border between blocks.

```text
12  ->  LB 9
```

**Why this example?** It is in the second block, so it checks that we find the block and stay in it. A rule copied from the first block would say berth 1.

Let's make a table for the second block, writing each berth's place counted from 0:

| berth | b - 1 | box (b - 1) % 8 | type | facing box | facing berth |
|---|---|---|---|---|---|
| 9 | 8 | 0 | LB | 3 | 12 |
| 12 | 11 | 3 | LB | 0 | 9 |
| 15 | 14 | 6 | SL | 7 | 16 |
| 16 | 15 | 7 | SU | 6 | 15 |

The box comes from `(b - 1) % 8`, the same "minus 1, then remainder" shift we use whenever people count from 1. The block's first berth is `b - box`: 9 for all four rows.

Some observations:

- The type needs only the box. The facing berth needs the box **and** the block start.
- `b - box` is the first berth of the block, so `b - box + PARTNER[box]` stays inside the block by design.
- Without the `- 1`, berth 8 gives `8 % 8 = 0`, the box of a block's first berth, and every type shifts by one.

### Brute force

The most direct idea: write out the whole coach. Make a list for berths 1 to 72, fill it block by block with the type and the facing berth, and then just look each question up.

```python
for block in range(9):
    first = 8 * block + 1
    for p in range(8):
        b = first + p
```

Inside the loop we set the type to `pattern[p]` and the facing berth by four cases (`p < 3`, `p < 6`, `p == 6`, else). This is correct, and with only 72 berths it is even fast. But it hides the rule inside a table of 72 rows, and it only works because the coach is small. A coach of a million berths would need a million rows.

### Optimal

Find the box, then use the two arrays:

```python
pos = (b - 1) % 8
kind = TYPES[pos]
start = b - pos
facing = start + PARTNER[pos]
```

Let's run it by hand on berth 70, from the first line:

- `pos = (70 - 1) % 8 = 69 % 8 = 5`.
- `kind = TYPES[5] = "UB"`.
- `start = 70 - 5 = 65`, the first berth of the last block.
- `facing = 65 + PARTNER[5] = 65 + 2 = 67`.

Check it with the story: the block is 65 to 72, berth 70 is its 6th berth, the 6th is `UB`, and the 6th faces the 3rd, berth 67. It matches.

> **Note:** A lookup table like `TYPES` or `PARTNER` turns a long chain of `if`s into one line. When the story gives you a fixed list, put the list in an array and let the index do the work.

A wrong turn worth seeing: a first try often writes `pos = b % 8`. Berth 1 gives `pos = 1`, which is `MB`, and berth 8 gives `pos = 0`, as if it were the start of a new block. Another first try finds the facing box correctly but prints `PARTNER[pos] + 1`, which is a berth of the **first** block: berth 12 would face berth 1. **Lesson: a place in a block needs the block too. Find the block start first, then add the place.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is the box `(b - 1) % 8`, with the `- 1`? Yes.
- Is the facing berth `start + PARTNER[pos]`, not just `PARTNER[pos]`? Yes.
- Do the side berths use `PARTNER[6] = 7` and `PARTNER[7] = 6`? Yes.
- Is every question answered, in order? The loop runs `q` times.

[[code-tabs]]

Notice how short this part is. The real work was in finding the block and the box.

## Testing / Reflection

Let's watch the code on the first sample, one berth at a time: the box, the block start, and the facing berth.

[[visual:berth-dry-run]]

### What is the time complexity?

Each question is one remainder, two array reads and two additions: `O(1)`, so the time complexity is `O(q)` overall.

### What is the space complexity?

The two arrays have 8 boxes each, `O(1)`. The berths and the output take `O(q)`.

### Interesting observations

- The same "minus 1, then divide or take the remainder" shift appears again, as in the exam hall seats. It is the bridge between counting from 1 and boxes from 0.
- Storing the rule as data (`PARTNER`) makes it easy to change: a coach with a different layout only needs new arrays.
- The facing rule is symmetric: if `a` faces `b`, then `b` faces `a`. Our tests ask both berths of many pairs.

### Common mistakes

- `b % 8` without the `- 1`, which shifts every type by one.
- Forgetting the block start, so the facing berth jumps to the first block.
- Treating the side berths like the main bay (+3 / -3), so berth 7 faces berth 4.
- Using 1-based places with a 0-based array, reading past the end of `TYPES`.

### Edge cases our tests check

The whole first block and the whole last block; the side pairs; berths around block borders (8, 9, 16, 17); the same berth twice; every berth of the coach once.

### Interview follow-ups

- "Give the number of every LB in the coach." Loop over the blocks and add the boxes where `TYPES[p]` is `LB`.
- "An AC coach has blocks of 6 with no middle berth." Change the block size and the two arrays; the code stays the same.

**Reflection links a new idea to an old one: a repeating pattern is division and remainder again, the block from the division and the place from the remainder.**
