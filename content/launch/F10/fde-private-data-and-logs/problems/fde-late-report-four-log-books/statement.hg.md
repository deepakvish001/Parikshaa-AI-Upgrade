"Meri maa ki report kahan hai?" Iska jawab dene ke liye lab ka helpdesk abhi chaar log books padhta hai: booking desk ki, patient list ki, testing machines ki aur SMS service ki. Koi nahi bata sakta ki kaunsi lines ek hi booking ki hain.

Tum booking desk ka hissa likhoge, taaki ek hi ID sab jagah se guzre.

**`serve(request, desk)` likho.** `request` mein `path` hai, uske `headers` hain, aur `needs` hai, yaani wo systems jinhe kram se call karna hai. `desk` tumhe ye deta hai:

- `desk.new_id()` ek nayi ID banata hai. Ise tabhi call karo jab zaroorat ho, aur ek request ke liye do baar kabhi nahi.
- `desk.call(system, headers)` ek system ko call karta hai aur uska status, ek number, lautata hai.
- `desk.log(line)` tumhare log mein ek dict likhta hai.

1. Ho sakta hai caller ne `X-Request-Id` header mein ID bheji ho, jiska naam **chhote aur capital letters ke kisi bhi mel** mein likha ho sakta hai. Use tab lo jab usmein 8 se 36 characters hon aur har ek English letter, digit ya `-` ho. Warna use phenk do aur nayi banao: ajeeb ID log mein jhoothi lines likh sakti hai.
2. Log karo `{"id": …, "event": "in", "path": …}`.
3. `needs` ke har system ke liye: use `{"X-Request-Id": id}` headers ke saath call karo, phir log karo `{"id": …, "event": "call", "to": system, "status": …}`. Pehle aise status ke baad jo `200` nahi hai, aur koi system call mat karo.
4. Aakhri status `200` hai agar har call ne `200` diya, warna `502`. Log karo `{"id": …, "event": "out", "status": …}`.
5. Return karo `{"status": …, "headers": {"X-Request-Id": id}}`, failure ke baad bhi: yahi number patient phone par padhkar batata hai.
