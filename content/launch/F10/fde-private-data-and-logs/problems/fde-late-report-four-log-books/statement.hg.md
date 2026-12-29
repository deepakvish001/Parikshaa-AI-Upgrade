Ek booking request ko aise sambhalo ki ek hi ID har system call aur har log line se guzre.

Patient apni late report ke liye poochhta hai. Lab ka helpdesk chaar log books padhta hai, aur koi nahi jaanta ki kaunsi lines ek hi booking ki hain.

**`serve(request, desk)` likho.** `request` mein `path` hai, uske `headers`, aur `needs`, yaani kram se call karne wale systems. `desk` ye deta hai:

- `desk.new_id()`: nayi ID banata hai. Zaroorat ho tabhi call karo, ek request ke liye do baar kabhi nahi.
- `desk.call(system, headers)`: ek system ko call karke uska status, ek number, lautata hai.
- `desk.log(line)`: tumhare log mein ek dict likhta hai.

1. Caller `X-Request-Id` header mein ID bhej sakta hai, header ka naam **chhote aur capital letters ke kisi bhi mel** mein. Use tab lo jab usmein 8 se 36 characters hon, har ek English letter, digit ya `-`. Warna nayi banao: ajeeb ID log mein jhoothi lines likh sakti hai.
2. Log karo `{"id": …, "event": "in", "path": …}`.
3. `needs` ke har system ke liye: use `{"X-Request-Id": id}` headers ke saath call karo, phir log karo `{"id": …, "event": "call", "to": system, "status": …}`. Pehle aise status ke baad jo `200` nahi, aur call mat karo.
4. Aakhri status `200` hai agar har call ne `200` diya, warna `502`. Log karo `{"id": …, "event": "out", "status": …}`.
5. **`{"status": …, "headers": {"X-Request-Id": id}}` return karo**, failure ke baad bhi.
