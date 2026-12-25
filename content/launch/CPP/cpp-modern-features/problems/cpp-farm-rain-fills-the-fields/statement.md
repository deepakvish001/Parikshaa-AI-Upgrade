A farm has `n` fields. Each field is a `Field` with a `name`, the `water` it holds now and its `limit`. Every day the weather changes the water of **every** field by `rain`. A negative `rain` means a dry, hot day.

**Write the function `pair<int, long long> rainDay(vector<Field>& fields, int rain)`.** It adds `rain` to the water of each field and changes the fields themselves. Water above the `limit` spills away, so the field keeps exactly `limit`. Water never goes below `0`.

Return two values: the number of fields that are full (water equal to `limit`) after this day, and the total water that spilled on this day.

The struct `Field { string name; int water; int limit; };` and `main` are written for you. `main` unpacks your result into two names.
