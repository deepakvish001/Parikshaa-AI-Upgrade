Meena's phone keeps a diary of its settings (brightness, ring volume and so on). Each setting has a number. The phone adds changes as they happen, so **every new change has a later time than all changes before it**.

- `change(setting, time, value)`: from `time` on, the setting has this `value`. Return the value it had just before this change, or `-1` if it was never changed before.
- `valueAt(setting, time)`: return the value the setting had at `time`. A change made exactly at `time` counts. Return `-1` if the setting had no change at or before `time`.

The `time` asked in `valueAt` can be any moment, old or new. An old value is never thrown away.

**Write the class `SettingsLog`** with the constructor `SettingsLog()` and these two methods, each much faster than reading the whole diary. In Python and C the method `valueAt` is named `value_at` (C also: `log_new`).
