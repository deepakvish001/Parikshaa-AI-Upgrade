Write `pair<int, long long> rainDay(vector<Field>& fields, int rain)`: add `rain` to the water of **every** field, changing the fields themselves. A negative `rain` means a dry, hot day.

Each `Field` has a `name`, the `water` it holds now and its `limit`.

- Water above the `limit` spills away, so the field keeps exactly `limit`.
- Water never goes below `0`.

Return two values: the number of fields that are full (water equal to `limit`) after this day, and the total water that spilled on this day.

The struct `Field { string name; int water; int limit; };` and `main` are written. `main` unpacks your result into two names.
