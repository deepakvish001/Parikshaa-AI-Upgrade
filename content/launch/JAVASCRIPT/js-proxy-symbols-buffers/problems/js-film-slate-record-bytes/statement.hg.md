Ek camera apne notes ek `ArrayBuffer` mein likhta hai, jisme `n` slots hain, har ek `8` bytes ka. Slot `i` byte `8 * i` se shuru hota hai:

- byte 0 aur 1: `scene`, unsigned 16 bits, **high byte pehle**;
- byte 2: `take`, unsigned 8 bits;
- byte 3: `mood`, signed 8 bits;
- byte 4 se 7: `frames`, unsigned 32 bits, **low byte pehle**.

**Class `TakeLog` likho.** `new TakeLog(buffer)` usi buffer par kaam karta hai; doosra code bhi wahi bytes padhta aur likhta hai.

- `log.record(i)` slot `i` ka ek object deta hai jisme fields `scene`, `take`, `mood` aur `frames` hain. Wo **koi copy nahi** rakhta: har read aur write buffer par jaata hai. Field ke liye bahut bada ya chhota number ghoom jaata hai, typed arrays ki tarah.
- Record ka `JSON.stringify` chaaron fields usi order mein dikhata hai.
- Koi aur field likhna `TypeError` throw karta hai.
- `log` par loop (`for...of`, spread) un slots ke records deta hai jinka `take` `0` nahi hai, slot order mein.
