## Problem

**Let two kinds of remotes work with every device, also when they share one.**

```text
Input            Output
12               on
tv hall          11
fan room         on
basic old hall   2
smart new room   5
press old        1
up old           5
press new        on 11
up new
jump new 9
mute new
mute new
show hall
```

The same smart remote rules meet a fan here. The fan bends 9 to 5 and 0 to 1, and the remote reports what the fan says.

## Understand The Problem

- `Remote` turns buttons into the five methods of a device.
- `SmartRemote` adds rules that are true for every device.
- A device alone knows its range and what happens when it is switched off.

> **Note:** Remotes are one side of the bridge, devices the other. Each side grows without touching the other.

## Coming Up With The Solution

### Example 1: a common room with a TV and two remotes

The TV is on at 10. The smart remote mutes it, so it keeps 10 and sends 0. The basic remote goes up to 1. The smart remote goes down: it sends 10 first, then 9.

**Why this example?** The second remote changes the level in between, so a note inside the first would be wrong.

### Brute force

Write `BasicTvRemote`, `SmartTvRemote`, `BasicFanRemote` and `SmartFanRemote`. The mute rules then stand in two classes, and in a third one for the heater.

### Optimal

`Remote` holds a `Device` and asks it before each step. `SmartRemote` extends it and has one more field, the kept level. One helper gives it back, and `up`, `down`, `mute` and `connect` share it. The step itself stays in `Remote`.

```text
     Remote  ------ has a ------>    «interface» Device
  press, up, down                 isOn, power, level,
        ^                         setLevel, topLevel
        | extends                    ^     ^     ^
   SmartRemote                       |     |     |
  mute, jump, connect                Tv   Fan   Heater
  (keeps one level)                         (the program's)
```

## Writing The Solution

Make one `SmartRemote`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) for a button and the extra space is O(1).

Common mistake: Keeping the level or the state of the switch in the remote. With one remote it works; with two, one of them does not know what the other did.

**Let the thing that owns a fact be the only one that stores it.**
