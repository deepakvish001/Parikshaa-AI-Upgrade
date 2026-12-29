Cycle stands wali company ka 7 mein se step 3. Ek naya permit board har stand ka ek card dikhata hai. Har raat tumhara job sheet ke match hue stands ko board tak laata hai. Din mein stands ke log cards haath se theek karte hain, aur jo job unka kaam mita de use koi maaf nahi karta. Raat ko network bhi kharab rehta hai.

Step 1 aur 2 starter mein ready hain, aur board bhi. **`sync(rows, export, sent, board)` likho.**

- `rows`: stand se us tak jo uske card par dikhna chahiye: `place`, `permit`, `valid_till`, `cycles`, `allowed`, `open` (hamesha `True`). Yahan sirf wahi stands hain jinka record mil gaya.
- `export`: `read_export` ka poora result.
- `sent`: stand se un values tak jo ye job pichhli baar card par laaya tha. Yahan stand missing ho sakta hai, aur akele fields bhi. `sent` ko khud mat badlo.
- `board.read(stand)` card ki copy uske `version` ke saath deta hai, ya `None`. `board.write(stand, change, version)` dict `change` ke fields badalta hai; `version` wahi jo tumne padha, naye card ke liye `0`. Save hone par `200` lautata hai, `409` jab card ka version ab doosra ho, aur `0` jab koi jawab nahi aaya: tab write save **hua bhi ho sakta hai aur nahi bhi**.

**`rows` ka har stand.** Card nahi hai: poori row likho. Warna har us field ko dekho jismein card aur row alag hain:

- card par ab bhi wahi hai jo pichhli baar bheja tha: row ki value likho;
- row mein wahi hai jo pichhli baar bheja tha: card kisi insaan ne badla hai, use chhod do;
- baaki sab, tab bhi jab is field ke liye kuch bheja hi nahi tha: **clash**. Card ko chhod do.

Ek stand ke saare badlaav ek hi write mein jaate hain, aur badalne ko kuch na ho to write nahi hota. `409` ya `0` ke baad dobara padho aur dobara tay karo. Bina `200` ke 4 writes ke baad stand fail ho gaya.

**Jo stands chale gaye**: `sent` mein hain, par sheet ki kisi row par nahi, na sahi na bad. Unke cards `{"open": False}` change se band karo, 4 writes ke usi rule se; jo card hai hi nahi ya pehle se band hai use write nahi chahiye aur wo band gina jaata hai. Par **kuch bhi** band mat karo aur sabko hold karo jab kisi bad row ka stand na padha jaaye, ya jab `sent` ke paanch mein se ek se zyada stands gaye hon.

`{"sent", "clash", "closed", "held", "failed"}` return karo. Aakhri teen stands ki lists hain; `clash` stand se uske jhagde wale fields ki list tak jaata hai. Naya `sent` kal ke liye hai: `rows` ke stand ke liye usmein row ki values hain, par jhagde wala field waisa hi rehta hai jaisa purane `sent` mein tha (ya missing rehta hai). Failed aur held stands waise hi rehte hain, closed nikal jaate hain, baaki sab rehte hain.
