Bus pass counter number wale token deta hai. Do global variables pehle se bane hain: `next_token`, agle aadmi ko milne wala number, aur `serving`, aakhri bulaya gaya number. Shuru mein `next_token` `s` hai aur `serving` `s - 1`. `serving + 1` se `next_token - 1` tak ke token wait kar rahe hain.

**Teen functions likho.**
- `issue_token()` `next_token` deta hai: wahi number return karta hai, aur `next_token` ek badh jaata hai.
- `call_next()` `serving` ko ek badhata hai aur naya number return karta hai. Koi wait na kar raha ho to kuch nahi badalta aur `-1` return karta hai.
- `cancel_last()` sabse naya waiting token wapas leta hai: `next_token` ek ghatta hai aur function wapas liya number return karta hai. Koi wait na kar raha ho to `-1` return karta hai.

Inke aas paas ka program events padhta hai aur har call ka result print karta hai.
