At dinner time, the students of Narmada Hostel stand in one queue at the mess counter. There are `n` students, numbered `1` to `n`. Student `h` stands first, and for every student `i`, `next[i]` is the student standing right behind student `i`, or `0` if student `i` is last. Student `i` will ask for `v[i]` rotis.

On Sundays the mess has a friendly rule. The queue is split into pairs from the front: the 1st and 2nd student, the 3rd and 4th, and so on. In **every pair, the two students swap places**, so the one who stood behind is served first. If the number of students is odd, the last student has no partner and **stays where he is**.

For example, if the queue asks for `2 6 4 1 3` rotis from the front, then after the swap the counter hears `6 2 1 4 3`.

You get several queues. **For each one, print the roti counts from the front after the swap.**

Write a function `swapPairs(nxt, n, head)` (in Python and C: `swap_pairs`) that swaps every pair **by changing the links**, not by swapping the roti counts, and returns the student who now stands first. The array `nxt` has one spare slot, `nxt[n + 1]`, which you may use as a **dummy** node in front of the head. You may build real nodes with pointers or references instead, or use the arrays `v` and `nxt` as the input gives them, where `0` plays the role of `nullptr` / `null`.

> **Note:** Swapping two neighbours changes three arrows, not two: the arrow into the pair, the arrow between the two, and the arrow out of the pair.
