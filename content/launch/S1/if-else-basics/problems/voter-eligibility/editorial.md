## Problem

**A person's age is `age` (1 ≤ age ≤ 120). Print `Can vote` if `age` is 18 or more, otherwise print `Cannot vote yet`.**

```text
Input:  45
Output: Can vote
```

There are 2 things to get right here. The first is the boundary: a person who is exactly 18 can vote. The second is the output text: the judge compares your line with the expected line letter by letter, so `can vote` or `Cannot vote` is a wrong answer, even when the logic is perfect.

## Understand The Problem

**Input.** One line with 1 whole number `age`. The starter has already read it into an `int`.

- Can `age` be exactly 18? **Yes**, and that person **can vote**.
- Can `age` be 1? **Yes.** Meera Bhati also notes down small children in the house.
- Can `age` be 120? **Yes**, the largest age in the input.
- Are ages whole numbers? **Yes**, full years only.

**Output.** One line with one of 2 sentences: `Can vote` or `Cannot vote yet`. Each starts with a capital `C`, and the rest is in small letters, with one space between words.

**Process.** Compare `age` with 18. If it is 18 or more, the person can vote. If it is 17 or less, they cannot vote yet.

> **Note:** The output words are part of the answer. Copy them from the statement into your code, character by character. Do not type them from memory.

## Coming Up With The Solution

Let us visit a few houses.

**Example 1:** `45` → `Can vote`

Why this example? It is the first sample, and clearly above 18. It shows the `if` path. Both `age > 18` and `age >= 18` agree here, so it does not test the boundary.

**Example 2:** `16` → `Cannot vote yet`

Why this example? It is the second sample, 2 years below 18. It shows the `else` path and the longer sentence, with the word `yet` at the end.

**Example 3:** `18` → `Can vote`

Why this example? It is the boundary, the only age where `>` and `>=` give different answers. `18 >= 18` is true; `18 > 18` is false. Someone who has just turned 18 must not be sent away.

**Example 4:** `17` → `Cannot vote yet`

Why this example? It is the age just below the boundary. Together with 18, it proves that the line between the 2 groups is in exactly the right place.

**Observations.**

- The ages split into 2 groups: 1 to 17 cannot vote, and 18 to 120 can. One comparison with 18 tells us the group.
- The boundary pair is 17 and 18. If both give the right answer, the operator is right.
- The 2 output sentences are different lengths and both start with `Can`. It is easy to type one of them wrong, so the samples help: run them and compare the text.

### Brute force

Walk through the person's birthdays one by one, and note when the 18th one has come.

```text
READ age
grown_up ← false
FOR year FROM 1 TO age:
    IF year == 18:
        grown_up ← true
IF grown_up:
    PRINT Can vote
ELSE:
    PRINT Cannot vote yet
```

It is slow and roundabout, and it uses a loop, which comes later in S1. But it never needs to think about `>` against `>=`: the 18th birthday either happened or did not. That makes it a good checker for the boundary.

### Optimal

```text
READ age
IF age >= 18:
    msg ← "Can vote"
ELSE:
    msg ← "Cannot vote yet"
PRINT msg
```

For `45`, the test `45 >= 18` is true, so `msg` becomes `Can vote`. For `16`, the test is false, so the `else` block sets `msg` to `Cannot vote yet`. Exactly one block runs.

You can also write it in the "default, changed only sometimes" shape from the lesson:

```cpp
string msg = "Cannot vote yet";
if (age >= 18) {
    msg = "Can vote";
}
cout << msg << "\n";
```

It starts with the answer for the young, and changes it only for adults. Both forms are correct.

**A wrong turn.** `if (age > 18)`. It passes both samples, 45 and 16. But a person who is exactly 18 gets `Cannot vote yet`. "18 or more" has the word "or", and that "or" is the `=` in `>=`.

**Another wrong turn.** The right test with a typing slip in the output: `can vote`, `CAN VOTE`, `Can Vote`, `Cannot vote`, or `Can not vote yet`. The logic is right, but every answer on that side is rejected. The judge cannot guess what you meant.

> **Note:** In Java, `System.out.println("Can vote")` prints the text and then a new line. Do not add your own `"\n"` inside it, or you print an empty line too. The judge ignores extra blank lines at the end, but it is a habit worth keeping clean.

## Writing The Solution

Check these before you submit:

- Is my condition `age >= 18`, not `age > 18`?
- Does the `if` block hold `Can vote` and the `else` block hold `Cannot vote yet`?
- Did I copy both sentences exactly, with a capital `C` and the word `yet`?
- Is there a single space between words?
- Did I test 17, 18 and one clear age on each side?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the sample `45`.

[[visual:voter-dry-run]]

| Input age | `age >= 18` | Block that runs | Output |
|---|---|---|---|
| 45 | true | if | Can vote |
| 18 | true | if | Can vote |
| 17 | false | else | Cannot vote yet |

The middle row is the one that catches `>`. The last row is the one that catches a missing `yet`.

**What is the time complexity?** O(1). One comparison and one print. The brute force walks through `age` birthdays, so it is O(age), at most 120 steps.

**What is the space complexity?** O(1): one `int` and one short sentence.

**Interesting observations.**

- This problem and `pass-or-fail-mark` have the same shape. Only the number (18 instead of 33) and the 2 output texts change. Once you see the shape, you can write many such programs quickly.
- The age is not a story detail you can skip. If the input said "age in months", the same rule would be `age >= 216`. Always check the unit.
- For a person, "can vote" depends on age on a fixed date. Here the input already gives the age on that date, so the code only compares.

**Common mistakes.**

- `>` instead of `>=`, which turns away 18-year-olds.
- Small letters, extra capitals, or a missing word in the output.
- Two spaces between words, like `Can  vote`. The judge only ignores spaces at the end of a line, not in the middle.
- A `;` right after `if (age >= 18)`, so the `if` block runs for everyone.

> **Note:** When a problem asks for sentences, test at least one input from each side and compare your output with the expected text by eye. A missing word is easy to see when the 2 lines sit together.

**Related problems.** `pass-or-fail-mark` has the same `>=` boundary with 33. `bigger-of-two-if` moves from comparing with a fixed number to comparing 2 input numbers.

**Interview follow-up.** What if you also had to say how many years are left for a young person, like `Cannot vote yet, wait 2 years`? You would compute `18 - age` inside the `else` block and print it there. Ask yourself: is `18 - age` ever 0 or negative in that block? It is not, because the `else` runs only when `age` is 17 or less, so the wait is at least 1 year.

**Turn "18 or more" into `age >= 18`, and copy the output sentences letter by letter.**
