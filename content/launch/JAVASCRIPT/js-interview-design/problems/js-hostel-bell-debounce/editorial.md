## Problem

**How do you turn many quick presses into one ring that carries the last name?**

```text
Input              Output
1 3                14 1 ravi
10                 40 1 meena
0 press 1 asha     2
4 press 1 ravi
30 press 1 meena
```

In sample 1 the press at 4 comes before the ring due at 10, so that ring is dropped and a new one is due at 14. The press at 30 is far later and rings at 40.

## Understand The Problem

- A press inside the wait replaces both the time and the name.
- A press at exactly the due time is too late: the ring already happened.

> **Note:** every button needs its own memory.

## Coming Up With The Solution

### Example 1: three quick presses

Take `wait = 5` and presses at 0, 2 and 3 with names `a`, `b`, `c`. The first starts a timer for 5. The second removes it and starts one for 7. The third moves it to 8. Only `c` rings, at 8.

**Why this example?** it shows that the wait counts from the last press, not the first.

### Brute force

Store every press and, later, compare each one with the next press of the same button to see whether there was a quiet gap. It needs the whole future and cannot call `fn` at the right time.

### Optimal

`debounce` declares `timer` and `last`, and returns a function that closes over them, so every bell has its own pair. A call stores the name, clears the old timer and starts a new one. When the timer fires it sets `timer = null` before calling `fn`. `cancel` clears and resets; `flush` clears and rings only if something is waiting.

## Writing The Solution

Read the input, call `debounce`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * m) and the extra space is O(m).

Common mistake: forgetting to reset the id after the ring or after `cancel`, so a later `flush` rings again.

**A debounce is one timer and one remembered value, private to each returned function.**
