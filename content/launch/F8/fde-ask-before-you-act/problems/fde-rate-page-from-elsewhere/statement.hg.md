Ek wholesale grocer ka agent din ke rates teen web pages se padhta hai. Ek subah usne `https://rates.mandi.example.free-page.example/daily` khola, ek page jo kisi ne asli jaisa dikhne ke liye banaya tha, aur poore hafte ka plan uske rates se bana diya. Check bas itna tha: "kya address `https://rates.mandi.example` se shuru hota hai?"

**`open_page(web, rules, url)` likho.** Har rule ek dict hai jisme `host` aur `path` hain. `web.get(url)` page laata hai aur `{"status": ...}` return karta hai; status `301`, `302`, `303`, `307` ya `308` ho to `"to"` bhi hota hai, yaani aage kis address par jaana hai.

Address **allowed** hai jab ye sab sahi ho:

1. Usme sirf `!` se `~` tak ke characters hain aur koi `\` nahi.
2. Scheme `https` hai, port hai hi nahi ya `443` hai, aur `//` aur path ke beech koi `@` nahi hai.
3. Path ke `%xx` ko **ek baar** decode karo (`unquote`). Result mein na `%` ho, na `\`, aur use slashes par kaato to koi hissa `..` na ho. Khaali path `/` hai.
4. Kisi ek rule mein dono baithein. **Host**: chhote letters mein aur ant ke ek dot ke bina, wo `host` ke barabar hai. Jo `host` `*.` se shuru hota hai wo har us naam ke liye hai jo baaki hisse par khatam hota hai, dot ke saath: `*.mandi.example` `pune.mandi.example` par baithta hai, par `mandi.example` par nahi. **Path**: decoded path `path` ke barabar hai ya uske neeche hai: `/daily` `/daily` aur `/daily/dal` par baithta hai, par `/daily-old` par nahi. Path `/` sab par baithta hai.

Address **har fetch se pehle** jaancho. Redirect ke baad agla address `urljoin(url, to)` hai, jahan `url` wo address hai jo abhi fetch hua. Zyada se zyada 5 redirects follow karo.

Aakhri page ke liye `{"ok": True, "status": ..., "url": ...}` return karo, ya pehle address ke liye jo allowed nahi hai `{"ok": False, "blocked": address}`, bina use fetch kiye, ya chhatha redirect aane par `{"ok": False, "why": "too many"}`. `urlsplit`, `urljoin` aur `unquote` tumhare liye import kiye hue hain.
