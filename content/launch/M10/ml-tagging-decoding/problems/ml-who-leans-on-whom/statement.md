Find the highest scoring dependency tree of a line: every word `1` to `n` gets one **head** (another word, or the root `0`, which stands to the left of the line), and the word **leans on** its head.

A choice of heads is allowed when

- exactly **one** word leans on the root;
- following heads from any word ends at the root, so there is no loop;
- no two links cross. Draw each link as an arc above the line from place `a` to place `b`, `a < b`, the root's link included. Two arcs `(a, b)` and `(c, d)` cross when `a < c < b < d`.

`score` has shape `(n+1, n+1)` and holds whole numbers: `score[h, m]` says how well word `m` leans on head `h`. Column 0 and the diagonal mean nothing: ignore them, whatever they hold. The total of a tree is

$$\sum_{m=1}^{n} \text{score}_{\text{head}(m),\, m}$$

**Write `best_tree(score)`.** Return the largest total of an allowed tree and the list of the heads of words `1` to `n`. If several trees share the largest total, any one of them is accepted. Do not change `score`.

`n` can be 500, so three nested Python loops over spans and cuts are too slow. The program around your function reads the cases and prints the results.
