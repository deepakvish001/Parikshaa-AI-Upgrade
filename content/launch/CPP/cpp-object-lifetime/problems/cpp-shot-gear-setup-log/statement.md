On a film set every piece of gear announces itself. **Write two classes, `Gear` and `Shot`.**

`Gear g(kind, id)` takes a letter and a number. When it is made it prints `+` then the letter and the number, as `+L7`. When it is copied, the new object prints `*L7`. When it dies it prints `-L7`. Every line is on its own. `Gear::onSet()` is a static function: the number of `Gear` objects alive now, copies included.

`Shot s(id)` owns three `Gear` members: a light `L`, a camera `C` and a mic `M`, all with its `id`. They must be set up in the order light, camera, mic. After all three are ready, the constructor prints `ready` and the id. When a shot dies it first prints `wrap` and the id, and only then its gear is packed, mic first. A copy of a shot copies its three members and prints nothing of its own; when the copy dies it behaves like any shot.

The program around the classes is written for you. It makes shots as local objects, as temporaries and as copies passed by value, and keeps some single gear (kind `P`) in a store.
