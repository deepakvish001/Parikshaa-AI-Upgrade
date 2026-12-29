Fail hue messages phir se chalao, har truck ke kram mein, aur purani setting wapas mat laao.

Ek dairy refrigerated trucks mein paneer bhejti hai. Jo messages hamara program padh nahi paaya, wo **dead letters** bana kar alag rakhe gaye. Kisi ne sab replay kar diye: trucks pichhle mangalvaar ke temperature par laut gaye, aur paneer jam gaya.

Letter ek dict hai jisme `id`, `truck`, `n` (truck ka apna number, bada matlab baad ka), `kind`, `value` aur `tries` hain. Do kinds hain:

- `"target"`: truck ka naya target temperature. Sirf sabse baad wala matter karta hai.
- `"opened"`: darwaza `value` baar khula. Har ek matter karta hai, chahe kitna purana ho: driver ko uske paise milte hain.

**`replay(letters, desk)` likho.** `desk` ke do methods hain:

- `desk.newest(truck)`: truck ke record mein abhi sabse naye `"target"` ka `n`, koi na ho to `0`;
- `desk.apply(letter)`: letter ko record mein likhta hai. Chal gaya to `True`, phir fail hua to `False` lautata hai.

`letters` kisi khaas kram mein nahi. **Ek truck ke letters sabse chhote `n` se upar ki taraf** chalao; trucks ki baari jaise chaho.

- Jis `"target"` ka `n`, `desk.newest(truck)` se bada nahi, use `apply` ke bina chhod do.
- Baaki har letter apply karo. Fail ho to wo dead letter rehta hai, `tries` ek zyada, aur **usi truck ke saare baad ke letters waise hi rehte hain**, bina chhue.

**Jo letters dead letter bane rahe unhe return karo**, kisi bhi kram mein.
