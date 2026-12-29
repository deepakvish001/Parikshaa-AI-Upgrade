Find for each setting the value that the program really uses, and the place it comes from.

A nurse says that the bed screen refreshes too slowly, although the technician wrote a shorter time in the settings file. Nobody can tell which value is in use. There are three places:

- `defaults`: the values inside your program. Every setting that exists has one here.
- `file`: the settings file on that hospital's server.
- `env`: the environment of the running program, set by whoever starts it.

**Write `settle(defaults, file, env)`.** For each setting in `defaults`, **`env` wins over `file`, and `file` wins over `defaults`.**

- A value of `null` (`None` in Python) in `file` or `env` means "not set here": look in the next place.
- `0`, `false` and an empty text `""` are real values. Somebody chose them.
- Leave out a name in `file` or `env` that is not in `defaults`.

**Return a dict** from each setting's name to `{"value": …, "from": …}`, where `from` is `"env"`, `"file"` or `"default"`.
