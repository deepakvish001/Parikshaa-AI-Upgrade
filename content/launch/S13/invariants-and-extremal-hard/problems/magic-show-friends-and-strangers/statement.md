**A graph of friendships may be flipped on any `k` members at a time; find the smallest number of friend pairs that can be left.** A club has `n` members, and any two are either **friends** or **strangers**.

In one trick you pick exactly `k` members. Every two of the picked members change: friends become strangers, and strangers become friends. Pairs with a member who is not picked stay as they were.

Any number of tricks, also none, each with any `k` members.

Write `fewestPairs(n, k, pairs)` (in Python and C: `fewest_pairs`) that returns this number for one club.
