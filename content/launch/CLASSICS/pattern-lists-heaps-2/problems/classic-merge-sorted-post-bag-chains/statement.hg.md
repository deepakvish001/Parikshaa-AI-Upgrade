Ek post office me `k` bags hain. Har bag ke parcels ek **chain** (linked list) me bandhe hain, PIN code ke hisaab se chhote se bade tak. Kuch chains khaali ho sakti hain.

Har parcel ek node hai jisme do fields hain: `pin` aur `next` (agla parcel). Tumhe har chain ka pehla node milta hai.

**Sirf `next` links badal kar saari chains ko PIN code ke hisaab se sorted ek chain me jodo, aur uska pehla node lautao.** Parcels ke liye naye nodes mat banao.

Function `mergeBags(heads)` likho (Python aur C me: `merge_bags`). Koi parcel na ho to `None`, `nullptr`, `null` ya `NULL` lautao.
