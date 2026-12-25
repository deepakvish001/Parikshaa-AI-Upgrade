Ek goods yard mein `1` se `n` tak numbered `n` wagons hain. Do arrays unke naam rakhte hain: `train` aur `register`. Shuru mein `train[i]` aur `register[i]` **ek hi object** hain.

**Classes `Wagon` aur `Yard` likho.**

- `new Wagon(int number, int load)` mein fields `number` aur `load` hain.
- `static void Yard.swapLoads(Wagon a, Wagon b)`: dono wagons apne load aapas mein badalte hain. `a` aur `b` ek hi wagon ho sakta hai; tab kuch nahi badalta.
- `static void Yard.add(Wagon w, int k)`: `w` ke load mein `k` jodo. Load kabhi `0` se neeche nahi jaata.
- `static Wagon Yard.emptyCopy(Wagon w)`: same number aur load `0` wala **naya** wagon return karo. `w` waisa hi rehta hai.

Classes ke aas paas ka program likha hua hai. `emptyCopy` ke baad wo naya wagon sirf `register[i]` mein rakhta hai, isliye uske baad dono arrays alag alag objects ke naam ho sakte hain.
