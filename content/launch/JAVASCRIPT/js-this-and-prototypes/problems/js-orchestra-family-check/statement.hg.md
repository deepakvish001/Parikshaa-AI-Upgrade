Orchestra apne sections ko constructor functions mein rakhta hai: `Violin` section ka prototype `Strings` ke prototype ke neeche latka hai, aise hi aage. Players seat badalte hain, aur kabhi section dobara banta hai.

**`isA(value, C)` likho.** Ye `true` de jab kisi aam constructor `C` ke liye `value instanceof C` `true` hota: `C.prototype` `value` ki prototype chain mein kahin ho. Value khud apni chain mein nahi ginti. Jo value object ya function nahi hai (number, string, boolean, `null`, `undefined`), uske liye `false`.

Yahan `instanceof` operator ko bigaad diya gaya hai: ye constructors use `false` dilate hain. Sections ka `isPrototypeOf` bhi jhooth bolta hai. Chain khud chalo.
