Find all settings that a program needs and nobody has filled in, in one go.

At a hospital your software stopped at two in the night, because a setting was empty. It was filled in, and an hour later the program stopped at the **next** empty one. It should name **everything** that is missing when it starts.

**Write `missing_settings(needed, settings)`.** `needed` is a list of dicts:

- `name`: a setting that must be filled in.
- `when` (not always there): the name of a switch. The setting is then needed **only if** `settings` holds exactly `true` for that switch.

`settings` is a dict from names to values. A setting is missing when:

- its name is not in `settings`, or
- its value is `null` (`None` in Python), or
- its value is a text that is empty or holds only spaces.

`0` and `false` are filled in.

**Return the list of the missing names**, in the order of `needed`.
