Log lines aate hue tay karo ki kaunsi **poori requests** likhni hain: saari dilchasp wali aur thodi si normal wali.

Ek pathology lab apne log store ko line ke hisaab se paise deti hai, kiraye se bhi zyada. Das mein se ek line rakhna sasta tha, par agli failure samjhane wali lines kho gayi.

**`Keeper` class likho.**

- `Keeper(percent, slow_ms, bucket)`: `bucket(id)` 0 se 99 tak ek number deta hai, ek ID ke liye hamesha wahi.
- `take(line)`: agli line leta hai. **Jo lines abhi likhni hain unki list return karo**, jis kram mein aayi thi. Khaali ho sakti hai.
- `close()`: ant mein ek baar call hota hai. **Likhne wali aakhri lines return karo.**

Line mein `n` hai (uska number, badhta hua), `id` (request, ya `None`), `level` (`debug`, `info`, `warn` ya `error`), `event`, aur `ms` jab wo request ka `end` ho.

1. `id` `None` ho to line turant likho, par `debug` ho to chhod do.
2. Baaki lines tab tak roko jab tak pata na chale ki request kaisi thi.
3. Jab `error` wali line aaye, to is request ki saari ruki lines likho, `debug` bhi, aur ye line bhi. Uske baad iski har line turant likho, `end` tak.
4. Jab `end` aaye aur pehle koi `error` na tha, to request rakho agar uska `ms` `slow_ms` ya zyada hai, **ya** uski koi line `warn` hai (`end` bhi ginti hai), **ya** `bucket(id) < percent` hai. Tab `debug` chhodkar uski saari lines likho. Warna kuch mat likho.
5. `end` ke baad request khatam. Wahi ID baad mein aaye to wo nayi request hai.
6. `close()` abhi tak ruki saari lines lautata hai, `debug` bhi, `n` se sorted.
