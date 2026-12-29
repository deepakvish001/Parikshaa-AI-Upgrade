Ek request mohar ke saath bhejo, taaki paane wala dekh sake ki raaste mein kuch badla nahi gaya.

Ek accounting firm dairy ke ledger mein voucher likhti hai. Dairy ka system pahunche hue bytes se khud mohar nikaalta hai aur milata hai.

**`send_signed(wire, clock, key_id, secret, request)` likho.** `request` mein `method`, `path` (query ho to uske saath) aur `record` hai: ek dict, ya `None` jab bhejne ko kuch na ho. `wire.send(method, path, headers, body)` **ek baar** call karo aur **jo wo lautaye wahi return karo**. `body` `bytes` hai.

**Body.** `None` ke liye wo khaali hai: `b""`. Dict ke liye wo UTF-8 mein uska JSON hai: `,` aur `:` ke baad space nahi, keys usi kram mein jaise hain, `ā` jaise letters waise hi (`\u0101` nahi). Khaali dict bhi record hai: uski body `{}` hai.

**Mohar.** Chaar lines, `\n` se jodi hui, ant mein `\n` nahi:

1. method capital letters mein
2. path, theek jaisa bheja jaata hai
3. time: `clock.now()`, poore seconds
4. body ka SHA-256, small hex letters mein

Mohar is text ka HMAC-SHA256 hai, `secret` ke saath, dono UTF-8 mein, small hex letters mein.

**Headers.** `X-Key` `key_id` hai, `X-Time` time hai text ke roop mein, `X-Seal` mohar hai. Body ho to `Content-Type` bhi jodo, value `application/json`; body na ho to use mat jodo. Method bhi capital letters mein bhejo.

`clock.now()` ki do calls ke beech time aage badh sakta hai.
