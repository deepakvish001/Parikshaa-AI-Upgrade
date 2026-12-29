**Write the classes `StoppedState`, `PlayingState`, `PausedState`, `HeldState` and `Player`**, so that three buttons do what the present state says.

The interface `PlayerState` is given: `name()`, `press(player)`, `skip(player)` and `hold(player)`. A state does its work by calling methods of the player it gets.

- `StoppedState()`, name `stopped`: `press` starts playing. `skip` goes to the next track and stays stopped; after the last track comes track 1.
- `PlayingState()`, name `playing`: `press` pauses. `skip` goes to the next track and keeps playing; on the last track it stops and goes to track 1.
- `PausedState()`, name `paused`: `press` plays on. `skip` stops and goes to track 1.
- In all three, `hold` leads to a `HeldState` that remembers the state object that was there.
- `HeldState(before)`, name `held`: `press` and `skip` do nothing. `hold` puts **the same object `before`** back.

`Player(tracks)` starts stopped on track 1 and has these methods:

- `press()`, `skip()`, `hold()`: hand the button to the present state.
- `tracks()`, `track()`, `setTrack(number)`: how many tracks, the present track, change it.
- `state()`, `setState(state)`: give and change the state object.
- `show()`: the state's name and the track, like `playing 2`.

The program has a state of its own, `AdState`, an advertisement. It may put it into any player at any time with `setState`, and it returns to the state before it after some skips. When held, it asks for a new `HeldState` like the others.

In Python the methods are `set_track` and `set_state`.
