At a hospital in Nagercoil, Ms. Devika types the settings of your program into the environment file by hand. Last week she wrote `night_mode` as `false`, and the screens went dark at noon: everything in an environment is **text**, and the text `false` is not empty, so your program took it for a yes. She also wrote `1_500` once and `15 sec` once, and nobody told her.

**Write `read_env(rules, env)`.** `env` is a dict from names to texts. `rules` is a list of dicts, one for each setting, with `name` and `type`. First take away the spaces at both ends of the text. Then:

- `whole`: digits `0` to `9` only, with one `-` in front if it is negative. The value is that number, and it must lie from `min` to `max`, both allowed. Trouble `not_whole` when it is not written so, trouble `out_of_range` when the number does not fit.
- `yesno`: `true`, `yes`, `on`, `1` give `true`, and `false`, `no`, `off`, `0` give `false`. Capital letters do not matter. Anything else is trouble `not_yesno`.
- `choice`: one of the texts in `among`, written exactly so, capitals too. Anything else is trouble `not_allowed`.
- `list`: parts split at commas, without the spaces around each part, and without empty parts. This is never a trouble.

A setting whose name is not in `env` is left out: another check looks after that. Names in `env` without a rule are left out too.

Return `{"values": …, "troubles": …}`: a dict from names to good values, and a list of `{"name": …, "what": …}` in the order of `rules`.
