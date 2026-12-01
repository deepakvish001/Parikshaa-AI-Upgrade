## Problem

**Given daily distances `a[1..n]`, the grit of a stretch `l..r` is its smallest value times its sum. Add up the grit of all `n(n + 1) / 2` stretches and print the total modulo `1000000007`. `n` can be `10^5`.**

```text
Input              Output
5                  125
3 1 4 2 2
```

The 8 stretches through day 2 (1 km) have grit equal to their sums, 56 in all. The other 7 stretches add 69. The total is 125.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. For a "sum over all subarrays" problem, ask "how many subarrays are there?", "what happens on ties?" and "why is there a modulus?". The first rules out the slow method, the second decides two comparisons, and the third warns that the exact answer is too big for any built-in integer.

Let's break the statement into its **key parts**:

- A stretch is a **consecutive** block `l..r`, single days included. There are `n(n + 1) / 2` of them.
- **grit = min · sum**: the smallest value of the stretch times the sum of all its values.
- We add the grit of **every** stretch. Nothing is chosen; everything is counted.
- **Ties:** in `2 2` both days are the smallest; the stretch still has one grit score, `2 · 4 = 8`.
- The answer is printed **modulo `1000000007`**.

Before any logic, let's write the shape of the function we will fill in:

```python
def total_grit(a):
    # a: kilometres per day
    # return: sum over all l <= r of min(a[l..r]) * sum(a[l..r]), modulo 1000000007
    ...
```

We don't know the inside yet. But with `10^5` days there are about `5 · 10^9` stretches, so we cannot visit them. We must add them **in groups**, and the lesson already showed one way to group subarrays: by their minimum.

### Questions about the input

- How many days? **From 1 to `10^5`.** Even one day is a valid log, with one stretch.
- What are the distances? **Integers from 1 to `10^6`.** No zero, no negatives.
- Can distances repeat? **Yes**, and then a stretch can have several smallest days. We need a rule so that each stretch is counted once.
- Is the log sorted? **No.** It can rise, fall, or jump around, and the borders of each day depend on that shape.
- Can one day be much smaller than all others? **Yes**, and then that day owns a huge number of stretches: about `n^2 / 4` if it sits in the middle. Its share alone needs careful arithmetic.

> **Note:** The questions are short, but each answer can change the solution. "Can values repeat?" decides whether a stretch with two equal minimums is added once or twice. The difference shows up only on inputs with repeats, which is why our tests are full of them.

### Questions about the method

- May we add all stretches one by one? **Correct, but about `5 · 10^9` of them.** Too slow.
- Is this the lesson's "sum of subarray minimums"? **Almost.** There each stretch added `min`; here it adds `min · sum`. The grouping by minimum still works, but each group now needs the **sum of the sums** of its stretches. That is the new part.
- Is there a tool that gives "the sum of many sums" quickly? **Yes**: prefix sums of prefix sums. We will build it step by step.
- Do we need the borders of every day, or only of some? **Every day's.** Every day owns at least one stretch (itself), so every day contributes, even the biggest one.

### Questions about the order of work

- Do the stretches need any order? **No**, we only add. That freedom lets us group them by their owner.
- Can we compute the borders of each group before anything else? **Yes**, with two stack walks, one from each end, and then combine everything in a final loop.

### Questions about the output

- How big is the exact answer? A single stretch of all `10^5` days, each `10^6` km, has grit `10^6 · 10^11 = 10^17`, and there are `5 · 10^9` stretches: up to about `10^26` or more. No built-in integer holds that, so we print the remainder modulo `1000000007`.
- What does that mean for our arithmetic? Every number we store is kept below `1000000007`. The product of two such numbers is below about `10^18`, which fits in a signed 64-bit integer (up to about `9.2 · 10^18`). So: reduce after **every** multiplication and addition.
- Can the answer be 0? Only by chance, as a remainder. The exact total is always positive.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
a = 7
only stretch: 7 * 7 = 49
answer 49
```

**Why this example?** The smallest input. A single day is a stretch whose minimum and sum are the same number.

```text
a = 3 5
stretches: 3 -> 9, 5 -> 25, 3 5 -> 3 * 8 = 24
answer 58
```

**Why this example?** Two days, three stretches. The pair is owned by the smaller day, 3, which multiplies the pair's sum 8.

```text
a = 2 2 2
stretches: 2, 2, 2 -> 4 each (sum of grit 12); 2 2, 2 2 -> 8 each (16); 2 2 2 -> 12
answer 12 + 16 + 12 = 40
```

**Why this example?** It is the second sample. Every stretch has a tie for the minimum. A method that lets every smallest day claim the stretch doubles or triples these numbers.

```text
a = 3 1 4 2 2
answer 125
```

**Why this example?** It is the first sample: a very small day (1) that owns many stretches, and two equal days (the 2s) at the end.

It helps to see the first sample laid out completely, grouped by owner (the leftmost smallest day):

```text
owner day 1 (3):  3                                          grit 3*3 = 9
owner day 2 (1):  3 1, 3 1 4, 3 1 4 2, 3 1 4 2 2,
                  1, 1 4, 1 4 2, 1 4 2 2                     sums 4+8+10+12+1+5+7+9 = 56, grit 1*56 = 56
owner day 3 (4):  4                                          grit 4*4 = 16
owner day 4 (2):  4 2, 4 2 2, 2, 2 2                         sums 6+8+2+4 = 20, grit 2*20 = 40
owner day 5 (2):  2                                          grit 2*2 = 4
total 9 + 56 + 16 + 40 + 4 = 125
```

Each of the 15 stretches appears exactly once. Inside each group the minimum is the same, so the group's grit is "the owner's value times the sum of the group's sums". The whole method is about computing that "sum of sums" fast.

Let's write down what we notice:

- Every stretch has a minimum, and the minimum is one of its days. So every stretch can be **given to a day**: its owner.
- If day `i` owns a set of stretches, all of them have the same minimum `a[i]`. Their grit adds up to `a[i] · (sum of the sums of those stretches)`.
- The lesson told us which stretches a day owns: the ones that start after the previous smaller day and end before the next smaller day, with a tie rule.

### Brute force

Walk all starts `l`, and for each one, all ends `r`, keeping the running minimum and running sum:

```python
def total_grit(a):
    total = 0
    for l in range(len(a)):
        low, s = a[l], 0
        for r in range(l, len(a)):
            low = min(low, a[r])
            s += a[r]
            total += low * s
    return total % 1000000007
```

This is **`O(n^2)`**, about `5 · 10^9` steps for `n = 10^5`: too slow. In Python the exact big integers make it a perfect checker for small inputs; in C++ the same loop needs the modulus inside, and is still far too slow on the anti tests.

What could be faster? The lesson's contribution technique: give each stretch to one owner, count per owner in `O(1)`, and find the owners' borders with a stack in `O(n)`. The question is how to do "per owner in `O(1)`" when each stretch brings its **sum**, not just a count.

Let's go through the usual boxes:

- `O(n log n)` with sorting: stretches are blocks of consecutive days, and sorting breaks them. Sorting the days by value is still useful for some other methods (adding days from smallest to largest and joining blocks), but it is not needed here.
- `O(n)` with **prefix sums**: they turn the sum of one stretch into one subtraction. That removes the inner "running sum", but there are still `n^2 / 2` stretches.
- `O(n)` with a **stack**: it finds, for every day, the block of stretches it owns as their minimum. If we can also add up the sums of that whole block in `O(1)`, the method is linear.

> **Note:** Don't decide yet which observation will be useful; list them all. "All stretches of one owner share the same minimum" is the key: it lets us pull `a[i]` out of a big sum, so what remains is a sum of stretch sums, which has nothing to do with minimums anymore.

### Optimal

**Step 1: owners, with the tie rule.** Give each stretch to its **leftmost** smallest day. For day `i` to be the leftmost minimum of `l..r`:

- every day in `l..i − 1` must be **strictly bigger** than `a[i]`;
- every day in `i + 1..r` must be **at least** `a[i]`.

So with

- `L` = the previous index with `a[L] ≤ a[i]` (or `−1`),
- `R` = the next index with `a[R] < a[i]` (or `n`),

day `i` owns exactly the stretches with `L < l ≤ i ≤ r < R`. One side stops at equal values and the other does not, so every stretch is owned exactly once. Both borders come from the lesson's stacks: `L` by walking from the left and popping while `a[top] > a[i]`; `R` by walking from the right and popping while `a[top] ≥ a[i]`.

Why **exactly** once? Take any stretch and let `i` be the leftmost position of its minimum. Days before `i` in the stretch are strictly bigger (else `i` would not be leftmost), so the stretch starts after `L`; days after `i` are at least `a[i]`, so it ends before `R`. So day `i` owns it. Could another day `j` own it too? If `a[j]` is not the minimum, some smaller day of the stretch lies inside `j`'s borders, which is impossible: the borders stop at the first smaller day. If `a[j]` is the minimum but `j` is to the right of `i`, then `i` is inside the stretch, left of `j`, with `a[i] ≤ a[j]`, so `L(j) ≥ i`, and the stretch crosses `j`'s left border. So the owner is unique.

Here are the two walks on the first sample, `3 1 4 2 2`. Stacks are written bottom to top as `index(value)`:

```text
left walk, pop while a[top] > a[i]           right walk, pop while a[top] >= a[i]
i  pops        stack after      L            i  pops        stack after      R
0  -           0(3)             -1           4  -           4(2)             5
1  0           1(1)             -1           3  4           3(2)             5
2  -           1(1) 2(4)        1            2  -           3(2) 2(4)        3
3  2           1(1) 3(2)        1            1  2, 3        1(1)             5
4  -           1(1) 3(2) 4(2)   3            0  -           1(1) 0(3)        1
```

On the left walk, day 4 (value 2) does **not** pop day 3 (also 2), because `2 > 2` is false, so `L = 3`: the equal day stops it. On the right walk, day 3 **does** pop day 4, because `2 ≥ 2` is true, so `R = 5`: the equal day is walked through. That is the tie rule, visible in the stack.

Why may the left walk forget a popped day `j` (with `a[j] > a[i]`)? A later day `k` looks for the previous day with value `≤ a[k]`. If `a[j] ≤ a[k]`, then `a[i] < a[j] ≤ a[k]` too, and `i` is closer to `k`. So `j` is never needed again. The same argument works for the right walk.

**A first attempt at step 2.** We know day `i` owns the stretches `l..r` with `l` in `L + 1..i` and `r` in `i..R − 1`. With prefix sums, each stretch sum is one subtraction. So we could loop over all its `l` and all its `r`:

```python
S = 0
for l in range(L + 1, i + 1):
    for r in range(i, R):
        S += P[r + 1] - P[l]
```

That is `(i − L) · (R − i)` steps for day `i`, the number of stretches it owns. Over all days that is again `n(n + 1) / 2` steps: we have only regrouped the brute force. A smarter version splits the double loop into two single loops (as below) and costs `(i − L) + (R − i)` per day. That sounds small, but on a rising log every day has `R = n`, so the right loops alone cost about `n^2 / 2` steps. Still too slow. We need each group's sum in `O(1)`, and that is what the second layer of prefix sums gives.

**Step 2: the sum of the sums.** Day `i` adds

```text
a[i] * S(i),   where S(i) = sum over l in (L, i] and r in [i, R) of sum(a[l..r])
```

With prefix sums `P[k] = a[0] + ... + a[k − 1]`, a stretch sum is `sum(a[l..r]) = P[r + 1] − P[l]`. So

```text
S(i) = sum over l, r of (P[r + 1] - P[l])
     = (number of l) * (sum over r of P[r + 1])  -  (number of r) * (sum over l of P[l])
     = (i - L) * (P[i+1] + ... + P[R])  -  (R - i) * (P[L+1] + ... + P[i])
```

The two inner sums are **sums of consecutive prefix sums**. Make a second layer: `Q[k] = P[0] + P[1] + ... + P[k − 1]`, the prefix sums of `P`. Then

```text
P[i+1] + ... + P[R] = Q[R + 1] - Q[i + 1]
P[L+1] + ... + P[i] = Q[i + 1] - Q[L + 1]
```

and

```text
S(i) = (i - L) * (Q[R + 1] - Q[i + 1])  -  (R - i) * (Q[i + 1] - Q[L + 1])
answer = sum over i of a[i] * S(i)
```

Everything is `O(1)` per day after `O(n)` work to build `P`, `Q`, `L` and `R`.

Before the modulus enters, it is worth seeing that both parts of `S(i)` are exact, non-negative numbers. `Q[R + 1] − Q[i + 1]` is a sum of `R − i` prefix sums, each at least `P[i + 1] > 0`; `Q[i + 1] − Q[L + 1]` is a sum of `i − L` prefix sums. And `S(i)` itself is a sum of stretch sums, so it is positive. The subtraction in the formula is a real subtraction of two big positive numbers whose difference is positive. Only after we reduce modulo `M` can the pieces look negative; that is a property of the remainders, not of the numbers.

Why is splitting the double sum allowed? `sum over l, r of P[r + 1]` does not depend on `l`, so it is "the sum over `r`, repeated once for each `l`": `(i − L)` copies. In the same way, `sum over l, r of P[l]` is "the sum over `l`, repeated once for each `r`": `(R − i)` copies. This is the distributive law, used on a rectangle of pairs `(l, r)`.

Let's check on the first sample, `a = 3 1 4 2 2` (0-based days):

```text
k      0  1  2  3  4   5
P[k]   0  3  4  8  10  12
Q[k]   0  0  3  7  15  25   (Q[6] = 37)

i  a[i]  L   R   (i-L)*(Q[R+1]-Q[i+1])   (R-i)*(Q[i+1]-Q[L+1])   S(i)   a[i]*S(i)
0  3     -1  1   1*(Q[2]-Q[1]) = 3       1*(Q[1]-Q[0]) = 0       3      9
1  1     -1  5   2*(Q[6]-Q[2]) = 68      4*(Q[2]-Q[0]) = 12      56     56
2  4     1   3   1*(Q[4]-Q[3]) = 8       1*(Q[3]-Q[2]) = 4       4      16
3  2     1   5   2*(Q[6]-Q[4]) = 44      2*(Q[4]-Q[2]) = 24      20     40
4  2     3   5   1*(Q[6]-Q[5]) = 12      1*(Q[5]-Q[4]) = 10      2      4
answer 9 + 56 + 16 + 40 + 4 = 125
```

Every row can be checked by hand. Day 1 (value 1) owns all 8 stretches through it, and their sums are `4, 8, 10, 12, 1, 5, 7, 9`, which add up to 56. Day 3 (value 2) owns the stretches `4 2`, `4 2 2`, `2` and `2 2` (sums 6, 8, 2, 4: total 20). Day 4 (the second 2) owns only itself, because the equal day 3 stops it on the left: sum 2. The tie rule gave the stretch `2 2` to the left 2 only.

The second sample, `2 2 2`, shows the tie rule doing all the work:

```text
k      0  1  2  3
P[k]   0  2  4  6
Q[k]   0  0  2  6    (Q[4] = 12)

i  L   R   (i-L)*(Q[R+1]-Q[i+1])   (R-i)*(Q[i+1]-Q[L+1])   S(i)   a[i]*S(i)
0  -1  3   1*(12-0) = 12           3*(0-0)  = 0            12     24
1  0   3   1*(12-2) = 10           2*(2-0)  = 4            6      12
2  1   3   1*(12-6) = 6            1*(6-2)  = 4            2      4
answer 24 + 12 + 4 = 40
```

Day 0 owns every stretch that starts at day 0 (sums 2, 4, 6: total 12), day 1 every stretch that starts at day 1 (2 + 4 = 6), and day 2 only itself (2). Each stretch is owned by its first day, the leftmost of its equal minimums.

Why the **leftmost** minimum and not the rightmost? No deep reason: any rule that picks exactly one of the tied days works. Leftmost means "strict on the left, non-strict on the right"; rightmost would mean the opposite. What matters is to pick one rule and apply it to both walks consistently. Mixing, for example "leftmost" on one walk and "rightmost" on the other, is exactly how stretches get counted twice or lost.

> **Note:** A sum over a rectangle of pairs `(l, r)` of something that splits as "a part of `r` minus a part of `l`" always becomes "count times a sum, minus count times a sum". Prefix sums of prefix sums then turn each of those sums into one subtraction. Remember this pattern; it appears whenever a contribution count carries values instead of counts.

Notice what the formula never does: it never looks at the values between `L` and `R` one by one. All it needs is five numbers per day, `a[i]`, `L`, `R` and two or three entries of `Q`. That is why the method is linear: the stacks find the borders, and `Q` summarises everything between them.

**Step 3: the modulus.** The exact total is huge, so everything is kept modulo `M = 1000000007`. We store `P[k] mod M` and `Q[k] mod M`. Then:

- Differences like `Q[R + 1] − Q[i + 1]` can be **negative** after reduction, even though the true difference is positive. In Python, `%` always returns a value in `0..M − 1`, so `(x − y) % M` is safe. In C++, Java and C, `%` keeps the sign of the left side: `(−5) % 7` is `−5`, not `2`. So we write `(x − y + M) % M`.
- Products: `(i − L)` is below `10^5` and the difference below `M`, so their product is below `10^14`; `a[i]` times a value below `M` is below `10^15`. Both fit in 64 bits; we reduce after each.
- JavaScript numbers are exact only up to `2^53`, about `9 · 10^15`. A product of two values near `10^9` passes that, so the JavaScript reference uses `BigInt` for the arithmetic.

Why a modulus at all, and why this one? The exact total has about 26 digits, so any program would need big integers, and the judge would need to compare huge numbers. Printing the remainder modulo a fixed number keeps the output small while still catching almost every wrong program: two different wrong totals rarely have the same remainder. `1000000007` is a prime just above `10^9`, small enough that the product of two remainders fits in 64 bits, and the usual choice in contests. The rules of remainders let us reduce at any point: `(x + y) mod M` and `(x · y) mod M` depend only on `x mod M` and `y mod M`. Subtraction too, as long as we bring the result back into `0..M − 1`.

**Wrong turn 1: strict on both sides.** If both stack walks stop only at strictly smaller values, every smallest day of a stretch claims it. In `2 2 2`, each day owns every stretch that contains it, and the total comes out 80 instead of 40. **Lesson: every contribution count needs one strict side and one non-strict side, or ties are counted twice (both strict) or lost (both non-strict).**

**Wrong turn 2: `%` on a negative difference.** In C++, `(Q[R + 1] − Q[i + 1]) % M` can be negative, and then `S(i)` and the total can be negative too. The program prints a negative number or a wrong remainder. Small tests often pass, because with small values the reduced prefix sums never wrap past `M` and the differences stay positive. Only large tests, where `Q` wraps around `M` many times, expose it. **Lesson: in C++, Java and C, write the `(x − y + M) % M` pattern deliberately every time you subtract modulo `M`.**

**Wrong turn 3: "the numbers fit, I will reduce at the end".** `P` fits in 64 bits (at most `10^11`) and so does `Q` (at most about `10^16`). It is tempting to keep them exact and reduce only the final answer. But `(i − L) · (Q[R + 1] − Q[i + 1])` can be `10^5 · 10^16 = 10^21`, and multiplying by `a[i]` adds six more digits: far past `9.2 · 10^18`. The products wrap around silently. **Lesson: when the answer is asked modulo a prime, reduce at every step, not only at the end; "fits now" is not "fits after the next multiplication".**

**Wrong turn 4: the second layer shifted by one.** It is easy to write `Q[k + 1] = Q[k] + P[k + 1]` "to match" the first layer. Then `Q[k]` becomes `P[1] + ... + P[k]` instead of `P[0] + ... + P[k − 1]`, and every range of `P` read from `Q` is shifted by one position, so every share comes out wrong, usually only slightly. The first sample already catches it. **Lesson: write down in words what `Q[k]` means ("the sum of the first `k` values of `P`") and derive every index from that sentence, never from the look of the previous line.**

Pseudocode:

```text
P[0] = 0; P[k + 1] = (P[k] + a[k]) mod M
Q[0] = 0; Q[k + 1] = (Q[k] + P[k]) mod M          for k = 0..n
L = previous index with a <= a[i]   (stack from the left,  pop while a[top] >  a[i])
R = next index with a < a[i]        (stack from the right, pop while a[top] >= a[i])
total = 0
for i in 0 .. n - 1:
    plus  = (Q[R+1] - Q[i+1]) mod M
    minus = (Q[i+1] - Q[L+1]) mod M
    S     = ((i - L) * plus - (R - i) * minus) mod M
    total = (total + a[i] * S) mod M
return total
```

## Writing The Solution

If the examples and the pseudocode are done, this part is easy. Some sanity checks before we write:

- Is `P` of length `n + 1` and `Q` of length `n + 2`? Yes: `Q[R + 1]` with `R = n` reads `Q[n + 1]`.
- Is `Q[k + 1] = Q[k] + P[k]` for `k = 0..n` (not `P[k + 1]`)? Yes: `Q[k]` is the sum of `P[0..k − 1]`.
- Does the left walk pop with `>` and the right walk with `>=`? Yes: one side stops at equal values, the other walks through them.
- Are the empty-stack borders `−1` and `n`? Yes; then `Q[L + 1] = Q[0] = 0` for the whole prefix.
- Is every subtraction made non-negative before `%` in C++, Java and C? Yes.
- Is every product reduced before the next multiplication? Yes.
- Is `a[i]` itself below `M` before multiplying? Yes: `a[i] ≤ 10^6`, so `a[i] · S` is below `10^6 · M`, about `10^15`.

Let's double-check the indices on day 1 of the sample, with `L = −1` and `R = 5`. The left edges are `l = 0, 1` (2 of them) and the right edges `r = 1..4` (4 of them). `P[r + 1]` for `r = 1..4` is `P[2..5] = 4, 8, 10, 12`, sum 34, which is `Q[6] − Q[2] = 37 − 3`. `P[l]` for `l = 0, 1` is `P[0..1] = 0, 3`, sum 3, which is `Q[2] − Q[0]`. So `S = 2 · 34 − 4 · 3 = 56`. The table above says the same.

In JavaScript the reference converts every value to `BigInt` once, when building `P` and `Q`, and keeps all arithmetic in `BigInt`. That is slower than plain numbers, but for `10^5` days it does not matter. Mixing `BigInt` and plain numbers in one expression throws an error in JavaScript, which at least makes the bug loud.

One more index check, on the last day of the first sample, which is the tie. Day 4 (0-based, the second 2) has `L = 3` and `R = 5`. Its left edges are only `l = 4` and its right edges only `r = 4`. `P[r + 1]` for `r = 4` is `P[5] = 12`, which is `Q[6] − Q[5] = 37 − 25`. `P[l]` for `l = 4` is `P[4] = 10`, which is `Q[5] − Q[4] = 25 − 15`. So `S = 1 · 12 − 1 · 10 = 2`, the sum of the single stretch `2`. If the left walk had popped equal values, `L` would be 1 and this day would also claim `4 2 2` and `2 2`, which day 3 already owns. Those two stretches would be added twice, and the total would be too big by `2 · (8 + 4) = 24`: the wrong program prints 149 on the first sample instead of 125.

[[code-tabs]]

The code has three parts: prefix sums, two stack walks, and one loop with the formula. The thinking was in the ownership rule and in turning the sum of sums into two subtractions.

> **Note:** In C++ and Java, cast to a 64-bit type before multiplying: `(long long)(i − L) * plus`. Writing `(i − L) * plus` is fine only because `plus` is already 64-bit; one `int` times one `int` would overflow before the cast.

## Testing / Reflection

Let's watch the last loop on the first sample: for each day, its borders, the sum of the sums of the stretches it owns, and the running total.

[[visual:grit-total-dry-run]]

### What is the time complexity?

Building `P` and `Q` is `O(n)`. Each stack walk pushes and pops every index at most once: `O(n)`. The final loop is `O(n)`. The time complexity is **`O(n)`**, a few hundred thousand steps for `n = 10^5`.

```text
method                         n = 10^5
every stretch                  about 5 * 10^9 steps
owners + prefix of prefix      about 6 * 10^5 steps
```

In practice all five languages finish far inside the limit. Python spends most of its time in the two stack walks and the final loop, a few hundred thousand simple operations; JavaScript is slower per operation because of `BigInt`, but `10^5` days still take only a fraction of a second. The brute force, on the other hand, needs `5 · 10^9` steps even in C++, which is many seconds.

### What is the space complexity?

`O(n)`: the arrays `P`, `Q`, `L`, `R` and the stack.

### Interesting observations

- The lesson's "sum of subarray minimums" is the special case where every stretch has sum 1. There each owner added `a[i] · (i − L) · (R − i)`; here the count `(i − L) · (R − i)` grows into a sum of sums. The borders and the tie rule are exactly the same.
- Prefix sums turn one stretch sum into a subtraction; prefix sums of prefix sums turn a sum of many stretch sums into a subtraction. Each layer removes one loop. A third layer would remove one more, which is exactly what the "min · sum · length" follow-up below needs: sums like `Σ r · P[r + 1]` get their own prefix array, built in the same single pass.
- The tie rule could just as well give each stretch to its **rightmost** minimum: swap which side is strict. The answer does not change, only the owners do.
- With the modulus, the total can never be checked by size. Our only checks are the brute force on small inputs and hand counts. That is why the samples are tiny and fully worked.
- The shares `S(i)` themselves are interesting: `S(i)` is "the total of all the stretches day `i` rules". A day with a huge `S(i)` but a tiny value can matter more than a big day that rules only itself. In the first sample, the 1 km day contributes 56 of the 125.
- The answer is a sum of `n` terms, one per day, and each term is "value times the total of the stretches it rules". Printing the terms one by one (before the modulus) shows which days matter most; on real running logs it is usually the few weak days, each ruling many stretches.
- The method needs `sum(a[l..r]) = P[r + 1] − P[l]` to split into "a part of `r`" minus "a part of `l`". A score that does not split this way, such as the XOR of a stretch summed as a number, breaks the step from a double sum to two single sums.

### Common mistakes

- Strict on both sides: stretches with tied minimums are counted twice (`2 2 2` gives 80).
- Non-strict on both sides: such stretches are lost.
- `%` on a negative difference in C++, Java or C: negative totals on large tests.
- Keeping exact `P` and `Q` and reducing only at the end: products pass `2^63`.
- `Q` built from `P[k + 1]` instead of `P[k]`: every sum is shifted by one prefix.
- Reading `Q[R]` instead of `Q[R + 1]`: the last right edge is lost.
- Forgetting that a day owns at least the stretch made of itself alone: if `L` or `R` are off by one so that a day owns nothing, the single-day stretches disappear from the total.
- Adding every stretch: correct, but `O(n^2)`.

How sure can we be? A **stress test** against the brute force, which uses exact Python integers: thousands of random arrays of up to 12 days, values from 1 to 3 (many ties) and from 1 to `10^6` (large sums, so the reduced prefix sums wrap around the modulus). The tie bug shows up on the small values; the negative `%` bug only on the large ones. Both kinds are in our tests.

How are the large tests built to catch each mistake? Values only from 1 to 3 on `10^5` days for the tie rule; `10^5` days of `10^6` km each, so `Q` reaches about `10^16` and wraps around the modulus many thousands of times, for the negative-`%` bug and for the "reduce at the end" bug; rising and falling logs, where one border of every day is far away, for the slow loops; and a tiny day in the middle of big ones, which owns about `n^2 / 4` stretches by itself.

> **Note:** From the science of learning: write the two-line derivation of `S(i)` from memory a day after reading it, without looking. If you get stuck at the split of the double sum, that is the step to reread. Recalling, not rereading, is what makes it stay.

A second, independent check of the formula is to group the stretches by their **right end** instead. For each `r`, the stretches ending at `r` have minimums that form a falling staircase as `l` moves left, exactly as in the "sum of minimums ending here" idea; carrying both the staircase and the sums gives another `O(n)` method. It is longer to write, but if both methods agree on thousands of random inputs, the chance that both are wrong in the same way is tiny.

### Edge cases our tests check

One day, two days, two equal days, the largest distance `10^6`, rising and falling logs, all equal, equal lows far apart, a low day between two big ones, equal lows in the middle, equal highs between equal lows, a mixed log with repeats, `10^5` days of `10^6` km, long runs of equal values, a valley, one tiny day among big ones, and inputs where adding every stretch runs out of time.

### Interview follow-ups

- "Use max instead of min." Turn the comparisons around: the owner is the leftmost maximum, `L` is the previous index with `a ≥ a[i]`, `R` the next with `a > a[i]`. The sum of sums is the same formula.
- "Grit = min · length instead of min · sum." Then each stretch adds `a[i] · (r − l + 1)`, and the sum over the rectangle of pairs is again "count times a sum minus count times a sum", now with plain index sums instead of `Q`.
- "Answer for many ranges `x..y` of the log." The borders of each owner must be cut at `x` and `y`, which changes every term; this needs much heavier tools. A good question to show you know where the method stops.
- "Print the exact answer, no modulus." Use big integers (Python, Java `BigInteger`) or 128-bit integers where they exist; the method is the same, only the arithmetic changes.
- "What if distances can be 0?" Nothing breaks: a 0 day owns every stretch around it up to the next 0 on the left (tie rule), and adds 0 grit. The method only needs a total order on values.
- "Use the sum of the stretch's **largest and smallest** values instead of the minimum." Then each stretch's score splits into a minimum part and a maximum part, and the two parts can be computed separately with the same method: owners by minimum for one, by maximum for the other. Linearity of the sum is what makes splitting allowed.
- "Return the stretch with the largest grit, not the total." That is a different question, with a different method: each day's best stretch is its widest one, so the max over days of `a[i] · (P[R] − P[L + 1])`. No modulus, no `Q`.
- "Sum over stretches of min · sum · length." The double sum now has products like `(r − l + 1) · (P[r + 1] − P[l])`, which mix `l` and `r`. It still splits into a few sums of the forms `Σ P`, `Σ r · P[r + 1]` and `Σ l · P[l]`, each with its own prefix array. It is a good exercise in how far the "split the double sum" idea goes.
- "The log grows by one day every evening; print the total after each day." The new day `n` is the right end of `n` new stretches, and old owners' blocks may grow to the right. Grouping by right end, with a stack of falling minimums and running sums, handles each new day in amortised `O(1)`.
- "Count how many stretches have grit above some limit `X`." The contribution method adds values; it does not count stretches by the size of their score. This needs a different idea (for example two pointers per owner, or binary search), and it is a fair answer in an interview to say so.

**Reflection links a new idea to an old one: the lesson gave every subarray to its minimum and counted them, and here the same owners and the same tie rule still work, while prefix sums of prefix sums turn "the sum of all the sums" of each owner's stretches into two subtractions, so `5 · 10^9` stretches are added in one pass.**
