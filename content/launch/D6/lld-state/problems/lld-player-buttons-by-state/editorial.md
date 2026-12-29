## Problem

**Make three buttons do what the present state says.**

```text
Input          Output
11             stopped 2
player bus 3   playing 2
skip bus       playing 3
press bus      paused 3
skip bus       held 3
press bus      held 3
hold bus       paused 3
skip bus       playing 3
hold bus       stopped 1
press bus      playing 1
skip bus
press bus
```

The same button plays, pauses and plays on. The hold makes the skip harmless, and a second hold brings the pause back.

## Understand The Problem

- `Player` keeps the data all states share: the tracks, the present track and the state.
- A state gets the player with each call, so it needs no player of its own.
- `HeldState` contains another state object and returns that very object.

> **Note:** One state may hold another; that is how a machine can be interrupted and go on.

## Coming Up With The Solution

### Example 1: a player in a city bus

The player is paused on track 3 and is held. `HeldState` keeps the paused object. A skip reaches `HeldState`, which does nothing. A second hold calls `setState` with the kept object, and the next press plays track 3.

**Why this example?** Nobody had to write down that it was paused. The object itself was the memory.

### Brute force

Put an `if` for every state name into each of the three button methods, and a flag for hold beside them. The rules of one state are then spread over three places, and the program's advertisement fits into none of them.

### Optimal

Write one class for each state with all three buttons in it. `Player` passes the button and itself on. New behaviour means a new class: the advertisement works, and can be held, without a change in your code.

```text
  Player ------------------> PlayerState <----------+
  press, skip, hold      1   name, press            |
  track, setTrack            skip, hold             |
  state, setState              ^                    |
                               |                    |
    +----------+----------+----+------+---------+   |
    |          |          |           |         |   |
 Stopped    Playing    Paused       Held      AdState
                                  (before) ---------+
                                      (AdState: the program's)
```

## Writing The Solution

Make one `Player`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) for a button and the extra space is O(1) for each state on hold.

Common mistake: Remembering only the name during hold. A new object built from the name has lost its count, and a name from outside cannot be built at all.

**Keep the state object itself, and coming back is one assignment.**
