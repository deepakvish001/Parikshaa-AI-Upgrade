A container depot shows coming wagons on one yard screen. Half of the railway's zones send records of version 1, the others already send version 2, and this will go on for a year. The screen's programmer does not want to know about versions at all: she wants one form.

**Write `to_ours(record)`.** It gets one record and returns a dict with `wagon`, `status`, `km_left`, `eta` and `sealed`, or `None`.

**Which version?** `version` is a text such as `"2"`, `"2.1"` or `"1.4"`. Only the number before the point counts: a number after it only adds fields, which you can ignore. A record without `version` is version 1. If the number is neither 1 nor 2, return `None`: do not guess what the fields mean.

| Ours | Version 1 | Version 2 |
|---|---|---|
| `wagon` | `wagon` | `no` inside `wagon` |
| `status` | `state`: `A`, `M` or `H` | `status`: `ARRIVED`, `MOVING` or `HELD` |
| `km_left` | `km_left`, whole km | `left_m`, metres |
| `eta` | `eta`, a text `HH:MM` | `eta_min`, minutes since midnight |
| `sealed` | `seal`: `OK` or `CUT` | `seals`, a list of `{"no": ..., "intact": true or false}` |

In our form:

- `status` is always the full word;
- `km_left` is in whole km, and a km that has begun counts as a whole one: 42001 metres are 43 km;
- `eta` is in minutes since midnight: `"14:05"` is 845;
- `sealed` is `true` when all seals are intact, `false` when at least one is not.

In both versions distance, arrival time and seals can be `null` or missing, when the zone does not know them. Then ours is `None`. An empty list of seals also means that nobody has looked: `sealed` is `None`, not `true`.
