Ek staffing agency ka payroll worker ko **har us field ke liye** SMS bhejta hai jo koi likhe: "Aapka bank account badal gaya". Hamara raat ka job sab workers ke saare fields likhta tha. Raat do baje 3,000 logon ko aath aath message mile, aur sabne agency ko phone kiya.

Sirf wahi likho jo badla hai. **`changes(saved, tonight)` likho:**

- `saved` wo hai jo payroll ke paas hai: worker ke code se record tak ka dict (record fields ka dict hai);
- `tonight` hamari taraf ke records ki list hai. Har ek mein `code` hai, aur baaki fields mein se koi bhi.

Dicts ki list return karo, `{"code": ..., "set": {...}}`, `tonight` ke kram mein. `set` mein sirf wo fields hon jinki value alag hai, aaj raat ki value ke saath:

- jo field aaj ke record mein **hai hi nahi**, usse hamara matlab nahi: use chhod do;
- jo field `null` (`None`) value ke saath hai, use jaan boojhkar khaali kiya gaya hai: agar payroll ke paas wahan kuch hai to bhejo;
- jo field payroll ke record mein nahi hai, wo unki taraf `None` maana jaata hai;
- `skills` bina repeat ki list hai, ya `None`. Uske **kram ka koi matlab nahi**: wahi skills doosre kram mein hon to badlav nahi hai;
- jis worker ko payroll jaanta hi nahi, uska record khaali maana jaata hai.

`code` khud `set` mein kabhi nahi aata. Jis worker ke liye kuch bhejna nahi hai, wo list mein nahi aata.
