**`changes(saved, tonight)` likho**: aaj raat ke records ko payroll ke records se milao, aur sirf badle hue fields return karo.

Ek staffing agency ka payroll **har likhe gaye field ke liye** SMS bhejta hai. Hamara job sab workers ke saare fields likhta tha, aur 3,000 logon ko raat mein aath aath message mile.

- `saved`: jo payroll ke paas hai, worker ke code se record (fields ka dict) tak ka dict.
- `tonight`: hamare records ki list. Har ek mein `code` hai, aur baaki fields mein se koi bhi.

Niyam:

- Jo field aaj ke record mein **hai hi nahi**, use chhod do.
- Jis field ki value `null` (`None`) hai, use jaan boojhkar khaali kiya gaya hai: payroll ke paas wahan kuch hai to bhejo.
- Jo field payroll ke record mein nahi hai, wo wahan `None` maana jaata hai.
- `skills` bina repeat ki list hai, ya `None`. Uske **kram ka koi matlab nahi**: wahi skills doosre kram mein badlav nahi hain.
- Jis worker ko payroll nahi jaanta, uska record khaali maana jaata hai.

`{"code": ..., "set": {...}}` jaise **dicts ki list return karo**, `tonight` ke kram mein. `set` mein sirf badle hue fields hon, aaj raat ki value ke saath, aur `code` kabhi nahi. Jiske liye kuch bhejna nahi, use list mein mat daalo.
