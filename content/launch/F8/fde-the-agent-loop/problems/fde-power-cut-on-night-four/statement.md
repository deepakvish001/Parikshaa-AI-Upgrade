Plan a trip night by night and save it so that a power cut loses at most one night.

Each night costs a call of a paid model. Once the power went **while** the plan was being saved: the file held half a line, and nine nights had to be planned again.

**Write `plan_nights(agent, disk)`.**

- `agent.next_night(nights)` gets the list of nights planned so far. It returns the next night as a dict, or `None` when the trip is complete.
- `disk.read(name)` returns the text of a file, or `None` if there is no such file.
- `disk.write(name, text)` writes the whole file anew. If the power goes during it, the file holds only the first part of `text`, and what was in it before is gone.
- `disk.rename(old, new)` gives a file a new name and replaces a file that had this name. This happens completely or not at all.

Rules:

1. When the power goes, a `PowerCut` is raised; do not catch it. Later `plan_nights` is called anew and has only the disk. The disk is empty at the very beginning.
2. Save after **every** night, with exactly one `write`.
3. Never ask again for a saved night. Only the night being planned or written when the power went may be lost.

**Return the full list of nights.**
