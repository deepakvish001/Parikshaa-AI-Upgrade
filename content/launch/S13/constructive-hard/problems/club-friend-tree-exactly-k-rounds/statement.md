Members of a new chess club in Indore will play only with friends. The friendships form a **tree**: with `n` members there are `n - 1` friend pairs, and from any member you can reach any other through friends.

A **round** is a set of friend pairs that play at the same time, so no member is in two pairs of the set. The empty set, where nobody plays, is a round too. Two rounds are different if some pair plays in only one of them.

For example, three members with the friend pairs 1-2 and 2-3 have 3 rounds: nobody plays, 1-2 plays, or 2-3 plays.

You get `t` numbers `K`. **For each one, build a friend tree with at most 110 members that has exactly `K` different rounds.**

Write the function `friendTrees(ks)` (in Python: `friend_trees`; in C: `friend_tree`, for one `K`) that returns the trees.
