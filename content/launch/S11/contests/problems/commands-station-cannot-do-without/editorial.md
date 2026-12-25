## Problem

**Find the commands whose deletion makes some reachable switch pattern impossible.**

```text
Input     Output
4         1
3 5 6 8   4
```

Commands 1, 2 and 3 satisfy 3 XOR 5 XOR 6 = 0, so any of them can be rebuilt from the other two. Command 4 is alone on its switch.

## Understand The Problem

- A command can be deleted when it is the XOR of some other commands.
- Zero commands and duplicates are never needed.
- At most 60 commands can be needed, because the switches are 60.

> **Note:** In XOR language, a command is replaceable when it belongs to some group of commands with total XOR zero.

## Coming Up With The Solution

### Example 1: four commands with one repeat of a pair

Take 1, 2, 3, 4. The basis takes 1 and 2. Command 3 equals 1 XOR 2, so it marks 1 and 2 as replaceable. Command 4 joins the basis and is never marked, so only command 4 is needed.

**Why this example?** Commands 1 and 2 entered the basis first but are still not needed.

### Brute force

Delete each command and rebuild the basis of the rest. That costs about 40000 times 40000 reductions.

### Optimal

Take the commands in order into an XOR basis. With each basis vector keep a 60-bit mask of the basis commands that make it. When a command reduces to zero, the XOR of the collected masks is exactly the set of basis commands that build it, so those and the command itself form a zero group. Mark them. A command outside the basis is never needed. A basis command is needed exactly when it is never marked.

## Writing The Solution

Read the input, call `neededCommands`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:commands-station-cannot-do-wit-run]]

The time complexity is O(n · 60) and the extra space is O(60).

Common mistake: calling every basis command needed, or keeping only the pivot command in the mask.

**Track how a basis vector was made, and dependencies tell you what can be replaced.**
