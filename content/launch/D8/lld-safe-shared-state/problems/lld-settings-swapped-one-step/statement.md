**Write the classes `Settings` and `SettingsBox`**, so that threads can read a whole set of settings at any moment while others replace it.

`Settings` never changes after it is made:

- `Settings(long version, Map<String, Integer> values)`
- `long version()`
- `int get(String key)`: the value, or `-1` when the key is not there.
- `Map<String, Integer> asMap()`: all the keys and values. Whatever the caller does with this map, the `Settings` stay as they are. It may be a map that refuses changes.

`SettingsBox` holds the settings of now:

- `SettingsBox(Map<String, Integer> first)`: starts with version `1`.
- `Settings current()`: the settings of now. It **never waits**, also not while an update is running.
- `Settings update(Edit edit)`: gives `edit.next(now)` the settings of now and gets a map with **all** the new values. It puts them in place as one new `Settings` with the version one higher, and returns that object.

The interface `Edit` is given. The program keeps the maps it gives you and changes them later; nobody may notice.

What must hold with many threads: every update builds on the settings that it replaces. When `8` threads each add 1 to a value, it grows by 8 and so does the version. An edit may be asked more than once for this; only its last answer counts. A reader sees the old settings or the new ones, never a mix.
