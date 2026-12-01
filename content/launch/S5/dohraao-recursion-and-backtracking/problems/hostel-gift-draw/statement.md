On the third floor of Ganga Hostel live `n` friends, numbered `1` to `n`. For Diwali they hold a gift draw: every friend gives **exactly one** gift, and every friend gets **exactly one** gift. Two rules make it fun:

- nobody gives a gift to **themselves**;
- nobody gives a gift to their own **roommate**.

Some friends share a room with another friend of the floor; the others live alone. Rooms are for two at most.

A **way** is written as `p_1 p_2 … p_n`, where `p_i` is the friend who gets the gift of friend `i`. Every friend appears exactly once in it.

**Print the number of ways, and then every way on its own line, in dictionary order.** Dictionary order compares `p_1` first; if equal, `p_2`; and so on. If there is no way at all, print just `0`.

For example, with 4 friends where friends 1 and 2 are roommates, friend 1 must give to 3 or 4, and so must friend 2. So 3 and 4 get their gifts from 1 and 2, and 1 and 2 get theirs from 3 and 4. That makes 4 ways: `3 4 1 2`, `3 4 2 1`, `4 3 1 2` and `4 3 2 1`.

Write a recursive function `giveFrom(i)` (in Python and C: `give_from`) that chooses who gets the gift of friend `i`, trying the friends in increasing order and skipping the ones that break a rule or already have a gift, then calls itself for friend `i + 1`. When all `n` friends have chosen, it records the way.
