## Problem

**Let a fan step between four fixed speeds, and refuse what is not a step.**

```text
Input           Output
7               yes
new hall        yes
next hall       MEDIUM
next hall       yes
speed hall      LOW
previous hall   yes
speed hall
off hall
```

Two calls of `next` take the fan from OFF over LOW to MEDIUM. One `previous` brings it to LOW, and `off` stops it. Every call changed something, so each says yes.

## Understand The Problem

- An enum is a type with a short, closed list of values. A fan is always at exactly one of them.
- `next` and `previous` depend on the present speed, so the fan must remember it.
- The two ends are different: at HIGH there is nothing faster, and at LOW only `off` may stop the fan.

> **Note:** The present value together with the moves it allows is called the object's state.

## Coming Up With The Solution

### Example 1: a fan in a hostel room

A new fan is at OFF. `previous` is refused. Three calls of `next` reach HIGH, and the fourth is refused. `off` goes straight to OFF, without passing MEDIUM and LOW.

**Why this example?** It touches both ends and shows that `off` is not a step but a jump.

### Brute force

Keep a text such as "low" and compare it everywhere. It works until somebody writes "Low" or "fast". Then the fan has a speed that no method knows, and nobody is told.

### Optimal

Each `Fan` object has one private field of type `Speed`. Every method first checks whether the move is allowed, returns false if not, and only then changes the field. Outside code can ask for the speed but cannot set it, so no fan can ever stand at a wrong one.

```text
   Fan  ----------------------->  «enum» Speed
   - speed                1       OFF
   + speed()                      LOW
   + next()                       MEDIUM
   + previous()                   HIGH
   + off()
```

## Writing The Solution

Make one `Fan`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) for a call and the extra space is O(1).

Common mistake: Keeping the speed in a static or class field. With one fan nothing looks wrong. With two, turning the hall's fan turns the study's as well.

**Name the few values a thing can have, and let only the object itself move between them.**
