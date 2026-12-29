Chats ki queue ko limited model calls mein nipatao, aur har chat ki sabse achhi request rakho.

Travel desk ke paas aaj raat thodi hi model calls bachi hain. Kal ek chat, jisme koi ummeed nahi thi, saari calls kha gayi, aur jis agent ne use sambhaala use nahi dikha ki model ne kya samjha tha.

**`clear_queue(model, chats, max_tries, calls)` likho.** `chats` mein chat IDs usi kram mein hain jisme wo aayi. `max_tries` ek chat ki zyada se zyada calls hain, `calls` sab ki mila kar.

`model.ask(chat, errors)` ek chat ke liye ek call hai. Ye `{"request": ..., "errors": [...]}` lautata hai, ya `None` jab call time out ho gayi. `errors` mein is chat ke **pichhle jawab** ki errors do, `[]` jab ab tak koi jawab nahi aaya.

**Kram.** Rounds mein kaam karo: har round mein har khuli chat ko ek call milti hai, `chats` ke kram mein. Tab ruko jab koi chat khuli na ho ya koi call na bachi ho.

**Har call ke baad** jo pehla baithe wo lo:

1. Jawab mein koi error nahi: chat `done` ke saath band.
2. Uski errors wahi hain jo is chat ke usse pehle wale jawab ki thi, kram koi bhi ho: `stuck` ke saath band.
3. Chat ko `max_tries` calls mil chuki hain: `tries` ke saath band.

Warna wo khuli rehti hai. Time out hui call dono limits mein **gini jaati hai**, par wo jawab nahi hai: wo na pichhli errors badalti hai na sabse achhi request.

**Dict return karo**, har chat ID ke liye `{"status": ..., "request": ...}`:

- Status `done`, `stuck`, `tries` hai, ya `calls` us chat ke liye jo calls khatam hone par khuli thi, chahe uski baari aayi hi na ho.
- `request` chat ke us jawab ki hai jisme **sabse kam errors** hain, kai hon to sabse pehle wale ki, ya `None` jab koi jawab na ho.
