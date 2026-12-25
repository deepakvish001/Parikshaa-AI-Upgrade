A cave has `n` caverns. For `i = 2, ..., n`, one passage joins cavern `i` to cavern `p_i`, so the caverns form a tree. Every cavern has its own crew.

At minute `0`, supplies for the whole cave arrive in one cavern, the **start**. A crew that has supplies sends one sledge into every passage beside it, except the one its supplies came by. Loading a sledge for passage `i` takes `s_i` minutes, and a crew loads **one sledge at a time**, in any order it likes. A loaded sledge leaves at once and rides for `t_i` minutes. When it arrives, the crew there can start loading in the same minute. The values `s_i` and `t_i` are the same in both directions.

**For every cavern as the start, find the earliest minute by which all the caverns can have supplies.**

Write the function `finishTimes(n, up, load, ride)` (in Python and C: `finish_times`) that returns the `n` answers.
