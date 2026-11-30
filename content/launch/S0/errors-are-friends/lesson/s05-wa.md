A Wrong Answer gives no error message at all. The program ran fine. It just printed the wrong thing. So the method is to **compare, line by line**:

1. Run your code on the sample input.
2. Put your output next to the expected output.
3. Go line by line, then character by character: words, spaces, commas, capital letters, the order of the lines, the number of lines.

| Line | Expected | Yours |
|---|---|---|
| 1 | `Name: Ishaan` | `City: Pune` |
| 2 | `City: Pune` | `Name: Ishaan` |

Here the content is right but the lines are swapped. If the sample passes and a hidden test fails, make your own input that is different from the sample: the smallest values, the largest values, a long word. Then compare again.
