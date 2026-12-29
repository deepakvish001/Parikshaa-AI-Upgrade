## Problem

**Start each plug-in after its needs, stop it before them, and keep a failure where it is.**

```text
Input                  Output
6                      ok
add screen 0 1 power   ok
add power 0 0          +power
start                  +screen
state screen           power screen
stop power             running
state power            -screen
                       -power
                       screen power
                       off
```

The screen asks for power, so power comes up first; when power stops, the screen goes before it.

## Understand The Problem

- `failed` means "I tried", `blocked` means "I was not allowed to try". An owner repairs only the failed one.
- A circle is nobody's failure: no start was called, so all in it are `blocked`.
- The order of starting is a fact that the host must remember, not work out again.

> **Note:** Plug-ins only name their needs. They never start or stop each other.

## Coming Up With The Solution

### Example 1: a small radio station

`show` needs `mic` and `net`; `net` fails once. The host starts `mic`, sees `net` fail and blocks `show`. At the next start `net` comes up, then `show`. Stopping `mic` stops `show` first, and `net` runs on.

**Why this example?** It has a failure, a second try and a stop that leaves somebody alone.

### Brute force

Go round over all plug-ins until nothing new starts. It is easy to believe, and circles end by themselves, but the order depends on the rounds, and it tells you late why something is missing.

### Optimal

`bringUp` has one duty: afterwards the plug-in runs or its state says why not. The set of tried names limits it to one try for each call, and the early `blocked` answers a circle. For stopping, the list of running ones is enough: needs always stand before their users, so one walk collects them, and reading backwards gives the order.

```text
       PluginHost                          «interface»
  add, startAll, stop      0..*              Plugin
  stopAll, state, running  ------->   name, needs, start, stop
     |            |                            ^
     | state      | order of starting          |
     v            v                          Part (the program's)
  screen running  power, screen         start fails a few times
  printer blocked
```

## Writing The Solution

Make one `PluginHost`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(p + n) for a start, p plug-ins with n needs in all and the extra space is O(p + n).

Common mistake: Stopping in the reverse order of adding. It looks right as long as needs are added first, which nobody promised.

**Remember the order in which things really started, and undo exactly that.**
