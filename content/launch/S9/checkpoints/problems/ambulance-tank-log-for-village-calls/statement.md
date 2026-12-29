**Find how many times the driver fills the tank, how many calls are passed, and how many litres are left at the end.**

An ambulance starts the day with a **full tank** of `f` litres. The calls come one by one. For call `i`, the village is `d[i]` kilometres away. It uses 1 litre for each kilometre, both going and coming back.

For every call:

1. If even a full tank is not enough to go there and come back, the call is **passed** to another hospital. Nothing changes.
2. Otherwise, if the fuel in the tank is not enough for the whole trip, the tank is first **filled** to full. The pump is at the hospital gate and uses no fuel.
3. Then the trip is made.

The tank is never filled at any other time.

Write the function `tankLog(f, d)` (in Python and C: `tank_log`) that returns these three numbers.
