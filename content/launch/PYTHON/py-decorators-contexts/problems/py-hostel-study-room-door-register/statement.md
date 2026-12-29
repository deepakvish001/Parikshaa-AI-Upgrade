Write a class for a `with` statement that logs entering and leaving a study room, even when the block fails.

**Write the class `RoomVisit`.** `RoomVisit(room, log)` gets the room's name and a list of strings.

- On entering, it appends `enter room` to `log` and gives the object itself to `as`. The object has an attribute `room`.
- On leaving, it appends `exit room clean` if the block ended normally, else `exit room X`, where `X` is the name of the exception's class.
- It never swallows an exception.

Here `room` in a log line means the room's name. The program opens rooms one inside another, studies in the innermost one and prints the log.
