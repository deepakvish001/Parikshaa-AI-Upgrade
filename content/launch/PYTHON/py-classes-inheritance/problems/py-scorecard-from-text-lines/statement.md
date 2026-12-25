A scorer gets scores as text and turns them into objects.

**Write the class `Score`.**

- `Score(name, runs)` stores both. The class attribute `mark` is the empty string, and `line()` returns the name, a space, the runs and then `mark`.
- `Score.valid(card)` is a **static method**. It returns `True` when `card` is `name:runs` with exactly one `:`, a name of one or more letters, and runs of one or more digits, at most `999`.
- `Score.from_card(card)` is a **class method**. It returns an object, or `None` when the card is not valid.
- `Score.from_balls(name, balls)` is a **class method**. `balls` is a string of digits, the runs of each ball. It returns the object made from `name:total`, or `None` when that card is not valid.

The program has two child classes. `NotOut` changes `mark` to `*`. `Junior` changes `mark` to `(j)` and has its **own** `valid`, which also refuses runs above `50`. Calls on a child class must obey the child and give a child object.
