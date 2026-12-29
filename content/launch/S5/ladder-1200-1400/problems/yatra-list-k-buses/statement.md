A linked list holds the token numbers of `n` yatris. **Cut it into `k` consecutive parts, one per bus, and print the yatris in each bus.**

- bus 1 gets the first part, bus 2 the next, and so on;
- the sizes of any two buses differ by **at most 1**;
- the **first** buses get the extra yatris, so a bigger part never comes after a smaller one;
- with more buses than yatris, some buses at the end stay **empty**.

For example, 7 yatris in 3 buses: 7 = 3 · 2 + 1, so the sizes are 3, 2, 2.

Write a function `splitIntoBuses(head, k)` (in Python and C: `split_into_buses`) that cuts the list and returns the `k` heads of the parts. Work on the list itself: walk it and cut the links.
