**Write the class `Museum`**, which opens rooms of its own and shows exhibits in them that belong to other people.

The interface `Exhibit` is given: `name()` and `value()`, its value today in rupees. The program around your class makes the exhibits, gives each its own name, and **may change a value at any time**.

`Museum()` starts without rooms:

- `openRoom(name, places)` opens an empty room for `places` exhibits. False if a room of that name is open.
- `show(exhibit, room, lastDay)` puts a loan into the room; it may stay until the end of day `lastDay`. False if the room is not open or is full, or if the exhibit is already in the museum.
- `move(exhibitName, room)` moves an exhibit to another room; its last day stays the same. False if the exhibit is not in the museum, the room is not open or is full, or the exhibit is in this room already. Then nothing changes.
- `value(room)` returns the sum of today's values in the room, `0` if it is not open.
- `endDay(day)` gives back every exhibit whose `lastDay` is `day` or earlier. It leaves the museum.
- `closeRoom(name)` closes the room for good and gives back all exhibits in it, whatever their last day. The list is empty if the room is not open.

Both lists hold the **same objects** that `show` got: rooms in order of opening, and in a room in order of coming into it. An exhibit given back may be shown again later. A name of a closed room may be used for a new room.

In Python the methods are `open_room`, `end_day` and `close_room`.
