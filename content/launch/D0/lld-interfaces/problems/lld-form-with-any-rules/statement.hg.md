**`MinLength`, `OnlyDigits`, `OneOf` aur `Form` classes likho**, taaki form apne fields ko kisi bhi validator se check kar sake.

`Validator` interface diya hua hai. Usme ek method hai, `problem(text)`: `text` theek ho to khaali text `""` return karta hai, warna ek shabd jo problem ka naam hai.

- `MinLength(least)`: `text` mein `least` se kam letters hon to `short`.
- `OnlyDigits()`: `text` ka koi letter `0` se `9` mein na ho to `not-digits`. Khaali text theek hai.
- `OneOf(words)`: `text` `words` mein na ho to `not-listed`. **`words` list program ke paas rehti hai, aur wo baad mein usme jod sakta hai.** Tumhara validator unhi words se chalta rehta hai jo use diye gaye the.

`Form()` bina rules ke shuru hota hai aur uske do methods hain:

- `addRule(field, validator)`: ye validator is field ko check karega. Ek field ke kai validators ho sakte hain, aur ek validator kai fields ke liye diya ja sakta hai.
- `check(values)`: `values` mein field ke naam se uska text milta hai. Ye **har rule se ek baar poochta hai, usi kram mein jisme rules add hue**, aur jis rule ko problem mile uske liye `field:problem` ki list return karta hai. Jo field `values` mein nahi hai uska text khaali hai.

`check` na form ko badalta hai na `values` ko.

Tumhari classes ke aas paas ke program ka apna ek validator hai, `Fresh`. Wo `used` bolta hai jab usse wahi text pehle poochha ja chuka ho.

Python mein method ka naam `add_rule` hai.
