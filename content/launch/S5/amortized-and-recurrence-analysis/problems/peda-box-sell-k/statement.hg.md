Mathura ki Gupta Sweets me taaze peda boxes counter par ek oonchi **pile** me rakhe jaate hain. Har box par ek number likha hai. Dukaan ka ladka Shyam pile ke sirf **upar** tak pahunch sakta hai.

Din me `q` commands hain:

- `add w`: kitchen se number `w` wala naya box aata hai. Shyam use pile ke **upar** rakhta hai. Ye **1 unit** kaam hai.
- `sell k`: ek customer `k` boxes chahta hai. Shyam boxes **upar se** ek-ek karke bechta hai, jab tak `k` boxes na bik jaayein ya pile khaali na ho jaaye. Jo box wo sach me bechta hai, wo **1 unit** kaam hai. Agar pile me `k` se kam boxes hain, to wo sab bech deta hai aur customer jo hai wahi le leta hai; maangne ki koi cost nahi.

Tyohaar par customers bahut bade numbers maangte hain, to `k` `10^9` tak bada ho sakta hai, tab bhi jab pile me 3 boxes hon.

**Saare commands ke baad kul kaam ke units print karo. Doosri line par pile ke upar wale box ka number print karo, ya `EMPTY` agar pile khaali hai.**

Functions `addBox(w)` aur `sellBoxes(k)` likho (Python aur C me: `add_box` aur `sell_boxes`). `sellBoxes(k)` boxes bechta hai, unka kaam ek counter me jodta hai, aur lautata hai ki usne kitne boxes beche.

Ek `sell` mehenga ho sakta hai, par tumhara poora program phir bhi tez khatam hona chahiye. `k` baar loop mat chalao.
