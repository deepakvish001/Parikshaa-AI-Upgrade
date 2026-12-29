**Write `shift_board(messages)`**: build the board of shifts from change messages that arrive **in any order, and some twice**.

A staffing agency's coordinators change hospital shifts on phones, often without signal. A cancelled night shift came back on the board, and an assistant travelled for nothing.

`messages` is the list in the order of arrival. Every change of a shift has a new, higher `version`. A message is one of these two:

- `{"shift": "SH-1", "version": 3, "start": "20:00", "worker": "W7"}`: the whole shift in this version (`worker` is `null` while nobody has taken it);
- `{"shift": "SH-1", "version": 4, "cancelled": true}`: the shift is cancelled.

A message counts only if its version is **higher than every version of that shift that came before it**. All others are ignored. A cancelled shift is not on the board, but a still higher version can put it back.

**Return a dict**:

- `board`: a dict from each shift on the board at the end to `{"start": ..., "worker": ...}`;
- `ignored`: how many messages were ignored.
