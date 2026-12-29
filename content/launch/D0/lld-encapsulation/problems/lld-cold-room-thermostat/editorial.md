## Problem

**Keep a temperature inside limits that may move, and count only the readings that were outside.**

```text
Input           Output
7               2
room milk 2 8   yes
now milk        no
read milk 5     8
read milk 11    no
now milk        2
read milk -1
bad milk
```

5 is kept as it is. 11 becomes 8 and -1 becomes 2, and both are counted, so the count is 2.

## Understand The Problem

- The temperature must be inside the limits after every call, not only after a reading.
- A bad reading is counted once, when it comes. Moving the limits is not a reading.
- Every room has its own count.

> **Note:** A small hidden method can hold the clamping for both callers.

## Coming Up With The Solution

### Example 1: a curd room

The limits are 1 and 6, so the room starts at 1. A reading of 7 is stored as 6 and the count is 1. The limits become 2 and 4: the 6 moves to 4 and the count stays 1. The limits go back to 1 and 6: the temperature is still 4.

**Why this example?** It shows that the stored value itself moves, and that only a reading is counted.

### Brute force

Store what the sensor says and clamp it inside `current()`. With fixed limits nobody sees a difference. Once the limits change, an old 7 comes to life again, although it was refused long ago.

### Optimal

Hide the limits, the temperature and the count. One private helper puts a value inside the limits. `read` calls it with the new reading, and the reading was good exactly when it came out unchanged. `setLimits` checks that the pair makes sense, stores it, and calls the same helper with the temperature it already has. So the rule is written once, and `current()` just returns a number that is right already.

```text
  the program          Thermostat
  many rooms  ----->   - low, high     (hidden)
                       - temperature   (hidden)
                       - bad           (hidden)
                       -------------------------------
                       read, setLimits
                       current, badReadings
                       always: low <= temperature <= high
```

## Writing The Solution

Make one `Thermostat`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) for a call and the extra space is O(1) for a room.

Common mistake: Treating `setLimits` as a plain setter for two fields. The temperature then stays outside the new limits until the next reading happens to come.

**When a rule joins several fields, every method that changes one of them must restore the rule.**
