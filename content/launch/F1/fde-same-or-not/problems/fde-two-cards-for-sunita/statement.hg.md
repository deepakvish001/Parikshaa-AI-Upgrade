**`merge_cards(copies)` likho**: ek patient ke saare cards se ek card banao, har field alag se chun kar.

Opticians ki ek chain aur eye camp wali charity ke kuch patients same hain. Kisi ne bas sabse naya card rakh liya, aur phone aur poore naam kho gaye.

`copies` ke har card mein hai:

- `id`;
- `updated`: `"2026-03-14"` jaisi date, ya `None`;
- `name`, `phone`, `email`: text ya `None`. Khaali text, ya sirf spaces, **koi value nahi** hai;
- `since`: pehli visit ki date, ya `None`;
- `may_message`: `True`, `False` ya `None`.

Aise chuno:

- `phone` aur `email`: jin cards mein is field ki value hai, un mein se sabse baad ke `updated` wale card se. Bina date wala card sabse purana hai. Date barabar ho to `copies` ka pehla card jeetega.
- `name`: sabse lamba, kyunki log naam chhota kar dete hain (`S. Devi`). Lambai barabar ho to `phone` ki tarah chuno.
- `since`: sabse pehli date.
- `may_message`: koi bhi card `False` kahe to `False`; warna koi `True` kahe to `True`; warna `None`.

Text ke dono kinaaron se spaces hatao, use milaane ya return karne se **pehle**.

**Ek dict return karo** jisme ye paanch fields hon aur `from`, ek dict jo `name`, `phone` aur `email` ke liye us card ki `id` de jahan se value aayi. Kisi card mein value na ho to field aur uska `from` dono `None` hain.
