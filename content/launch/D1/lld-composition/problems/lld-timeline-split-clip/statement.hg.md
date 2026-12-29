**`Steady`, `Fade` aur `Timeline` classes likho**, taaki clip do hisson mein kat sake aur uska har effect usi second par kate.

Clips bina gap ke ek ke baad ek hain. Effect **apni clip** ke kuch seconds par kaam karta hai, jo `0` se gine jaate hain: `begin()` se shuru, aur `end()` usme nahi hai.

`Effect` interface diya hua hai:

- `begin()`, `end()`, aur `levelAt(second)`: clip ke us second par uska level, apne seconds ke bahar `0`
- `raise(by)`: apne level mein `by` jodta hai
- `piece(from, to)`: clip ke `from` se `to` seconds ke liye ek **naya** effect (`to` shaamil nahi), jiska naya `0` `from` hai. Null jab effect ke paas inme se koi second nahi. Purana effect nahi badalta.

`Steady(begin, end, level)` ka level wahi rehta hai. `Fade(begin, end, level, step)` `level` se shuru hota hai aur har second `step` badhta hai. Piece ke levels wahi hain jo poore effect ke wahan the.

`Timeline()` khaali shuru hota hai:

- `addClip(name, length)`: nayi aakhri clip. False jab naam use mein hai.
- `addEffect(clip, effect)`: clip par effect lagata hai. False jab aisi clip nahi hai ya `end()` uski length ke baad hai. Clip **apna khud ka effect** rakhti hai: call karne wala wahi object doosri clips par laga sakta hai aur baad mein raise kar sakta hai.
- `split(name, at, second)`: clip apne pehle `at` seconds rakhti hai. Baaki hissa clip `second` ban jaata hai, theek uske peeche. True sirf tab, jab clip ho, `0 < at < length` ho aur naam `second` khaali ho; warna false.
- `boost(name, by)`: sirf is clip ke har effect ko raise karta hai. `remove(name)`: clip ko uske effects ke saath nikaalta hai. Aisi clip na ho to dono false hain.
- `levelAt(second)`: timeline ke is second par saare levels ka jod, uske end ke baad `0`.
- `clips()`: har clip ke liye kram mein text `name:from-to`, timeline ke seconds mein, `to` shaamil nahi.
- `effects(name)`: clip ke har effect ke liye text `begin-end`, jodne ke kram mein, split ke baad bhi. Aisi clip na ho to khaali.

Program ke paas apna ek effect hai, `Blink`.

Python mein methods ke naam `level_at`, `raise_` (underscore ke saath), `add_clip` aur `add_effect` hain, aur jo piece nahi hai wo `None` hai.
