Worked examples 1 to 3 are in sections 2 to 4. Here they stand side by side with **worked example 4**, which reads its input, so you can try your own lines.

| example | question | the tool | the trap it shows |
|---|---|---|---|
| 1: Lucknow boards | which words share stencils? | sorted key and count key in a map | the sum key gives "ad" and "bc" 1 group |
| 2: Chennai canteen | send 5 notes as 1 string | length prefix | a comma join comes back as 6 pieces |
| 3: Pune kirana SMS | read the stock changes | parse by hand, stop at 2147483648 | `stoi("12x")` is 12 without the `pos` check |
| 4: Bhopal board | reverse words, compress runs | read and write pointers | a count of 10 or more needs 2 digits |

**Worked example 4.** A bus stand in Bhopal has a scrolling board. Each input line is a command, 1 space, then the text: `rev <text>` reverses the word order in place, and `zip <text>` compresses runs in place. The text can hold spaces, even at the start and the end, so the program reads whole lines. It prints the result in brackets, so you can see that no space is left at either end, then the length before and after.

The 5 sample lines show the cases that matter:

- `rev   bus  stop   near mandi ` has 2 spaces before the text, extra spaces inside and 1 at the end. It becomes `[mandi near stop bus]`, 25 characters down to 19.
- `zip aaabccccccccccccd` has a run of 12: `a3bc12d`, 17 down to 7.
- `rev chai` is 1 word: nothing moves.
- `zip abc` has no run longer than 1: the text stays as it is. A compressed text is never longer than the input.
- `zip zzzzzzzzzz` is 1 run of 10: `z10`. The count has 2 digits, and both fit in the places the run used.

Try your own: a line with only spaces after `rev`, or a run of 100 characters.

> **Note:** The C++ program changes the `string` itself and calls `resize`. The Java program copies each line once into a `char[]`, because a Java `String` cannot change; the methods return the new length `w`.
