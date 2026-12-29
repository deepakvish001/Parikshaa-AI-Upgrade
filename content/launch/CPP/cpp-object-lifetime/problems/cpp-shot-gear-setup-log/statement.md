Write the classes `Gear` and `Shot`, which print every setup, copy and packing of film gear.

`Gear g(kind, id)` takes a letter and a number. When made it prints `+` then the letter and number, as `+L7`. When copied, the new object prints `*L7`. When it dies it prints `-L7`. Every line is on its own. `Gear::onSet()` is a static function: the number of `Gear` objects alive now, copies included.

`Shot s(id)` owns three `Gear` members: a light `L`, a camera `C` and a mic `M`, all with its `id`, set up in the order light, camera, mic.

- After all three are ready, the constructor prints `ready` and the id.
- A dying shot first prints `wrap` and the id, and only then its gear is packed, mic first.
- A copy of a shot copies its three members and prints nothing of its own; when the copy dies it behaves like any shot.

The rest is written: it makes shots as local objects, temporaries and by-value copies, and keeps some single gear (kind `P`) in a store.
