Before you think about n = 10^5, make the problem tiny. For n = 1, 2, 3 and 4 you can often find every answer by hand. For n up to about 8, a brute force finds them in a second. Then you look at the answers and ask: is there a shape here that grows with n?

**Example: the sum equals the product.** Print n positive integers whose sum equals their product. By hand:

| n | an answer | sum | product |
|---|---|---|---|
| 1 | 1 | 1 | 1 |
| 2 | 2 2 | 4 | 4 |
| 3 | 1 2 3 | 6 | 6 |
| 4 | 1 1 2 4 | 8 | 8 |
| 5 | 1 1 1 2 5 | 10 | 10 |

A 1 is free in a product but adds to the sum. So 1s raise the sum without touching the product. The table suggests a guess: n − 2 ones, then 2 and n. The sum is (n − 2) + 2 + n = 2n, and the product is 2 · n = 2n. That is the whole proof, 1 line. For n = 1 a single number works on its own.

**Worked example 1** does this with a program. A brute force tries every sorted array of n values from 1 to 10, for n = 1 to 5. It prints how many answers there are and the smallest one. For n = 5 there are 3: 1 1 1 2 5, 1 1 1 3 3 and 1 1 2 2 2. Many answers are normal for a construction, and that is why the judge accepts any of them. Then the program builds the guess for every n up to 1000 and runs the checker on each. It prints "all ok" only if every one passes. The last line shows the checker rejecting 1 2 3 4, whose sum is 10 and product 24. A checker that never says no is useless, so test that it can.

3 habits come from this:

- **Write the table.** Answers in a column show patterns that stay hidden in your head.
- **Look for what is free.** Here it was the 1s. Elsewhere it is a 0 in a sum, a repeated value that cancels in a xor, or a swap that keeps the sum.
- **Trust the guess only after a check.** The table had 5 rows. The loop checks 1000.

If the brute force is too slow even for n = 6, shrink the values instead: values up to 10 were enough here, because a large value makes the product run away from the sum.
