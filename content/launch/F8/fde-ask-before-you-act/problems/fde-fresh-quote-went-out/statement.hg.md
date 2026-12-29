Agent ki read calls turant chalao, par har write call owner ke yes ka intezaar kare.

Ek wholesaler ke agent ko "sirf dekhna" tha. Usne `get_fresh_quote` call kiya, aur nau mills ko rate poochhne wali mail chali gayi.

**`run_turn(calls, kinds, desk)` likho.**

- `calls`: wo calls jo model ek turn mein karna chahta hai, kram se. Har ek dict hai jisme `id`, `tool` aur `args` hain.
- `kinds`: ek table jo tool ke liye `"read"` ya `"write"` batati hai.
- `desk.run(call)` call karta hai aur uska result, ek text, lautata hai.
- `desk.ask(call)` call owner ko dikhata hai. Ye `"yes"`, `"no"`, ya `None` lautata hai jab usne abhi jawab nahi diya.

Calls ko kram se lo:

1. Jis tool ka kind `"read"` hai wo turant chalta hai. Owner se poochha nahi jaata.
2. Baaki sab write hai, **wo tool bhi jo table mein nahi hai**. Poochho, aur sirf `"yes"` ke baad chalao.
3. Jab owner ne kisi write ka jawab nahi diya, to wo write ruki rehti hai, aur **is turn ki har baad wali write bhi bina poochhe ruki rehti hai**. Baad ke reads phir bhi chalte hain.

**Ek list return karo jisme har call ke liye ek dict ho, usi kram mein:** `{"status": "done", "result": ...}`, no ke baad `{"status": "refused"}`, ya `{"status": "waiting"}`.
