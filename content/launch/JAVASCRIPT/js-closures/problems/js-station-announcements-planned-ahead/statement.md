A railway station plans all its train announcements in the morning. Each train is an object `{ id, start, repeats, gap, platform }`. It is announced `repeats` times: at minute `start`, then every `gap` minutes.

**Write `planAnnouncements(trains, schedule, say)`.** `schedule(minute, fn)` stores `fn`, and the program calls it later, at that minute. For every announcement, schedule one function that calls `say(id, platform, call, repeats, serial)`:

- `call` is `1` for the first announcement of this train, `2` for the next, and so on;
- `serial` numbers all announcements of the station from `1`, in the order of planning: train by train in the list, and for one train call by call;
- `platform` is the platform of the train **at the moment of speaking**. The program may change `train.platform` after you have planned.

Schedule in the order of `serial`. Announcements of the same minute are then spoken in that order.
