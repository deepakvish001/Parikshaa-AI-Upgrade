Your ward software runs on servers inside eleven hospitals. In Karur the head nurse, Sister Philomena, says that the bed screen refreshes every 60 seconds, although the technician wrote 15 in the settings file. Nobody can tell which value the program really uses, or where it got it.

A setting can be given in three places:

- `defaults`: the values inside your program. Every setting that exists has one here.
- `file`: the settings file on that hospital's server.
- `env`: the environment of the running program, set by whoever starts it.

**Write `settle(defaults, file, env)`.** For each setting in `defaults` find the value in use: **`env` wins over `file`, and `file` wins over `defaults`.**

- A value of `null` (`None` in Python) in `file` or `env` means "not set here": look in the next place.
- `0`, `false` and an empty text `""` are real values. Somebody chose them.
- A name in `file` or `env` that is not in `defaults` is no setting of ours. Leave it out.

Return a dict from each setting's name to `{"value": …, "from": …}`, where `from` is `"env"`, `"file"` or `"default"`.
