## Problem

**Arjun has a heap of `n` tamarind seeds. In one move, if the heap is even he gives half of it away, and if it is odd he eats 1 seed. For each starting heap `n`, print how many moves it takes until exactly 1 seed is left.**

```
Input:
3
1
13
100

Output:
0
5
8
```

A heap of 1 is already finished, so it needs 0 moves. The heap of 13 goes 13 → 12 → 6 → 3 → 2 → 1. That is 5 moves. The heap of 100 goes 100 → 50 → 25 → 24 → 12 → 6 → 3 → 2 → 1. That is 8 moves.

The rule is easy to code. The real question of this problem is a complexity question: `n` can be 10^18. Can a simple loop finish in time? We will not guess. We will prove it.

## Understand The Problem

Let's not jump to a solution. Let's read the problem slowly and ask questions first; it lowers the chance of a silly mistake.

> **Note:** Before you code a loop, ask "how many times can this loop run in the worst case?" If the loop runs once per unit of `n`, a big `n` means a TLE. If it runs once per digit of `n`, even a huge `n` is cheap.

Break the statement into parts:

- **Even heap: halve it.** 12 becomes 6. Half the seeds go to the crows.
- **Odd heap: take 1 away.** 13 becomes 12. Arjun eats exactly 1 seed.
- **Stop at exactly 1.** The move that makes the heap 1 is the last move. There is no move "from 1".
- **Count the moves.** Not the seeds eaten, not the seeds given away. Each move counts as 1, big or small.

The shape of the solution, before we know it:

```
moves(n) -> how many times the rule runs before n becomes 1
```

### Questions about the input

- How large can `n` be? **Up to 10^18.** That is far above the largest 32-bit `int` (2147483647). It needs `long long` in C++ and `long` in Java. In JavaScript it is above 2^53, so it needs `BigInt`.
- How many questions? **Up to 10^4.** Each question must be cheap. If one question costs 10^6 steps, all of them cost 10^10 steps, and that is a TLE.
- Can `n` be 0? **No.** It is at least 1. Good: the loop never meets 0.
- What if `n` is 1 at the start? **The answer is 0.** No move is made.

### The worry

Look at the odd rule: "take 1 away". If a loop only ever takes 1 away, a heap of 10^18 needs about 10^18 moves. At about 10^8 simple steps per second, that is more than 300 years. So before we trust a simulation, we must know that the halvings come often enough. This is the whole problem.

## Coming Up With The Solution

Let's try a few examples by hand.

**Example 1:** `n = 13` → 5 moves: 13 → 12 → 6 → 3 → 2 → 1.

**Why this example?** It uses both rules. Watch the pattern: every time the heap is odd (13, then 3), the next heap is even (12, then 2), so the next move is a halving.

**Example 2:** `n = 16` → 4 moves: 16 → 8 → 4 → 2 → 1.

**Why this example?** A power of two only ever halves. This is the fastest kind of heap for its size. 2^k needs exactly k moves.

**Example 3:** `n = 15` → 6 moves: 15 → 14 → 7 → 6 → 3 → 2 → 1.

**Why this example?** 15 is just below 16, but it needs 6 moves instead of 4. Here the two rules take turns: odd, even, odd, even. This is the slowest kind of heap for its size.

**Example 4:** `n = 1` → 0 moves.

**Why this example?** The loop must not run at all. A loop that counts one move too many fails here first.

**Example 5:** `n = 2147483648` → 31 moves.

**Why this example?** This is 2^31, exactly 1 more than the largest 32-bit `int`. A program that reads `n` into an `int` breaks on it, even though the answer is a tiny number.

### Brute force

Follow the rule, word for word:

```
steps = 0
while n > 1:
    steps += 1
    if n is even: n = n / 2
    else:         n = n - 1
print steps
```

This is clearly correct. The only doubt is speed. Let's look at two natural changes to this loop first, because both look harmless.

**Wrong turn 1: "An odd number can also become even by adding 1."** It feels the same: 13 + 1 = 14 is even too, and 14 halves to 7.

**But this gives the wrong answer!** Try `n = 3`. The real rule gives 3 → 2 → 1, which is 2 moves. The "add 1" rule gives 3 → 4 → 2 → 1, which is 3 moves. The statement says Arjun eats a seed; he never adds one. A small change to the rule changes the answer, so code exactly what is written.

**Wrong turn 2: the loop condition.** Some people write `while (n > 0)` out of habit. Then the loop also makes a move from 1 to 0, because 1 is odd and 1 − 1 = 0. Every answer comes out 1 too big. For `n = 1` it prints 1 instead of 0. The game ends at 1, so the condition is `n > 1`.

Now the speed. We need a bound on the number of moves.

**Fact 1: after an odd move, the heap is even.** If `n` is odd and `n > 1`, then `n − 1` is even, and `n − 1 ≥ 2`. So the loop does not stop there, and the next move is a halving. Two odd moves can never come one after another.

**Fact 2: there are few halvings.** Every halving cuts the heap to half. Start with `n < 2^60`. After 1 halving the heap is below 2^59. After 59 halvings it is below 2^1 = 2, so it is 1 at most. The single steps never make the heap larger. So there are at most 59 halvings for any `n < 2^60`.

Is `10^18` below `2^60`? Yes. 2^10 = 1024 is a bit more than 10^3, so 2^60 = (2^10)^6 is a bit more than (10^3)^6 = 10^18. In fact 2^60 = 1152921504606846976, and log2(10^18) is about 59.8.

**Putting the facts together.** By Fact 1, every single step is followed by its own halving. So the number of single steps is at most the number of halvings. By Fact 2, there are at most 59 halvings. So the total is at most 59 + 59 = 118 moves.

> **Note:** This is the key proof pattern for loops that shrink a number. If a "big" step (here, halving) happens at least once in every 2 moves, then the loop runs at most 2 times the number of big steps. Halving is a big step: it can only happen about log2(n) times.

So the brute force is not slow at all. It costs at most about 120 moves per question. With 10^4 questions that is about 1.2 million moves in all. Even Python does that in well under a second.

Let's compare with the fear we had:

| loop shape | moves for n = 10^18 |
|---|---|
| take 1 away every move | 10^18 |
| halve every move | 59 or 60 |
| halve at least every 2nd move (our loop) | at most 118 |

The middle row and the last row are both O(log n). A constant factor of 2 does not change the class. This is why we call the simulation O(log n) per question.

### Optimal

The simulation is already fast enough. Still, there is a neat closed form, and it explains exactly where the moves come from. Write `n` in binary.

- **Halving an even number** drops its last binary digit, which is a 0. For example, 12 is `1100` and 6 is `110`.
- **Taking 1 from an odd number** turns its last binary digit from 1 into 0. For example, 13 is `1101` and 12 is `1100`.

So the game eats the binary digits of `n` from the right:

- Each digit except the leading 1 is dropped by exactly 1 halving.
- Each 1 except the leading 1 first needs 1 single step to turn into a 0.
- The leading 1 costs nothing: when only it is left, the heap is 1 and the game is over.

Let `L` be the number of binary digits and `P` the number of 1s. Then:

`moves = (L − 1) + (P − 1)`

Let's watch it happen on 100, move by move, with the binary form next to each heap:

| move | heap | binary | what happened |
|---|---|---|---|
| start | 100 | 1100100 | |
| 1 | 50 | 110010 | even: the last 0 is dropped |
| 2 | 25 | 11001 | even: the last 0 is dropped |
| 3 | 24 | 11000 | odd: the last 1 becomes 0 |
| 4 | 12 | 1100 | even: the last 0 is dropped |
| 5 | 6 | 110 | even: the last 0 is dropped |
| 6 | 3 | 11 | even: the last 0 is dropped |
| 7 | 2 | 10 | odd: the last 1 becomes 0 |
| 8 | 1 | 1 | even: the last 0 is dropped |

Count the rows. There are 6 rows that drop a digit: 100 has 7 digits, and all but the leading one are dropped. There are 2 rows that turn a 1 into a 0: 100 has 3 ones, and all but the leading one are turned. The table is the formula, written out.

Let's check it on the samples:

- 13 is `1101`: L = 4 and P = 3. Moves = 3 + 2 = 5. Correct.
- 100 is `1100100`: L = 7 and P = 3. Moves = 6 + 2 = 8. Correct.
- 1 is `1`: L = 1 and P = 1. Moves = 0 + 0 = 0. Correct.

The formula also tells us the true worst case. For `n ≤ 10^18`, `L` is at most 60. A 60-digit number with all 60 digits equal to 1 is 2^60 − 1, which is above 10^18. So the best we can do is 59 ones. The number 864691128455135231 is `1011...1`: a 1, a 0, then 58 ones. It is below 10^18, has L = 60 and P = 59, and needs 59 + 58 = 117 moves. That is the second sample, and it is the largest possible answer. Our bound of 118 was off by only 1.

And 10^18 itself? It has L = 60 and P = 24, so it needs 59 + 23 = 82 moves. A big number does not mean a big answer: the answer depends on the pattern of bits, not on the size.

In code, `L` and `P` come from built-in functions:

```
C++:    L = 64 - __builtin_clzll(n);      P = __builtin_popcountll(n);
Java:   L = 64 - Long.numberOfLeadingZeros(n);   P = Long.bitCount(n);
Python: L = n.bit_length();                P = bin(n).count("1")
```

> **Note:** In C++ use the `ll` versions. `__builtin_popcount(n)` takes an `unsigned int`, so it silently keeps only the low 32 bits of a `long long`. For `n = 2^40` it would count 0 ones instead of 1. The same goes for `__builtin_clz`.

Both ways are correct. The simulation is easier to trust and has the same speed in practice. The formula is O(1) per question. We use the simulation as the reference because it shows the proof in action.

## Writing The Solution

If the proof is clear, this part is easy. Sanity checks first:

- Is `n` read as a **64-bit** number? In C++, `long long n; cin >> n;`. In Java, read the digits by hand or use `Long.parseLong`; `StreamTokenizer` stores numbers as `double` and would round values near 10^18. `Integer.parseInt` throws an exception for any `n` above 2147483647.
- Is the loop condition `n > 1`, not `n > 0`?
- Does the odd rule take 1 **away**?
- Is the step counter set back to 0 for every question?
- Is the output built in one string and printed once? With 10^4 lines that matters in Java and Python.
- In JavaScript, is `n` a `BigInt`? `Number` loses exactness above 2^53, so `n % 2` could even be wrong for a big odd `n`.

[[code-tabs]]

Two small points in the code. The counter `steps` can be a plain `int`: it never goes above 117. Only `n` itself needs 64 bits. Also, `n % 2 == 0` and `n / 2` work the same on a `long long` as on an `int`; nothing else changes.

## Testing / Reflection

Let's run the code on two small questions, `n = 1` and `n = 13`, and watch every move.

[[visual:halve-dry-run]]

The heap of 1 skips the loop: 0 moves. The heap of 13 is odd, so Arjun eats 1 seed and it is 12. Then 12 halves to 6, and 6 halves to 3. 3 is odd, so it becomes 2. Then 2 halves to 1. That is 5 moves. Notice that each of the 2 single steps is followed right away by a halving, just as Fact 1 says.

Now think about the slowest heap, 864691128455135231, without the visual. In binary it is `1011...1`. The first move takes 1 away and the last 1 turns into a 0. The next move halves and drops that 0. This pair repeats for each of the 58 ones after the leading part. The single 0 near the front costs 1 more halving. In total: 58 single steps and 59 halvings, 117 moves. The loop ran 117 times for a number near 10^18.

If you test your own code, pick inputs that each break one idea. Take 1 for the empty loop and 2 for the shortest real game. Take 3 for the add-one mistake. Take a power of two such as 1024 for halvings only. Take 2^k − 1, such as 15, for the slowest pattern. Take 2147483648 for the 32-bit read. Take 10^18 for the largest input. Each of these has a known answer that you can work out with the formula in a few seconds: 0, 1, 2, 10, 6, 31 and 82.

**Time complexity:** O(log n) per question, at most 117 moves. For 10^4 questions that is at most about 1.2 million loop steps. The closed form is O(1) per question.

**Space complexity:** O(1) besides the output.

Interesting observations:

- **A loop can have a big input and still be short.** What matters is how fast the value shrinks, not how big it starts. Halving shrinks a number very fast.
- **"At least every other move is a big step" is enough.** We did not need every move to halve. One halving in every 2 moves only doubles the bound, and O(2 log n) is still O(log n).
- **The answer depends on the bits.** 2^59 needs 59 moves, and 2^59 − 1, just 1 smaller, needs 116. Close numbers can have very different answers.

Common mistakes:

- Reading `n` into a 32-bit `int`. In Java `Integer.parseInt` throws an exception. In C++ the read fails and `n` becomes 2147483647.
- Writing `while (n > 0)`, which counts an extra move from 1 to 0.
- Adding 1 to an odd heap instead of taking 1 away.
- Fearing a TLE and searching for a clever formula before checking the bound. The plain loop is fine.
- Using `__builtin_popcount` instead of `__builtin_popcountll` in the closed form.

Related problems in this chapter: `loop-shape-counter` (count how many times different loop shapes run) and `divisor-count-sqrt` (another loop that looks slow until you bound it).

Interview follow-ups:

- **Prove that no `n ≤ 10^18` needs more than 117 moves.** Use the formula. `L ≤ 60`, and when `L = 60` the number cannot have all 60 bits set, because 2^60 − 1 is above 10^18. So `P ≤ 59` and the answer is at most 59 + 58 = 117. When `L < 60`, the answer is at most (L − 1) + (L − 1), which is at most 116.
- **What if the rule were "divisible by 3: divide by 3, else take 1 away"?** The same idea works in base 3. Each digit except the leading one costs 1 division. A digit `d` costs `d` single steps, and the leading digit `d` costs `d − 1`. So the answer is (number of base 3 digits − 1) + (digit sum − 1). For 100, which is `10201` in base 3, that is 4 + 3 = 7 moves.
- **What if there were 10^6 questions instead of 10^4?** The loop then does up to about 1.2 · 10^8 moves. That is fine in C++ and Java, which do about 10^8 simple steps per second. In Python it is far too slow, so switch to the closed form: 2 built-in calls per question and no loop at all. The bound tells you when the simple loop stops being enough.
- **What if you had to print every heap on the way?** The loop is the same, but the output grows: up to 118 numbers per question, so up to about 1.2 million numbers in all. Build the output in one buffer and print it once.

**Revision card:** even → halve, odd → take 1 away, stop at 1. An odd step always gives an even number, so every step is followed by a halving: at most 2 · 59 moves for `n ≤ 10^18`, O(log n). Closed form: (binary digits − 1) + (number of 1s − 1). Keep `n` in `long long` / `long` / `BigInt`.

**A loop is slow only if its value shrinks slowly; one halving in every 2 moves is fast enough for any 64-bit number.**
