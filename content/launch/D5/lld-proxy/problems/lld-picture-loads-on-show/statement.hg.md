**`LazyPicture` class likho**, jo ek picture ki jagah khadi hoti hai aur file tabhi load karti hai jab koi use dekhe.

Do interfaces diye hue hain:

- `Picture` mein `name()`, `show()` aur `isReady()` hain. Album sirf yahi interface jaanta hai.
- `Loader` mein `load(name)` hai. Wo disk se file padhta hai, jo dheema kaam hai, aur uska size KB mein deta hai, ek poora number. Size `0` bhi ho sakta hai.

`LazyPicture(name, loader)` ek `Picture` hai:

- `name()` naam deta hai. Wo file kabhi load nahi karta.
- `show()` text `name size` deta hai, beech mein ek space, jaise `goa 40`. Pehla `show()` file load karta hai. Baad ka har `show()` usi pehle load ka size deta hai, chahe disk par file badal gayi ho.
- `isReady()` true deta hai jab ye picture apni file load kar chuki ho, warna false. Wo file kabhi load nahi karta.

Har picture apne liye load karti hai: ek hi naam ki do pictures file ko ek ek baar load karti hain. Size `0` wali file bhi sirf ek baar load hoti hai.

Tumhari class ke aas paas ka program `load` ki har call likh leta hai. Uske paas usi album mein doosri tarah ki `Picture` bhi hai, `PlainPicture`.

Python mein method ka naam `is_ready` hai.
