**`server.js` me do routes likho**: ek form jo har workshop code ko billing ke ek item se jode, aur us form ko save karna.

Workshop job card par `OIL-CHG` likhta hai; billing sirf `SV-1001 Engine oil and filter` jaanta hai. Har naye code par front office ke Sunil ko tumhe mail karke ek din rukna padta hai.

`mapping.js` me workshop ke codes, billing ke items aur mapping hain.

**`GET /mapping`**: ek form, jisme har workshop code ka ek select hai, aur button `Save`.

- Select ka `label` aur `name` code hi hain. Bina item wale codes pehle, baaki `codes` ke kram me.
- Options: khaali value wala `— choose —`, phir items: value `id`, text jaise `SV-1001 Engine oil and filter`. Saved item chuna hua hai.
- `active: false` wala item withdrawn hai. Use sirf wahin do jahan wo pehle se saved hai, naam ke baad ` (withdrawn)` ke saath.
- Hidden field `version` me mapping ka version hai.

**`POST /mapping`** saare badlaav save karta hai, ya ek bhi nahi.

| | |
|---|---|
| Sahi | `version` 1 badhta hai; `303`, `/mapping?saved=1` par, jahan `role="status"` me `Saved.` likha hai |
| `version` abhi wala nahi: kisi aur ne save kar diya | `409`, aur page us mapping ke saath jo ab hai |
| **Badle hue** code ka item nahi, ya aisa jo billing deta hi nahi | `422`, aur page me sab waisa jaisa Sunil ne chuna. Aise har code ke liye: `OIL-CHG needs a billing item.` |

- Dono mana `role="alert"` wale element me; `409` ke words tumhare.
- Bina badla code galti nahi hai, chahe item na ho ya withdrawn ho.
- Jo code bheja nahi gaya wo waisa hi rehta hai. Jo field code nahi, use chhod do.

`page.js` `page(title, body)` aur `esc(text)` deta hai. Server `process.env.PORT` par sunta hai; `express` use kar sakte ho.
