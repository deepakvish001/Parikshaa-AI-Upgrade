Write the class `Counter`, which calls patients with the **highest danger first**, and among equals the one who **arrived earlier**.

- `void arrive(String name, int danger)`: the patient starts waiting.
- `String serve()`: the next patient stops waiting; return the name, or `null` if nobody waits.
- `String undo()`: take back the **latest call not yet taken back**. That patient waits again **with the old place**, as if they arrived at their first arrival time. Return the name, or `null` if there is no call to take back.

The program prints `none` for `null`.
