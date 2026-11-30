## Problem

**For each team we get a row of `n` names, a turn counter `k` that can be as big as `10^18`, and a direction `L` or `R`. We must print the row after `k` turns in that direction.**

```text
Input                        Output
2                            Chetan Divya Asha Bilal
4 999999999999999998 L       Gopal Ekta Farhan
Asha Bilal Chetan Divya
3 7 R
Ekta Farhan Gopal
```

The first team has 4 names, and the huge counter leaves 2 after we take out every full round of 4 turns, so Asha and Bilal go to the end. The second team turns right `7 % 3 = 1` time, so Gopal comes to the front.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** This is a revision problem, so the statement does not name the tool. Picking the tool is part of the work. Words like "turn", "move to the end" and "come to the front" point to rotation.

Let's break the statement into its **key parts**:

- We get `t` **teams**. Each team is separate: its own names, its own `k`, its own direction.
- One turn **left** moves the first name to the end. `A B C D` becomes `B C D A`.
- One turn **right** moves the last name to the front. `A B C D` becomes `D A B C`.
- `k` can be **as big as `10^18`**. That is far past a 32-bit `int`, and far past any loop we could run.
- Names are **words**, and two batters can share a name. We move places, not values, so that needs nothing special.

We write the whole program ourselves, so let's write its shape first:

```cpp
int main() {
    // read t
    // for each team: read n, k (64-bit) and d, read n names
    //     s = k % n, and for R turn it into a left turn
    //     print the new row: box i gets old box (s + i) % n
    return 0;
}
```

### Questions about the input

- Can a team have 0 names? **No**. `n` is at least 1.
- Can `k` be 0? **Yes**. Then nothing moves.
- Does `k` fit in an `int`? **No**. C++ needs `long long`, Java needs `long`, JavaScript needs `BigInt`.
- Can names repeat? **Yes**.

### Questions about the output

- One line per team, names with single spaces. No space at the end.

## Coming Up With The Solution

Let's look at a few examples first.

```text
n = 4, k = 2, L:   A B C D  ->  C D A B
```

**Why this example?** It is the simplest real case: two names leave the front and join the end, in the same order.

```text
n = 3, k = 3, R:   A B C    ->  A B C
n = 3, k = 4, R:   A B C    ->  C A B
```

**Why this example?** After `n` turns, everyone is back home. So 4 turns are the same as 1 turn. This is the key to a huge `k`.

```text
n = 4, k = 1, R:   A B C D  ->  D A B C
n = 4, k = 3, L:   A B C D  ->  D A B C
```

**Why this example?** One turn right gives the same row as three turns left. So a right turn by `s` is a left turn by `n - s`, and we only need to write one kind of turn.

Some observations:

- Only `s = k % n` turns matter. `s` is always smaller than `n`, so it fits in an `int` even when `k` does not.
- Right by `s` equals left by `(n - s) % n`. The extra `% n` keeps `s = 0` at 0.
- After `s` turns left, the name at the front is the old `names[s]`, then `names[s + 1]`, and so on, wrapping round to `names[0]`. So **box `i` of the new row holds `names[(s + i) % n]`**.

### Brute force

Do the turns one at a time. We already know to cut `k` down first, otherwise `10^18` steps would never end:

```python
for _ in range(k % n):
    if d == "L":
        names = names[1:] + names[:1]
    else:
        names = names[-1:] + names[:-1]
```

Each step moves all `n` names, and there can be up to `n - 1` steps, so this is about `n²` moves. With `5·10^4` names in one team that is `2.5·10^9`. Too slow.

### Optimal

Compute `s = k % n` once. For `R`, set `s = (n - s) % n`. Then build the new row in one pass: box `i` gets `names[(s + i) % n]`.

Let's run it by hand on the first sample, starting from index 0:

- Team 1: `n = 4`, and `999999999999999998 % 4 = 2`, so `s = 2`. The direction is `L`, so `s` stays 2.
- Box 0 gets `names[2]` = Chetan. Box 1 gets `names[3]` = Divya.
- Box 2 gets `names[(2 + 2) % 4]` = `names[0]` = Asha. Box 3 gets `names[1]` = Bilal.
- Team 2: `n = 3`, `7 % 3 = 1`. The direction is `R`, so `s = (3 - 1) % 3 = 2`.
- Box 0 gets `names[2]` = Gopal, box 1 gets `names[0]` = Ekta, box 2 gets `names[1]` = Farhan.

A wrong turn worth seeing: we read `k` into an `int` "because `n` is small". In Java, `Integer.parseInt("999999999999999998")` throws an exception and the program crashes on the first team. In C++ the read fails, `k` becomes the largest `int`, and every later read fails too. **Lesson: look at the range of every number before you pick its type. The answer can be small while an input is huge.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is `k` read as a 64-bit number? Yes.
- Is `s` taken as `k % n` before any loop? Yes.
- Does `R` change `s` to `(n - s) % n`? Yes.
- Does `s = 0` (for `k = 0` or `n = 1`) print the row unchanged? Yes: box `i` gets `names[i]`.
- Are the names joined with single spaces, one line per team? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: each team first shrinks its counter, and then the new row fills box by box.

[[visual:rotate-the-roster-dry-run]]

### What is the time complexity?

Taking `k % n` is one step, and the new row is one pass, so the time complexity is `O(n)` per team, `O(5·10^4)` over the whole input.

### What is the space complexity?

`O(n)` for the new row. It can also be done in place with three reversals, which you saw in the modification chapter, but a second row is simpler and fast enough here.

### Interesting observations

- A huge count of repeats often shrinks with `%`: the row has only `n` different positions.
- Two directions became one by a small formula. Fewer cases mean fewer bugs.
- The index formula `(s + i) % n` is the same wrap-round idea as walking in a circle.

### Common mistakes

- Reading `k` as an `int`.
- Ignoring the direction, so every team turns left.
- Running the turns one by one, `k` times. With `k = 10^18` the program never ends.

### Edge cases our tests check

A single batter, `k = 0`, `k` a multiple of `n`, `k` just above `2^31 - 1`, `k = 10^18`, half a round (where left and right agree), repeated names, and long rosters with 10-letter names.

### Interview follow-ups

- "Do it in place, with `O(1)` extra space." Reverse the first `s`, reverse the rest, reverse the whole row.
- "Each team gets many queries, each with its own `k`." Keep a running offset and print only when asked.

**Reflection links a new idea to an old one: this is the `k % n` rotation from the modification chapter, now on names, with the 64-bit reading rule from functions.**
