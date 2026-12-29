For every cavern of a tree as the start, find the earliest minute by which all caverns can have supplies.

- There are `n` caverns. For `i = 2, ..., n`, one passage joins cavern `i` to cavern `p_i`, so they form a tree. Every cavern has its own crew.
- At minute `0`, the supplies arrive in the start cavern.
- A crew with supplies sends one sledge into every passage beside it, except the one its supplies came by.
- Loading a sledge for passage `i` takes `s_i` minutes. A crew loads **one sledge at a time**, in any order it likes.
- A loaded sledge leaves at once and rides for `t_i` minutes. The crew it reaches can start loading in the same minute.
- `s_i` and `t_i` are the same in both directions.

**Return the answer for every start.**

Write `finishTimes(n, up, load, ride)` (in Python and C: `finish_times`) that returns the `n` answers.
