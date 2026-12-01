The hostel gate keeps a log. Each entry is a gate number g and a card number c: the student with card c passed gate g. The warden wants 3 numbers from the log.

**Print the number of distinct (gate, card) pairs, the position of the first entry whose pair appeared earlier (0 if there is none), and the largest number of entries that any 1 pair has.**

The input is n on the first line, then n lines with 2 numbers g and c each. 1 ≤ n ≤ 10^5, 1 ≤ g ≤ 10^6, 0 ≤ c ≤ 10^12. Entries are numbered from 1. Print the 3 numbers on 1 line, separated by spaces.

For the log (3, 40), (7, 12), (3, 40), (7, 21), (3, 40) the answer is 3 3 3: 3 distinct pairs, entry 3 repeats entry 1, and (3, 40) has 3 entries. For (1, 23), (12, 3), (2, 22) the answer is 3 0 1: these are 3 different pairs, even though 1 and 23 written together look like 12 and 3 written together.

Use the steps of this chapter. Turn each pair into 1 key that no other pair shares, and write down the largest key to check that it fits in 64 bits. Cards go up to 10^12, so they do not fit in an `int`, and a W of 10^12 is 1 too small, because a card can be 10^12 itself. Count the keys in an `unordered_map` with the `SafeHash` from this lesson and call `reserve` first. The tests include pairs that collide under `g + c`, under `g * 1000000 + c`, under text without a separator and under `g * 1000000000000 + c`. The starter reads the input and prints 0 0 0; fill in the loop.
