**`isA(value, C)` likho.** Ye `true` de jab kisi aam constructor `C` ke liye `value instanceof C` `true` hota: `C.prototype` `value` ki prototype chain mein kahin ho. Jaise `Violin` section ka prototype `Strings` ke prototype ke neeche latka hai. Value khud apni chain mein nahi ginti. Jo value object ya function nahi hai (number, string, boolean, `null`, `undefined`), uske liye `false`.

Yahan `instanceof` operator ko bigaad diya gaya hai: ye constructors use `false` dilate hain. Inka `isPrototypeOf` bhi jhooth bolta hai. Chain khud chalo.
