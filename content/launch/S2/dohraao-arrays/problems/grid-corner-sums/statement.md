Gurpreet's family farms fields near Amritsar. Each field is split into a grid of `n` rows and `m` columns of **plots**, and each plot has a number: the kilograms of wheat it gave this year.

Every field has a **boundary stone** at each of its corners. The **corner plots**, the plots that touch a stone, are cut first, and their wheat goes to the village langar.

You get `t` fields. **For each field, print the total wheat of its corner plots.**

Each plot counts **once**. A field of 1 row has only two corner plots: its two ends. A field of 1 column also has two. A field of 1 × 1 has one plot, and it is the only corner plot. Any bigger field has four.

The totals can be bigger than `2^31 - 1`.

The starter code gives only the skeleton. You write the reading, the solving and the printing.
