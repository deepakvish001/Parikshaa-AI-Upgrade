## Problem

**A chai stall sold `c` cups at `p` rupees each (0 ≤ c ≤ 10^5, 1 ≤ p ≤ 100). The cash box started the day with `s` rupees (0 ≤ s ≤ 10^6). Print the day's sales and the cash at the end, on one line.**

```text
Input:  120 12 500
Output: 1440 1940
```

This is a revision problem. It needs only 2 tools from this module: a multiplication and an addition. The real skill is to read the story slowly, find the 2 answers it asks for, and print them in the exact shape.

## Understand The Problem

Let us answer the 3 questions of this chapter on paper: input, process, output.

**Input.** One line with 3 whole numbers, `c p s`. The starter has already read them into `int` variables.

- Can `c` be 0? **Yes.** On a rainy day no cup is sold. The sales are then 0.
- Can `p` be 0? **No.** A cup costs at least 1 rupee.
- Can `s` be 0? **Yes.** Some days Kishan starts with an empty box.
- What is the largest value of each step? The sales are at most 10^5 × 100 = 10^7. The cash at the end is at most 10^6 + 10^7 = 1.1 × 10^7.

**Process.** 2 small steps. First the money from tea: `c × p`. Then the money in the box: what was there in the morning, plus the money from tea.

**Output.** 2 numbers on one line, with one space between them. The sales come first. The cash at the end comes second.

> **Note:** Always write the largest value of every step, not only of the inputs. Here the largest step is 1.1 × 10^7. An `int` holds up to about 2.1 × 10^9, so `int` is safe. In the problem `metro-card-recharge` the same check gives a different answer.

## Coming Up With The Solution

Let us work out a few days by hand.

**Example 1:** `120 12 500` → `1440 1940`

Why this example? It is the first sample. 120 cups at 12 rupees make 1440 rupees. The box had 500 in the morning, so now it has 500 + 1440 = 1940. It shows that the second number is built from the first.

**Example 2:** `0 15 250` → `0 250`

Why this example? It is the second sample. No cup was sold, so the sales are 0. We still print 2 numbers. The cash at the end is just the morning change, 250. A program that adds `p` by mistake prints 265 here.

**Example 3:** `250 4 0` → `1000 1000`

Why this example? The box starts empty. Then both numbers are the same. This is a good check that we do not mix up the order: if the 2 numbers are equal, a swap cannot be seen, so we also need examples where they differ.

**Example 4:** `100000 100 1000000` → `10000000 11000000`

Why this example? Every value is at its largest. It checks the range table above. The answer has 8 digits, and it still fits in an `int`.

**Observations.**

- The answer is 2 numbers, not 1. The story says "2 numbers on one line". Read the output line of a statement twice.
- The second number uses the first. So work out the sales first, keep them in a variable, then reuse it.
- Every value is a whole number of rupees. There is no division and no decimal, so no cast is needed.

> **Note:** Giving a name to a middle value, like `sales`, makes the code read like the story. It also stops you from typing `c * p` twice, which is one more place to make a slip.

### Brute force

Think of Kishan with a pile of coins. He could count the money one cup at a time. Start the sales at 0 and the box at `s`. For each cup, add `p` to both.

```text
READ c, p, s
sales ← 0
box ← s
REPEAT c times:
    sales ← sales + p
    box ← box + p
PRINT sales, " ", box
```

This gives the right answer, but it does `c` steps. You have not met loops yet in this course, and you do not need them here. We use this version only as a checker, to test the fast one.

### Optimal

Adding `p` again and again, `c` times, is exactly what multiplication means. So one multiplication does all the counting.

```text
READ c, p, s
sales ← c × p
closing ← s + sales
PRINT sales, " ", closing
```

This does 1 multiplication and 1 addition, whatever the input is.

**A wrong turn.** Some learners write `closing = s + p`. The eye sees "the box gets the price", and the hand types `p`. But `p` is the price of **1** cup. The box gets the money of **all** the cups, `c × p`. For `120 12 500` this prints `1440 512`, which is far too small.

**Another wrong turn.** Printing only the sales, `1440`. The program works out the hard part and then forgets half of the output. The judge compares the whole line, so this is a Wrong Answer.

## Writing The Solution

Check these before you submit:

- Do I print **2** numbers, sales first?
- Is there exactly one space between them, and no `Rs` or comma?
- Does the second number use `c × p`, not `p`?
- Does `0 15 250` print `0 250`?
- Did I check that the largest value, 1.1 × 10^7, fits in my type?

[[code-tabs]]

In C++ and Java, the values are plain `int`. In Python and JavaScript, plain numbers are fine too: JavaScript numbers are exact up to about 9 × 10^15.

## Testing / Reflection

Let us dry-run the code on the sample `120 12 500`.

[[visual:chai-day-dry-run]]

| Step | c | p | s | sales | closing |
|---|---|---|---|---|---|
| read | 120 | 12 | 500 | – | – |
| sales | 120 | 12 | 500 | 1440 | – |
| closing | 120 | 12 | 500 | 1440 | 1940 |

Then the program prints `1440 1940`. Notice that `c`, `p` and `s` never change. We only add new boxes for the new values.

**What is the time complexity?** O(1). There is 1 multiplication, 1 addition and 1 print, for any input. The brute force is O(c), because it adds once per cup.

**What is the space complexity?** O(1): 5 `int` boxes.

**Interesting observations.**

- Multiplication is short for "add the same number many times". When a story says "each costs the same", look for a multiplication.
- When an answer depends on another answer, work it out in order and keep the first one in a named variable.
- The empty box case, `s = 0`, makes both numbers equal. Tests like that cannot catch a swap, so the judge uses other tests for that.

**Common mistakes.**

- Adding `p` instead of `c × p` to the box.
- Printing only the sales.
- Printing the 2 numbers on 2 lines, or in the wrong order.
- Printing words like `Sales: 1440`, which the judge does not expect.

> **Note:** Make one test with the smallest values and one with the largest before you submit. Here `0 1 0` and `100000 100 1000000` cover both ends in under a minute.

**Related problems.** `marks-total-and-average` also prints a total, and then a second value built from it. `rice-bags-and-loose` asks you to split a stock into full bags and a loose part.

**Interview follow-up.** Suppose Kishan also sells biscuits: `b` packets at `q` rupees each. How does the code change? The sales become `c × p + b × q`, and the box becomes `s` plus that. Then ask the range question again: with large counts and prices, does the sum still fit in an `int`? If not, use `long long` in C++ or `long` in Java, as in `metro-card-recharge`.

**Find every answer the story asks for, build the second from the first, and print them in the exact order and shape.**
