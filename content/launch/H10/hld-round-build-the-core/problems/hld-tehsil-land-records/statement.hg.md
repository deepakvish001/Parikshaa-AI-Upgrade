**Ek class `Records` likho, ek tehsil ke zameen ke records ka saamne wala hissa: wo har document kai nodes par rakhti hai aur nodes marne par bhi chalti hai, save ke beech me bhi.**

Wo ek baar banti hai, `Records(nodes, copies, place)`. `nodes` `N` nodes ki list hai; `copies` odd hai.

- `node.get(doc)` `(version, text)` lautata hai, ya `None` agar is node ke paas ye document kabhi nahi tha.
- `node.put(doc, version, text)` node ke purane ki jagah ise rakhta hai.
- Node dead ho to dono `Down` raise karte hain. Uske paas jo tha wo rehta hai, aur wo baad me wapas aa sakta hai. Node `put` ke dauraan bhi mar sakta hai, rakhne se pehle ya baad me; `Down` dono me aata hai.

**Homes.** `place(doc)` ek node ka index deta hai. Homes hain wo node aur list me uske baad ke `copies - 1` nodes; list khatam ho jaaye to index 0 se aage badho. Kisi aur node ko mat chhuo. **Most** matlab `copies // 2 + 1` homes.

**`read(doc)`**

1. Har home se `get` karo. Most se kam jawab dein to `None` lautao; kuch put nahi hota.
2. Sabse naya jawab lo, yaani sabse bade version wala. Agar ek bhi jawab me document nahi hai, yaani kisi bhi home ke paas wo nahi, to `(0, None)` lautao.
3. **Repair:** ye version aur text har us home par `put` karo jisne purana version ya `None` bataya, aur kisi par nahi.
4. Un homes ko gino jinhone yahi version bataya tha ya jinke `put` se kuch raise nahi hua. Wo kam se kam most hon to `(version, text)` lautao, warna `None`.

**`save(doc, text, last)`**. `last` wo version hai jo clerk ne pehle dekha tha, naye document ke liye 0. `text` `None` ho to document delete hota hai: ye bhi baaki text ki tarah save hota hai, apne version ke saath.

1. Poora `read(doc)` karo, uske repairs bhi. Wo `None` de to `"unavailable"` lautao.
2. Usme mila version `last` nahi hai to mile hue version ke saath `"conflict V"` lautao, jaise `"conflict 7"`.
3. Saare documents ke ek hi counter se agla number `V` lo: 1, 2, 3 aage isi tarah. Aage kuch bhi ho, number kharch ho gaya; step 1 ya 2 par ruka save number nahi leta.
4. Text ko version `V` ke saath har home par ek baar `put` karo, dead lage homes par bhi.
5. Agar inme se kam se kam most ne kuch raise nahi kiya, to `"saved V"` lautao, warna `"unsure V"`. Kuch wapas mat karo.

**Java, C++ aur JavaScript me.**

- `None` ki jagah `null` (Java, JavaScript) ya `nullopt` (C++) hai, delete ho chuke document ke text me bhi.
- Java aur C++: `node.get` aur `read` ek `Found` lautate hain, jisme `version` aur `text` hain. JavaScript me wo `[version, text]` lautate hain.
- Java me pehle home ka index `place.of(doc)` se milta hai. C++ me `nodes` me pointers hain: `nodes[i]->get(doc)`.
- `Down` exception ki tarah throw aur catch hota hai; Java me wo checked exception hai.
- `a // b` neeche round kiya hua bhaag hai: 0 ya usse bade poore numbers ke liye Java aur C++ me `a / b`, JavaScript me `Math.floor(a / b)`.
