**Write the class `Thermostat`**, which keeps the temperature of one cold room of a dairy inside two limits and counts the bad readings.

`Thermostat(low, high)` starts with these limits, and `low` is never above `high`. Before the first reading its temperature is `low`.

- `read(degrees)` takes one reading of the sensor.
  - From `low` to `high`, both included, the reading is good. It becomes the temperature, and the method returns `true`.
  - Below `low` the temperature becomes `low`; above `high` it becomes `high`. The reading is bad: it is counted, and the method returns `false`.
- `setLimits(low, high)` changes the limits.
  - When `low` is above `high` it returns `false` and changes nothing.
  - Otherwise it returns `true`. **If the temperature is outside the new limits, it moves at once to the nearer one.** This is not a reading, so nothing is counted.
- `current()` returns the temperature. It is always inside the limits of that moment.
- `badReadings()` returns how many bad readings there were since the start. New limits do not change this number.

Once a reading is clamped, its first value is forgotten. Wider limits later do not bring it back.

The program keeps several rooms at once, each with a thermostat of its own.

In Python the methods are `set_limits` and `bad_readings`.
