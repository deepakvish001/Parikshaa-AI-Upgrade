The school guard writes a student's name each time that student comes late. The principal wants a notice with the `k` most late students.

A tie at the last place must not be unfair: **every student with as many late entries as the k-th one also goes on the notice.** If fewer than `k` different students came late, all of them go on it.

**Write the function `late_list(names, k)`.** It returns a list of `(name, count)` pairs, highest count first. Students with the same count stay in the order in which their **first** late entry was written.

The program around the function reads the input and prints your list.
