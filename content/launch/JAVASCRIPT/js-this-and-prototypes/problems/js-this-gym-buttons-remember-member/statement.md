**Write the function `makeButton(kg)`.** Each member object has a `name`, a `total` of kilos lifted, a count of `sets` and a method `lift(kg)`, which adds one set and returns the line `name total sets`.

The program puts `makeButton` on every member and calls it as `member.makeButton(kg)`. It returns a function with no arguments. Each press of that function must call `lift(kg)` for **that member** and return its line.

The screen presses a button in two ways: `press()` alone, or `screen.press()` as a property of the screen object. Both must work. A button can be pressed many times, and a member's name can change between two presses.
