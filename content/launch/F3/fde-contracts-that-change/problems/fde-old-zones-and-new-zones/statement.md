Turn a wagon record of version 1 or version 2 into one common form.

A container depot shows coming wagons on one yard screen. Half of the railway's zones send version 1, the others version 2, and this will go on for a year. The screen's programmer wants one form.

**Write `to_ours(record)`.**

**Which version?** `version` is a text such as `"2"`, `"2.1"` or `"1.4"`. Only the number before the point counts; a number after it only adds fields, which you can ignore. A record without `version` is version 1.

| Ours | Version 1 | Version 2 |
|---|---|---|
| `wagon` | `wagon` | `no` inside `wagon` |
| `status` | `state`: `A`, `M` or `H` | `status`: `ARRIVED`, `MOVING` or `HELD` |
| `km_left` | `km_left`, whole km | `left_m`, metres |
| `eta` | `eta`, a text `HH:MM` | `eta_min`, minutes since midnight |
| `sealed` | `seal`: `OK` or `CUT` | `seals`, a list of `{"no": ..., "intact": true or false}` |

**Return a dict in our form**, or `None` if the version is neither 1 nor 2:

- `status` is always the full word;
- `km_left` is in whole km, and a km that has begun counts: 42001 metres are 43 km;
- `eta` is in minutes since midnight: `"14:05"` is 845;
- `sealed` is `true` when all seals are intact, `false` when at least one is not.

Distance, arrival time and seals can be `null` or missing in both versions. Then ours is `None`. For an empty list of seals `sealed` is also `None`: nobody has looked.
