Vadodara ki ek food delivery ko ek customer likhta hai: "Isme nuts the, mere bete ko allergy hai!" Complaint sorter ka version 2 message padhta hai aur use `late` mark kar deta hai. Desk par Harshal ko ye ittefaaq se dikhta hai. Use ek laal button chahiye, aur wo turant sahi sawaal poochhta hai: "Jab hum version 2 rokenge, to jo complaints uske paas hain unka kya hoga?" Tumhare paas ek shaam events ki list ke roop mein hai, aur tum nikaalte ho ki aise button ko kya karna chahiye.

**`evening(events, limit)` likho.** Har complaint ek version ke paas hai, `"new"` ya `"old"`, aur ya to jawab ka **intezaar** karti hai ya uska ek `kind` hai. Events order mein aate hain:

- `{"do": "came", "id": "M-1", "to": "new"}`: nayi complaint, us version ko di gayi. Wo intezaar karti hai.
- `{"do": "sorted", "id": "M-1", "by": "new", "kind": "late"}`: ek jawab aata hai. Wo tabhi gina jaata hai jab complaint band na ho, intezaar kar rahi ho, aur **usi** version ke paas ho. Warna use chhod do: jawab der se aa sakte hain.
- `{"do": "closed", "id": "M-1"}`: desk ka kaam us par khatam. Band complaint ko ab kuch nahi badalta.
- `{"do": "danger", "id": "M-1"}`: desk ek khatarnaak galti batata hai. Ye tabhi gina jaata hai jab complaint ka `kind` naye version se aaya ho; complaint band ho sakti hai. Har complaint **ek hi baar** gini jaati hai.

Jaise hi `limit` **alag alag** complaints gini ja chuki hon, version 2 rok diya jaata hai, theek usi event par aur baaki poori shaam ke liye:

1. Har complaint jo naye version ke paas hai aur band nahi hai, intezaar mein ho ya nahi, purane version ko di jaati hai aur phir se intezaar karti hai, bina kind ke.
2. Band wali jaisi hain waisi rehti hain. Par jinka kind naye version se aaya, unhe kisi insaan ko dekhna hai.
3. Ab se aane wali har complaint purane version ko jaati hai, `to` chahe jo kahe. Aage ke `danger` events kuch nahi badalte.

Ek dict return karo: `stopped_at` (jis event ne roka uska number, 1 se ginkar, ya `None`), `given_again` (niyam 1 ki IDs) aur `to_check` (niyam 2 ki IDs), dono complaints ke aane ke order mein, aur `open`: ant mein har khuli complaint ke liye `[version, kind]`, aur jab tak wo intezaar kare kind ki jagah `None`.
