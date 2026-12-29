A hospital in Hosur started your software at six in the evening and all looked well. At two in the night the first blood report was due, and the program stopped: nobody had filled in the address of the laboratory's machine. Mr. Murugesan from their IT room drove in, filled it in, started again, and at three it stopped at the **next** empty setting.

He asks for one thing: when the program starts, it must tell him about **everything** that is missing, at once.

**Write `missing_settings(needed, settings)`.** `needed` is a list of dicts:

- `name`: a setting that must be filled in;
- `when` (not always there): the name of a switch. This setting is needed **only if** `settings` holds exactly `true` for that switch.

`settings` is a dict from names to values. A setting is missing when

- its name is not in `settings`, or
- its value is `null` (`None` in Python), or
- its value is a text that is empty or holds only spaces.

`0` and `false` are filled in. Return the list of the missing names, in the order of `needed`.
