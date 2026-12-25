A railway station wants one button for each train. Pressing a button announces that train's expected time: its timetable minute plus the delay shown on the station board **at the moment of pressing**.

**Write `make_announcers(trains, board)`.** `trains` is a list of `(name, minute)` pairs and `board` is a dict whose key `"delay"` holds the current delay. Return a list of functions, one per train in the same order. Each takes no arguments and returns the string `"<name> <minute + delay>"`.

Careful: the program changes `board["delay"]` later, and right after your function returns it overwrites every entry of the `trains` list with a cancelled train. A button must still announce the train it was made for. The program around your function is written for you.
