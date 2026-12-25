Do hospitals patients ke secret notes rakhte hain. Patient program ka banaya hua **frozen object** `{ name, bed }` hai: usme tum kuch jod nahi sakte. Do alag objects do alag patients hain, chahe naam aur bed same ho.

**Class `Vault` likho.** Har `new Vault()` ek hospital hai jiske apne records hain. Ek record ek patient object ka hota hai aur usme ek pin aur notes ki list hoti hai. Methods ye hain:

- `admit(p, pin)`: khali record banata hai. Agar `p` ka record yahan hai to `"ALREADY"`, warna `"OK"` return karo.
- `write(p, pin, word)`: ek note jodta hai. `"OK"` return karo.
- `read(p, pin)`: notes ki ginti aur aakhri note return karo, jaise `"2 fever"`, ya koi note na ho to `"EMPTY"`.
- `changePin(p, oldPin, newPin)`: `"OK"` return karo.
- `drop(p, pin)`: record hata deta hai. Usme kitne notes the wo return karo.
- `move(other, p, pin)`: record ko pin aur notes ke saath `other` vault mein le jaata hai. Agar `other` mein `p` ka record hai to `"ALREADY"` (kuch nahi badalta), warna `"OK"`.

`write`, `read`, `changePin`, `drop` aur `move` mein agar `p` ka record yahan nahi hai to `"UNKNOWN"`, aur uske baad pin galat ho to `"DENIED"`. `"UNKNOWN"` aur `"DENIED"` kuch nahi badalte.

Vault object ki **apni koi property nahi** honi chahiye: uske zariye koi records na dekh sake. Unhe `WeakMap` mein rakho.
