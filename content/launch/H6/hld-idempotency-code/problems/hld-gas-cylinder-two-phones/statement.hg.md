**Gas agency ke app servers ke liye ek class `Desk` likho, taaki ek key wali kai requests me se sirf ek booking kare aur baaki rukein ya uska jawab paayein.**

Har server ka apna `Desk(store, lease)` hai. **Saare desks ek hi `store` share karte hain, aur kuch nahi**:

- `store.get(key)` key ki value lautata hai, ya `None` jab koi value na ho.
- `store.swap(key, old, new)` `old` ki jagah `new` rakhta hai aur `True` lautata hai. Agar us waqt value `old` ke barabar nahi hai, to wo kuch nahi badalta aur `False` lautata hai. Ye atomic hai. Values `None`, numbers, texts, aur inki lists hain.

Store ki kisi bhi 2 calls ke beech doosra server kuch kar sakta hai. Isliye `False` milne par phir se padho aur phir se tay karo.

**`begin(now, key)`** request aane par call hota hai. Wo inme se ek lautata hai:

- `("done", answer)` agar key ka jawab rakha hua hai.
- `("wait", 0)` agar key kisi aur run ke paas hai.
- `("run", n)` agar key `now` se is request ke paas hai. `n` is key ke runs ki ginti hai: 1, 2, 3 aur aage.

Run key ko `lease` seconds tak rakhta hai. Uske `begin` ko `lease` ya zyada seconds ho jaayein, to maan lo ki uska server shayad band ho gaya, aur agla `begin` naya run shuru karta hai.

**`finish(key, n, answer)`** har run ke liye zyada se zyada ek baar call hota hai, usi ke desk se.

- Run `n` ab bhi key ka sabse naya run ho, to `True` lautao. `answer` text ho to hamesha ke liye rakha jaata hai. `None` ka matlab hai ki booking fail hui: koi jawab mat rakho, aur agla `begin` turant agla run shuru kar sakta hai; runs ki ginti aage chalti rehti hai. Run apni lease ke baad bhi finish kar sakta hai, agar koi naya run shuru nahi hua.
- Naya run shuru ho chuka ho, to `False` lautao aur kuch mat badlo.

**Java, C++ aur JavaScript me.**

- Java aur C++: store me jo values jaati hain unka type tum khud likhte ho, `Desk` ke andar `Value`: Java me ek `record`, C++ me ek `tuple`. Uske fields jaise chaaho badlo. `swap` saare fields compare karta hai.
- `begin` Java aur C++ me `Reply` lautata hai, `new Reply("run", n)` ya `{"run", n}`, aur JavaScript me array, `["run", n]`.
- `None` ki jagah, key ki value ho ya `answer`, Java aur JavaScript me `null` hai, C++ me `nullopt`.
