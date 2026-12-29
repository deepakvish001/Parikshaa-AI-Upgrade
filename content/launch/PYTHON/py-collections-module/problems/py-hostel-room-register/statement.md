Group student names by room number, and look rooms up later.

**Write two functions.**
- `build_register(records)`: `records` is a list of `(room, name)` pairs. **Return a mapping** from room to the list of names in that room, in the order they arrived.
- `people_in(register, room)`: return the list of names in `room`, or an empty list for a room that nobody is in.

**Asking about a room must not add it to the register.** At the end the program prints how many rooms the register holds.
