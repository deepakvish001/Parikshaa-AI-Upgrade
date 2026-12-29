Ek dairy refrigerated trucks mein paneer bhejti hai. Ek hafte tak hamara program naye boxes ke messages padh nahi paaya aur unhe **dead letters** bana kar alag rakhta gaya. Ab padh sakta hai. Kal dairy mein kisi ne "replay all" daba diya: kai trucks pichhle mangalvaar ke temperature par laut gaye, aur paneer jam gaya.

Har letter ek dict hai jisme `id`, `truck`, `n` (truck ka apna number, bada matlab baad ka), `kind`, `value` aur `tries` hain. Do kinds hain:

- `"target"`: truck ka naya target temperature. Sirf sabse baad wala matter karta hai.
- `"opened"`: darwaza `value` baar khula. Har ek matter karta hai, chahe kitna purana ho, kyunki driver ko uske paise milte hain.

**`replay(letters, desk)` likho.** `desk` ke do methods hain:

- `desk.newest(truck)`: us sabse naye `"target"` ka `n` jo truck ke record mein abhi hai, koi na ho to `0`;
- `desk.apply(letter)`: letter ko record mein likhta hai. Chal gaya to `True` lautata hai, aur phir fail hua to `False`.

**Ek truck ke letters sabse chhote `n` se upar ki taraf** chalao; list kisi khaas kram mein nahi hai. Trucks ki baari tum jaise chaho.

- Jis `"target"` ka `n`, `desk.newest(truck)` se bada nahi hai, wo purana ho chuka hai: use `apply` ke bina chhod do.
- Baaki har letter apply karo. Fail ho to letter dead letter hi rehta hai, `tries` ek zyada, aur **usi truck ke saare baad ke letters waise hi rehte hain**, bina chhue, agle run ke liye.

Jo letters dead letter bane rahe unhe return karo, kisi bhi kram mein.
