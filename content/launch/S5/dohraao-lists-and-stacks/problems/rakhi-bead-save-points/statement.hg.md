Raksha Bandhan se pehle Meena didi Jaipur me ek chhote stall par rakhiyan bechti hain. Har customer ke liye wo resham ki dori par moti piroti hain, ek baar me ek, aakhir me. Customers baar-baar mann badalte hain, isliye wo ek trick use karti hain: kisi bhi pal wo mann me ek chhoti **gaanth** baandh sakti hain, ek save point, aur baad me us par **wapas** ja sakti hain.

Har moti ka ek rang hai, `1` se `100000` tak ka ek number. Tumhe `q` commands milte hain, har line par ek:

- `+ c`: rang `c` ka moti dori ke aakhir me piro do.
- `S`: dori jaisi abhi hai, us par ek save point baandho.
- `B`: **sabse naye save point par wapas jao jo abhi bhi bacha hai**. Us save point ke baad piroya gaya har moti utar jaata hai, aur wo save point khud **khatam** ho jaata hai. Agar koi save point nahi hai, to kuch nahi hota.
- `?`: customer poochta hai ki dori par abhi kitne **alag rang** hain.

Save points ek ke baad ek baandhe ja sakte hain, beech me bina kisi moti ke bhi. Har `B` theek ek save point khatam karta hai, sabse naya wala.

**Har `?` ke liye jawab apni alag line par print karo.** Khaali dori par `0` rang hain.

Example ke liye: `+ 3`, `S`, `+ 5`, `S`, `+ 3`, `+ 7`, `?` 3 deta hai (rang 3, 5 aur 7). Phir `B` doosre save point par wapas jaata hai: dori phir se `3 5` hai, to `?` 2 deta hai. Ek aur `B` pehle save point par wapas jaata hai: sirf `3` bachta hai, aur `?` 1 deta hai.

Chaar functions likho: `addBead(c)`, `savePoint()`, `goBack()` aur `colourCount()` (Python aur C me: `add_bead`, `save_point`, `go_back`, `colour_count`). 80000 tak commands ho sakte hain. Ek `B` bahut saare moti utaar sakta hai, par saare commands milkar `O(q)` time me chalne chahiye, aur `colourCount()` ko rang shuru se nahi ginne chahiye.
