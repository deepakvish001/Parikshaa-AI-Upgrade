The night canteen writes one row for every purchase: the block, the student and the rupees paid. A student can appear many times. The same name in two blocks means **two different students**.

For each student of a block, the **share** is `100 * part / whole`, where `part` is the rupees of that student in that block and `whole` is the rupees of the whole block. If the whole block paid `0` rupees, every share in it is `0`.

**Write the function `block_share(df)`.** `df` has the columns `block` (text), `student` (text) and `rupees` (int). Return a DataFrame with the columns `block`, `student` and `share` (a float), **one row per student of a block**, sorted by `block` and then by `student`, both in alphabetical order.

The program around the function is written for you. It prints each row as `block student share` with the share in the format `"%.2f"`.
