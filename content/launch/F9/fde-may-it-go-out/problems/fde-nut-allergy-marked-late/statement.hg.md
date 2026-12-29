Do complaint sorters ki ek shaam ke events chalao. Zyada khatarnaak galtiyon ke baad version 2 ko roko, aur uski khuli complaints purane version ko do.

Ek food delivery ke customer ne likha ki khaane mein nuts the aur bete ko allergy hai. Version 2 ne use `late` mark kiya. Desk par Harshal ko ek laal button chahiye, jo version 2 ke paas bachi complaints ko bhi sambhaale.

**`evening(events, limit)` likho.** Har complaint ek version ke paas hai, `"new"` ya `"old"`. Wo ya to jawab ka **intezaar** karti hai ya uska ek `kind` hai. Events order mein aate hain:

- `{"do": "came", "id": "M-1", "to": "new"}`: nayi complaint us version ko jaati hai aur intezaar karti hai.
- `{"do": "sorted", "id": "M-1", "by": "new", "kind": "late"}`: ek jawab aata hai. Wo tabhi gina jaata hai jab complaint band na ho, intezaar kar rahi ho, aur **usi** version ke paas ho. Warna use chhod do: jawab der se aa sakte hain.
- `{"do": "closed", "id": "M-1"}`: desk ka kaam khatam. Band complaint ko ab kuch nahi badalta.
- `{"do": "danger", "id": "M-1"}`: desk ek khatarnaak galti batata hai. Ye tabhi gina jaata hai jab complaint ka `kind` naye version se aaya ho. Complaint band ho sakti hai. Har complaint **ek hi baar** gini jaati hai.

Jaise hi `limit` **alag alag** complaints gini ja chuki hon, version 2 baaki poori shaam ke liye rok diya jaata hai, aur usi event par:

1. Har complaint jo naye version ke paas hai aur band nahi hai, intezaar mein ho ya nahi, purane version ko jaati hai. Wo phir se intezaar karti hai, bina kind ke.
2. Band complaints jaisi hain waisi rehti hain. Jinka kind naye version se aaya, unhe kisi insaan ko check karna hai.
3. Ab se har nayi complaint purane version ko jaati hai, `to` chahe jo kahe. Aage ke `danger` events kuch nahi badalte.

**Ek dict return karo** jismein hain:

- `stopped_at`: jis event ne roka uska number, 1 se ginkar, ya `None`;
- `given_again` aur `to_check`: rule 1 aur rule 2 ki IDs, dono complaints ke aane ke order mein;
- `open`: ek dict, ant mein har khuli complaint ki ID se `[version, kind]` tak, aur jab tak wo intezaar kare kind ki jagah `None`.
