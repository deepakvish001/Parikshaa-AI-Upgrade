## Problem

**Start a film evening with one call, and end it by taking back only your own changes, in the opposite order.**

```text
Input          Output
5              red lights 10
hall red       red projector on
start sholay   red sound on
start lagaan   red play sholay
stop           started
stop           refused
               red player stop
               red sound off
               red projector off
               red lights 100
               stopped
               refused
```

Four steps start the evening. The second start is refused. The stop runs the steps backwards, and the second stop finds no evening.

## Understand The Problem

- The player needs the sound and the projector, so it stops first.
- A machine that was on before belongs to somebody else and is left alone.
- An evening is running or not by the calls of `start` and `stop`, not by the look of a machine.

> **Note:** The facade hides four objects and one rule: what comes up last goes down first.

## Coming Up With The Solution

### Example 1: an attic with the projector on already

The lights stand at 60 and the projector is on. The start dims to 10, switches on only the sound and plays. The stop ends the player, switches off the sound and sets the lights to 60. The projector is still on.

**Why this example?** One machine is ours and one is not, so a stop that treats them alike is seen at once.

### Brute force

Switch everything off and set the lights to 100. It is short, and right for a hall that was dark and quiet. It takes the projector from people who used it before.

### Optimal

Keep three things: whether an evening runs, the old level, and the list of machines that this start switched on. The stop walks that list from the back and asks each machine whether it is still on. The caller needs to know none of this, and each hall has its own `HomeTheatre` with its own memory.

```text
  program ---- start(film), stop() ----> HomeTheatre
                                         running, old level,
                                         machines switched on
                              +--------------+--------------+
                              |        |            |       |
                              v        v            v       v
                           Lights  projector      sound   Player
                           level     «Machine»  «Machine» play
                           dim       isOn, on, off        stop

  start: lights, projector, sound, player  -->
  stop:  <-- lights, projector, sound, player
```

## Writing The Solution

Make one `HomeTheatre`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) for a call and the extra space is O(1).

Common mistake: Reading the state of the evening from the projector. When someone uses it by hand, a start is refused, or a second one overwrites the old light level with 10.

**Undo what you did, not what you found.**
