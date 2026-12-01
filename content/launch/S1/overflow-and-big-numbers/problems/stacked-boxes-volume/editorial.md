## Problem

**Farhan manages a godown in Bhiwandi. He gives its length, width and height in centimetres, each up to 10^6. Print the volume `l * w * h` in cubic centimetres. Each side fits in an `int`, but the volume can reach 10^18. The whole lesson is where the 64-bit cast goes.**

```text
Input:  100000 50000 4
Output: 20000000000
```

## Understand The Problem

Read the bounds first. They decide the type, and here they also decide where the cast goes.

**Input.** One line with 3 whole numbers `l w h`, separated by single spaces. The starter has already read them into `int` variables. That is fine: each is at most 10^6.

- How small can a side be? 1 cm. The smallest volume is 1 × 1 × 1 = 1.
- How big can `l * w` be? 10^6 × 10^6 = 10^12. Already past 2147483647, the largest `int`.
- How big can `l * w * h` be? 10^18. A `long long` / `long` holds about 9.2·10^18, so it fits.

**Output.** One line with the volume. Nothing else.

**Process.** 2 multiplies. The question is which type each multiply is done in.

> **Note:** A chain like `a * b * c` is worked out from left to right: first `a * b`, then that result times `c`. Each `*` uses the types of its own 2 sides. The box on the left of `=` is never asked.

So the rule is simple. The **first** multiply must already see a 64-bit value. Then its result is 64-bit, and the next multiply sees a 64-bit value too. In C++ and C we write `1LL * l * w * h`. The `1LL` is a 64-bit 1, so `1LL * l` is 64-bit, and the rest follows. In Java we write `(long) l * w * h`. The cast sticks to `l` alone, before any multiply happens.

## Coming Up With The Solution

Let us try a few godowns by hand, and for each one ask: "does `l * w` fit in `int`?"

**Example 1:** `200 150 300` → `9000000`

Why this example? It is the first sample. A small room: 200 × 150 = 30000, and 30000 × 300 = 9000000. Every way of writing the code gets this right.

**Example 2:** `100000 50000 4` → `20000000000`

Why this example? It is the second sample. Here `l * w` = 5000000000 already passes the `int` limit. So even `l * w * 1LL * h` breaks, because the `1LL` comes after the first multiply.

**Example 3:** `1000 1000 3000` → `3000000000`

Why this example? `l * w` = 1000000 fits in `int`, and only the last multiply passes the limit. A late `1LL` happens to work here, which is exactly why it is dangerous. It passes some tests and fails others.

**Example 4:** `1000000 1000000 1000000` → `1000000000000000000`

Why this example? It is the biggest case, 10^18. It checks that the type is wide enough for the largest answer.

**Observations.**

- The danger point is the first multiply, not the last one.
- Moving the `1LL` to the front costs nothing and fixes every case.
- In Python whole numbers grow as needed. In JavaScript the answer can pass 2^53 − 1, about 9·10^15, so JavaScript needs `BigInt`.

### Brute force

Fill the godown with 1 cm cubes, the long way. Lay one strip of `l` cubes, then `w` strips to cover the floor, then stack `h` floors:

```text
floor ← 0
REPEAT w times: floor ← floor + l
vol ← 0
REPEAT h times: vol ← vol + floor
PRINT vol
```

With a 64-bit `floor` and `vol` this is correct. It uses only `+`. But it needs loops, which come in a later chapter, and it does `w + h` additions. It makes a good checker for small sizes.

### Optimal

Multiply directly, with the cast on the first value:

```text
READ l, w, h                (already in int: each ≤ 10^6)
base ← 64-bit(l) * w        (up to 10^12)
vol ← base * h              (up to 10^18)
PRINT vol
```

**A wrong turn.** "I will add `1LL` somewhere in the line." So someone writes `l * w * 1LL * h`. It reads left to right: `l * w` is done in `int` and overflows, and only then the `1LL` joins in. On `100000 50000 4` this prints a wrong number. The fix is to move `1LL` to the very front.

**Another wrong turn.** "I put a cast, so it is safe." In Java, `(long) (l * w * h)` casts the **result**. The brackets make the `int` product happen first, and the cast only widens the broken value. In C, `long long vol = l * w * h;` has the same problem without any cast at all.

> **Note:** Read a cast like a sticker on one value. `(long) l` sticks to `l`. `(long) (l * w * h)` sticks to an answer that is already wrong.

## Writing The Solution

The work is 1 line. Check these before you submit:

- Is the very first value in the chain 64-bit: `1LL * l` in C, C++ or `(long) l` in Java?
- Is the result kept in a `long long` / `long`?
- In C, do I print with `%lld`?
- In JavaScript, are the values `BigInt`?
- Did I test `100000 50000 4`, where `l * w` already overflows?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the sample `200 150 300`.

[[visual:godown-volume-dry-run]]

| Step | l | w | h | base | vol |
|---|---|---|---|---|---|
| read | 200 | 150 | 300 | – | – |
| base | 200 | 150 | 300 | 30000 | – |
| volume | 200 | 150 | 300 | 30000 | 9000000 |
| print | 200 | 150 | 300 | 30000 | 9000000 |

Now do it on paper for `100000 50000 4`. The base row must show 5000000000. If the first multiply were done in `int`, the base row would already be broken, and nothing after it could repair it.

**What is the time complexity?** O(1). 2 multiplies and a print, whatever the sizes are. The brute force is O(w + h).

**What is the space complexity?** O(1): a few boxes.

**Interesting observations.**

- The same 3 numbers in a different order can pass or fail with a late `1LL`. Tests must try a big `l * w`.
- A 64-bit chain stays 64-bit: once one side is wide, every later result is wide.
- Writing the base area and the volume as 2 lines makes each step easy to check in a dry run.

**Common mistakes.**

- `l * w * 1LL * h`: the cast comes after the first multiply.
- `(long) (l * w * h)` in Java: the cast is around the result.
- `long long vol = l * w * h;` in C: no cast at all.
- `%d` instead of `%lld` in C.

> **Note:** When a chain mixes small and big values, put the 64-bit one first. A rule you can say out loud: "`1LL` goes in front."

**Related problems.** `cube-of-number` is the same chain with 3 equal sides. `total-paise-from-rupees` multiplies one big value by a small one, so there the input itself must be 64-bit.

**Interview follow-up.** What if the godown is filled with boxes of size `a × b × c`, and you need how many boxes fit? You would divide each side first: `(l / a) * (w / b) * (h / c)`, still with the first multiply in 64 bits. Dividing each side first is right there, because boxes cannot be cut.

**In a chain of multiplies, the first `*` decides everything: make its first value 64-bit, and the whole chain is safe.**
