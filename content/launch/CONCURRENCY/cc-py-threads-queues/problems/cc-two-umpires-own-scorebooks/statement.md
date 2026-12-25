At a cricket ground, umpires sit on numbered seats and all write in "the scorebook". But each umpire must see only the balls that **they** wrote. Every umpire is a thread.

**Write the class `Scorebook`**, using `threading.local`:

- `add(runs)` writes one ball for the calling thread.
- `undo()` removes that thread's last ball, if it has one.
- `clear()` removes all of that thread's balls.
- `line()` returns `"<balls> <total>"` for that thread.

There are two scorebooks, for two matches, and they share nothing. An umpire can leave, and a new one takes the same seat; the thread's name is the same, but the newcomer starts with empty books. The program around the class runs the threads.
