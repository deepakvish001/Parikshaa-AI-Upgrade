**Ek class `Records` likho, ek tehsil ke zameen ke records ka saamne wala hissa: wo har document ko kai nodes par rakhti hai aur nodes ke marne par bhi chalti rehti hai, save ke beech me bhi.**

Wo ek baar banti hai, `Records(nodes, copies, place)`. `nodes` `N` nodes ki list hai; `copies` odd hai.

- `node.get(doc)` `(version, text)` lautata hai, ya `None` agar is node ke paas ye document kabhi nahi tha.
- `node.put(doc, version, text)` node ke purane ki jagah ise rakhta hai.
- Node dead ho to dono `Down` raise karte hain. Dead node ke paas jo tha wo rehta hai, aur wo baad me wapas aa sakta hai. Node kisi bhi `put` ke dauraan mar sakta hai, use rakhne se pehle ya baad me; `Down` dono me aata hai.

**Homes.** `place(doc)` ek node ka index deta hai. Document ke homes hain wo node aur list me uske baad ke `copies - 1` nodes; list khatam ho jaaye to index 0 se aage badho. Kisi aur node ko mat chhuo. **Most** matlab `copies // 2 + 1` homes.

**`read(doc)`**

1. Har home se `get` karo. Most se kam jawab dein to `None` lautao; kuch put nahi hota.
2. Sabse naya jawab lo, yaani sabse bade version wala. Kisi jawab me document na ho to `(0, None)` lautao.
3. **Repair:** ye version aur text har us home par `put` karo jisne purana version ya `None` bataya, aur kisi par nahi.
4. Un homes ko gino jinhone yahi version bataya tha ya jinke `put` se kuch raise nahi hua. Wo kam se kam most hon to `(version, text)` lautao, warna `None`.

**`save(doc, text, last)`**. `last` wo version hai jo clerk ne badalne se pehle dekha tha, naye document ke liye 0. `text` `None` ho to document delete hota hai: wo kisi bhi text ki tarah save hota hai, apne version ke saath.

1. Poora `read(doc)` karo, uske repairs bhi. Wo `None` de to `"unavailable"` lautao.
2. Usme mila version `last` nahi hai to mile hue version ke saath `"conflict V"` lautao, jaise `"conflict 7"`.
3. Saare documents ke ek hi counter se agla number `V` lo: 1, 2, 3 aage isi tarah. Aage kuch bhi ho, number kharch ho gaya; jo save step 1 ya 2 par ruk gaye wo number nahi lete.
4. Text ko version `V` ke saath har home par ek baar `put` karo, un par bhi jo dead lage the.
5. Agar inme se kam se kam most ne kuch raise nahi kiya, to `"saved V"` lautao, warna `"unsure V"`. Kuch wapas mat karo.
