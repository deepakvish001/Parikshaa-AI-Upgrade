List the `k` students who came late most often. **Every student with as many late entries as the k-th one also goes on the list.** If fewer than `k` different students came late, all of them go on it.

**Write the function `late_list(names, k)`.** `names` has one entry for each late arrival. **It returns a list** of `(name, count)` pairs, highest count first. Students with the same count stay in the order in which their **first** late entry was written.

The program around the function reads the input and prints your list.
