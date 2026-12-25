A hospital's casualty ward calls waiting patients by need, not by who came first. A patient with a **higher severity** is called first. Among equal severity, the one who **arrived earlier** is called first.

**Write the class `Ward`** with these functions:

- `bool arrive(int id, int severity)`: the patient starts waiting. If this `id` is already waiting, change nothing and return `false`.
- `int call()`: remove the patient whose turn it is and return the `id`, or `-1` if nobody waits.
- `bool change(int id, int severity)`: give a waiting patient a new severity. The patient **keeps the old arrival time**. Return `false` if `id` is not waiting.
- `bool leave(int id)`: the patient goes home. Return `false` if `id` is not waiting.
- `int last()`: return the `id` of the patient who would be called last, without removing anyone, or `-1` if nobody waits.

An `id` that was called or left may arrive again, and then it has a new arrival time. The program around the class is written for you.
