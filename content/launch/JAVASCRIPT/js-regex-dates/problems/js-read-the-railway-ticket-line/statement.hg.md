**Function `readTicket(line)` likho.** Sahi line ke liye wo object `{ train, coach, seat, from, to }` return kare, jisme `seat` ek **number** hai aur baaki strings. Kisi bhi aur line ke liye `null` return kare.

Sahi line aisi dikhti hai: `12951 B3-41 NDLS>BCT`

- train number: theek 5 digits;
- ek space;
- coach: ek capital letter aur phir 1 ya 2 digits;
- ek `-`, phir seat: 1 ya 2 digits;
- ek space;
- source station, ek `>`, aur destination station. Station 2 se 4 capital letters ka hota hai.

Iske pehle ya baad mein kuch nahi ho sakta.
