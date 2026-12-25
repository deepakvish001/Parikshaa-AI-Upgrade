Kanpur ki ek biscuit factory bhare hue pallets ko ek unche dher me rakhti hai. Ek khaas lift dher me kahin se bhi pallet nikaal sakti hai. Uske upar wale pallets neeche sarak jaate hain aur unka kram wahi rehta hai.

Tumhe `q` operations milte hain, ek ke baad ek:

- `put w`: `w` weight ka pallet sabse upar rakho.
- `top`: sabse upar wala pallet nikaalo.
- `heavy`: sabse bhaari pallet nikaalo. Agar kai barabar bhaari hain, to wo lo jo **top** ke sabse paas hai.
- `light`: sabse halka pallet nikaalo. Agar kai barabar halke hain, to wo lo jo **bottom** ke sabse paas hai.

**Har `top`, `heavy` aur `light` ke liye nikaale gaye pallet ka weight batao**, ya dher khaali ho to `-1`.

Function `palletPile(ops)` likho (Python aur C me: `pallet_pile`) jo ye jawab kram se lautaye.
