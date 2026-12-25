The reading room of a library has a 24 hour clock. Staff type times carelessly: `25` hours, `-10` minutes, `600` minutes. A `Clock` object must always show a real time, from `00:00` to `23:59`.

**Write the class `Clock`** with:

- `Clock(long long hours, long long minutes)`: the time that is `hours` hours and `minutes` minutes after midnight. Negative values go back in time.
- `Clock later(long long minutes) const`: a **new** clock that many minutes after this one. This clock does not change.
- `int minutesUntil(const Clock& other) const`: how many minutes pass, going forward, from this time until `other` shows next. It is from `0` to `1439`.
- `string text() const`: the time as `HH:MM`, always two digits each.

The program around the class is written for you. It uses the clocks as `const` objects.
