An emergency ward keeps a danger score for every waiting patient. The score changes while the patient waits.

**Write the class `Ward`** with four methods.
- `void arrive(int id, int score)`: patient `id` starts waiting. The program calls it only when `id` is not waiting.
- `void change(int id, int delta)`: add `delta` to the score of `id`.
- `void leave(int id)`: `id` goes home.
- `int call()`: the patient with the **highest score** stops waiting; return the id, or `-1` if nobody waits.

`change` and `leave` for an id that is not waiting do nothing. Among equal scores, call the one who **arrived earlier**; a change does not alter the arrival time. A patient who was called or left may arrive again, as a new arrival. Scores may become negative or very large.
