**Write the classes `Rock`, `Ship` and `Mine`** of a space game in which the kinds of both objects decide what a collision does.

The interface `SpaceObject` is given. Every object has a life, a whole number.

- `life()` returns the life left.
- `lose(amount)` takes `amount` off the life, which never goes below `0`.
- `meet(other)` is called when this object collides with `other`. It carries out the rule for the two and returns its word.
- `meetRock(rock)`, `meetShip(ship)`, `meetMine(mine)` do the same, when the other object is known to be a rock, a ship or a mine.

`Rock(size)`, `Ship(shield)` and `Mine(power)` start with this number as their life. The rules use the lives **as they were just before the collision**:

- rock and rock: each loses the life of the other. Word `crash`.
- rock and ship: the ship loses the rock's life, and the rock's life becomes `0`. Word `hit`.
- rock and mine: the rock loses the mine's life, and the mine's life becomes `0`. Word `blast`.
- ship and ship: each loses `1`. Word `bump`.
- ship and mine: the ship loses **twice** the mine's life, and the mine's life becomes `0`. Word `boom`.
- mine and mine: nothing changes. Word `drift`.

It never matters which of the two is asked: `a.meet(b)` and `b.meet(a)` do the same and return the same word.

The program has a fourth kind, `Cloud`, with its own answer in each of the six methods. **When one of your objects meets an object you do not know, it must call the right one of `meetRock`, `meetShip`, `meetMine` on that object**, with itself as the argument, and return the answer. So ask nobody for the class.

In Python the methods are `meet_rock`, `meet_ship` and `meet_mine`.
