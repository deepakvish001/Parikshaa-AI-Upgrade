Every hospital has two servers: a **trial** server, where a new version is tested, and a **live** server, which the wards use. In Tirunelveli lab reports came through on the trial server and not on the live one, and two people read both settings files for an hour. A week later it was worse: the trial server had the live text message account, and 212 real patients got a test message.

Mr. Lobo wants a comparison before each release.

**Write `compare(trial, live, may_differ, must_differ)`.** `trial` and `live` are dicts. A value can be a dict again, a *section*; everything else (number, text, `true`, `false`, `null`, a list) is a *setting*. A setting's path is its names joined with `.`, such as `lab.wait_seconds`.

`may_differ` and `must_differ` are lists of paths. An entry **covers** the setting with that path and all settings below it: `lab` covers `lab.host`, but it does not cover `label.size`.

Report, as `{"at": path, "what": …}`:

- `only_trial` or `only_live`: a setting that one side has and the other does not. **Always** reported, whatever the two lists say.
- `differs`: both have it with different values, and neither list covers it.
- `same`: both have it with the same value, although `must_differ` covers it.

Two values are the same only if they are of the same type too: `5` and `"5"` differ, and so do `1` and `true`. Lists are the same when they hold the same values in the same order.
