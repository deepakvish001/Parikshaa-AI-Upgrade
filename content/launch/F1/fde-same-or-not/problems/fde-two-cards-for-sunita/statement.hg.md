Opticians ki ek chain aur eye camp lagaane wali charity ne pata kar liya ki unke kaunse cards ek hi patient ke hain. Ab har patient ka **ek** card chahiye. Pichhle mahine kisi ne bas sabse naya card rakh liya, aur phone, poore naam aur "mujhe message mat bhejo" tak kho gaye.

**`merge_cards(copies)` likho.** `copies` mein ek patient ke saare cards hain. Card mein `id`, `updated` (`"2026-03-14"` jaisi date, ya `None`), `name`, `phone`, `email` (text ya `None`), `since` (pehli visit ki date, ya `None`) aur `may_message` (`True`, `False` ya `None`) hain. Jo text khaali hai ya jisme sirf spaces hain, wo **koi value nahi** hai.

Har field apne aap chuno:

- `phone` aur `email`: jin cards mein is field ki value hai, un mein se sabse baad ke `updated` wale card se. Bina date wala card har date se purana hai. Date same ho to `copies` mein jo card pehle hai wo jeetega.
- `name`: sabse lamba name, kyunki log naam chhota kar dete hain (`S. Devi`). Lambai same ho to `phone` ki tarah chuno.
- `since`: sabse pehli date.
- `may_message`: koi bhi card `False` kahe to `False`; warna koi `True` kahe to `True`; warna `None`.

Text ke dono kinaaron se spaces hatao, uski lambai milaane ya use return karne se **pehle**.

Ek dict return karo jisme ye paanch fields hon aur `from`: ek dict jo `name`, `phone` aur `email` ke liye us card ki `id` de jahan se value aayi. Jahan kisi card mein value nahi hai, wahan field aur uska `from` dono `None` hain.
