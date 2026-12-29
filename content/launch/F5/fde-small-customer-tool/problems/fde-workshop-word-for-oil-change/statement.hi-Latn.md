Workshop job card par `OIL-CHG` likhta hai; billing sirf `SV-1001 Engine oil and filter` jaanta hai. Workshops har kuch hafte me naya code bana lete hain, aur har baar front office ke Sunil tumhe mail karke ek din intezaar karte hain. Unhe ek page do.

`mapping.js` me workshop ke codes, billing ke items aur mapping hain. **`server.js` me dono routes likho.**

**`GET /mapping`**: ek form, jisme har workshop code ka ek select hai, aur button `Save`.

- Select ka `label` aur `name` dono code hi hain. Jin codes ka item nahi hai wo pehle; baaki kram `codes` wala.
- Options: khaali value ke saath `— choose —`, phir items: value unki `id`, text jaise `SV-1001 Engine oil and filter`. Saved item chuna hua hai.
- `active: false` wala item billing ne wapas le liya hai. Wo sirf wahin milta hai jahan pehle se laga hai, naam ke baad ` (withdrawn)` ke saath.
- Hidden field `version` me mapping ka version hai.

**`POST /mapping`** saare badlaav save karta hai, ya ek bhi nahi.

| | |
|---|---|
| Sahi | `version` 1 badhta hai; `303`, `/mapping?saved=1` par, jahan `role="status"` me `Saved.` likha hai |
| `version` abhi wala nahi | Kisi aur ne save kar diya. `409`, aur page us mapping ke saath jo ab hai |
| **Badle hue** code ka item nahi, ya aisa jo billing deta hi nahi | `422`, aur page me sab waisa jaisa Sunil ne chuna. Aise har code ke liye: `OIL-CHG needs a billing item.` |

Dono baar mana karne ki baat `role="alert"` wale element me hai; pehle wale ke words tumhare. Jo code badla nahi wo galti nahi hai, chahe uska item abhi ho hi na, ya withdrawn ho. Jo code bheja nahi gaya wo waisa hi rehta hai; jo field code nahi hai use chhod do.

`page.js` `page(title, body)` aur `esc(text)` deta hai. Server `process.env.PORT` par sunta hai; `express` use kar sakte ho.
