Ek courier office har parcel ka address ek tagging model se padhta hai. Label chhote **pieces** mein kata hota hai, aur model har piece ke neeche ek tag likhta hai. Jo piece `##` se shuru ho, wo apne se pehle wale piece se juda hai: `ram ##pur road` do words hain, `rampur` aur `road`.

Tags hain `O` (kuch nahi), `B-X` (type `X` ka hissa yahan shuru) aur `I-X` (type `X` ka hissa aage chal raha hai). Tumhara kaam hai inhe **spans** mein badalna, har span ka ek type.

Tags ko left se right padho:

- `B-X` hamesha type `X` ka naya span kholta hai.
- `I-X` span ko lamba karta hai agar **theek pehle wala** piece type `X` ke span mein hai. Baaki har haal mein (pehla piece, `O` ke baad, doosre type ke baad) ye type `X` ka naya span kholta hai, jaise `B-X` ho.
- `O` kisi span mein nahi hota.

Phir pieces se poore words par jao. Span ko har wo word milta hai jismein uska **kam se kam ek piece** ho. Agar do spans ek hi word chahte hain, to **pehle wala** span use rakhta hai aur baad wala us word ko kho deta hai. Jis span ke paas koi word na bache, wo hata diya jaata hai.

**`read_label(pieces, tags)` likho.** Dono barabar length ki strings ki lists hain. Left se right `(type, first, last, text)` ki list return karo: `first` aur `last` uske pehle aur aakhri word ke number hain (words 0 se gine jaate hain, `last` shaamil hai), aur `text` uske words hain, beech mein ek space, `##` ke nishaan ke bina.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
