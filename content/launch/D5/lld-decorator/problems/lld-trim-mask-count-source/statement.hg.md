**`Trimmed`, `Masked` aur `Counted` classes likho.** Har ek texts ka source hai jo doosre source ke upar lipta hai aur usme ek kaam jodta hai.

`Source` interface diya hua hai. Usme ek method hai: `read(key)` us `key` ke neeche rakha text deta hai, ya khaali text `""` jab kuch na ho.

- `Trimmed(inner, limit)`: `read(key)` us text ke pehle `limit` characters deta hai jo `inner` deta hai. Chhota text poora rehta hai.
- `Masked(inner, keep)`: `read(key)` aakhri `keep` characters ko chhodkar har character ki jagah `*` rakhta hai. `keep` ya kam characters ka text waisa hi rehta hai.
- `Counted(inner)`: `read(key)` wahi deta hai jo `inner` deta hai, bina badle. Uske do methods aur hain:
  - `reads()`: is object ko kitni baar read kiya gaya, unknown keys bhi.
  - `letters()`: is object ne un saare reads mein milakar kitne characters return kiye.

Teeno ke niyam:

- **Wrapper ka ek `read` apne `inner` ka theek ek `read` karta hai.** Program ginta hai ki uski shelf se kitni baar poochha gaya.
- Kuch yaad nahi rakhte: do reads ke beech shelf ka text badal sakta hai.
- Har `Counted` ke apne numbers hain. Kai ho sakte hain, ek hi stack mein bhi.

Program tumhari classes ko kisi bhi kram mein lapetta hai aur apna ek wrapper bhi milata hai, `Flipped`, jo text ko ulta kar deta hai.
