Write the class `Ward`, which calls the waiting patient with the highest danger score while scores keep changing.

- `void arrive(int id, int score)`: patient `id` starts waiting; called only when `id` is not waiting.
- `void change(int id, int delta)`: add `delta` to the score of `id`.
- `void leave(int id)`: `id` goes home.
- `int call()`: the patient with the **highest score** stops waiting; return the id, or `-1` if nobody waits.

`change` and `leave` on a non-waiting id do nothing. Among equal scores, call the one who **arrived earlier**; a change does not alter arrival time. A patient called or gone may arrive again, as new. Scores may become negative or very large.
