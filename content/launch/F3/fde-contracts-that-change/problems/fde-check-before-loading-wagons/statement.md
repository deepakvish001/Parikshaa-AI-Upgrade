Check an API answer against a schema and list every trouble with its exact place.

A grain corporation loads the railway's wagon feed into its stock system. Three times the feed changed quietly, and wrong stock showed it a week later. It wants **all** the troubles in one message to the railway.

**Write `check(answer, schema)`.** A schema is a dict:

- `type` is one of `text`, `whole`, `yesno`, `list`, `object`. `whole` is a whole number (`12`); `true` and `false` are `yesno` and never `whole`.
- An `object` has `fields`: a dict from each name to its own schema.
- A `list` has `items`: the schema of every item.
- `"optional": true` on a field means that its name may be missing.
- `"nullable": true` means that the value may be `null`.

`optional` and `nullable` are two different promises: an optional field sent as `null` without `nullable` is a trouble. A field that the schema does not know is **no trouble**.

**Return a list of troubles**, each a dict with `at` and `what`. `what` is

- `missing`: a field without `optional` is not there;
- `null`: the value is `null` without `nullable`;
- `type`: the value has another type. Do not look inside it any more.

`at` is the place: names joined with `.`, and `[i]` for item `i` of a list, counted from 0, such as `wagons[2].load.kg`. The answer itself is at `""`.
