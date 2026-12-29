Rohan worked on the team of a textile mill. At noon on Monday he moved to a team that acts **against** the mill. At five past twelve he went on typing in his morning chat, and the helper answered with the mill's settlement offer. It had two reasons to: his login still carried the old team, and the morning's answers were still in the chat, which goes to the model again with each question.

**Write `context(chat, now, members, files, found)`.** It decides what the model gets for Rohan's next question. Return `{"history": [...], "files": [...]}`.

- `members` is the staff office's list. A row `{"person", "group", "from", "to"}` says that this person is in this group from the moment `from` on, and **no longer** at the moment `to`. `to` is `null` (`None`) when no end is known. One person can have several rows for the same group: people leave and come back. An end can lie in the future.
- `files` maps a file's ID to its `readers`, names of people and of groups (group names begin with `@`). A person may open a file when their name is there, or a group that they are in **at the moment `now`**. A file that is not in `files` was withdrawn: nobody may open it.
- `found` are the IDs that the search brings for the new question, best first. `"files"` is this list without those that the person may not open now, in the same order.
- `chat` has `person`, `login_groups` (their groups when they logged in) and `turns`, oldest first. A turn has `n`, its number, and `sources`, the files its answer was written from (perhaps none).

Each answer was written with all earlier turns in view, so it may repeat what they said. Therefore `"history"` holds the numbers of the turns from the first one on, and it **ends before the first turn** with a source that the person may not open now. That turn and everything after it stay out, whatever their own sources are.

All times are texts like `2026-03-02T12:05`, so the earlier time is also the smaller text.
