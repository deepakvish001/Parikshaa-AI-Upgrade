A tour operator in a hill town runs its planner on one computer in the office, and the power goes every afternoon. A long trip is planned night by night, and each night costs a call of a paid model. Once the power went **while** the plan was being saved. The file held half a line, and nine nights had to be planned again.

**Write `plan_nights(agent, disk)`** and return the full list of nights.

- `agent.next_night(nights)` gets the list of nights planned so far and returns the next night as a dict, or `None` when the trip is complete.
- `disk.read(name)` returns the text of a file, or `None` if there is no such file.
- `disk.write(name, text)` writes the whole file anew. If the power goes during it, the file holds only the first part of `text`; what was in it before is gone.
- `disk.rename(old, new)` gives a file a new name; a file that had this name is replaced. This happens completely or not at all.

When the power goes, your function is simply left in the middle (a `PowerCut` is raised; do not catch it). Later the office starts the program again, and `plan_nights` is called anew. It has only the disk; the disk is empty at the very beginning.

Save after **every** night, with exactly one `write`. A night that was saved must never be asked for again. Only the night that was being planned or written when the power went may be lost.
