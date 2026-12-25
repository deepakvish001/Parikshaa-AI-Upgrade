The hostel mess lets students vote for the Sunday dinner. There are `n` students and `d` dishes, both numbered from `1`. At the start nobody has voted.

Then `q` messages arrive one by one. Message `i` says that student `who[i]` now wants `dish[i]`:

- A student has at most **one** vote. A new dish replaces her old one: first the old vote is removed, then the new vote is added.
- `dish[i] = 0` means she takes her vote back.
- A message that asks for what she already has changes nothing.

The dish **in the lead** has the most votes. If several dishes have that many, the lead goes to the one that has **had this number of votes for the longest time**, counted from the last moment its number changed.

**After every message, find the dish in the lead.** If no dish has any vote, the answer is `0`.

Write the function `voteLeaders(n, d, who, dish)` (in Python and C: `vote_leaders`) that returns the `q` answers.
