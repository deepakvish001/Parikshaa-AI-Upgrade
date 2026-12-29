## Problem

**Give devices only the roles they play, and let the panel need only `Switchable`.**

```text
Input          Output
9              1
light hall     2
plug radio     on
attach hall    ok
attach radio   40
press 1        on
dim hall 40    2
read hall
press 2
alloff
```

The light and the plug get the buttons 1 and 2. Both are on at the end, so `allOff` turns 2 devices off.

## Understand The Problem

- A thermometer that can be switched is a wrong promise, even if its switch does nothing.
- The panel is a user of one role. The levels of a light and the degrees of a thermometer are not its business.
- The program's `Fan` has never heard of `Device`, and it fits, because it plays the role.

> **Note:** The user decides how wide an interface is: put together what one user calls together.

## Coming Up With The Solution

### Example 1: a room with a fan and a lamp

A fan gets button 1 and a light button 2. The light is dimmed to 25 by hand. A press on 2 finds it on and turns it off. Another press turns it on, and `read` gives 25 again. The fan was never called.

**Why this example?** The panel has no part in the 25. The light remembers it alone.

### Brute force

One `Device` class that can do all, and a panel that takes only its children. It works until somebody brings a device of their own. Then the panel has to be changed, or the device has to pretend.

### Optimal

Three interfaces. `Thermometer` takes one, `Plug` takes one, `DimLight` takes all. The panel keeps a list of `Switchable` and asks `isOn()` before it acts. So a device with two buttons is counted once, because at its second button it is already off.

```text
 «interface»    «interface»         «interface»
  Readable      Switchable <------- SwitchPanel
  read          turnOn, turnOff 0..* attach, press, allOff
   ^   ^        isOn
   |   |         ^   ^   ^          «interface»
   |   |         |   |   |           Dimmable
   |   |         |   |   |           setLevel
   |   |         |   |   |             ^
   |   |        Plug | Fan (program's) |
   |   +---------- DimLight -----------+
 Thermometer
```

## Writing The Solution

Make one `SwitchPanel`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) for a press, O(b) for all off and the extra space is O(b).

Common mistake: Keeping an on or off for each button in the panel. The first time somebody uses the wall switch, the panel and the device disagree.

**Ask for the smallest role that does your work, and let the state live with its owner.**
