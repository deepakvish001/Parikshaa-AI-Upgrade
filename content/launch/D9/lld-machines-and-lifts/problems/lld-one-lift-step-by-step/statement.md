**Write the class `Lift`**, which collects requests and serves them one step at a time.

`Lift(top, start)` has the floors `0` to `top`. It stands at `start` with the direction `none` and no requests.

- `press(floor)`: a button inside the lift. Returns false if there is no such floor, otherwise true.
- `call(floor, direction)`: somebody on `floor` wants to go `up` or `down`. Returns false if there is no such floor, for `up` on the top floor and for `down` on floor `0`, otherwise true.
- `floor()` and `direction()`: where the lift is, and `up`, `down` or `none`.
- `waiting()`: a new list of the floors with a request, lowest first, each once. The program empties the list it gets.
- `addPanel(panel)`: from now on this panel hears of every stop.
- `step()`: does one thing and returns its name.

A press, a call `up` and a call `down` on one floor are three different requests. Asking again for one that is open returns true and changes nothing.

`step()` takes the first rule that fits. **Ahead** means: on any floor further on in the lift's direction, a request of any kind. With the direction `none` nothing is ahead.

1. No requests: the direction becomes `none`. Returns `idle`.
2. Something is ahead, and this floor has a press or a call in the lift's direction: those two are removed, a call the other way stays. Returns `open`.
3. Nothing is ahead, and this floor has any request: all of this floor's requests are removed. Returns `open`.
4. Otherwise the lift moves one floor and returns `up` or `down`. If something is ahead, it keeps its direction. If not, it first takes the direction of the nearest requested floor; if two are equally near, `up`.

Opening does not change the direction.

The interface `Panel` is given. At every `open`, after the requests are removed, the lift calls `opened(lift, floor)` once on each panel, in the order of adding. A panel may press buttons in that call, even for this same floor; they count from the next step.

In Python the method is `add_panel`.
