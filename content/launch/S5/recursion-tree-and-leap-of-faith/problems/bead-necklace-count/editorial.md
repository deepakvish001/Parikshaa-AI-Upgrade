## Problem

**`N(1) = R` and `N(k) = N(k − 1) + G + flip(N(k − 1))`, where flip reads the necklace from the other end and swaps `R` and `G`. For each question `k p` with `k` up to 60, print how many `R` beads are among the first `p` beads of `N(k)`.**

```text
Input    Output
3        2
3 5      4
4 11     1
3 2
```

`N(3) = RGGGRRG`, and its first 5 beads `RGGGR` hold 2 red beads. `N(4) = RGGGRRG G RGGRRRG`, and its first 11 beads hold 4. The first 2 beads of `N(3)`, `RG`, hold 1.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Here two questions decide everything: "what exactly does flip do?" and "how long is the necklace?". The first one hides the main trap, the second one rules out the obvious solution.

Let's break the statement into its **key parts**:

- `N(k)` is made of **three parts**: a copy of `N(k − 1)`, one **green** bead, and the **flip** of `N(k − 1)`.
- Flip does **two** things: it **reverses** the order and it **swaps** `R` and `G`. `flip(RGG) = RRG`: reversed it is `GGR`, swapped it is `RRG`.
- `N(k)` has **`2^k − 1`** beads. For `k = 60` that is `1152921504606846975`.
- We count `R` beads among the **first `p`** beads, positions 1 to `p`.
- `redPrefix` must be **recursive**, with **one** call on round `k − 1`.

Before any logic, let's write the shape of the function we will fill in:

```cpp
long long redPrefix(int k, long long p) {
    // base case: k == 1, the necklace is just "R"
    // p before the middle bead: the answer is inside N(k - 1)
    // p at or past the middle: all of N(k - 1), the G, and part of the flip
}
```

We don't know every line yet. But we know it takes a round and a length, returns a count, and calls itself on round `k − 1`.

### Questions about the input

- How big is `k`? **1 to 60.**
- How big is `p`? **1 to `2^k − 1`**, so `p` is always inside the necklace.
- How many questions? **Up to `10^4`.**
- Can `p` be the whole necklace? **Yes**, `p = 2^k − 1`.

### Questions about the necklace

- Is the middle bead always green? **Yes.** It is the `G` added in the last round, at position `2^(k − 1)`.
- Is the first bead always red? **Yes.** `N(k)` starts with `N(k − 1)`, which starts with `N(k − 2)`, and so on down to `N(1) = R`.
- Does flip only reverse? **No.** It reverses **and** swaps colours. This is the trap.

### Questions about the recursion

- How deep can it go? Round `k` calls round `k − 1`, so **at most 60 frames**.
- How many calls per frame are allowed? **One**, by the statement, and we will see that one is enough.
- What does a frame receive? **A round and a length**: "count the red beads among the first `x` beads of `N(j)`".

### Questions about the output

- How big is the answer? **At most `p`**, so at most `1152921504606846975`, which fits in a signed 64-bit number (max `9223372036854775807`). The biggest answer is for all of `N(60)`: `576460752303423487`.
- Can the answer be 0? **No.** The first bead is `R` and `p ≥ 1`, so every answer is at least 1.
- Which types? `p` does not fit in `int`: use `long long` / `long`. JavaScript numbers are exact only up to `2^53`, so JavaScript needs `BigInt`.

> **Note:** A second, quieter overflow lives in the powers of two. In C++ and Java, `1 << 40` is an `int` shift. In Java it silently becomes `1 << 8 = 256`, in C++ it is undefined behaviour. Write `1LL << k` in C++ and `1L << k` in Java every time a shift can pass 30.

> **Note:** With a rule that builds a pattern, always write the first three or four results by hand before you think about code. Ten minutes with `N(1)` to `N(4)` on paper show the middle bead, the mirror and the counts. Seeing them yourself is also how they stay in memory: we remember what we worked out much better than what we only read.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's draw the first necklaces, with positions. The middle bead of each one is marked with `^`.

```text
position:  1 2 3 4 5 6 7 8 9 10 11 12 13 14 15
N(1)       R
N(2)       R G G
             ^
N(3)       R G G G R R G
                 ^
N(4)       R G G G R R G G R G  G  R  R  R  G
                         ^
```

Some observations:

- **`N(k − 1)` is the start of `N(k)`.** So the first beads never change from one round to the next. `N(3)` is the start of `N(4)`, and `N(4)` the start of `N(5)`.
- The middle bead of `N(k)` is at position **`mid = 2^(k − 1)`**, and it is always `G`.
- After the middle, the beads are the beads of `N(k − 1)` **read backwards and recoloured**: bead `mid + 1` mirrors bead `mid − 1`, bead `mid + 2` mirrors bead `mid − 2`, and so on.

Let's count the red beads of each whole necklace, `R(j)`:

```text
j       1   2   3   4    5
beads   1   3   7   15   31
R(j)    1   1   3   7    15
```

Here is why. The flip of `N(j − 1)` has as many `R` as `N(j − 1)` has `G`, because every bead changes colour. So `R(j) = R(j − 1) + 0 + G(j − 1)`, and `R(j − 1) + G(j − 1)` is all the beads of `N(j − 1)`: **`R(j) = 2^(j − 1) − 1`** for `j ≥ 2`, and `R(1) = 1`.

Now a few examples.

```text
k = 3, p = 5:   R G G G R            ->  2
```

**Why this example?** It goes one bead past the middle. We see all of `N(2)` (1 red), the middle `G`, and one bead of the flip, bead 5, which mirrors bead 3 (`G`) and becomes `R`. So `1 + 0 + 1 = 2`.

```text
k = 4, p = 8:   R G G G R R G G      ->  3
```

**Why this example?** It stops exactly at the middle. The answer is all the red beads of `N(3)`, `R(3) = 3`, and the green middle adds nothing.

```text
k = 2, p = 3:   R G G                ->  1
```

**Why this example?** It is the smallest case with a flip, and it catches the trap at once: `flip(R)` is `G`, not `R`. If we only reversed, we would answer 2.

We will use the first sample for the hand run, because `(3, 5)` and `(4, 11)` both go past a middle and `(3, 2)` stays before one.

### Brute force

The most direct idea builds the necklace from the rule and counts:

```python
def flip(s):
    return "".join("G" if c == "R" else "R" for c in reversed(s))

necklace = "R"
for _ in range(k - 1):
    necklace = necklace + "G" + flip(necklace)
answer = necklace[:p].count("R")
```

It is correct, and it is a good way to check the pattern by eye. But `N(k)` has `2^k − 1` beads. For `k = 20` that is about `10^6` characters, fine. For `k = 60` it is about `1.15 · 10^18` characters: more memory than any computer has, and far more time than any judge gives. **Time and memory are both `O(2^k)`.**

The box we want here is `O(k)`: one step per round. Since the necklace has about `2^k` beads, that is a logarithm of its length, like binary search. `k` is only 60, so 60 steps per question would be perfect.

### Optimal

Let's use the **leap of faith**. Suppose `redPrefix(k − 1, x)` already gives the red beads among the first `x` beads of `N(k − 1)`, for any `x` from 0 to `2^(k − 1) − 1`. How do we answer for `N(k)`? Let `mid = 2^(k − 1)`. There are two cases.

**Case 1: `p < mid`.** All the first `p` beads are inside the first copy of `N(k − 1)`. So the answer is simply `redPrefix(k − 1, p)`.

**Case 2: `p ≥ mid`.** We see all of `N(k − 1)`, the green middle, and the first `q = p − mid` beads of the flip. To count the red beads in those `q` beads, we need the mirror.

**The mirror.** Let `L = 2^(k − 1) − 1` be the length of `N(k − 1)`. Flip reads `N(k − 1)` from the end, so the `j`-th bead of the flip is bead `L + 1 − j` of `N(k − 1)`, with its colour swapped. In `N(k)` the `j`-th bead of the flip sits at position `mid + j`, and `L + 1 − j = mid − j`. So:

```text
bead (mid + j) of N(k)  =  swap( bead (mid - j) of N(k - 1) )      for j = 1 .. mid - 1
```

Let's see it on `N(4)`, where `mid = 8`:

```text
position in N(4):     9   10   11   12   13   14   15
mirrors position:     7    6    5    4    3    2    1
bead there in N(3):   G    R    R    G    G    G    R
swapped, in N(4):     R    G    G    R    R    R    G
```

The last row is `RGGRRRG`, exactly the beads 9 to 15 of `N(4)` in our drawing.

**Counting.** The first `q` beads of the flip mirror the **last `q` beads of `N(k − 1)`**, positions `L − q + 1` to `L`. They are swapped, so the red beads among them are the **green** beads among those last `q` beads:

```text
red in the first q beads of the flip
    = green in the last q beads of N(k - 1)
    = q - (red in the last q beads of N(k - 1))
    = q - ( R(k - 1) - redPrefix(k - 1, L - q) )
```

The last line says: the red beads in the last `q` beads are all the red beads of `N(k − 1)` minus the red beads in its first `L − q` beads. Now add the three parts of case 2:

```text
answer = R(k - 1)  +  0  +  q - R(k - 1) + redPrefix(k - 1, L - q)
       = q + redPrefix(k - 1, L - q)
```

**`R(k − 1)` cancels.** We do not even need the formula for it. And `L − q = (2^(k − 1) − 1) − (p − 2^(k − 1)) = 2^k − 1 − p`. So:

- **Base case:** `k == 1`. `N(1) = R`, and `p` is 0 or 1, so the answer is `p`.
- **Case 1:** `p < mid`: return `redPrefix(k − 1, p)`.
- **Case 2:** `p ≥ mid`: return `(p − mid) + redPrefix(k − 1, 2^k − 1 − p)`.

Let's recap what we have so far:

1. `N(k)` is a copy of `N(k − 1)`, a green bead, and a mirrored, recoloured copy.
2. Before the middle, the question goes down unchanged.
3. Past the middle, the mirror turns "red in the first `q` beads of the flip" into "green in the last `q` beads of `N(k − 1)`", and the full count `R(k − 1)` cancels.
4. So every case makes one call, on round `k − 1`.

Check case 2 at `p = mid`: `q = 0`, and `2^k − 1 − mid = mid − 1 = L`, so we get `redPrefix(k − 1, L)`, all of `N(k − 1)`. That is right: the middle bead is green and adds nothing. Check at `p = 2^k − 1`: `2^k − 1 − p = 0`, and the answer is `q = mid − 1`, which is `R(k) = 2^(k − 1) − 1`. Right again.

The argument `2^k − 1 − p` can be 0. That is fine: 0 is less than every `mid`, so case 1 carries it down to `k = 1`, where the answer is `p = 0`.

**Is the leap of faith safe?** The leap only works if every smaller call gets a question it can answer: a length `x` with `0 ≤ x ≤ 2^(k − 1) − 1`, the length of `N(k − 1)`. Let's check both cases. In case 1, `p < mid = 2^(k − 1)`, so `p ≤ 2^(k − 1) − 1`. In case 2, `mid ≤ p ≤ 2^k − 1`, so `2^k − 1 − p` lies between `0` and `2^k − 1 − mid = 2^(k − 1) − 1`. Both are inside `N(k − 1)`. So by induction on `k`, every frame is a valid question, and the base case `k = 1` gets `p` equal to 0 or 1.

> **Note:** For every recursion, check two things before you trust it: the smaller call is really smaller (here the round drops by 1), and its arguments are inside the range your function promises to handle. A call with an argument out of range is how most off-by-one bugs in recursion show up.

```python
def red_prefix(k, p):
    if k == 1:
        return p
    mid = 1 << (k - 1)
    if p < mid:
        return red_prefix(k - 1, p)
    return (p - mid) + red_prefix(k - 1, (1 << k) - 1 - p)
```

Let's run it by hand on `(4, 11)` and list the stack frames:

```text
redPrefix(4, 11)   mid = 8, p >= 8: q = 3, back = 15 - 11 = 4, waits for redPrefix(3, 4)
  redPrefix(3, 4)    mid = 4, p >= 4: q = 0, back = 7 - 4 = 3, waits for redPrefix(2, 3)
    redPrefix(2, 3)    mid = 2, p >= 2: q = 1, back = 3 - 3 = 0, waits for redPrefix(1, 0)
      redPrefix(1, 0)    base case, returns 0
    redPrefix(2, 3)    returns 1 + 0 = 1
  redPrefix(3, 4)    returns 0 + 1 = 1
redPrefix(4, 11)   returns 3 + 1 = 4
```

Four frames, answer 4, as in the sample. Let's read the frames as beads. The top frame says: "of the first 11 beads of `N(4)`, the 3 beads past the middle (positions 9, 10, 11) are mirrored; count the rest through `N(3)` with 4 beads". The question jumps between the two halves on its way down, and every frame adds the beads it can settle at once.

And `(3, 5)`:

```text
redPrefix(3, 5)   mid = 4, p >= 4: q = 1, back = 7 - 5 = 2, waits for redPrefix(2, 2)
  redPrefix(2, 2)   mid = 2, p >= 2: q = 0, back = 3 - 2 = 1, waits for redPrefix(1, 1)
    redPrefix(1, 1)   base case, returns 1
  redPrefix(2, 2)   returns 0 + 1 = 1
redPrefix(3, 5)   returns 1 + 1 = 2
```

Answer 2. The last question of the sample, `(3, 2)`, never passes a middle in round 3: `2 < 4`, so `redPrefix(3, 2)` asks `redPrefix(2, 2)`, which is at the middle of `N(2)`: `q = 0`, `back = 1`, and `redPrefix(1, 1) = 1`. The answer is 1, the single `R` of `RG`.

One more, `(5, 16)` from the second sample: `mid = 16`, so `q = 0` and `back = 31 − 16 = 15`, and `redPrefix(4, 15)` is all of `N(4)`: `q = 7`, `back = 0`, and the chain of `p = 0` gives 0. So the answer is `0 + 7 + 0 = 7`.

A longer chain shows how `p` travels. Take `(6, 40)`. Each row is one frame: the round, the `p` it gets, and what it adds before passing the question down.

```text
round   p     mid   case          adds   passes down
6       40    32    past middle   8      63 - 40 = 23
5       23    16    past middle   7      31 - 23 = 8
4       8     8     at middle     0      15 - 8 = 7
3       7     4     past middle   3      7 - 7 = 0
2       0     2     before        0      0
1       0     -     base          0      -
```

The answer is `8 + 7 + 0 + 3 + 0 + 0 = 18`. Check it with the brute force if you like: build `N(6)` and count the red beads among its first 40. **The question jumps from one half to the other, and every jump settles a block of beads at once.**

Big numbers work the same way. Take `k = 60` and `p = 2^59 + 1`, one bead past the middle of `N(60)`. The top frame adds `q = 1` (bead `2^59 + 1` mirrors bead `2^59 − 1`, the last bead of `N(59)`, which is `G`, so it becomes `R`) and passes down `2^60 − 1 − p = 2^59 − 2`. In round 59 that is past the middle `2^58`: it adds `2^58 − 2` and passes down `1`. From there `p = 1` goes straight down to the base, which adds 1. The answer is `1 + (2^58 − 2) + 1 = 2^58 = 288230376151711744`, found in 60 frames, of which only three did any adding.

> **Note:** Each frame makes **exactly one** call, on round `k − 1`. So the recursion tree is a chain of at most `k` frames, and the time is `O(k)` per question. When you design a recursion, count the calls per frame before you write it: one call per level gives a chain, two calls per level give a tree with `2^k` leaves.

The first wrong turn: **forgetting the swap**. If flip only reversed, the beads after the middle would hold as many red beads as the last `q` beads of `N(k − 1)`, and the code would add `R(k − 1) − redPrefix(k − 1, back)` instead of `q − R(k − 1) + redPrefix(k − 1, back)`. For `(2, 3)` it says `1 + (1 − 0) = 2`, but `N(2) = RGG` has 1 red bead. **Lesson: when a rule does two things, write both into the formula and test the smallest case where each one matters.**

The second wrong turn: **the mirror index off by one**. It is easy to think "bead `mid + j` mirrors bead `mid − j`, so `q` beads after the middle leave `mid − q` beads" and to call `redPrefix(k − 1, 2^k − p)`. But the untouched beads are positions 1 to `mid − q − 1`: the bead `mid − q` itself is one of the mirrored ones. For `(2, 2)` the wrong code calls `redPrefix(1, 2)`, asking for 2 beads of a necklace with 1 bead, and prints 2 instead of 1. **Lesson: check a mirror formula at both ends, `q = 0` and `q = mid − 1`. Here `q = 0` must give all of `N(k − 1)`, which is `mid − 1` beads, not `mid`.**

The third wrong turn: **counting the middle bead as red**, adding 1 in case 2. Every answer that passes a middle is then too big by one for each level it passes. For `(2, 2)` it prints 2. **Lesson: the middle bead is part of the rule; write its colour into the equation, even when it adds 0.**

The fourth wrong turn is about **time**, not the answer. A learner copies the formula as it stands:

```python
return red_prefix(k - 1, mid - 1) + q - (red_prefix(k - 1, mid - 1) - red_prefix(k - 1, back))
```

It is correct: `red_prefix(k − 1, mid − 1)` is `R(k − 1)`. But now one frame makes **three** calls, and two of them ask for a whole necklace, which again makes two whole-necklace calls one level down. Let `C(k)` be the calls for a whole `N(k)`. Then `C(k) = 1 + 2 · C(k − 1) + (k − 1)`, which doubles every round:

```text
k       4     10      20         30            60
C(k)    26    2036    2097130    2147483616    about 2.3 * 10^18
```

For `k = 60` that never finishes. The algebra that made `R(k − 1)` cancel is not just neat: **it is what keeps the recursion a chain.** If you ever need `R(k − 1)`, use its formula `2^(k − 2) − 1`, not a call.

Draw both recursion trees for `(3, 7)`, the whole of `N(3)`, and the difference is plain. The chain on the left is our solution; the tree on the right is the three-call version.

```text
one call per frame          three calls per frame
(3, 7)                      (3, 7)
  (2, 0)                      (2, 3)       (2, 3)       (2, 0)
    (1, 0)                    (1, 1) (1, 1) (1, 0)   (1, 1) (1, 1) (1, 0)   (1, 0)
3 calls                     11 calls
```

Each round down, the right tree roughly doubles. That is the picture behind `C(k)`: **time = number of calls × work per call**, and the number of calls is the size of the tree you draw.

How deep is the recursion? One frame per round: at most 60 frames. Every language handles that; no big stack and no thread are needed. Compare this with a recursion that goes down by 1 in a value like `p`: that would be `10^18` frames deep. Here the recursion goes down by 1 in `k`, and `k` is small.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is the base case `k == 1` returning `p`? Yes: `N(1) = R`, and `p` is 0 or 1.
- Is `mid` a **64-bit** shift? `1LL << (k - 1)` in C++, `1L << (k - 1)` in Java, `1n << BigInt(k - 1)` in JavaScript.
- Case 1 uses `p < mid`, so `p = mid` goes to case 2. Yes, and case 2 handles it (`q = 0`).
- Is the mirror argument `2^k − 1 − p`, with the `− 1`? Yes.
- Is there **one** recursive call per frame? Yes.
- Are `p` and the answer 64-bit? Yes: `long long`, `long`, `BigInt`.

[[code-tabs]]

Notice how short this part is. The real work was in thinking: the mirror and the cancellation.

> **Note:** In JavaScript, `p` is a `BigInt`, but `k` stays a normal number, because it is only a counter up to 60. That is why the code writes `1n << BigInt(k - 1)`: a `BigInt` shift needs a `BigInt` on both sides.

## Testing / Reflection

Let's watch the code on the first sample, step by step. Each frame either passes the question to `N(k − 1)` unchanged, or settles the mirrored beads past the middle and passes the rest.

[[visual:necklace-dry-run]]

### What is the time complexity?

One call per round, each `O(1)`: the time complexity is **`O(k)` per question**, and `O(t · k)` for the input, at most `10^4 · 60 = 600000` calls. The brute force needs `O(2^k)` time and memory.

### What is the space complexity?

The stack holds at most `k ≤ 60` frames: `O(k)`. Nothing else is stored.

### Interesting observations

- **The answer does not depend on `k`**, as long as `p ≤ 2^k − 1`: `N(k − 1)` is the start of `N(k)`. Case 1 is exactly this fact. You could always start at `k = 60` and get the same answers.
- A whole necklace `N(k)` for `k ≥ 2` has `2^(k − 1) − 1` red beads: just under half.
- The number of calls is always exactly `k`, whatever `p` is. Only the number of frames that **add** something changes: in the `(60, 2^59 + 1)` example only three of 60 frames did.
- The recursion is a **chain**, not a tree, because every frame looks at only one half: the half where the `p`-th bead lies.
- The flip is what makes the problem interesting. With a plain copy instead of a flip, `N(k) = N(k − 1) + G + N(k − 1)`, the second half would need no mirror at all.

### Common mistakes

- Building the string: `2^60` beads never fit.
- Forgetting that flip **swaps** colours.
- `1 << (k - 1)` as an `int` shift: wrong from `k = 32` on (Java) or undefined (C++).
- `2^k − p` instead of `2^k − 1 − p` for the mirrored part.
- Counting the middle bead as red.
- Writing case 1 as `p ≤ mid`: then `p = mid` asks `N(k − 1)` for `mid` beads, one more than it has. For `(2, 2)` that gives 2 instead of 1.
- Calling `redPrefix(k − 1, mid − 1)` to get `R(k − 1)`: correct but exponential.
- In JavaScript, using `Number` for `p`: positions above `2^53` lose their last digits.

Before trusting the fast solution, compare it with the brute force on every small question: for every `k` up to 12 and every `p` from 1 to `2^k − 1`, the two must agree. That is about 8000 questions and takes a moment. Such a **stress test** catches the mirror slip and the missing swap at once, because both already fail for `k = 2`. A brute force that builds the string is slow, but it is the most honest picture of the rule, so it is the best judge for small cases.

### Edge cases our tests check

`k = 1`, whole necklaces for every small `k`, `p` exactly at the middle, one bead before and one bead after the middle, short starts of long necklaces, the whole of `N(60)` (the biggest answer `576460752303423487`), the first and the middle bead of `N(60)`, middles at `2^31`, `2^32` and `2^40` for the `int`-shift trap, and `10^4` questions with `k` from 30 to 60, where any exponential recursion runs out of time.

### Interview follow-ups

- "What colour is bead `p`?" The same mirror, one call per round: if `p == mid` it is `G`; if `p < mid` ask `N(k − 1)` about `p`; else ask `N(k − 1)` about bead `2^k − p` and swap the colour. Note that here `2^k − p` **is** right, because we ask for one bead, not a count of beads.
- "How many green beads among the first `p`?" `p − redPrefix(k, p)`.
- "What if the middle bead were red?" Then case 2 adds 1 for the middle, and `R(k − 1)` still cancels: `(p − mid) + 1 + redPrefix(k − 1, 2^k − 1 − p)`. The wrong solution above becomes right for that other rule. **A wrong answer is often the right answer to a slightly different question**, which is why reading the rule carefully matters so much.
- "How many red beads between positions `l` and `r`?" `redPrefix(k, r) − redPrefix(k, l − 1)`: a prefix count turns into a range count with one subtraction, as with prefix sums.
- "Which is the smallest `p` with exactly `c` red beads among the first `p`?" `redPrefix(k, p)` never goes down as `p` grows, so binary search on `p` works: about 60 steps of binary search, each one a call of `redPrefix` with 60 frames, so `O(k^2)` per question.
- "Prove that `R(j) = 2^(j − 1) − 1`." By induction: `R(2) = 1`, and `R(j) = R(j − 1) + G(j − 1)` is the length of `N(j − 1)`, which is `2^(j − 1) − 1`.
- "Can you do it without recursion?" Yes: a loop from `k` down to 2 that keeps `p` and adds `q` whenever `p ≥ mid`, replacing `p` by `2^k − 1 − p`, and at `k = 1` adds the last `p`. It works because every frame does all its adding after one call, with nothing else to remember.

**Reflection links a new idea to an old one: the leap of faith says "trust `redPrefix(k − 1, ·)`", and the algebra of the mirror decides how many times we must trust it. Once the counts cancel, one call per level is enough, and a necklace of `10^18` beads takes 60 steps.**
