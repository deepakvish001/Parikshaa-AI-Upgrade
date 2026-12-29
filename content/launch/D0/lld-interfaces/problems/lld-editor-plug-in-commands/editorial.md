## Problem

**Build an editor whose commands are installed from outside, and which refuses a list with an unknown name as a whole.**

```text
Input                        Output
7                            added
plug append                  added
plug reverse                 done
run 2 append abc reverse x   cba
text                         unknown
run 1 cut b                  cut
unknown                      append reverse
names
```

`append` makes `abc` and `reverse` makes `cba`. The next run asks for `cut`, which nobody installed, so nothing happens except that the name is noted.

## Understand The Problem

- A command brings its own name. The editor holds no list of names in its code.
- "Not run at all" is more than "the text is unchanged": a command may remember that it ran.
- A name is either installed or possibly missed, never both, so `install` clears the note.

> **Note:** The map from names to objects is often called a registry. It takes the place of a long chain of `if`.

## Coming Up With The Solution

### Example 1: a missing plug-in

Only `stamp` is installed. The list stamp, trim, stamp, spell is refused, and trim and spell are noted. Now `trim` comes in, and only spell stays noted. One more `stamp` writes 1, because it never ran before.

**Why this example?** The number that the stamp writes shows whether the refused list was really never started.

### Brute force

Write `run` with one `if` for each command. The program cannot add one without changing your class, and the names stand in several places.

### Optimal

Keep the commands in a map. `run` first goes over the steps and collects the names that are not in the map. If there are any, it notes them and stops. Only then it goes over the steps again and passes the text from object to object. Lists go out as copies.

```text
         «interface»
        EditorCommand  <-------------- Editor
        name, run         0..* by name   install, remove, run(steps)
      ^     ^     ^                      text, names, unknown
      |     |     |                             |
   Append  Cut  Reverse, Stamp, Tag             | reads
                (the program's)                 v
                                         Step(name, word)
```

## Writing The Solution

Make one `Editor`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(k) steps for a run and the extra space is O(n).

Common mistake: Running until a name is missing and then putting the old text back. You can restore your own text, but not what happened inside objects that somebody else wrote.

**Check everything you can check first, then act.**
