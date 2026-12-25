A gym has `n` members. Each member object has a `name`, a `total` of kilos lifted, a count of `sets` and a method `lift(kg)`, which adds one set and returns the line `name total sets`.

A member can set up a one-touch button for a weight. The screen of the gym keeps the buttons and presses them later.

**Write the function `makeButton(kg)`.** The program puts it on every member and calls it as `member.makeButton(kg)`. It returns a function with no arguments. Each press of that function must call `lift(kg)` for **that member** and return its line.

The screen presses a button in two ways: `press()` alone, or `screen.press()` as a property of the screen object. Both must work. A button can be pressed many times, and a member's name can change between two presses.
