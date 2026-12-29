## Problem

**Let one object create all the widgets of a screen, so that they always match.**

```text
Input         Output
8             yes
open light    yes
button save   [save] [cut|copy]
menu          yes
item cut      [save*] [cut|copy]
item copy
show
press save
show
```

The light theme makes both widgets, so both have square brackets. The press reaches the same button that the screen will draw again.

## Understand The Problem

- `Theme` is a promise to make one whole family: a button and a menu that belong together.
- `Screen` names no concrete class. It knows `Theme`, `Button` and `Menu`.
- A widget has its own state, so it is created once and then kept.

> **Note:** This is the abstract factory: one interface with a creating method for each member of a family.

## Coming Up With The Solution

### Example 1: two forms open side by side

Form 1 is light and has the button `pay`. Form 2 is dark and has `pay` too. Pressing it on form 2 gives `##pay##`, and form 1 still shows `[pay]`.

**Why this example?** Two families live at the same time, and each form stays with its own.

### Brute force

Keep the word light or dark in the screen and write an `if` at each place that creates something. With 2 kinds of widgets and 2 themes it still looks short. Each new theme touches every one of those places, one forgotten place gives a mixed screen, and `PaperTheme` has no branch at all.

### Optimal

Write a button class and a menu class for each theme, and let the theme class only create them. The choice is made once, when the theme is handed to `Screen`. After that a mixed screen cannot happen, because there is only one source of widgets. A new theme is a set of new classes, and `Screen` stays closed.

```text
   Screen ------------> «interface» Theme
   addButton, addMenu    makeButton, makeMenu
   addItem, press, show    ^        ^       ^
      |                    |        |       |
      | 0..*          LightTheme DarkTheme PaperTheme (the program's)
      v                    | makes  | makes
  «interface» Button  LightButton DarkButton
  «interface» Menu    LightMenu   DarkMenu
```

## Writing The Solution

Make one `Screen`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(w) for a show, O(1) for the rest and the extra space is O(w).

Common mistake: Creating one menu in the theme and handing it out again. The factory is shared by many screens, its products are not: every call must give a new object.

**Choose the family once, and let one object create all its members.**
