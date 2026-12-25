## Problem

**Which two classes make the log of the set come out right, and count the gear alive?**

```text
Input   Output
2       +L5
2 5     +C5
6       +M5
        ready 5
        wrap 5
        -M5
        -C5
        -L5
        after 5
        onSet 0
        onSet 0
```

`Shot(5)` builds light, camera and mic, then prints `ready 5`. Nobody gives it a name, so it dies at once: `wrap 5`, then mic, camera, light. Only then `after 5` runs.

## Understand The Problem

- A parameter taken by value is a new object, so it is built by the copy constructor.
- The count includes copies and stored gear.

> **Note:** the order of the initialiser list does not decide anything; the order of declaration does.

## Coming Up With The Solution

### Example 1: one copy

Keep a shot with id 8 and hand it to a function by value. First `+L8 +C8 +M8 ready 8`. The call copies the members one by one: `*L8 *C8 *M8`, and six gear are alive. When the call ends the copy prints `wrap 8` and packs `-M8 -C8 -L8`. Later the original does the same, and the count is back to zero.

**Why this example?** one object went through both kinds of birth and the same death.

### Brute force

Keep a list of all live gear: push on birth, remove on death, count its length. It is correct, but `remove` walks the whole list. With forty thousand stored pieces and thousands of temporaries that is billions of steps.

### Optimal

Only the number is needed, so one static `int` is enough: add one in the constructor and in the copy constructor, subtract one in the destructor. The language does the rest. Declare light, camera, mic in this order and they are built in it and destroyed backwards, after the body of the shot's destructor.

## Writing The Solution

Make one `Shot`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(s).

Common mistake: forgetting the copy constructor. The copy then appears silently, its destructor still subtracts, and the count goes wrong.

**Declaration order builds, reverse order destroys, and every birth must be counted, copies too.**
