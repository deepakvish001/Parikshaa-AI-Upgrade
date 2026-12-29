The matching gives pairs of cards with a score: card 1 is card 2, card 2 is card 3. So all three are one patient. But on Monday the eye-camp charity found one "patient" with 214 cards: weak matches had pulled whole families together, one after the other.

**Write `join_matches(cards, matches, apart)`.**

- `cards`: dicts with `id` and `born` (a year, or `None`);
- `matches`: lists `[id, id, score]`;
- `apart`: lists `[id, id]`, two cards of which the front desk knows for sure that they are **two different people**.

At first every card is a group of its own. Take the matches with the **highest score first**; equal scores in the order of the list. For each match:

- both cards are in the same group already: nothing to do;
- otherwise look at the group that the join **would** make, with all cards of both groups. The match is **refused** if this group would hold two different years in `born` (`None` contradicts nothing), or if it would hold both cards of a pair in `apart`;
- otherwise the two groups become one.

A refused match is not tried again.

Return a dict: `groups`, a list with the ids of every group, single cards too (any order, the program sorts them); `refused`, the refused matches as `[id, id]`, written as in `matches`, in the order in which you refused them.
