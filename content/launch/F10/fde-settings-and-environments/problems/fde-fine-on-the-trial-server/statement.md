List every suspicious difference, and every suspicious match, between the settings of two servers.

Every hospital has a **trial** server for testing and a **live** server for the wards. Once the lab reports failed only on the live one. Once the trial server held the live text message account, and real patients got test messages.

**Write `compare(trial, live, may_differ, must_differ)`.** `trial` and `live` are dicts. A value can be a dict again, a *section*; everything else (number, text, `true`, `false`, `null`, a list) is a *setting*. A setting's path is its names joined with `.`, such as `lab.wait_seconds`.

`may_differ` and `must_differ` are lists of paths. An entry **covers** the setting with that path and all settings below it: `lab` covers `lab.host`, but not `label.size`.

**Return a list** of `{"at": path, "what": …}`, where `what` is:

- `only_trial` or `only_live`: only one side has the setting. **Always** reported, whatever the two lists say.
- `differs`: both have it with different values, and neither list covers it.
- `same`: both have it with the same value, although `must_differ` covers it.

Two values are the same only if their type is the same too: `5` and `"5"` differ, and so do `1` and `true`. Lists are the same when they hold the same values in the same order.
