**Write `join_matches(cards, matches, apart)`**: join matching cards into groups, one group for each patient, and refuse the joins that cannot be right.

An eye-camp charity joined every match: card 1 with card 2, card 2 with card 3, and so on. Weak matches pulled whole families into one "patient".

- `cards`: dicts with `id` and `born` (a year, or `None`);
- `matches`: lists `[id, id, score]`;
- `apart`: lists `[id, id]`, two cards that are surely **two different people**.

At first every card is a group of its own. Take the matches with the **highest score first**, equal scores in list order. For each match:

1. Both cards are in the same group already: do nothing.
2. Otherwise look at the group the join **would** make, with all cards of both groups. The match is **refused** if this group would hold
   - two different years in `born` (`None` contradicts nothing), or
   - both cards of a pair in `apart`.
3. Otherwise the two groups become one.

A refused match is not tried again.

**Return a dict**:

- `groups`: a list with the ids of every group, single cards too, in any order;
- `refused`: the refused matches as `[id, id]`, written as in `matches`, in the order you refused them.
