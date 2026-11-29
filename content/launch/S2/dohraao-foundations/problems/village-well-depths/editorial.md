## Problem

**Each village has `n` well depths and a pipe length `d`. Count the pairs of different wells `i < j` whose depths add up to exactly `d`. Villages are separate.**

```text
Input          Output
2              2
4 10           3
3 7 5 5
3 4
2 2 2
```

In the first village `3 + 7 = 10` and `5 + 5 = 10`: two pairs. A single 5 does not pair with itself. In the second village every two of the three wells make `2 + 2 = 4`: three pairs.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later. This chapter asks for Polya's four steps on every problem: understand, plan, code, check. We start with step one.

> **Note:** This is a revision problem, so the statement does not name the tool. Two clues: depths are whole numbers **up to `10^6`**, a range small enough for one box per value, and there are **many villages**, each starting fresh. The second clue is a warning about resetting, the most common entry in any mistake diary.

Let's break the statement into its **key parts**:

- A pair is **two different wells**, `i < j`. A well never pairs with itself, even when `depth + depth = d`.
- Two wells with the **same depth** are still different wells. `2 2 2` has three pairs.
- One well can be in **many pairs**.
- Each village has its **own** wells and its own `d`. Nothing carries over.
- The count can be **very large**.

We write the whole program ourselves, so let's write its shape first:

```cpp
int main() {
    // read t
    // for each village: read n and d, read the n depths
    //     count the pairs i < j with depth[i] + depth[j] == d
    //     print the count
    //     make sure the next village starts clean
    return 0;
}
```

### Questions about the villages

- How many villages? **Up to `2·10^4`.**
- How many wells in all? The **sum** of `n` over all villages is at most `2·10^5`. So most villages are small when there are many of them.
- Can a village have one well? **Yes**, and then the answer is 0.

### Questions about the depths and `d`

- Range of a depth? **0 to `10^6`.** A depth of 0 is allowed (a covered pit, say).
- Can depths repeat? **Yes**, often.
- Range of `d`? **0 to `2·10^6`.** So `d - depth` can be **negative**, or **bigger than `10^6`**. Neither can be a real depth.

### Questions about the output

- How big can the count be? If all `2·10^5` wells have depth 0 and `d = 0`, every pair works: `2·10^5 · (2·10^5 - 1) / 2`, about `2·10^10`. **That does not fit in an `int`**, so the count is `long long` (Java `long`).
- Is 0 a possible answer? **Yes**, when no pair works.

> **Note:** The biggest answer comes from the most boring input: everything equal. When you check whether a count overflows, try "all values the same" first.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

This is step two of Polya: the plan. Let's look at a few examples first.

```text
d = 10:  3 7 5 5   ->  2
```

**Why this example?** It has one pair of different depths (3 and 7) and one pair of equal depths (5 and 5). It also tempts us to pair a 5 with itself.

```text
d = 4:  2 2 2   ->  3
```

**Why this example?** Every well has the same depth, which is exactly `d / 2`. The pairs are (1, 2), (1, 3) and (2, 3). It tests that equal depths count as different wells, but never a well with itself.

```text
d = 2000000:  1000000 1000000 999999   ->  1
```

**Why this example?** The largest values. For the well of 999999 the partner would have to be 1000001, which is past the biggest possible depth. A count array must not be read there.

We will use the first two examples, the first sample, for our hand run.

Some observations:

- For a well of depth `x`, its partner must have depth **exactly `d - x`**. One number, not a range.
- So for each well, the question is: **how many other wells have depth `d - x`?** That is a count array question from the frequency chapter.
- To get `i < j` and never `i = j`, let each well look only **backwards**: at the wells before it. Then every pair is found exactly once, from its second well.
- The count array must be **empty** at the start of every village.

### Brute force

The statement itself is a plan: try every pair `i < j`.

```python
ans = 0
for i in range(n):
    for j in range(i + 1, n):
        if depths[i] + depths[j] == d:
            ans += 1
```

It is correct, and starting `j` at `i + 1` gives `i < j` for free. It is a perfect checker for small tests. But one village of `2·10^5` wells means about `2·10^10` pairs: far too slow.

### Optimal

Let's use the observations. Walk the wells from left to right, and keep `cnt[v]`: how many wells of depth `v` we have **already passed**. At well `x`:

1. The partners of `x` among the earlier wells are the `cnt[d - x]` wells of depth `d - x`. Add that to the answer, if `d - x` is a real depth (between 0 and `10^6`).
2. Then add `x` itself to the count: `cnt[x] += 1`.

The order of these two steps is the whole trick. Because we look up **before** we add, a well is never its own partner, and each pair is counted once, when its later well is reached.

```python
ans = 0
for x in depths:
    need = d - x
    if 0 <= need <= MAX_DEPTH:
        ans += cnt[need]
    cnt[x] += 1
```

Let's run it by hand on the first village, `3 7 5 5` with `d = 10`, from index 0. `cnt` starts all zero.

- Well 0, depth 3: `need = 10 - 3 = 7`, `cnt[7] = 0`. `ans = 0`. Then `cnt[3] = 1`.
- Well 1, depth 7: `need = 3`, `cnt[3] = 1`. `ans = 1`: the pair (3, 7). Then `cnt[7] = 1`.
- Well 2, depth 5: `need = 5`, `cnt[5] = 0`. This well is not yet in the count, so it does not pair with itself. `ans = 1`. Then `cnt[5] = 1`.
- Well 3, depth 5: `need = 5`, `cnt[5] = 1`. `ans = 2`: the pair (5, 5). Then `cnt[5] = 2`.

The answer is 2. And the second village, `2 2 2` with `d = 4`, after the reset:

- Well 0: `need = 2`, `cnt[2] = 0`, `ans = 0`, `cnt[2] = 1`.
- Well 1: `need = 2`, `cnt[2] = 1`, `ans = 1`, `cnt[2] = 2`.
- Well 2: `need = 2`, `cnt[2] = 2`, `ans = 3`, `cnt[2] = 3`.

The answer is 3: well 1 found one partner, well 2 found two. Both answers match the expected output.

Now the **reset**. After a village, `cnt` still holds its wells. If we forget to clear it, the 3, 7, 5 and 5 of the first village are still "earlier wells" in the second one. But clearing **all** `10^6 + 1` boxes for each of `2·10^4` villages is `2·10^10` writes, far too slow. The way out: a village touches only the boxes of its own depths, so we clear **only those**:

```python
for x in depths:
    cnt[x] = 0
```

That costs `n` per village, the same as reading it. Over all villages it is at most `2·10^5`.

> **Note:** "Reset only what you touched" is a habit worth writing in your mistake diary next to "forgot to reset". The first entry fixes the wrong answer, the second fixes the time limit that the first fix can cause.

Let's recap what we found:

1. The partner of `x` is exactly `d - x`.
2. A count array of the **earlier** wells answers "how many partners" in `O(1)`.
3. Look up first, then add: that gives `i < j` and no self-pairs.
4. Skip partners outside `0..10^6`.
5. Clear only the touched boxes after each village.
6. The answer is 64-bit.

Now the wrong turns, because each one is a real mistake.

**Wrong turn 1: count everything first, then halve.** A natural idea: fill `cnt` with all the wells, then for each well add `cnt[d - x]`, and divide by 2 because each pair was found twice. It almost works. But when `x + x = d`, the well finds **itself** in `cnt`. In `3 7 5 5` each 5 finds two 5s, so the total is `1 + 1 + 2 + 2 = 6`, and `6 / 2 = 3` instead of 2. **Lesson: when a pair is counted from both ends, also ask whether an item can pair with itself.**

**Wrong turn 2: leaving the well out but not halving.** Subtracting the self-match fixes wrong turn 1, but if we forget the division, every pair is still counted twice: `3 7 5 5` gives 4. **Lesson: decide once how a pair is found (here: from its second well) and check it on one example by hand.**

**Wrong turn 3: no reset.** The count array is global, and without a reset the second village sees the first village's wells. On the first sample this happens to do no harm, because 3, 7 and 5 are no partners of 2 for `d = 4`. But if the second village were `5 5` with `d = 10`, the two old 5s would be counted as partners too, and the answer would be 5 instead of 1. **Lesson: every per-test structure is reset, or made fresh, for every test.**

**Wrong turn 4: resetting the whole array.** This fixes wrong turn 3 and creates a time limit problem. In Python, a loop over `10^6` boxes for each of `2·10^4` villages never finishes in time. Even `cnt = [0] * 1000001` per village is `2·10^4` big allocations. **Lesson: the cost of a reset must match the size of the test, not the size of the array.**

**Wrong turn 5: reading `cnt[d - x]` without a check.** For `d = 2000000` and `x = 999999`, `d - x = 1000001`, one past the end. Java throws an exception, and in C++ it is undefined behaviour. For `d = 3` and `x = 7` the index is negative. Both checks are needed.

## Writing The Solution

This is step three: code. If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is `cnt` big enough for depth `10^6`? Yes: `10^6 + 1` boxes, made **once**, outside the village loop.
- Is the lookup done **before** `cnt[x] += 1`? Yes.
- Is `need` checked for `0 ≤ need ≤ 10^6` before reading `cnt[need]`? Yes.
- Is the answer `long long` / `long`? Yes, and `need` too, because `d - x` is computed with `d` up to `2·10^6`.
- Are only the touched boxes cleared after each village? Yes, with a loop over that village's depths.
- Is the output built once and printed at the end? Yes, `2·10^4` lines.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

This is step four: check. Let's watch the code on the first sample: each well first asks how many earlier wells are its partners, then joins the count.

[[visual:village-well-depths-dry-run]]

### What is the time complexity?

Each well is one lookup and one addition, and one more step for the reset: `O(n)` per village. The time complexity is `O(sum of n)`, at most about `4·10^5` steps, plus making the array once, `O(10^6)`.

### What is the space complexity?

`O(10^6)` for the count array, about 4 MB of `int`, and `O(n)` for one village's depths.

### Interesting observations

- "Look back only" turned a pair question into a single-item question: for each item, how many **earlier** items fit with it? This idea comes back in many pair-counting problems.
- The count array is like a register at the village gate: each well signs in after it has looked for partners among those already signed in.
- The reset by touched boxes is free, because we already walk the depths. It uses the depth list itself as the list of boxes to clean.
- The answer for "all wells equal and `d` twice that depth" is `n · (n - 1) / 2`, the number of all pairs, which is also the largest possible answer.

> **Note:** If a concept keeps slipping, teach it back. Explain to a friend, or to a notebook, why `3 7 5 5` gives 2 and not 3. If you can say why the lookup comes before the add, you own this pattern.

### Common mistakes

- Counting a well as its own partner when `2x = d`.
- Counting each pair twice.
- Forgetting to reset between villages.
- Resetting all `10^6 + 1` boxes for every village.
- Reading `cnt[d - x]` without checking that `d - x` is between 0 and `10^6`.
- An `int` answer, which overflows for many equal depths.

### How can we test it ourselves?

The double loop is the perfect checker. Make many small random villages with depths from a **tiny range**, such as 0 to 5, so that equal depths and `d = 2x` happen all the time, and put several villages in one input so that a missing reset shows. Compare the two outputs line by line. Then try one input with `2·10^4` villages of 10 wells each, and time it: a full reset shows up at once.

### Edge cases our tests check

A single well, all depths equal with `d` twice the depth, `d = 0` with zero depths, `d` odd so that no well can be its own partner, partners past `10^6` and below 0, depths near `10^6` with `d` near `2·10^6`, villages where no pair works, `2·10^4` small villages in one input, and one big village whose answer passes `2^31`.

### Interview follow-ups

- "Count pairs whose depths **differ** by exactly `d`." The partner of `x` among the earlier wells is `x - d` or `x + d`; look up both (once if `d = 0`).
- "Print one such pair, not the count." When `cnt[d - x] > 0`, keep the index of the last well of each depth and print it with `i`.
- "Depths go up to `10^9`." A count array is too big. Sort a copy and use two pointers, or a hash map, both from later stages.
- "Count triples `i < j < k` with the three depths adding up to `d`." Fix the first well `i`, and count the pairs after it with target `d - depth[i]` by the same method: `O(n^2)` instead of `O(n^3)`.

**Reflection links a new idea to an old one: the count array from the frequency chapter, read before it is updated, counts every pair exactly once, and the reset rule from many-test problems, done only on the touched boxes, keeps it fast.**
