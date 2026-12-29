**Write a reader that turns a line like `total > 500 and member` into an object that can be asked about any order.**

Two types are given. An `Order` answers `amount(name)`, a whole number (`0` if it was never set), and `has(mark)`, true or false. A `Condition` has one method, `holds(order)`, true or false.

Write these classes. All but the reader are conditions:

- `Above(name, limit)`: holds when the amount is greater than `limit`.
- `Below(name, limit)`: holds when the amount is less than `limit`.
- `Marked(mark)`: holds when the order has the mark.
- `Both(first, second)`: takes any two conditions and holds when both hold. It asks `first` first. **If `first` does not hold, `second` is not asked.**
- `ConditionReader()` with `read(text)`: returns the condition for the text.

A text is one or more parts with ` and ` between them. A part is `name > number`, `name < number`, or one word, which is a mark. The parts are asked from left to right. Every text is correct.

A condition may be asked many times, and the order may change in between. Each answer is about the order as it is then.

The program around your classes has a condition of its own, `Every`. It puts it into your `Both` and counts how often it is asked.
