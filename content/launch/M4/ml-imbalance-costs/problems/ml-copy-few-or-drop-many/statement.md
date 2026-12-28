A shop app in Surat keeps one row for each search. The row's label says how the search ended: nothing bought, bought, sent back, and so on. Some labels have very many rows and some have few. The team wants a level table and tries two ways. Let `small` be the number of rows of the rarest label and `big` the number of rows of the most common one.

**Way 1, drop.** Every row has a random number `key`. In each label keep the `small` rows with the smallest keys; for equal keys the row with the smaller index is kept first. The answer is the list of all kept row indices, in rising order.

**Way 2, copy.** All rows stay, and every label with fewer than `big` rows gets copies until it has `big`. Go through the labels in rising order. Each copy uses up the **next** number of `draw`, a list shared by all labels. A label with $m$ rows, written in rising order of their index and numbered from 0, copies for the number $d$ the row at place

$$\left\lfloor \frac{d \cdot m}{10000} \right\rfloor$$

(rounded down). Copies are taken from the label's own first rows only, never from other copies. The answer is the list of copied row indices in the order they are made.

**Write `level_rows(label, key, draw)`.** All three are 1-D whole-number arrays; `draw` has exactly as many numbers as copies are needed, perhaps none. Return the two answers as whole-number arrays. Row indices start at 0. Do not change the inputs.

The program around your function reads the cases and prints the results.
