A theatre has `n` rooms and `m` two-way corridors. Every room can be reached from every other room.

On each of `q` evenings some artists are called, each waiting in their own room. The evening has a list of `k` **different** rooms. The stage manager is worried about a room **not on the list** being locked. Such a room is **critical** for the evening if, once it is locked, some two rooms on the list can no longer reach each other.

**For every evening, count the critical rooms.** Each evening is judged alone, and only one room is locked at a time.

Write the function `splitRooms` (in Python and C: `split_rooms`) that returns one count for each evening.
