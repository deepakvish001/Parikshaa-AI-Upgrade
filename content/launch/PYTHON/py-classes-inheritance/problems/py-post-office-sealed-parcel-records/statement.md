A post office keeps a record for every parcel that reaches the counter. Once written, a record must never change.

**Write `Parcel` as a data class**, made as `Parcel(day, weight, code, note)`.

- Records are compared by `day` first, then `weight`, then `code`: `<`, sorting and `min` must work.
- Two records with the same `day`, `weight` and `code` are **equal**, whatever their notes say. The note plays no part in any comparison.
- Setting a field of a made record must raise an error.
- Records must work inside a `set`.

The program around the class is written for you. It also uses `dataclasses.replace` to make a changed copy.
