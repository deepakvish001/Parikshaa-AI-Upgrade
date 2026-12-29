Chhat `r` rows aur `c` columns ke tiles ki grid hai; tile `(i, j)` ki height `h[i][j]` hai. Itni baarish hoti hai ki aur paani ruk hi nahi sakta.

- Paani un tiles ke beech behta hai jinki **side** judi ho, sirf kona nahi.
- Wo chhat se sirf **bahari kinare** se gir sakta hai (pehli ya aakhri row ya column).
- Isliye tile par paani us sabse neeche level tak rukta hai jis par use bahar ka raasta mil sake. Kinare ki tile par paani nahi rukta.

Water level `L` aur height `h` wali tile par `L > h` ho to `L − h` units rukte hain. **Har chhat ke liye ruka kul paani aur paani wali tiles ki ginti print karo.**

`t` chhatein hain. `trappedWater(h)` function likho (Python aur C me: `trapped_water`) jo ek chhat ke dono numbers lautaaye. Chhat me `10^5` tiles ho sakti hain, isliye kuch na badalne tak baar baar bharna bahut slow hai. Total `2147483647` paar kar sakta hai: 64-bit integers use karo.
