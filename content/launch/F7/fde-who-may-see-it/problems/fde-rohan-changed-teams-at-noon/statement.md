**Write `context(chat, now, members, files, found)`: decide which old turns and which files the model may get for a person's next question.**

In a law firm Rohan moved at noon to a team that acts against his old client. In his morning chat the helper still told him that client's secret offer: his login carried the old team, and the old answers went to the model again.

- `members` is the staff office's list. A row `{"person", "group", "from", "to"}` puts a person in a group from the moment `from` on, and **no longer** at the moment `to`. `to` is `null` (`None`) when no end is known; it can lie in the future. One person can have several rows for the same group.
- `files` maps a file's ID to its `readers`, names of people and of groups (these begin with `@`). A file that is not in `files` was withdrawn.
- `found`: the IDs that the search brings for the new question, best first.
- `chat` has `person`, `login_groups` (their groups when they logged in) and `turns`, oldest first. A turn has `n`, its number, and `sources`, the files its answer was written from (perhaps none).

All times are texts like `2026-03-02T12:05`, so the earlier time is the smaller text.

A person may open a file when `readers` holds their name, or a group that they are in **at the moment `now`**. Nobody may open a withdrawn file.

**Return `{"history": [...], "files": [...]}`:**

- `"files"`: `found` without the files that the person may not open now, in the same order.
- `"history"`: the numbers of the turns from the first one on. It **ends before the first turn** with a source that the person may not open now. Everything after that turn stays out too, whatever its sources: a later answer may repeat an earlier one.
