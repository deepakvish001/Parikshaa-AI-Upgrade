Show stories from `k` lists in turn, and allow a list to be muted.

There are `k` sections, numbered `1` to `k`, each with its own list of story ids, newest first. The sections take turns: `1, 2, ..., k`, then `1` again. A section with no story left is passed over.

**Write the class `HomeFeed`,** built from the `k` lists, with:

- `next()` returns the next story in turn order, or `-1` if no story is left.
- `mute(s)` hides section `s` from now on and returns how many unshown stories it had. Muting an already muted section returns `0`. Muting does not change whose turn comes next, except that the muted section is passed over.

The turn starts at section `1`. After a story of section `i`, the search for the next one starts at the section after `i`. The program prints the answer of each operation. In C, write `feed_new`, `feed_next` and `feed_mute`.
