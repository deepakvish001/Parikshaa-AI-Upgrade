**Ek dryer par `n` batches ke shuru hone ke minute aise chuno ki sabse bada delay jitna ho sake chhota ho, aur wo delay lautao.**

- Har batch ko **theek `p` minute** chahiye. Dryer me ek waqt par ek batch, aur shuru hua batch poora hone se pehle nahi nikalta.
- Batch `i` minute `r_i` se pehle shuru nahi ho sakta, aur minute `d_i` par sookha chahiye.
- Agar wo minute `e` par poora ho, to delay `e - d_i` hai, ya `0` agar `e`, `d_i` ke baad nahi.

Saare numbers shuru se pata hain. Batches kisi bhi kram me ho sakte hain, aur dryer khaali rah kar ruk sakta hai, chahe batches ready hon.

`leastDelay(p, r, d)` likho (Python aur C me: `least_delay`) jo ise lautaye.
