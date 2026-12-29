**`Computer`, `Processor` aur `Memory` classes likho**, taaki computer parts se bane aur jo part fit nahi hota use mana kare.

`Part` interface diya hua hai:

- `name()`, `kind()`, aur `watts()`: use abhi kitni power chahiye
- `refusal(computer)`: khaali text jab part is computer mein abhi fit hota hai, warna ek word jo batata hai kyun nahi

`Computer(socket, slots, supply)` bina parts ke shuru hota hai. `socket()` aur `slots()` wahi return karte hain jisse wo bana tha. `supply` watts mein uski power hai.

- `add(part)` ek word return karta hai. Jaanch is kram mein hoti hai: `twice` jab us naam ka part andar hai, phir `refusal` ka word, phir `power` jab saare parts ke watts milakar `supply` se upar jaayenge. Warna part andar jaata hai aur jawab `ok` hai. Mana kiya part kuch nahi badalta.
- `remove(name)`: part nikaalta hai aur true return karta hai; na ho to false. Kisi doosre part se nahi poochta.
- `countOf(kind)`: us kind ke kitne parts andar hain.
- `powerNeed()`: uske parts ke watts ka **abhi** ka jod. Andar rehte hue part apne watts badal sakta hai. Tab bhi parts andar rehte hain, chahe jod `supply` se upar chala jaaye.
- `names()`: naam, jodne ke kram mein.

`Processor(name, watts, socket)` ka kind `processor` hai. Wo `socket` se mana karta hai jab computer ka socket alag hai, phir `full` se jab ek processor pehle se andar hai.

`Memory(name, watts)` ka kind `memory` hai. Wo `full` se mana karta hai jab saare `slots()` mein memory hai.

Program ke paas apna ek part hai, `Fan`, jiska apna kind aur apna refusal hai. Program apne fans ke watts badalta hai.

Python mein methods ke naam `count_of` aur `power_need` hain.
