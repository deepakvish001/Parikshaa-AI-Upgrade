Parcel address ke subword **pieces** par lage BIO tags ko poore shabdon ke typed **spans** me badlo. `##` se shuru hone wala piece apne pichhle piece se chipka hota hai: `ram ##pur road` do shabd hain, `rampur` aur `road`.

Tags `O` (kuch nahi), `B-X` (`X` type ka hissa yahan shuru) aur `I-X` (`X` type ka hissa jaari) hain. Inhe baayein se daayein padho:

- `B-X` hamesha `X` type ka naya span kholta hai.
- `I-X` span ko lamba karta hai agar **theek pichhla** piece `X` type ke span me hai. Baaki har haalat me (pehla piece, `O` ke baad, doosre type ke baad) wo `X` type ka naya span kholta hai, jaise wo `B-X` ho.
- `O` kisi span ka nahi.

Phir pieces se poore shabdon par jao. Span ko har wo shabd milta hai jisme uska **kam se kam ek piece** hai. Do spans ek hi shabd chahein to **pehle wala** span use rakhta hai aur baad wala wo shabd kho deta hai. Jis span me koi shabd nahi bacha, use hata do.

**`read_label(pieces, tags)` likho.** Dono same length ki strings ki lists hain. Baayein se daayein `(type, first, last, text)` ki list return karo: `first` aur `last` uske pehle aur aakhri shabd ke number hain (shabd 0 se gine jaate hain, `last` shamil hai), aur `text` uske shabd ek space se jude hue, `##` marks ke bina.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
