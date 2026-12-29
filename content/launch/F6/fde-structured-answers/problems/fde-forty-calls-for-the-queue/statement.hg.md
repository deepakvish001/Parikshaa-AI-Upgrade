Raat ke nau baje travel desk ke paas ab bhi chats ki queue hai, aur model ke contract mein aaj ki thodi hi calls bachi hain. Kal pehli chat, jisme koi ummeed nahi thi, saari calls kha gayi. Baaki customers ko kuch nahi mila, aur jis agent ne wo chat sambhaali use ye bhi nahi dikha ki model ne kya samjha tha.

**`clear_queue(model, chats, max_tries, calls)` likho.** `chats` mein chat IDs usi kram mein hain jisme wo aayi. `max_tries` ek chat ki zyada se zyada calls hain, `calls` sab ki mila kar.

`model.ask(chat, errors)` ek chat ke liye ek call hai. Ye `{"request": ..., "errors": [...]}` lautata hai, yaani request aur desk ke check ne usme kya galat paaya, ya `None` jab call time out ho gayi. `errors` mein is chat ke **pichhle jawab** ki errors do, aur `[]` jab ab tak koi jawab nahi aaya.

**Kram.** Rounds mein kaam karo: har round mein har khuli chat ko ek call milti hai, `chats` ke kram mein. Phir agla round un chats se shuru hota hai jo ab bhi khuli hain. Tab ruko jab koi chat khuli na ho ya koi call na bachi ho.

**Har call ke baad** chat ko is kram mein dekho:

1. Jawab mein koi error nahi: chat `done` ke saath band.
2. Jawab ki errors wahi hain jo is chat ke usse pehle wale jawab ki thi, kram koi bhi ho: `stuck` ke saath band. Ek aur call se fayda nahi hoga.
3. Chat ko `max_tries` calls mil chuki hain: `tries` ke saath band.

Warna wo khuli rehti hai. Time out hui call dono limits mein **gini jaati hai**. Wo jawab nahi hai, isliye wo na pichhli errors badalti hai na sabse achhi request.

Aisa dict return karo jisme har chat ID ke liye `{"status": ..., "request": ...}` ho. Status `done`, `stuck`, `tries`, ya `calls` hai; aakhri wala us chat ke liye jo calls khatam hone par khuli thi, chahe uski baari kabhi aayi hi na ho. `request` chat ka wo jawab hai jisme **sabse kam errors** hain, kai hon to unme sabse pehla, taaki agent wahin se aage badh sake. Koi jawab na ho to `None`.
