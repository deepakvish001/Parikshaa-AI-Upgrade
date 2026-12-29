## Problem

**Make a Fahrenheit probe usable through an interface that speaks Celsius.**

```text
Input       Output
5           100
probe 212   yes
read        100
watch 99
check
read
```

The probe shows 212 °F, which is 100 °C. The alarm asks through the same `read()` and finds 100 above 99.

## Understand The Problem

- `Thermometer` is what the rest of the program wants. `FahrenheitProbe` is what the shop has.
- `ProbeAdapter` stands between the two. It holds the probe and is a `Thermometer`.
- A temperature is true only at the moment of asking, so it is never stored.

> **Note:** This is the adapter pattern: change the shape of a call, not the thing behind it.

## Coming Up With The Solution

### Example 1: a milk tank with an old dial

The dial shows 50 °F. `read()` gives 18 * 5 / 9 = 10. The milk warms up and the dial shows 59 °F. The same adapter now gives 27 * 5 / 9 = 15. Nobody made a new object.

**Why this example?** The second reading shows that the adapter holds the device and not a number.

### Brute force

Teach the alarm about the probe: check the class and change the unit there. A display and a report would need the same formula again, and each new device opens all of them.

### Optimal

Put the formula in one place, inside `read()` of the adapter. `HeatAlarm` holds a `Thermometer` and compares. It works with the program's meter because it never knew about the probe. Multiply before you divide, or the rounding eats degrees.

```text
   HeatAlarm ---------> «interface» Thermometer
   tooHot()                    read()
                              ^      ^
                              |      |
                    ProbeAdapter    CelsiusMeter (the program's)
                       |  holds one
                       v
                    FahrenheitProbe
                    readFahrenheit()
```

## Writing The Solution

Make one `ProbeAdapter`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) for a question and the extra space is O(1).

Common mistake: Reading the probe in the constructor. It looks tidy, and the alarm then watches the temperature of the first minute for ever.

**An adapter remembers whom to ask, not what the answer was.**
