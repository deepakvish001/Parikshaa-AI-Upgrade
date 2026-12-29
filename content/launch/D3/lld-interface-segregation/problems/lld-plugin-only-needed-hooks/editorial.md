## Problem

**Let every plug-in listen only to the events that it cares about.**

```text
Input           Output
7               added
greeter asha    added
counter tally   asha hello
start           ok
save notes      ok
save letter     ok
stop            tally saved 2
stop            ok
                no
```

`asha` writes at the start. `tally` counts 2 saves silently and writes the count at the stop. The second stop finds a host that is not running.

## Understand The Problem

- `Plugin` asks only for a name, because that is all the host needs from everyone.
- A hook is a role. A plug-in may play one, two or all three.
- What starts first stops last, so later plug-ins can still use the earlier ones.

> **Note:** Asking for a role is not the same as asking for a class. A new class with an old role works at once.

## Coming Up With The Solution

### Example 1: an editor with a door and a mirror

A `Door` named `d` and a `Mirror` named `m` are added. The start writes `d opened`. Saving `poem` writes `m copied poem`. The stop writes `d closed`, and `m` hears nothing of it.

**Why this example?** Neither of them has a single empty method.

### Brute force

One base class with three empty hooks. The host is short, but a plug-in from outside must be a child of that class. A fourth hook then changes the class that everybody depends on.

### Optimal

Give each hook its interface. In `add` the host puts the plug-in into one list for each role that it plays. An event then walks one list, and no question about roles is asked again. For a running host, the new plug-in's start hook is called at once.

```text
 PluginHost                 «interface» Plugin: name()
 add, start, save, stop       all four plug-ins have it
   |
   |-- starts 0..* --> «interface» StartHook: onStart()
   |                      ^ Greeter, Door
   |-- saves  0..* --> «interface» SaveHook:  onSave(file)
   |                      ^ SaveCounter, Mirror
   +-- stops  0..* --> «interface» StopHook:  onStop()
                          ^ SaveCounter, Door
```

## Writing The Solution

Make one `PluginHost`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(h) for an event, h listeners of that hook and the extra space is O(p).

Common mistake: Joining the role checks with `else if`. `SaveCounter` plays two roles, so it would land in the save list and never hear the stop.

**Let people listen to what they need, not to everything you can say.**
