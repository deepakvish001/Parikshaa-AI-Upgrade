Ilias ki accounting firm ek co-operative dairy ke ledger mein voucher likhti hai. Dairy ka system har request par mohar maangta hai, taaki raaste mein koi rakam na badal sake. Jo bytes pahunchte hain unse wo khud mohar nikaalta hai aur milata hai.

**`send_signed(wire, clock, key_id, secret, request)` likho.** `request` mein `method`, `path` (query ho to uske saath) aur `record` hai: ek dict, ya `None` jab bhejne ko kuch na ho. `wire.send(method, path, headers, body)` **ek baar** call karo aur jo wo lautaye wahi lautao. `body` `bytes` hai.

**Body.** `None` ke liye wo khaali hai: `b""`. Dict ke liye wo uska JSON hai, `,` aur `:` ke baad bina space ke, keys usi kram mein jaise hain, `ā` jaise letters waise hi (`\u0101` nahi), UTF-8 mein. Khaali dict bhi record hai: uski body `{}` hai.

**Mohar.** Chaar lines, `\n` se jodi hui, ant mein `\n` nahi:

1. method capital letters mein
2. path, theek jaisa bheja jaata hai
3. time: `clock.now()`, poore seconds
4. body ka SHA-256, small hex letters mein

Mohar is text (UTF-8 mein) ka HMAC-SHA256 hai, `secret` (UTF-8 mein) ke saath, small hex letters mein.

**Headers.** `X-Key` `key_id` hai, `X-Time` time hai text ke roop mein, `X-Seal` mohar hai. Body ho to `Content-Type` bhi jodo, value `application/json`; body na ho to use mat jodo. Method bhi capital letters mein bhejo.

`clock.now()` ki do calls ke beech time aage badh sakta hai, jaise asal mein hota hai. Function ke aas paas ka program print karta hai ki wire par kya gaya.
