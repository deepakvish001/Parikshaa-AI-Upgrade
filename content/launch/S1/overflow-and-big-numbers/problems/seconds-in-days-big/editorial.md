## Problem

**A visitor types `days`, up to 10^9. The Big Time board must show the seconds in that many days, `days × 86400`. The answer can reach 8.64·10^13, so the multiply needs a bigger box than `int`.**

```text
Input:  30000
Output: 2592000000
```

The formula is one line. The lesson is about the hidden partner in that line: the number 86400 also has a type.

## Understand The Problem

Start with the bounds.

**Input.** One whole number, `days`. The starter has already read it into `long long` (C, C++) or `long` (Java).

- How big can `days` be? Up to 10^9 = 1000000000. That fits in `int`, whose largest value is 2147483647.
- How big can the answer be? Up to 10^9 × 86400 = 86400000000000, about 8.64·10^13. That is about 40000 times the `int` limit.
- Can `days` be 1? **Yes.** Then the answer is 86400, which fits easily.

**Output.** One number, the seconds. Nothing else.

**Process.** One multiply by a fixed number. Where does 86400 come from? 1 day = 24 hours, 1 hour = 60 minutes, 1 minute = 60 seconds, so 24 × 60 × 60 = 86400.

> **Note:** How many days are enough to break an `int`? Divide: 2147483647 / 86400 is about 24855. So only 24856 days, about 68 years, already overflow. You do not need a huge input to hit the limit when you multiply by a big fixed number.

What does the overflow look like? In Java, `int` arithmetic keeps the last 32 bits. For 30000 days the true answer 2592000000 becomes -1702967296. For 49711 days the true answer 4295030400 is just past 2^32 = 4294967296, so the `int` result is 63104: a small positive number of seconds, less than one day. Nothing about that output warns you.

## Coming Up With The Solution

Let us try a few inputs and ask each time: "does the answer fit in `int`?"

**Example 1:** `7` → `604800`

Why this example? It is the first sample. A week has 604800 seconds. Small, so every type gets it right. It checks that you use 86400 and not some other number.

**Example 2:** `30000` → `2592000000`

Why this example? It is the second sample. The input is only 5 digits, but the answer passes 2147483647. An `int` multiply in Java gives -1702967296.

**Example 3:** `24855` → `2147472000`

Why this example? This is the largest day count whose seconds still fit in `int`. 1 more day, `24856`, gives 2147558400 and breaks. Edge tests are placed right here.

**Example 4:** `49711` → `4295030400`

Why this example? The `int` result here would be 63104, a positive number that looks harmless. It shows that a wrong answer from overflow can be small and positive, not only negative.

We follow Example 1 in the dry run. Keep Example 2 in mind for the type.

**Observations.**

- A small input times a big fixed number can overflow as easily as 2 big inputs.
- A 64-bit box holds about 9·10^18, so 8.64·10^13 is safe there.
- In Python there is no overflow. In JavaScript a `Number` is exact up to 2^53 − 1, about 9·10^15, and 8.64·10^13 is below that, so a plain `Number` works.

### Brute force

Convert step by step, the way you would explain it to a younger student: first days to hours, then hours to minutes, then minutes to seconds.

```text
READ days
hours   ← days × 24
minutes ← hours × 60
seconds ← minutes × 60
PRINT seconds
```

This is easy to check and gives the same answer. It is not slower in any real sense, but it has 3 multiplies instead of 1, and **every** box on the way must be 64-bit. `hours` alone reaches 2.4·10^10, and `minutes` reaches 1.44·10^12. More steps means more places where an `int` can sneak in.

### Optimal

```text
READ days               (already in long long / long)
seconds ← days × 86400  (seconds is long long / long too)
PRINT seconds
```

The reference code keeps 86400 in its own 64-bit box, `perDay`. Then `days * perDay` is 64-bit for sure.

**A wrong turn.** "`days` fits in `int`, so I read it into `int`." In C++: `int days;` then `long long seconds = days * 86400;`. Here both sides of `*` are `int`: `days` is `int`, and the plain number 86400 is also an `int`. So the multiply happens in `int`, overflows, and only then is copied into the big box.

> **Note:** A number written in code, like 86400, is an `int` by default in C++ and Java. To make it 64-bit, add a suffix: `86400LL` in C++, `86400L` in Java. Or store it in a `long long` / `long` variable first, as the reference does.

**Another wrong turn.** In Java, `long seconds = days * 24 * 60 * 60;` with `int days`. This looks very clear, and it is wrong. The chain is computed from left to right: `days * 24`, then that times 60, then that times 60. Every step is `int` times `int`. For 30000 days it prints -1702967296.

Why does it work when `days` is `long`? When the 2 sides of an operation have different types, the smaller one is widened first. `long * int` is done as `long * long`. So a 64-bit `days`, as in the starter, makes every step of the chain safe.

**A third wrong turn.** `days * 24 * 60`. That is minutes, not seconds. Say the units aloud for each factor: days, hours per day, minutes per hour, seconds per minute. 4 factors, not 3.

## Writing The Solution

The work is 2 lines. Check these before you submit:

- Is `days` a `long long` / `long`, or is the other side of `*` 64-bit?
- Is the answer stored in `long long` / `long`?
- Did I multiply by 86400, not 3600 or 1440?
- In C, do I use `%lld` in `scanf` and in `printf`?
- Did I test `1000000000`, the largest input?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the sample `7`.

[[visual:seconds-days-dry-run]]

| Step | days | perDay | seconds | printed |
|---|---|---|---|---|
| read | 7 | – | – | – |
| perday | 7 | 86400 | – | – |
| multiply | 7 | 86400 | 604800 | – |
| print | 7 | 86400 | 604800 | `604800` |

Now trace `30000` on paper. The multiply row shows 2592000000. With `int days` and an `int` 86400, that row would show -1702967296. Stop at the multiply row every time and ask: "are both sides 64-bit, or is at least one?"

**What is the time complexity?** O(1). One multiply and one print.

**What is the space complexity?** O(1): 3 boxes of 8 bytes each.

**Interesting observations.**

- 2^31 / 86400 is about 24855, so an `int` second counter breaks after about 68 years. Real computer clocks that count seconds in 32 bits run into exactly this kind of limit.
- The answer always ends in `00`, because 86400 ends in `00`. A quick sanity check for your output.
- `days * 86400` and `86400 * days` give the same type: what matters is that one of the 2 is 64-bit.

**Common mistakes.**

- `int days` with `long long seconds = days * 86400;`.
- A chain `days * 24 * 60 * 60` where every value is `int`.
- Forgetting one factor and printing minutes or hours.
- `%d` instead of `%lld` in C.

> **Note:** For every unit conversion, write the largest answer before coding: largest input × factor. Here 10^9 × 86400 = 8.64·10^13 > 2147483647, so 64-bit it is.

**Related problems.** `salary-total-three` adds 3 big values, where the order of a cast matters. `total-paise-from-rupees` is another unit change with a fixed factor, rupees to paise, where the same `int` trap waits.

**Interview follow-up.** What if the board counted milliseconds, `days × 86400000`, with `days` up to 10^9? The answer reaches 8.64·10^16: still inside 64 bits, but now past 2^53 − 1, so JavaScript would need `BigInt`. And what if `days` went up to 10^14? Then 8.64·10^18 is very close to the 64-bit limit, and you would check it carefully.

**A plain number like 86400 is an `int` too: make one side of the multiply 64-bit before it runs, and every step of a chain stays safe.**
