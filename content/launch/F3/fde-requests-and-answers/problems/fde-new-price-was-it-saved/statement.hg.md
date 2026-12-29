Builder ke system ko badlaav bhejne ke baad screen ko kaunsa record dikhana hai, ye nikalo.

Property portal ka staff Save dabata hai, purana price wapas aa jaata hai, aur wo phir Save dabate hain. Par pehla Save chal chuka tha.

**`after_save(flat, change, status, body)` likho.**

- `flat`: screen wala record, ek dict.
- `change`: sirf wo fields jo badle gaye.
- `status` aur `body`: builder ka jawab.

**Wo record return karo jo screen ko ab dikhana hai:**

- `status` `200` hai: `body` JSON text hai, yaani poora record jaisa builder ne save kiya. Theek wahi dikhao; builder ne kuch badla ho sakta hai.
- `status` `204` hai: jaisa bheja waisa hi save hua, aur body hai hi nahi. `flat` mein `change` ke fields likhkar dikhao; jo field `flat` mein nahi tha use jodo.
- koi bhi doosra `status`: save nahi hua. `flat` jaisa tha waisa dikhao. `202` par bhi yahi: manager ki haan abhi baaki hai.

Program ek ke baad ek kai badlaav bhejta hai aur har ek ke baad ki screen print karta hai.
