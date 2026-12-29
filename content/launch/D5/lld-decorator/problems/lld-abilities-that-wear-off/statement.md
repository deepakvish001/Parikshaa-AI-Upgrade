**Write the classes `Strong`, `Rage` and `Player`**, so that a player can put on abilities around his body and lose any of them again, not only the last one.

Given are the interface `Fighter` with `power()` and `shield()`, and the class `Ability`. An `Ability` is a `Fighter` around another `Fighter`:

- `wrap(fighter)` sets the fighter inside it, `inside()` returns that one. A free ability has nothing inside: `inside()` is `None` or `null`.
- `power()` and `shield()` answer what the fighter inside answers. Your abilities change this.

Write:

- `Strong(add)`, an ability: its power is the power inside plus `add`. The shield stays as it is.
- `Rage()`, an ability: its power is two times the power inside, its shield is half the shield inside, rounded down.
- `Player(body)`: `body` is a `Fighter` that the program made.
  - `gain(ability)`: puts the ability around everything the player has now and returns true. If the ability is not free, because this or another player wears it, nothing changes and the answer is false.
  - `lose(ability)`: takes out exactly this ability, wherever it is, and returns true. The others stay in their order, and the lost one is free again. If this player does not wear it, nothing changes and the answer is false.
  - `power()`, `shield()`: what the outermost fighter answers now.

The body can get stronger while abilities are worn. The program also has an ability of its own, `Cap`, and it asks a worn ability directly for its power: **the abilities must really be wrapped in one another**.
