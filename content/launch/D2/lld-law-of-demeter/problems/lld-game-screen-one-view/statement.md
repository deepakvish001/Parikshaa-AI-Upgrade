**Clean up `Screen` and `Game`**, so that the screen asks one object only, and the bag can change its shape without the screen noticing.

In your editor the screen digs through game, player, room and bag. The bag was an endless list. Now it has **pockets**, and the program also shows screens of recorded games.

The interface `GameView` is given: `place()`, `health()`, `foes()` (number of foes here), `exits()` (rooms next door), `items()` (kinds in the bag), `carried(item)` (how many of one kind), `freePockets()`. Both lists are alphabetical and belong to the caller, who may change them.

`Game(start, pockets, size)` is a `GameView`. The player stands in the room `start` with health `20` and an empty bag.

- `addRoom(name)`: false if the room exists.
- `link(a, b)`: a door, open both ways. False if a room is unknown, `a` is `b`, or the door exists.
- `addFoe(room, power)`: false if the room is unknown.
- `walk(room)`: goes there if a door leads from here, else false.
- `pick(item, count)`: puts in as many as fit and returns how many. A pocket holds one kind, at most `size` pieces. A kind always uses as few pockets as possible.
- `drop(item)`: takes one piece out; false if there is none.
- `fight()`: false without a foe here. The foe added first is beaten and gone. One `shield` from the bag is used up if there is one; else health falls by the foe's power, not below `0`.

At health `0` the game is over: `walk` and `fight` return false, `pick` returns `0`; `drop` still works.

`Screen(view)` works with any `GameView` and always shows the present state:

- `top()`: `<place> <health> hp <foes> foes`
- `bag()`: `<item> <count>` for each kind, then `free <n>`, joined by a comma and a space
- `doors()`: the exits joined by spaces, `-` if none
- `advice()`, the first that fits: `over` at health `0`; `safe` without foes; `fight` with a `shield`; `leave` with an exit; `trapped`

In Python the names are `free_pockets`, `add_room` and `add_foe`.
