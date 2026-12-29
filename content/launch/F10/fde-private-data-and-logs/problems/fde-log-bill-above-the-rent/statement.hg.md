Ek pathology lab ka log store line ke hisaab se bill karta hai, aur pichhle mahine wo kiraye se bhi mehenga pada. Phir kisi ne das mein se ek line rakhna shuru kiya. Bill gir gaya, aur agli failure samjhayi nahi ja saki: jo lines kahaani batati thi wo baaki nau mein thi.

Tum **poori requests** rakhoge: saari dilchasp wali aur thodi si normal wali. `Keeper` class likho, jo har line ko aate hi dekhti hai.

- `Keeper(percent, slow_ms, bucket)`: `bucket(id)` 0 se 99 tak ek number deta hai, ek hi ID ke liye hamesha wahi.
- `take(line)`: agli line leta hai aur un lines ki list lautata hai jo **abhi** likhni hain, jis kram mein wo aayi thi. List khaali ho sakti hai.
- `close()`: ant mein ek baar call hota hai, jab app band hota hai, aur likhne wali aakhri lines lautata hai.

Ek line mein `n` hai (uska number, badhta hua), `id` (request, ya `None`), `level`, `event`, aur `ms` jab wo request ka `end` ho. Levels hain `debug`, `info`, `warn` aur `error`.

1. Jis line ki `id` `None` hai wo kisi request ki nahi. Use turant likho, par `debug` ho to chhod do.
2. Request ki lines tab tak roko jab tak pata na chale ki wo kaisi thi.
3. Jab `error` level ki line aaye, to is request ki saari ruki hui lines likho, `debug` bhi, aur ye line bhi. Uske baad is request ki har line turant likho, uske `end` tak.
4. Jab `end` aaye aur koi `error` nahi tha, to request rakho agar uska `ms` `slow_ms` ya zyada hai, **ya** uski koi line `warn` hai (`end` line bhi ginti hai), **ya** `bucket(id) < percent` hai. Rakhne ka matlab hai `debug` chhodkar uski saari lines likhna. Warna kuch mat likho.
5. `end` ke baad request khatam. Wahi ID phir aaye to wo nayi request hai.
6. `close()` abhi tak ruki saari lines lautata hai, `debug` bhi, `n` se sorted: jis request ka `end` nahi aaya, shayad usi ke dauraan app gir gaya.
