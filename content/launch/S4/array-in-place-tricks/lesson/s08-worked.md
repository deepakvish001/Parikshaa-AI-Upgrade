Worked examples 1 to 3 are in earlier sections. The 4th reads its tests from the input. A clinic's printer printed n + 1 tokens, each numbered 1 to n, so some number repeats. The first line gives the number of tests. Each test gives n, then the n + 1 tokens.

The program finds the repeated number in 3 ways and checks that they agree:

- **Floyd:** it only reads.
- **Sign marking:** value v marks index v. It stops at the first value whose index is already marked, then restores the array with `abs`.
- **Cyclic sort:** value v belongs at index v. It works on a copy, and stops when a value finds its seat taken by a copy of itself.

| test | tokens | repeated | Floyd steps |
|---|---|---|---|
| 1 | 2 6 4 1 3 5 4 | 4 | 6 |
| 2 | 3 1 3 3 | 3 | 2 |
| 3 | 1 1 | 1 | 2 |
| 4 | 7 2 8 5 1 6 3 4 6 | 6 | 12 |

Test 2 has 3 copies of 3, and 2 is missing, yet all 3 methods agree. Test 3 is the smallest case, n = 1. "array unchanged: yes" shows the sign method put the input back.

Use Floyd when you may not write, marking for 1 short pass, and cyclic sort when you also need the missing numbers.

> **Note:** Floyd needs every value to be a valid index and no value to be 0. Check both before you use it.
