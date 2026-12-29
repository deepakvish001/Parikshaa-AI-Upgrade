**`Channel` aur `OnceListener` classes likho**, taaki listeners tab bhi join, leave aur say kar sakein jab koi message bataya ja raha ho.

`Listener` interface diya hua hai. Usme ek method hai, `hear(message)`.

- `Channel()` shuru mein khaali hota hai.
  - `join(listener)` `true` deta hai, ya `false` agar wo pehle se andar hai. Naya listener sabse peeche jaata hai.
  - `leave(listener)` `true` deta hai, ya `false` agar wo andar nahi hai.
  - `size()` batata hai kitne andar hain.
  - `say(message)` message listeners ko batata hai, har ek ko ek baar, join karne ke kram mein. Ye ek **round** hai.
- `OnceListener(channel, inner)` ek doosre listener ke upar ka listener hai. Message sunte hi ye `channel` se leave karta hai aur message `inner` ko deta hai, yaani `OnceListener` ke har join par `inner` zyada se zyada ek message sunta hai.

Listener `hear` ke andar se channel ko call kar sakta hai. Tab ye niyam hain:

- **Round ki list round shuru hote waqt tay ho jaati hai.** Jo beech mein leave kare wo ye message phir bhi sunta hai. Jo beech mein join kare wo sirf aage ke rounds sunta hai.
- `join`, `leave` aur `size` khud turant asar karte hain.
- **Rounds aapas mein nahi milte.** Round ke beech `say` call ho to wo message rukta hai. Uska round abhi wale ke khatm hone ke baad shuru hota hai, us waqt ki list ke saath. Ruke hue messages usi kram mein jaate hain jisme bole gaye. Sabse bahar wala `say` tabhi lautta hai jab koi message ruka na ho.
