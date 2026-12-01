```text
if (condition) {
    lines that run when the condition is true
} else {
    lines that run when it is false
}
```

**Exactly one of the two blocks runs**, never both and never neither. The `else` part is optional: without it, nothing special happens when the condition is false, and the program simply goes on after the `}`.

Two shapes you will use all the time:

1. **Two outputs:** "print Even or Odd". Use `if ... else`, one print in each block (Examples 1 and 3).
2. **A default, changed only sometimes:** "the bigger of a and b". Start with a guess (`bigger = a`) and use a plain `if` to change it when needed (Example 2). This shape scales well: later you will use it for the biggest of many numbers.
