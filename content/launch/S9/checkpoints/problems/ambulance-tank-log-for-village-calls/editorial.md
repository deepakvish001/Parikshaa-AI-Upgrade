## Problem

**Count the fills, the passed calls and the fuel left after all calls.**

```text
Input      Output
4 20       1 1 10
6 3 15 5
```

The trips of 6 km and 3 km use 18 of the 20 litres. The 15 km call cannot be done even with a full tank. The 5 km call needs 10 litres with only 2 left, so there is one fill.

## Understand The Problem

- `f` is the tank size and also the fuel at the start.
- `d[i]` is a one way distance, so the trip uses `2 * d[i]` litres.
- A passed call changes nothing in the tank.

> **Note:** The order of the two checks matters. A call that is too far must not cause a fill.

## Coming Up With The Solution

### Example 1: a low tank and a far call

Take a tank of 8 and calls of 3, 7 and 2 km. The first trip uses 6 and leaves 2. The second needs 14, more than 8, so it is passed and the tank stays at 2. The third needs 4, so he fills to 8 and ends with 4.

**Why this example?** The far call comes while the tank is low, which is exactly where a wrong order of checks shows itself.

### Brute force

Keeping the fuel after every call in a list also works in linear time, but the list is not needed.

### Optimal

Keep three numbers. For each call compute `need`, twice the distance. If `need > f`, count a passed call. Else if `need` is more than the fuel left, set the fuel to `f` and count a fill. Then subtract `need`. Twice `10^9` is close to the 32 bit limit, so 64 bits is the safe choice.

## Writing The Solution

Read the input, call `tankLog`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:ambulance-tank-log-for-village-run]]

The time complexity is O(n) and the extra space is O(1).

Common mistake: filling when the fuel is exactly enough, or before checking that the call can be done at all.

**In a simulation, follow the rules in the written order and test the equal cases by hand.**
