The sound engineer has a cue board. It is built from a list of rows: a row is a crew member's name, or `-` for an empty slot that gets no button.

**Write the function `makeButtons(rows)`.** It returns an array with one function per name, in the order of the list. Calling a button (with no arguments) is one press, and it returns the string `num name own total`:

- `num`: the button's number on this board, counting from 1, empty slots not counted;
- `name`: the name on its row;
- `own`: how many times **this button** has been pressed, this press included;
- `total`: how many presses **this board** has had, this press included.

The program builds two boards, then presses buttons of both in a mixed order. For a button number that does not exist it prints `NO` by itself, and that is not a press.
