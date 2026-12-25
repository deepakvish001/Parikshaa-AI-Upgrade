A chess club has `n` members. Any two members are either **friends** or **strangers**; the friend pairs are given.

A magician visits the club. In one trick he calls exactly `k` members to the stage and waves his wand. Then every two members on the stage change: friends become strangers, and strangers become friends. Pairs with a member who is not on the stage stay as they were.

He may do any number of tricks, also none, and he calls any `k` members each time.

**Find the smallest number of friend pairs that can be left at the end.**

Write the function `fewestPairs(n, k, pairs)` (in Python and C: `fewest_pairs`) that returns this number for one club.
