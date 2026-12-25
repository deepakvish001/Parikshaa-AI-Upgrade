Farm ka khet plots ki ek line hai. Har plot ki nami ek `ArrayBuffer` ka ek byte hai, jo `0` aur `255` ke beech rehti hai: chhoti value `0` ban jaati hai, badi `255`, fraction sabse paas wale whole number par aur theek aadha even par round hota hai. Workers **strips** sambhalte hain, jo usi zameen par khidkiyan hain.

**`openStrip(buffer, start, len)` likho.** Ye byte `start` se `len` plots par ek strip `s` deta hai, bina copy kiye.

- `s[k]` strip ka plot `k` padhta hai aur `s[k] = x` likhta hai. Negative `k` ant se ginta hai: `s[-1]` aakhri plot hai. Strip ke bahar read `undefined` deta hai aur write `TypeError` throw karta hai aur kuch nahi badalta.
- `k in s` tabhi `true` hai jab `s[k]` strip ka plot ho.
- `s.length` plots ki ginti hai, aur spread (`[...s]`) unki values deta hai.
- `s.water(x)` strip ke har plot mein `x` jodta hai.
- `s.sub(a, b)` **usi zameen** ki chhoti strip deta hai, `a` aur `b` ka matlab wahi jo `subarray` mein hai.
- `s.copy()` **apni** nayi zameen par unhi values wali strip deta hai.
- `Object.prototype.toString.call(s)` deta hai `[object Strip]`.
