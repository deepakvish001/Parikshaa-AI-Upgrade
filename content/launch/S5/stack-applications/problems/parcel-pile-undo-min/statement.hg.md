Itarsi railway parcel office me Ramesh ek trolley par parcels ek ke upar ek rakhta hai. Sirf sabse upar wala parcel utaara ja sakta hai. Clerk baar-baar poochhta hai: **"abhi trolley par sabse halka parcel kitna hai?"** Aur jab Ramesh galti karta hai, clerk kehta hai **"undo"**, aur aakhri badlaav ulat diya jaata hai.

Tumhe `q` commands milte hain, har line par ek:

- `+ w`: `w` weight ka ek parcel sabse upar rakho.
- `-`: sabse upar wala parcel utaaro. Agar trolley khaali hai, to kuch nahi hota, aur ye command badlaav **nahi** hai.
- `u`: undo. Sabse naya badlaav (ek `+` ya ek `-` jisne sach me parcel hilaya) jo abhi tak undo nahi hua, use ulat do. `+` ko undo karna us parcel ko phir utaar deta hai; `-` ko undo karna wahi parcel wapas upar rakh deta hai. Agar aisa koi badlaav nahi hai, to kuch nahi hota.
- `?`: trolley ke sabse halke parcel ka weight print karo, ya `EMPTY` agar koi parcel nahi hai.

Undo khud badlaav nahi hai: use kabhi undo nahi kiya ja sakta. Lagaatar do undo do sabse naye badlaavon ko ek ke baad ek ulat dete hain. Jaise, `+ 5`, `+ 3`, `-`, `u`, `u` ke baad trolley par sirf 5 weight wala parcel hai.

**Har `?` ke liye jawab alag line me print karo.**

Chaar functions likho: `pushParcel(w)`, `popParcel()`, `undoLast()` aur `lightest()` (Python aur C me: `push_parcel`, `pop_parcel`, `undo_last`, `lightest`). Khaali trolley ke liye `lightest()` `-1` lautata hai. Har function `O(1)` time le: 200000 tak commands aur bahut ooncha pile ho sakta hai, isliye har `?` par pile scan karna bahut dheema hai.
