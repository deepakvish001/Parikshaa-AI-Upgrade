Munim ji Kanpur ki ek anaaj ki dukaan, Sharma Traders, ka hisaab rakhte hain. Wo har din ki entry arithmetic ki ek line me likhte hain. `*` matlab quantity guna rate, `+` matlab aaya paisa, `-` matlab gaya paisa, aur bracket ek bill ko group karta hai. Kisi number ya bracket ke aage minus ka matlab hai ki maal wapas aaya, to wo hissa negative ginta hai.

Jaise, `40*25-(3*25+10)` ka matlab hai 25 ke rate par 40 bori, minus ek bill jisme 25 ke rate par 3 bori aur thele ke 10 hain.

Tumhe `t` lines milti hain. **Har line ki value modulo `1000000007`** (yaani `10^9 + 7`) **print karo**, `0` se `1000000006` tak ke ek number ke roop me. Negative value `v` ko `v mod 1000000007` ki tarah print karo; jaise `-1` ko `1000000006` print karo.

Line ke niyam:

- Isme sirf digits aur characters `+ - * ( )` hain, koi space nahi.
- Ek number me 1 se 9 digits hain aur aage zero nahi hota (par `0` khud allowed hai).
- `*` pehle hota hai, `+` aur `-` baad me. Ek hi level ke operators left se right chalte hain, to `10-4-3` ka jawab `3` hai.
- Ek `-` **unary minus** hai jab wo wahan khada ho jahan number shuru hona chahiye: bilkul shuru me, `(` ke turant baad, ya kisi doosre operator (`+`, `-`, `*`) ke turant baad. To `2*-3` ka jawab `-6`, `5--3` ka `8` aur `--7` ka `7` hai. Unary minus sirf apne turant baad wale number ya bracket par lagta hai, to `-2+3` ka jawab `1` hai.
- Unary `+` nahi hota, aur har bracket band hota hai.

Ek function `evaluate(s)` likho jo ek line ki value modulo `10^9 + 7` lautaye. Lines lambi ho sakti hain aur brackets bahut gehre nested ho sakte hain (das hazaaron levels), isliye recursion mat use karo: stacks use karo.
