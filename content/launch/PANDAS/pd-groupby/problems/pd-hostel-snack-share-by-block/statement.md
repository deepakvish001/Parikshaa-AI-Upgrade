**Write the function `block_share(df)`.** `df` has the columns `block` (text), `student` (text) and `rupees` (int), one row per purchase. Return a DataFrame with the columns `block`, `student` and `share` (a float), **one row per student of a block**, sorted by `block` and then by `student`, both in alphabetical order.

The **share** is `100 * part / whole`, where `part` is the rupees of that student in that block and `whole` the rupees of the whole block. If the whole block paid `0` rupees, every share in it is `0`.

A student can appear many times. The same name in two blocks means **two different students**.

The program around the function is written for you. It prints each row as `block student share` with the share in the format `"%.2f"`.
