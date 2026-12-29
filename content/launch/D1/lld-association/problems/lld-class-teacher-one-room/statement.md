**Write the classes `Teacher` and `Room`**, so that a teacher has at most one room, a room has at most one class teacher, and both always agree.

- `Teacher(name)` has these methods:
  - `name()` returns the name.
  - `room()` returns the teacher's `Room` object, or null when there is none.
  - `take(room)` makes this teacher the class teacher of `room`. It returns true, or false when that is already so; then nothing changes.
  - `leave()` ends the link. It returns true, or false when the teacher has no room.
- `Room(name)` has the same from its side: `name()`, `teacher()`, `assign(teacher)` and `clear()`.

Rules for `take` and `assign`, which do the same thing from two sides:

- The room that the teacher had before is left **without a teacher**.
- The teacher who had the room before is left **without a room**. The two old partners are not put together.
- So a call can change up to four objects, and a question to any of them must give the new answer.

The program around your classes makes the objects. It may hold a teacher or a room for a long time and ask it later, so an object must always know its present partner.

Null is `None` in Python, `nullptr` in C++ and `null` in Java and JavaScript.
