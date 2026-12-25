An ambulance starts the day at the hospital with a **full tank** of `f` litres. The calls come one by one. For call `i`, the village is `d[i]` kilometres away. The ambulance uses 1 litre for each kilometre, both going and coming back.

For every call the driver does this:

1. If even a full tank is not enough to go there and come back, the call is **passed** to another hospital. Nothing changes.
2. Otherwise, if the fuel in the tank is not enough for the whole trip, he first **fills** the tank to full. The pump is at the hospital gate and uses no fuel.
3. Then he makes the trip.

He never fills the tank at any other time.

**Find how many times he fills the tank, how many calls are passed, and how many litres are left at the end.**

Write the function `tankLog(f, d)` (in Python and C: `tank_log`) that returns these three numbers.
