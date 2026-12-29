Put every wagon into a lane by its last status, and report the status words that nobody knows.

A fertiliser depot plans each morning from the railway's status feed which wagons its workers unload. One night the feed used a new word, the program stopped, and there was no plan. More new words may come.

**Write `plan(events, lanes)`.**

- `events` is the night's list, the oldest first. Each event has `wagon` and `status`. A wagon can appear many times; only its **last** event decides its lane.
- `lanes` is a dict from each known status, in capital letters, to a lane, such as `{"ARRIVED": "unload", "MOVING": "wait"}`.

Rules:

1. Before you compare a status, remove the spaces at both ends and turn it into capital letters: `" arrived"` is the known `ARRIVED`.
2. If a wagon's last status is not in `lanes`, its lane is `"ask"`. Do not go back to its earlier status.

**Return a dict:**

- `lanes`: from every wagon in `events` to its lane;
- `new`: one entry for every unknown status of the whole night, also when the wagon has moved on since, in the order in which the words first appeared. An entry has `status` (cleaned as above), `wagons` (how many **different** wagons had it) and `first` (the first wagon that had it).
