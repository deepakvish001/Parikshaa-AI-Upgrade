Before coding, find the **largest value every variable and every result can reach**. Use the constraints and simple arithmetic:

| Constraints | Biggest result | Type |
|---|---|---|
| a, b ≤ 10^9, answer a + b | 2·10^9 | `int` is just enough; `long long` is safer |
| a, b ≤ 10^5, answer a × b | 10^10 | 64-bit |
| n ≤ 10^5 values, each ≤ 10^9, answer their sum | 10^14 | 64-bit |
| a ≤ 10^6, answer a × a × a | 10^18 | 64-bit (just) |

**Example 1** multiplies two sides of a field, each up to 10^5: the area can be 10^10. **Example 2** adds three salaries, each up to 10^9: the total can be 3·10^9. Both inputs fit in `int`; both answers do not.

> **Note:** If you are unsure, use 64-bit. It costs almost nothing, and an overflow costs the whole problem.
