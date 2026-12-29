**`money` rupaye ke bonus me se har coolie ko kitne rupaye milte hain, batao.** `n` coolies hain, aur coolie `i` ne `bags[i]` bag uthaye.

Saare bags ka jod `total` maano. Coolie `i` ka fair hissa `money × bags[i] / total` rupaye hai, jo poora number na bhi ho.

- Sirf poore rupaye diye jaate hain. Pehle har coolie ko fair hissa **neeche round karke** milta hai.
- Bache hue rupaye **ek-ek karke** un coolies ko jaate hain jinka kata hua fraction sabse bada hai.
- Agar do kate hue fractions bilkul barabar hain, to list me pehle aane wale coolie ko pehle milta hai.

Function `shareBonus(money, bags)` likho (Python aur C me: `share_bonus`) jo `n` payments list ke kram me lautaye.
