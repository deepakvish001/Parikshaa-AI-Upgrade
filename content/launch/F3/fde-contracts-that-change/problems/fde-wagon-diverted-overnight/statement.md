Every morning a fertiliser depot decides from the railway's status feed which wagons its workers unload. One night the feed used a word that nobody at the depot had seen before. The program stopped, 180 wagons had no plan, and sixty workers sat waiting. The railway says that more new words may come.

**Write `plan(events, lanes)`.**

- `events` is the night's list in time order, the oldest first. Each event has `wagon` and `status`. A wagon can appear many times; only its **last** event decides where it goes.
- `lanes` is a dict from each status the depot knows to a lane, such as `{"ARRIVED": "unload", "MOVING": "wait"}`. Its keys are in capital letters.

A status is compared after you remove the spaces at both ends and turn it into capital letters: `" arrived"` is the known `ARRIVED`, not a new word.

If a wagon's last status is not in `lanes`, its lane is `"ask"`: a person will phone the railway. Do not guess, and do not go back to the wagon's earlier status.

Return a dict:

- `lanes`: from every wagon in `events` to its lane;
- `new`: one entry for every unknown status in the whole night, also when the wagon has moved on since. The order is the order in which the words first appeared. An entry has `status` (cleaned as above), `wagons` (how many **different** wagons had it) and `first` (the first wagon that had it).
