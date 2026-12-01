## Problem

**`n` children sit in a circle and pass a parcel. In round `j` the parcel moves `s_j` places (clockwise if `s_j` is positive, the other way if it is negative), the child holding it leaves, and the parcel goes to the next child clockwise. Print the order in which the children leave, and the last child left.**

```
Input:
5
2 -1 7 0

Output:
3 2 5 1
4
```

The parcel starts with child 1. It moves 2 places to child 3, who leaves. Child 4 gets it, it moves 1 place back to child 2, who leaves. Child 4 gets it again, and so on. Child 4 is the last one sitting.

## Understand The Problem

This is a classic party game, and the statement turns it into exact rules. The rules are short, but 3 of them hide a trap: what happens right after a child leaves, what a negative step means, and what a huge step means. So we start with a checklist.

In our own words: at a birthday party in Kochi, `n` children sit in a circle, numbered 1 to `n` clockwise, so child `n` sits next to child 1. The parcel starts with child 1. There are `n - 1` rounds. In round `j` the music plays while the parcel moves `s_j` places. When it stops, the child holding the parcel leaves the circle and hands the parcel to the next child clockwise who is still sitting.

**Checklist from the statement.**

1. The children still sitting form a circle, in clockwise order 1, 2, ..., `n`, and after the last one comes the first again.
2. At the start, child 1 holds the parcel.
3. In round `j`, the parcel moves `|s_j|` places: clockwise if `s_j > 0`, counter-clockwise if `s_j < 0`. If `s_j = 0` it does not move.
4. The child holding it leaves.
5. The parcel goes to the next child clockwise from the one who left.
6. After `n - 1` rounds, 1 child is left.
7. Print the leaving order on 1 line, then the last child on the next line.

Rule 5 is the one people get wrong most. The parcel does not "move 1 more place". It goes to the child who was sitting just after the leaver. That child is not skipped and does not have to be counted again.

Now the limits.

- `n` is from 2 to 5000. So there are at most 4999 rounds.
- Each `s_j` is from -2147483647 to 2147483647: it fits in a 32-bit `int`, but only just.
- A step can be far larger than the circle. Moving 2147483647 places around 5 children goes round the circle hundreds of millions of times.
- With `n ≤ 5000`, removing 1 child from a list by shifting the others is fine: about `n · n / 2 = 1.25·10^7` shifts in all. We do not need any special data structure.

> **Note:** The limit on `n` is part of the answer. `n ≤ 5000` says "a simple list is allowed". The limit on `s` says "do not walk 1 place at a time".

The shape of the solution:

```
kids = [1 .. n], holder at position 0 -> each round: move, remove, hand on -> print the order and the last child
```

## Coming Up With The Solution

Let's play the sample by hand. We keep the children still sitting as a list, in clockwise order, and a number `idx`: the position in that list of the child holding the parcel.

**Example 1:** `n = 5`, steps `2 -1 7 0` → `3 2 5 1`, then `4`.

**Why this example?** It has a positive step, a negative step, a step bigger than the circle, and a step of 0. Every part of rule 3 is used once.

```
kids [1 2 3 4 5], idx 0 (child 1)
s = 2:  idx 0 + 2 = 2 -> child 3 leaves -> kids [1 2 4 5], idx 2 (child 4)
s = -1: idx 2 - 1 = 1 -> child 2 leaves -> kids [1 4 5],   idx 1 (child 4)
s = 7:  7 mod 3 = 1, idx 1 + 1 = 2 -> child 5 leaves -> kids [1 4], idx 2 = end, wrap to 0 (child 1)
s = 0:  idx 0 -> child 1 leaves -> kids [4]
```

Look at the line after each removal. When child 3 at position 2 leaves, child 4 slides into position 2. So "the next child clockwise" is at the **same** position `idx`. We do not add 1. The only special case is when the leaver was the last in the list: then nobody slides in, and the next child clockwise is the first in the list, position 0.

**Example 2:** `n = 6`, steps `-1 -8 0 4 -3` → `6 3 4 1 5`, then `2`.

**Why this example?** It starts with a negative step from position 0, which goes "past the start" to the end of the circle. It also has a negative step bigger than the circle.

```
kids [1 2 3 4 5 6], idx 0
s = -1: -1 mod 6 = 5, idx 5 -> child 6 leaves -> kids [1 2 3 4 5], idx 5 = end, wrap to 0
s = -8: -8 mod 5 = 2, idx 2 -> child 3 leaves -> kids [1 2 4 5], idx 2 (child 4)
s = 0:  idx 2 -> child 4 leaves -> kids [1 2 5], idx 2 (child 5)
s = 4:  4 mod 3 = 1, idx (2 + 1) mod 3 = 0 -> child 1 leaves -> kids [2 5], idx 0
s = -3: -3 mod 2 = 1, idx 1 -> child 5 leaves -> kids [2]
```

Moving 8 places counter-clockwise among 5 children is the same as moving 2 places clockwise: 8 back is 1 full circle back (5) and 3 more back, and 3 back is 2 forward. That is what `-8 mod 5 = 2` says, as long as `mod` gives an answer from 0 to 4.

**Example 3:** `n = 4`, steps `1 2147483647 0` → `2 4 1`, then `3`.

**Why this example?** The second step is the largest allowed. After the first round, `kids = [1 3 4]` and `idx = 1`. The true move is `2147483647 mod 3 = 1`, so `idx = 2` and child 4 leaves. This example breaks 2 different wrong programs, as we will see.

**State.**

- `kids`: the children still sitting, in clockwise order.
- `idx`: the position in `kids` of the child holding the parcel.
- `left`: the leaving order so far, for the output.

### Brute force

Do exactly what happens at the party. Keep the `n` seats in place, and mark a child who leaves as "not sitting". To move the parcel, step 1 seat at a time, `|s|` times, skipping empty seats, clockwise or counter-clockwise by the sign.

```
for each round:
    repeat |s| times: holder = next (or previous) sitting child
    holder leaves
    holder = next sitting child clockwise
```

This is clearly correct, and it never has to think about `mod` or about wrapping around a list: the seats are a real circle. That makes it a perfect checker for small steps. But a step can be 2147483647, and walking that many seats takes seconds for 1 round. Our C++ version of "1 place at a time" took about 2.4 seconds on Example 3 alone.

### Optimal

2 observations make every round fast.

1. **Only the remainder matters.** With `m` children in the circle, moving `m` places brings the parcel back to the same child. So moving `s` places is the same as moving `s mod m` places, where `mod` gives a value from 0 to `m - 1`. This works for negative `s` too: `-1 mod 6 = 5` means "1 place back is 5 places forward".
2. **The next holder is already at `idx`.** After removing position `idx` from the list, everyone after it moves 1 place left, so the next child clockwise is now at `idx`. If `idx` is now equal to the list length, wrap to 0.

```
kids = [1, 2, ..., n]; idx = 0
for each step s:
    m = len(kids)
    idx = (idx + reduce(s, m)) mod m
    left.append(kids[idx]); remove kids[idx]
    if idx == len(kids): idx = 0
print left, then kids[0]
```

The helper `reduce(s, m)` returns `s mod m` from 0 to `m - 1`. Each round is now 1 remainder and 1 removal. The removal shifts at most `n` numbers, so the whole game is O(n^2), about 1.25·10^7 simple moves for `n = 5000`.

Why is the remainder rule correct? Number the positions of the circle 0 to `m - 1` clockwise. 1 place clockwise from position `p` is `(p + 1) mod m`, and 1 place counter-clockwise is `(p - 1) mod m`. Doing that `|s|` times adds `s` to `p`, mod `m`. And adding first and taking the remainder at the end gives the same result as taking it at every step.

**Wrong turn 1: add 1 after a removal.** "The parcel goes to the next child", so it is tempting to write `idx = idx + 1` after removing. **But this gives the wrong answer!** The list has already shifted, so `idx + 1` skips the real next child. In Example 1, after child 3 leaves, the parcel should be with child 4 at position 2; with `+ 1` it goes to child 5. The program prints `3 4 2 1` and then `5` instead of `3 2 5 1` and `4`. The fix is to think of the list after the removal, not of the circle before it.

**Wrong turn 2: add the raw step to the position, in `int`.** In Java or C++ someone writes `idx = ((idx + s) % m + m) % m` with `int idx` and `int s`. It even handles negative steps. But `idx + s` can pass 2147483647. In Example 3 it is `1 + 2147483647`, which wraps to -2147483648 in Java. Then `% 3` gives -2, the fix gives 1, and the wrong child leaves: the program prints `2 3 4` and then `1`. Reduce `s` first, while it is alone: `s % m` is small, and `idx + (s % m)` is below `2m`, so it cannot overflow. Or use `long`.

**Wrong turn 3: move 1 place at a time.** It is the brute force: correct, and seconds per round when a step is near 2147483647. Our large tests have thousands of such steps.

**Wrong turn 4: forget that `%` can be negative.** In C++, Java and JavaScript, `-8 % 5` is -3, not 2. If you use `(idx + s) % m` as an index without fixing the sign, you read position -3: in Java that throws an exception, and in C++ it reads memory outside the vector. Python's `%` already returns 2. The helper `reduce` adds `m` when the remainder is negative.

**Wrong turn 5: reduce by the first size `n` instead of the current size `m`.** The circle shrinks by 1 every round. `s mod n` is right only in round 1. This is the "state not updated" bug in another form: `m` must be read again in every round.

**Check the helper by hand before you trust it.** A helper is small, so test it on its own with values whose answers you know:

```
reduce(7, 3)           = 1   (7 = 2 * 3 + 1)
reduce(-1, 6)          = 5   (1 back is 5 forward)
reduce(-8, 5)          = 2   (-8 % 5 is -3 in C++, then -3 + 5 = 2)
reduce(10, 5)          = 0   (2 full circles)
reduce(2147483647, 3)  = 1
reduce(-2147483647, 2) = 1
```

If all 6 lines come out right, the sign, the size and the large values are handled. Then the main loop only has to call it. This habit, testing each helper on 5 or 6 known values, saves a lot of time: when the full program fails later, you already know the helper is not the reason.

> **Note:** For a circle, write 1 helper that turns any step into a move from 0 to `m - 1`. Then all the sign and size questions live in 1 place, and the main loop stays simple.

**C++.** `vector<int> kids`, `kids.erase(kids.begin() + idx)`, and a lambda `auto reduce = [](long long s, int m) { long long r = s % m; return (int)(r < 0 ? r + m : r); };`. Read `s` as `long long` to be safe.

**Java.** `ArrayList<Integer> kids` and `kids.remove(idx)` with an `int` index (with an `Integer` argument it would remove by value!). A static helper `static int reduce(long s, int m)`. Read with `BufferedReader` and `StringTokenizer`.

**Python and JavaScript.** Python's `s % m` is never negative, and `list.pop(idx)` removes by position. In JavaScript `%` keeps the sign like C++, and `splice(idx, 1)` removes 1 element; every step is below 2^53, so numbers are exact.

## Writing The Solution

Before typing, go through the checklist once more:

- Does the parcel start at position 0, child 1?
- Is every step reduced by the **current** size `m`, with a result from 0 to `m - 1`?
- After a removal, does `idx` stay the same, and wrap to 0 only when it equals the new length?
- Is the step reduced **before** it is added to `idx`, so nothing overflows?
- Are there exactly `n - 1` numbers on the first output line?

[[code-tabs]]

All 3 versions follow the same loop: reduce, move, remove, wrap. The C++ version keeps `kids` in a `vector<int>` and uses a `reduce` lambda. The Java version uses `ArrayList<Integer>` and removes by an `int` index. The Python version uses `pop(idx)` and the built-in `%`.

## Testing / Reflection

Let's watch the code play the first sample.

[[visual:parcel-dry-run]]

The parcel moves from position 0 to position 2 and child 3 leaves; child 4 slides into position 2. A step of -1 brings the parcel to position 1, and child 2 leaves. A step of 7 among 3 children is 1 place, so the parcel goes to position 2 and child 5 leaves; that was the end of the list, so the parcel wraps to child 1. A step of 0 makes child 1 leave, and child 4 is the last one.

**Corner cases**, each with what the code does:

- `n = 2`: 1 round, and the output has 1 child on each line.
- `s = 0`: the holder leaves at once.
- `s` a multiple of `m`: the parcel goes round and comes back to the same child, who leaves.
- The leaver is the last child in the list: the parcel wraps to the first.
- A negative step from position 0: it goes to the end of the list.
- Many steps of 0 in a row: children leave one after another in clockwise order, starting from the holder.
- `s = 2147483647` or `s = -2147483647`: the remainder handles it in 1 step, and reducing first avoids overflow.

Then the stress test, against the seat-by-seat brute force with small steps:

```
for i in $(seq 1 300); do
  echo "$i 9 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  python3 reference.py < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; cat t.in; break; }
done
```

With 9 children and steps from -10 to 10, steps bigger than the circle and wrap-around after a removal both happen all the time. Our reference agreed on all 300. The `idx + 1` version failed on the first seed. The overflow version passed every small test, as expected: it only breaks when `idx + s` passes 2147483647, so our large tests use steps close to that value.

> **Note:** A stress test with small numbers cannot find an overflow. For each bug, ask which tests can show it. Small random tests find logic bugs; large values near the type limit find overflow.

**Time complexity:** O(n^2) for the removals, at most about 1.25·10^7 shifts at `n = 5000`; each step itself is O(1).

**Space complexity:** O(n) for the list and the output.

Interesting observations:

- **A circle is a list plus a remainder.** Positions 0 to `m - 1` and `mod m` give you the circle for free.
- **After a removal the list does the moving for you.** The next child slides into the same position.
- **Reduce before you add.** A remainder is small, so the sum that follows is small too.
- **The output checks itself a little.** The first line must hold `n - 1` different numbers, the second line the 1 number that is missing from it. If your program ever prints a child twice, the removal or the wrap is wrong, and you can spot it at a glance on a small test.

How we tested it:

- The brute force checked all small tests.
- Tests where the last child in the list leaves catch a missing wrap.
- Tests with negative steps catch a wrong sign of `%`.
- Tests with steps near 2147483647 catch `idx + s` overflow.
- Tests with many huge steps stop the 1 place at a time program.

Common mistakes:

- `idx + 1` after a removal.
- Using `%` on a negative number in C++, Java or JavaScript without fixing the sign.
- Adding `s` to `idx` in a 32-bit `int` before reducing.
- Reducing by `n` instead of the current size.
- In Java, `kids.remove(Integer.valueOf(idx))` (by value) instead of `kids.remove(idx)` (by position).

Related problems in this chapter: `ration-queue-rounds` (a line that changes every round) and `conveyor-merge-sim` (another process where the order in which items are finished is the output).

Interview follow-ups:

- **What if every round uses the same step `s`?** The rules are the same, so the code is the same. Only the input is shorter.
- **What if new children can join the circle between rounds?** Insert the new child into `kids` at the right position, and if that position is at or before `idx`, add 1 to `idx` so that the same child still holds the parcel. The rest of the loop stays the same.
- **What if `n` is 10^6?** Then removing from a list is too slow, and you need a structure that finds "the `k`-th child still sitting" fast, such as a Fenwick tree. That is a different problem, with different limits.
- **What if we only need the last child?** With 1 fixed step there is a known formula, but with a different step in every round there is no shortcut: you still play the rounds.

**Revision card:** keep the children still sitting in a list, `idx` is the holder. Each round: `idx = (idx + reduce(s, m)) mod m`, with `reduce` giving 0 to `m - 1`; remove `kids[idx]`; keep `idx`, wrap to 0 if it equals the new length. O(n^2) is fine for `n ≤ 5000`.

**In a circle, reduce every step by the current size first, and remember that after a removal the next child is already at the same position.**
