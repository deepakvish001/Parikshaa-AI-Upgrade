Mahesh ji is taking a group of `n` yatris from Indore to Ujjain for the Mahakal darshan. His list of yatris is a **chain of slips**: each slip has a yatri's token number and a pin to the next slip. Only the first slip, the **head**, is in his hand.

He has `k` buses. He wants to cut the chain into `k` **consecutive** parts, one part per bus, in order: bus 1 gets the first part, bus 2 the next part, and so on. The parts must be as equal as possible:

- the sizes of any two buses differ by **at most 1**;
- a bigger part never comes after a smaller one: the **first** buses get the extra yatris.

If there are more buses than yatris, some buses at the end stay **empty**.

**Print the yatris in each bus.**

For example, 7 yatris in 3 buses: 7 = 3 · 2 + 1, so the sizes are 3, 2, 2.

Write a function `splitIntoBuses(head, k)` (in Python and C: `split_into_buses`) that cuts the chain and returns the `k` heads of the parts. Work on the chain itself: walk it and cut the links.
