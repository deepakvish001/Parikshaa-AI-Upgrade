Pick exactly `take` test records so that each class has about the same share in the test pile as in the full list of `n` records.

A class $c$ with $n_c$ records should get

$$e_c = \frac{\text{take} \cdot n_c}{n}$$

places. The places are given in two rounds:

1. Every class gets the whole part of $e_c$.
2. The places still free go one each to the classes with the largest fraction part of $e_c$. On equal fraction parts the **smaller class number** goes first.

Inside a class, the records with the **smallest keys** go to the test pile. On equal keys the smaller row number goes first. Rows are numbered from 0.

**Write `fair_test_rows(labels, keys, take)`.** `labels` (the class of each record) and `keys` (a random number for each record) are 1-D integer arrays of length `n`. **Return two 1-D integer arrays:** the number of test records of each class, classes in rising order (0 is possible), and the row numbers of the test pile in rising order. Do not change the inputs.
