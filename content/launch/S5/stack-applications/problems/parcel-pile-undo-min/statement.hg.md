Trolley par parcels ka stack hai; sirf upar wala hataya ja sakta hai. `q` commands process karo:

- `+ w`: wazan `w` ka parcel upar rakho;
- `-`: upar wala hatao. Khaali trolley par kuch nahi hota, aur ye badlaav **nahi** ginta;
- `u`: sabse naya abhi tak undo na hua badlaav (`+`, ya wo `-` jisne sach me parcel hataya) undo karo. `+` undo karne se wo parcel hat-ta hai; `-` undo karne se wahi parcel wapas. Koi na ho to kuch nahi;
- `?`: trolley ka sabse halka wazan print karo, ya `EMPTY`.

Undo badlaav nahi, isliye wo undo nahi ho sakta: do undo do sabse naye badlaav ulte karte hain. `+ 5`, `+ 3`, `-`, `u`, `u` ke baad sirf 5 wala parcel bachta hai.

**Har `?` ka jawab print karo.**

Chaar functions likho: `pushParcel(w)`, `popParcel()`, `undoLast()` aur `lightest()` (Python aur C me: `push_parcel`, `pop_parcel`, `undo_last`, `lightest`). Khaali trolley par `lightest()` `-1` lautaata hai. Har function `O(1)` ka ho: 200000 commands aur uncha dher ho sakta hai.
