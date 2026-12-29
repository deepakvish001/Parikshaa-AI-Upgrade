## Problem

**Call each wanted service once, as early as its need allows, and return what has come by the deadline with a reason for each gap.**

```text
Input
2
{"fields":["kitchen.dishes","trip.delay","offers.best"],"needs":{"kitchen":"trip.station"},"deadline":300,"services":{"trip":{"ms":120,"data":{"station":"Nagpur","delay":12}},"kitchen":{"ms":180,"data":{"dishes":"thali"}},"offers":{"ms":90,"data":{"best":20}}}}
{"fields":["kitchen.dishes","trip.delay","offers.best"],"needs":{"kitchen":"trip.station"},"deadline":300,"services":{"trip":{"ms":130,"data":{"station":"Itarsi","delay":0}},"kitchen":{"ms":180,"data":{"dishes":"poha"}},"offers":{"ms":90,"data":null}}}

Output
calls kitchen(dishes<-Nagpur) offers(best) trip(delay,station)
300 whole
kitchen.dishes thali
trip.delay 12
offers.best 20
calls kitchen(dishes<-Itarsi) offers(best) trip(delay,station)
300 partial
kitchen.dishes null late
trip.delay 0
offers.best null failed
```

The trip answers at 120 with the station, the kitchen needs 180 more and is ready at 300, just in time. The offers run beside them and cost no extra time.

## Understand The Problem

- Independent services overlap, so their times do not add up. Only along a chain do they.
- A field can be wanted by a service and not by the screen. It is fetched and stays off the screen.
- `late`, `failed` and `skipped` tell the app what to do: ask again soon, show a fault, or look at the giver.

> **Note:** The screen goes out as soon as nothing is left to wait for, even long before the deadline.

## Coming Up With The Solution

### Example 1: a failure that saves time

The deadline is 500. The trip fails at 40, the kitchen needs the station, and the offers answer at 90. The kitchen is skipped, and the screen is ready at 90 with one offer and two marked gaps.

**Why this example?** Waiting until 500 would bring nothing more: no call is on its way.

### Brute force

Run a clock of milliseconds and look at all services at each step. A deadline of 5000 means 5000 steps for three small sums.

### Optimal

First collect the names for each service, and follow the needs, so that one call brings everything. Then work out each service once and keep the result: ask for its giver's result, start at that moment, add `ms`, compare with the deadline. The moment of the screen is the largest of these ends, and `deadline` stands for a late one.

## Writing The Solution

Read the input, call `screen`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(fields) per screen and the extra space is O(fields).

Common mistake: Giving each service the full deadline from its own start. A chain of three then takes three deadlines, while the passenger looks at an empty screen.

**One clock for the whole screen, one call for each service, and a reason in every gap.**
