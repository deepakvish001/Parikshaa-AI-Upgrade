A hospital counter calls patients by danger level: the **highest danger first**, and among equals the one who **arrived earlier**. Sometimes the clerk has called too fast and takes a call back.

**Write the class `Counter`** with three methods.
- `void arrive(String name, int danger)`: the patient starts waiting.
- `String serve()`: the next patient stops waiting; return the name, or `null` if nobody waits.
- `String undo()`: take back the **latest call that has not been taken back yet**. That patient waits again, **with the old place**: as if they had arrived at their first arrival time. Return the name, or `null` if there is no call to take back.

The program prints `none` for `null`.
