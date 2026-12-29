A staffing agency sends ward assistants to hospitals. The coordinators change shifts on their phones, often in a basement without signal. Each phone sends its messages when it finds a signal, so they reach us **in any order, and some twice**. Last week a night shift that had been cancelled was on the board again at eight in the evening, and an assistant travelled two hours for nothing.

Every change of a shift gives it a new, higher `version`. A message is one of these two:

- `{"shift": "SH-1", "version": 3, "start": "20:00", "worker": "W7"}`: how the whole shift looks in this version (`worker` is `null` while nobody has taken it);
- `{"shift": "SH-1", "version": 4, "cancelled": true}`: in this version the shift is cancelled.

**Write `shift_board(messages)`**, where `messages` is the list in the order of arrival. A message counts only if its version is **higher than every version of that shift that came before it**. All others are ignored. A cancelled shift is not on the board, but a still higher version can put it back.

Return a dict with two keys:

- `board`: a dict from each shift that is on the board at the end to `{"start": ..., "worker": ...}`;
- `ignored`: how many messages were ignored.
