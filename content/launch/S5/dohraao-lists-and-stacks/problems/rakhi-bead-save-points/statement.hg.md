Save points wali motiyon ki dor rakho jin par wapas ja sako, aur batao usme kitne rang hain.

Rang `1` se `100000` tak number hai. `q` commands hain:

- `+ c`: `c` rang ka moti end me pirao.
- `S`: abhi wali dor par save point lagao.
- `B`: **bache hue sabse naye save point** par wapas jao. Uske baad piroye moti utar jaate hain, aur wo save point **khatam** ho jaata hai. Save point na ho to kuch nahi.
- `?`: dor par abhi kitne **alag rang** hain.

Save points bina beech me moti ke lagaatar lag sakte hain.

**Har `?` ka jawab alag line par print karo.** Khaali dor me `0` rang.

Jaise `+ 3`, `S`, `+ 5`, `S`, `+ 3`, `+ 7`, `?` 3 deta hai (rang 3, 5 aur 7). `B` ke baad `3 5`, to `?` 2. Ek aur `B` ke baad `3`: 1.

`addBead(c)`, `savePoint()`, `goBack()` aur `colourCount()` likho (Python aur C me: `add_bead`, `save_point`, `go_back`, `colour_count`). 80000 commands hain, sab milakar `O(q)` time me chalein, aur `colourCount()` shuru se na gine.
