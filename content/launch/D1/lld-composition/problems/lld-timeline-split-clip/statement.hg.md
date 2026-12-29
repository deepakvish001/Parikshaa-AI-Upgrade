**`Steady`, `Fade` aur `Timeline` classes likho**, taaki clip do hisson mein kat sake aur uska har effect usi second par kate.

Clips bina gap ke ek ke baad ek hain. Effect **apni clip** ke kuch seconds par kaam karta hai, jo `0` se gine jaate hain: `begin()` se shuru, aur `end()` usme nahi hai.

`Effect` interface diya hua hai:

- `begin()`, `end()`, aur `levelAt(second)`: clip ke us second par uska level, apne seconds ke bahar `0`
- `raise(by)`: apne level mein `by` jodta hai
- `piece(from, to)`: ek **naya** effect, jo wahi karta hai jo ye clip ke `from` se `to` seconds mein karta hai (`to` shaamil nahi), aur `from` uska naya `0` hai. Null jab wahan ye kuch nahi karta. Purana effect nahi badalta.

`Steady(begin, end, level)` ka level hamesha ek hi hai. `Fade(begin, end, level, step)` `level` se shuru hota hai aur har second `step` badhta hai. Piece ka level har second par wahi hai jo poore effect ka wahan tha.

`Timeline()` khaali shuru hota hai:

- `addClip(name, length)`: nayi aakhri clip. False jab naam use mein hai.
- `addEffect(clip, effect)`: clip par effect lagata hai. False jab aisi clip nahi hai ya `end()` uski length ke baad hai. Clip **apna khud ka effect** rakhti hai: call karne wala wahi object doosri clips par laga sakta hai aur baad mein raise kar sakta hai, aur kisi clip ko pata nahi chalta.
- `split(name, at, second)`: clip apne pehle `at` seconds rakhti hai. Baaki hissa clip `second` ban jaata hai, theek uske peeche. False, jab tak clip na ho, `0 < at < length` na ho aur naam `second` khaali na ho.
- `boost(name, by)`: is clip ke har effect ko raise karta hai, aur kisi doosri clip ke nahi. `remove(name)`: clip ko uske effects ke saath nikaalta hai, aur baad wali aage aa jaati hain. Aisi clip na ho to dono false return karte hain.
- `levelAt(second)`: poori timeline ke is second par saare levels ka jod, uske end ke baad `0`.
- `clips()`: har clip ke liye kram mein text `name:from-to`, timeline ke seconds mein, `to` shaamil nahi.
- `effects(name)`: clip ke har effect ke liye text `begin-end`, jodne ke kram mein, split ke baad bhi. Aisi clip na ho to khaali.

Program ke paas apna ek effect hai, `Blink`.

Python mein methods ke naam `level_at`, `raise_` (underscore ke saath), `add_clip` aur `add_effect` hain, aur jo piece nahi hai wo `None` hai.
