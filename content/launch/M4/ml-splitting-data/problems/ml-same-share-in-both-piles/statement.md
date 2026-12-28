A hostel in Kota has one record per student, and each record has a **class**: a whole number that says how the stay ended. A few classes are rare. If the test pile is drawn from all records at once, a rare class may be missing from it. So the warden wants each class to have the same share in the test pile as in the full list, as nearly as whole records allow.

There are `n` records and the test pile gets exactly `take` of them. A class $c$ with $n_c$ records should get

$$e_c = \frac{\text{take} \cdot n_c}{n}$$

places. This is often not a whole number, so the places are given in two rounds:

1. Every class gets the whole part of $e_c$.
2. The places still free go one each to the classes with the largest fraction part of $e_c$. On equal fraction parts the **smaller class number** goes first.

Inside a class, the records with the **smallest keys** go to the test pile. Each record has a random `key`. On equal keys the smaller row number goes first. Rows are numbered from 0.

**Write `fair_test_rows(labels, keys, take)`.** `labels` and `keys` are 1-D integer arrays of length `n`. Return two 1-D integer arrays: the number of test records of each class, classes in rising order (0 is possible), and the row numbers of the test pile in rising order. Do not change the inputs.

The program around your function reads the cases and prints the results.
