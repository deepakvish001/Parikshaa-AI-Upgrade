Write a context manager that swallows one kind of error, including its subclasses, and counts them.

The errors form a family: `LooseWire` and `LowBattery` are both kinds of `SensorGlitch`. `PatientAlarm` is not.

**Write the class `Mute`, used as `with Mute(kind) as m:`.**

- If the block raises an error of class `kind`, or of a class that inherits from it, the error is swallowed: the program goes on after the `with` block.
- Any other error passes through unchanged.
- `m.muted` is the number of errors this object has swallowed so far. One object is used for many blocks, so the number keeps growing.
- `with` must hand the object itself to `as`.

The program keeps one `Mute` object for each of the four kinds. Each check picks one of them and runs its readings in order inside a `with` block. The first reading that is not `ok` raises its error, so the rest of that block is skipped.
