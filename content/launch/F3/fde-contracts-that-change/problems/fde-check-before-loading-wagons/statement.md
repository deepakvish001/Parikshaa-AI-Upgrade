A state grain corporation loads the railway's wagon feed into its stock system every hour. Three times this year the feed changed quietly, and each time the corporation learned it a week later from wrong stock. Mr. Lepcha, who runs the system, wants every answer checked first, and he wants **all** the troubles in one message, with the exact place, so that he can send it to the railway.

**Write `check(answer, schema)`.** A schema is a dict:

- `type` is one of `text`, `whole`, `yesno`, `list`, `object`.
- An `object` has `fields`: a dict from each name to its own schema.
- A `list` has `items`: the schema of every item.
- `"optional": true` on a field means that its name may be missing.
- `"nullable": true` means that the value may be `null`.

`whole` is a whole number (`12`); `true` and `false` are `yesno` and never `whole`. A field without `optional` must be there, and a value without `nullable` must not be `null`. These are two different promises: an optional field may be left out, but if it is sent as `null` without `nullable`, that is a trouble.

Return a list of troubles, each a dict with `at` and `what`:

- `missing`: a field that must be there is not there;
- `null`: the value is `null` and may not be;
- `type`: the value has another type. Do not look inside it any more.

`at` is the place: names joined with `.`, and `[i]` for item `i` of a list, counted from 0, such as `wagons[2].load.kg`. The answer itself is at `""`.

A field that the schema does not know is **no trouble**: the railway may add things.
