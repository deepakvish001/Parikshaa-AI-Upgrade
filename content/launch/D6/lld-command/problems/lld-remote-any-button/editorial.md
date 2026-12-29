## Problem

**Let every button of a remote hold an action as an object.**

```text
Input          Output
6              ok
on a 1 hall    ok
off a 2 hall   ok
press a 1      ok
press a 2      no
press a 3      hall-on hall-off
diary
```

Buttons 1 and 2 turn the same lamp on and off. Button 3 holds nothing, so the answer is `no`.

## Understand The Problem

- `Command` promises one thing: `run()` does the action.
- `TurnOn` keeps its lamp from the constructor, so `run()` needs no arguments.
- `Remote` knows buttons. It knows neither lamps nor volume.

> **Note:** This is the Command pattern: a call, wrapped in an object, that can be kept now and made later.

## Coming Up With The Solution

### Example 1: a school's bell panel

A panel has 2 buttons. Button 1 gets "ring the bell", button 2 gets "turn off the hall lamp". Nothing happens yet. Pressing 1, 1, 2 rings twice and turns the lamp off once. Now button 1 gets "turn off the hall lamp" too, and the panel's code has not changed.

**Why this example?** It shows the two moments, keeping and running, and that they are apart.

### Brute force

Store a word such as "on" for each button and choose with an `if` in `press`. Every new kind of action opens `Remote` again, and the program's `Louder` cannot be stored at all.

### Optimal

Each action is a class with `run()`. A map in each remote leads from the number to the command. `program` checks the number and stores, `press` looks up and runs. The one who presses and the one who acts never meet, so either can change alone.

```text
   Remote ------------------> «interface» Command
   program, press     0..1        run()
   (one for each button)      ^     ^       ^
                              |     |       |
                         TurnOn  TurnOff  Louder (the program's)
                              |     |
                              v     v
                         «interface» Lamp
                             on(), off()
```

## Writing The Solution

Make one `Remote`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) for a press and the extra space is O(b) for b buttons.

Common mistake: Calling the lamp in the constructor or in `program`. The action then happens when the button is set up, and pressing does nothing. Another slip is a map that belongs to the class, which all remotes share.

**Turn an action into an object, and anyone can keep it and run it later.**
