**Write the classes `Enemy` and `Spawner`** for a game. Every wave has one prototype; its enemies are clones with a small change each, and the game counts them by the wave they come from.

`Enemy(origin, health, speed)`:
- `origin()` never changes. `title()` is the name on the screen; it starts equal to the origin, and `rename(title)` changes it.
- `health()`, `speed()`, `setSpeed(speed)`; `hurt(damage)` lowers the health, but never below `0`.
- `clone()` returns a new enemy with all the values that this one has now.

The interface `Change` is given: `apply(enemy)` changes one enemy. The program has its own classes for it.

`Spawner()` starts without waves:
- `addWave(prototype)` starts the wave called `prototype.origin()` and returns `true`. If that wave exists, nothing changes and it returns `false`. The caller changes its object afterwards; the wave must not notice.
- `spawn(origin, change)` clones the wave's prototype, applies the change **to the clone** and returns it. Unknown wave: `null`.
- `split(enemy)` returns a clone of an enemy of this spawner as it is now, wounds included. An enemy with health `0` cannot split: `null`.
- `made(origin)`: how many enemies `spawn` and `split` have returned for this origin.
- `alive(origin)`: how many of those have health above `0` at this moment.

Prototypes are never counted. An unknown origin counts `0`. In Python the methods are `set_speed` and `add_wave`, and `null` is `None`.
