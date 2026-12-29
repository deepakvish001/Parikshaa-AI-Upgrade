**`async function askWithRetry(ask, tries, limit, gap, clock)` likho**, jo library ki main branch se time limit aur retry ke saath kitaab maange. `ask(k)` attempt number `k` (`1` se) karta hai aur `{ promise, cancel }` deta hai.

- Attempt fail hai agar uska `promise` reject ho, ya shuru hone ke `limit` ke andar settle na ho. Theek `limit` par aaya jawab time par hai.
- Attempt time out ho to uska `cancel()` ek baar call karo. Aur kabhi nahi. Der se aaya jawab ignore hota hai.
- Message `"gone"` ke saath reject ho to turant ruk jao: dobara poochne se kuch nahi hoga.
- Warna fail hue attempt `k` ke baad `gap * k` ruko aur phir try karo, `tries` attempts tak. Aakhri ke baad wait mat karo.
- Pehle jawab se resolve karo. Sab fail ho to `Error` se reject karo jiska message aakhri wajah ho: `"late"`, `"busy"` ya `"gone"`.
- Sirf `clock.setTimeout(f, delay)` aur `clock.clearTimeout(id)` use karo, aur khatam hote waqt tumhara koi timer na bache.

Function ke aas paas ka program kai requests saath chalata hai aur har ek ka log print karta hai.
