The hostel warden has last term's list, `old`, and a sheet of changes, `changes`. Both are dictionaries from a student's name to a room number.

**Write two functions.**

`merge_lists(old, changes)` returns a **new** dictionary, the list for this term. Do not change `old` or `changes`.
- Start with `old`, in its order.
- A name in `changes` takes the new room. A name that was in `old` keeps its place; a new name goes to the end, in the order of `changes`.
- Room `0` in `changes` means the student has left: the name is not in the result. If the name was never in `old`, nothing happens.

`by_room(current)` returns a dictionary from a room number to the list of names in it. Rooms are in the order in which each room is first met while reading `current`, and names in a room are in the order of `current`.

The program around the functions is written for you. It prints both results.
