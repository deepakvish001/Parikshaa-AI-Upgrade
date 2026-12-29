**Write the classes `ProbeAdapter` and `HeatAlarm`**, so that an old Fahrenheit probe can be used wherever a Celsius thermometer is expected.

Two things are given:

- the interface `Thermometer` with one method, `read()`: the temperature now, in whole degrees Celsius;
- the old class `FahrenheitProbe`. Its method `readFahrenheit()` gives the temperature now in whole degrees Fahrenheit. You may not change this class.

Write:

- `ProbeAdapter(probe)` is a `Thermometer`. `read()` returns the probe's temperature in Celsius: `(f - 32) * 5 / 9`, rounded down. `f` is never below 32.
- `HeatAlarm(thermometer, limit)` takes any `Thermometer`. `tooHot()` returns true when the thermometer reads **more than** `limit` degrees Celsius, otherwise false.

Rules:

- The temperature changes all the time. Every call of `read()` asks the probe **exactly once**, and every call of `tooHot()` asks its thermometer exactly once. Creating an object asks nothing.
- The program around your classes also has a thermometer of its own, `CelsiusMeter`, and gives it to your `HeatAlarm`. So the alarm must not ask which class it got.

In Python the methods are `read_fahrenheit` and `too_hot`.
