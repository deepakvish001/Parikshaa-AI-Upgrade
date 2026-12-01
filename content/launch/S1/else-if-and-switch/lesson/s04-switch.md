When you compare **one value** against several **exact** options, `switch` reads well:

```text
switch (day) {
    case 1: ... break;
    case 2: ... break;
    default: ...          // no case matched
}
```

- The program jumps to the `case` equal to the value and runs from there.
- **`break` ends the switch.** Without it, the program keeps going into the next case's lines too: this is called **fall-through**. Forgetting `break` is the classic switch bug.
- Fall-through is useful on purpose when two values share an action: `case 6: case 7:` in Example 3 prints `Weekend` for both.
- `default` runs when no case matches, like the final `else`.

`switch` works on `int` and `char` in both languages. Java also allows `String`; C++ does not. For ranges like "75 to 89", use an else-if ladder, not a switch.
