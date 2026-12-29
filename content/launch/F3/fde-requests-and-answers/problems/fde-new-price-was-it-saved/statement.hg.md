Ek property portal ka staff screen par flat ka record badalta hai, aur portal wo badlaav builder ke sales system ko bhejta hai. Unki shikayat hai: "Save dabate hain, purana price wapas aa jaata hai, to phir Save dabate hain." Builder ke log mein pehla Save chal chuka tha.

**`after_save(flat, change, status, body)` likho.** `flat` screen wala record hai, ek dict. `change` mein sirf wo fields hain jo badle gaye. Wo record return karo jo screen ko ab dikhana hai:

- `status` `200` hai: `body` JSON text hai, jismein poora record hai jaisa builder ne save kiya. Theek wahi dikhao. Ho sakta hai builder ne price round kiya ho ya koi field hata diya ho.
- `status` `204` hai: jaisa bheja waisa hi save hua, aur body hai hi nahi. `flat` mein `change` ke fields likhkar dikhao; jo field `flat` mein nahi tha wo jud jaata hai.
- koi bhi doosra `status`: save nahi hua. `flat` jaisa tha waisa dikhao. `202` par bhi yahi: manager ki haan abhi baaki hai.

Function ke aas paas ka program ek ke baad ek kai badlaav bhejta hai aur har ek ke baad ki screen print karta hai.
