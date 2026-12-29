**Write the classes `NearestLift`, `LeastBusy` and `LiftBank`**: a group of lifts in which the rule that chooses a lift can be changed at any time.

Given are the class `LiftView`, a picture of one lift with `id`, `floor` and `stops` (a list of floors, next one first), and the interface `Dispatcher` with one method: `choose(floor, views)` returns the `id` of the lift that shall go to `floor`.

- `NearestLift()` chooses the lift with the fewest floors between it and `floor`; on a tie, the smaller `id`.
- `LeastBusy()` chooses the lift with the fewest stops; on a tie, the nearest; then the smaller `id`.

`LiftBank(count, top, dispatcher)` has the lifts `1` to `count`, all in service, on floor `0`, without stops. The floors are `0` to `top`.

- `call(floor)` returns the `id` of the lift that will come, or `0` for a refused call.
  - No such floor, or no lift in service: `0`, and the dispatcher is not asked.
  - A lift already has this floor among its stops: that lift. Nothing changes and the dispatcher is not asked.
  - Otherwise the dispatcher is asked, exactly once, with `views()`. The floor becomes the last stop of the chosen lift. If the answer is no lift in service, returns `0`.
- `tick()`: each lift with stops moves one floor towards its first stop, or stays if it is there. If it now stands on that floor, the stop is done and removed. Returns the ids of the lifts that did a stop, smallest first.
- `setDispatcher(dispatcher)`: used for all later questions. Stops already given stay where they are.
- `takeOut(id)`: the lift goes out of service and loses its stops. Then each of them, in order, is given again as by `call`. Returns the list of those answers. Without such a lift in service: an empty list.
- `putBack(id)`: the lift is in service again, on the floor where it stood. Returns false if there is no such lift or it is in service.
- `views()`: the views of all lifts in service, in the order of `id`.

Whoever gets the list of views, a dispatcher too, may change it and everything in it. The bank must not notice.

In Python: `set_dispatcher`, `take_out`, `put_back`.
