## Problem

**Give the names to anyone who asks, without giving away the power to change them.**

```text
Input         Output
7             yes
add asha      yes
add ravi      no
add asha      asha ravi
names         2
roll ravi     yes
remove asha   ravi
names
```

Two names go in, the repeated one is refused. Ravi stands second, so his roll number is 2. After asha is struck out, he is alone in the list.

## Understand The Problem

- `names()` returns an object, and whoever holds a list can edit it.
- The promise has two sides: edits outside do not come in, and later changes inside do not go out.
- Roll numbers are places, and places move.

> **Note:** Copying what leaves the object is called a defensive copy.

## Coming Up With The Solution

### Example 1: a cricket team sheet

The register holds dev and om. The program asks for the names, writes jay into its list and cuts dev, so it holds om and jay. The register still says dev and om. Now dev is removed: the register says om, and the program's list is om and jay as before.

**Why this example?** It tests both sides of the promise on one list.

### Brute force

Return the list that is kept inside. Marking the field private does not help, since the method hands out the very same list. An edit by the caller skips `add`, so a name can even stand there twice.

### Optimal

Keep one list private. `add` and `remove` are the only code that touches it. `names()` builds a new list each time: `list(...)` in Python, `new ArrayList<>(...)` in Java, a spread in JavaScript. In C++ returning a `vector` by value copies it already. The copy costs as many steps as there are names, which is small beside a register one can trust.

```text
   ClassRegister                       the program
   - list (hidden)                     its own list
     asha ravi joy  --- names() --->   asha ravi joy
          ^               copies            ^
          |                                 |
   add, remove                         write, cut
   only the register's                 only the program's
   own methods                         own edits
```

## Writing The Solution

Make one `ClassRegister`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) for a call and the extra space is O(n), and O(n) for each list given out.

Common mistake: Keeping a ready copy to save time and giving it out again and again. The second caller then finds the edits of the first. An unmodifiable view is another trap here: it breaks the caller's edits, and it follows the register later.

**A private field is private only when nothing you return leads back to it.**
