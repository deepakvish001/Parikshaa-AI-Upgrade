A film crew uses a small help desk program. It reads what a function says about itself: its **annotations** tell the program how to convert the typed words, and its **docstring** is the help text.

**Write these four functions with annotations on every parameter and on the return value, and with exactly the docstring shown.** Keep the parameter names and their order.

- `shoot_minutes(scene: str, takes: int, minutes: int) -> str` returns `"<scene>: <takes*minutes> min"`. Docstring: `Total shooting minutes of one scene.`
- `meal_packets(crew: int, extras: int) -> int` returns all people plus one spare packet for every `10` people or part of `10`. Docstring: `Meal packets to order.`
- `slate(scene: str, take: int) -> str` returns `"scene <scene> take <take>"`. Docstring: `Text for the clapper board.`
- `ran_late(hours: float, limit: float) -> bool` returns `True` only if `hours` is more than `limit`. Docstring: `Did the day run past its limit?`

The program around them is written for you.
