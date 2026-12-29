`Wagon` aur `Yard` likho, jinke methods wagon loads badalte hain. Arrays `train` aur `register` `n` wagons (`1` se `n`) ko naam deti hain; shuru mein `train[i]` aur `register[i]` **ek hi object** hain.

- `new Wagon(int number, int load)` ke fields `number` aur `load`.
- `static void Yard.swapLoads(Wagon a, Wagon b)`: loads badlo. `a`, `b` same wagon ho to kuch nahi.
- `static void Yard.add(Wagon w, int k)`: `w` ke load mein `k` jodo, `0` se neeche nahi.
- `static Wagon Yard.emptyCopy(Wagon w)`: usi number aur load `0` wala **naya** wagon do; `w` na badle.

`emptyCopy` ke baad program naya wagon sirf `register[i]` mein rakhta hai.
