## Problem

**Put one method in front of the gates, the lights and the bell.**

```text
Input            Output
3                north gates open
school north 3   north light 1
hand north 2     north light 3
start north      north bell 3
                 north lit 2
```

The gates are closed and get opened. Room 2 is lit already, so rooms 1 and 3 are switched on. The bell rings, and 2 is returned.

## Understand The Problem

- The three systems exist already and do their own work well.
- What is missing is one place that knows the order and the checks.
- People also use the systems directly, so their state can change at any time.

> **Note:** This is a facade: a simple front for several systems, which stay usable on their own.

## Coming Up With The Solution

### Example 1: a small school with two rooms

The guard opens the gates by hand. The first start finds them open, lights rooms 1 and 2 and returns 2. Somebody puts out room 1. The next start lights only room 1 and returns 1.

**Why this example?** The second start shows that the class looks at the rooms again and trusts no old note.

### Brute force

Let every caller open, light and ring by itself. It works, but the order and the checks are then written in many places. When a fourth system comes, all of them must change.

### Optimal

Hand the three objects to `SchoolMorning` in the constructor and keep them. `start()` asks and acts, one system after the other. The class holds no state except the objects and the number of rooms, so nothing can become out of date. It does not build the systems itself, therefore each school can bring its own.

```text
   program (one button)            guard, teachers (by hand)
        |  start()                      |
        v                               |
   SchoolMorning                        |
    |      |       |                    |
    v      v       v                    |
  Gates  Lights   Bell  <---------------+
  isOpen isOn     ring
  open   on
```

## Writing The Solution

Make one `SchoolMorning`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(rooms) for a start and the extra space is O(1).

Common mistake: Keeping a field like `opened` inside the facade. It is right until the guard opens the gates or the night closes them, because nobody tells the facade.

**A facade knows the order of the work, and the systems know their own state.**
