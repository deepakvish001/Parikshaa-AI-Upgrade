Web page tabhi fetch karo jab uska address, aur har redirect ka address, allowed ho.

Ek grocer ke agent ne nakli page `https://rates.mandi.example.free-page.example/daily` khol liya. Check bas itna tha ki address `https://rates.mandi.example` se shuru hota hai ya nahi.

**`open_page(web, rules, url)` likho.** Har rule ek dict hai jisme `host` aur `path` hain. `web.get(url)` page laata hai aur `{"status": ...}` return karta hai; status `301`, `302`, `303`, `307` ya `308` ho to `"to"` bhi hota hai, yaani aage kis address par jaana hai. `urlsplit`, `urljoin` aur `unquote` tumhare liye import kiye hue hain.

Address **allowed** hai jab ye sab sahi ho:

1. Usme sirf `!` se `~` tak ke characters hain aur koi `\` nahi.
2. Scheme `https`, port hai hi nahi ya `443`, aur `//` aur path ke beech koi `@` nahi.
3. Path ke `%xx` ko **ek baar** decode karo (`unquote`). Result mein na `%` ho, na `\`, aur slashes ke beech koi hissa `..` na ho. Khaali path `/` hai.
4. Host aur path dono ek hi rule par baithein:
   - **Host**: chhote letters mein aur ant ke ek dot ke bina, wo `host` ke barabar hai. Jo `host` `*.` se shuru ho wo har us naam par baithta hai jo baaki hisse par khatam ho, dot ke saath: `*.mandi.example` `pune.mandi.example` par, `mandi.example` par nahi.
   - **Path**: decoded path `path` ke barabar hai ya uske neeche hai: `/daily` `/daily` aur `/daily/dal` par baithta hai, `/daily-old` par nahi. Path `/` sab par baithta hai.

Address **har fetch se pehle** jaancho. Redirect ke baad agla address `urljoin(url, to)` hai, jisme `url` abhi fetch hua address hai. Zyada se zyada 5 redirects follow karo.

Inme se ek **return karo**:

- Aakhri page ke liye `{"ok": True, "status": ..., "url": ...}`.
- Pehle address ke liye jo allowed nahi hai `{"ok": False, "blocked": address}`, bina use fetch kiye.
- Chhatha redirect aane par `{"ok": False, "why": "too many"}`.
