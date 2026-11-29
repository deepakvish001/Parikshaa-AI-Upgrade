## Problem

**Read `a`, `b` and `k`. For the loop `for (i = a; i < b; i += k)`, print how many times the body runs and the value of `i` in the last round, or `0 NONE` if the body never runs.**

```text
Input:  3 20 5
Output: 4 18
```

Rohan and Ojas are both making the two most common mistakes about loops. One counts the final check as a round. The other takes the value after the loop as the last value. Both mistakes come from the same fact: a loop checks its condition one time more than it runs its body. A trace table makes that extra check visible.

## Understand The Problem

**Input.** 3 whole numbers on one line. The starter has already read them into 64-bit variables.

- Can `a` be bigger than `b`, or equal to it? **Yes.** Then `a < b` is false at the very first check, the body runs 0 times, and the output is `0 NONE`.
- Can `i` land exactly on `b`? **Yes,** for example `0 12 4`. Then `12 < 12` is false, so 12 is **not** a round.
- Can values be negative? **Yes.** `a` and `b` go down to −2 × 10^9.
- Can `i` pass 2^31 − 1? **Yes,** at the last `i += k`: for `1999999999 2000000000 1000000000`, `i` becomes 2999999999.

**Output.** One line: the number of rounds and the last value of `i` inside the body, or `0 NONE`.

**Process.** Run the loop as written. In the body, count the round and remember `i`. After the loop, print the count and the remembered value.

> **Note:** The loop runs its check one time more than its body. Each round starts with a true check, and the loop ends with 1 false check. So "rounds" = "checks − 1", and the last check is never a round.

## Coming Up With The Solution

Let us settle the argument with a few traces.

**Example 1:** `3 20 5` → `4 18`

Why this example? It is the first sample. The values inside the body are 3, 8, 13 and 18. Then `i` becomes 23 and the check fails. Ojas was right: the last value is 18, not 23.

**Example 2:** `0 12 4` → `3 8`

Why this example? Here `i` lands exactly on `b`. The values 0, 4 and 8 are rounds. 12 is only a failed check. A loop with `i <= b` counts 12 as a fourth round.

**Example 3:** `5 5 1` → `0 NONE`

Why this example? It is the smallest case: the body never runs. There is no last value at all, which is why the output needs the word `NONE`.

**Example 4:** `1999999999 2000000000 1000000000` → `1 1999999999`

Why this example? There is only 1 round, but after it `i += k` makes `i` equal to 2999999999. That does not fit in an `int`. In Java an `int` wraps to a negative number, which is again below `b`, so the loop goes on with nonsense values.

**Observations.**

- The value of `i` after the loop is the first value that is **not** below `b`. It is never a round.
- The last value inside the body is always one step before it: `i − k`.
- If the loop runs, the first round has `i = a`, so `last` starts being correct after round 1.
- The count is the number of values `a`, `a + k`, `a + 2k`, … that are below `b`.

### Brute force

A literal way writes out every value of `i` that enters the body, then reads the answer from that list:

```text
READ a, b, k
values ← the list a, a + k, a + 2k, ... (only those below b)
IF values is empty: PRINT 0, "NONE"
ELSE: PRINT length of values, last item of values
```

This is easy to believe, because you can see every round. But it stores up to 10^6 numbers just to use 2 of them at the end.

### Optimal

Keep only what you need while the loop runs:

```text
READ a, b, k
count ← 0
last ← 0
FOR i FROM a, WHILE i < b, STEP k:
    count ← count + 1
    last ← i
IF count = 0: PRINT 0, "NONE"
ELSE: PRINT count, last
```

Both take O(r) time, where `r` is the number of rounds. The second uses O(1) memory. The key idea is to save `i` **inside** the body, where it is still a real round.

**A wrong turn: counting the checks.** Rohan counts each time `i < b` is asked. For `3 20 5` the check is asked 5 times: for 3, 8, 13, 18 and 23. Only the first 4 are true. Counting checks gives 5, which is 1 too many, every time.

**Another wrong turn: using `i` after the loop.** Some write the loop without `last` and print `i` at the end. But that `i` is the value that failed the check. For `3 20 5` it prints `4 23`. Also, in C++ and Java a variable declared in the `for` header does not even exist after the loop.

> **Note:** When a problem asks for "the last value inside the loop", save it inside the loop. The variable's value after the loop answers a different question: "where did the loop stop?"

## Writing The Solution

Check these before you submit:

- Is the condition `i < b`, exactly as in the statement, not `i <= b`?
- Is `i` a 64-bit type, so `i + k` cannot wrap?
- Are `count` and `last` updated inside the body?
- Does the case of 0 rounds print `0 NONE`, with `NONE` in capitals?
- Is the output one line with one space?

[[code-tabs]]

The Python tab writes the `for` loop as a `while` loop, with the same 3 parts: `i = a` before it, `i < b` as the condition, and `i = i + k` at the end of the body.

## Testing / Reflection

Let us dry-run the code on the first sample, `3 20 5`.

[[visual:last-value-dry-run]]

| Check | i | i < 20? | count after | last after |
|---|---|---|---|---|
| 1 | 3 | yes | 1 | 3 |
| 2 | 8 | yes | 2 | 8 |
| 3 | 13 | yes | 3 | 13 |
| 4 | 18 | yes | 4 | 18 |
| 5 | 23 | no: stop | 4 | 18 |

There are 5 checks but only 4 rounds. The last row changes nothing: 23 never enters the body. The output is `4 18`.

**What is the time complexity?** O(r), where `r` is the number of rounds, at most 10^6. That is fast in every language.

**What is the space complexity?** O(1): a few variables, whatever the number of rounds.

**Interesting observations.**

- When `a < b`, the count is `(b − a + k − 1) / k` with whole-number division, and `last` is `a + (count − 1) × k`. You can use the loop to check this formula on small cases.
- The overflow happens only at the very last `i += k`. Every value inside the body is below `b`, so it fits in an `int`. The value that breaks the type is the one you never print.
- Examples where `i` lands exactly on `b` are the strongest tests for `<` against `<=`.

**Common mistakes.**

- Counting the final false check as a round.
- Printing `i` after the loop instead of the last value inside the body.
- Writing `i <= b`, so landing on `b` adds a round.
- Keeping `i` in an `int`, so `i + k` wraps near 2 × 10^9.
- Printing `0 0` instead of `0 NONE` when the body never runs.

> **Note:** Trace 3 cases before you trust any loop with a step: one where `i` jumps past `b`, one where `i` lands exactly on `b`, and one where the body never runs.

**Related problems.** `lift-floors-passed` sets both ends of a loop that may go up or down. `running-minimum-print` keeps a value correct after every round of a loop, which is the idea of an invariant.

**Interview follow-up.** Can you print the answer without a loop at all? Use the formula from the observations, and then test it against the loop on cases like `0 12 4` and `5 5 1`. Then ask how the formula changes for `i <= b`.

**A loop checks its condition one time more than it runs its body: count rounds inside the body, save the last value inside the body, and give `i` a type that survives the last step.**
