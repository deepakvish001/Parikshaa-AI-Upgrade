Turn the texts of an environment file into real values, and name every setting that is written wrongly.

A hospital's staff type your program's settings by hand. Everything in an environment is **text**: they wrote `night_mode` as `false`, and your program took the text, which is not empty, for a yes.

**Write `read_env(rules, env)`.** `env` is a dict from names to texts. `rules` is a list of dicts, one for each setting, with `name` and `type`. First take away the spaces at both ends of the text. Then:

- `whole`: digits `0` to `9` only, with one `-` in front if negative. The number must lie from `min` to `max`, both allowed. Trouble `not_whole` when it is not written so, `out_of_range` when it does not fit.
- `yesno`: `true`, `yes`, `on`, `1` give `true`, and `false`, `no`, `off`, `0` give `false`, in any capitals. Anything else is trouble `not_yesno`.
- `choice`: one of the texts in `among`, written exactly so, capitals too. Anything else is trouble `not_allowed`.
- `list`: parts split at commas, without the spaces around each part and without empty parts. Never a trouble.

Leave out a setting whose name is not in `env`, and a name in `env` without a rule.

**Return `{"values": …, "troubles": …}`**: a dict from names to good values, and a list of `{"name": …, "what": …}` in the order of `rules`.
