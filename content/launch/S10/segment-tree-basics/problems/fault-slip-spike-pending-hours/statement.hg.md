Ek sub-division office apni khuli fault slips ek spike par dher me rakhta hai. Din ki diary me `n` slots hain, aur slot `i` me ek number `slot[i]` hai:

- `slot[i] > 0`: ek nayi fault slip dher ke **upar** rakhi jaati hai. Us kaam me `slot[i]` ghante lagte hain.
- `slot[i] < 0`: ek crew **upar se** `-slot[i]` slips uthakar poori karti hai. Agar slips kam hain, to saari utha leti hai.
- `slot[i] = 0`: kuch nahi hota.

Diary baar baar sudhaari jaati hai. Tumhe `q` events milte hain, isi kram me:

- `1 i x`: slot `i` dobara likha gaya, ab `slot[i] = x`.
- `2 l r`: **khaali dher** se shuru karo aur slots `l, l+1, ..., r` kram se chalao. **Dher par bachi slips ke kul ghante print karo.**

Function `pendingHours(slot, events)` likho (Python aur C me: `pending_hours`) jo type 2 events ke jawab lautaye.
