Logon ke diye approvals se tay karo ki agent bada payment wala step abhi le sakta hai ya nahi.

Ek wholesale grocer ke agent ne ₹6,00,000 ek mill ko de diye jo hafte baad band ho gayi. Dono approvals Suresh ke the, jiske do logins hain.

**`big_step(step, people, events)` likho.**

- `step` mein `amount` hai, rupees mein; `asked_by`, yaani jisne agent se ye maanga; aur `two_from`: is amount se do log chahiye, isse neeche ek.
- `people`: ek dict, insaan se `{"logins": [...], "up_to": ...}` tak. `up_to` wo sabse bada amount hai jo ye insaan approve kar sakta hai. Jo login `people` mein kisi ka nahi hai wo ginta nahi.
- `events`, time ke kram mein:
  - `{"login": ..., "say": ...}` ek tap hai. `say` `"yes"`, `"no"` ya `"back"` hai, jo is insaan ki pehle kahi baat wapas leta hai.
  - `{"edit": True}`: step badal gaya. **Usse pehle** kahi har baat khatam.

Har insaan ki sirf aakhri baat ginti hai, chahe wo kisi bhi login se aayi ho. **Jo rule pehle baithe uska dict return karo:**

1. Kisi ki baat no hai: `{"state": "stopped", "by": [...]}` un sab ke saath jinki baat no hai. `people` ka koi bhi step rok sakta hai, wo bhi jisne maanga.
2. Jin logon ki baat yes hai, **maangne wale ko chhodkar**, wo jitne chahiye utne hain, aur kam se kam ek ka `up_to` amount tak pahunchta hai: `{"state": "go", "by": [...]}` in sab logon ke saath.
3. Warna `{"state": "wait", "by": [...]}`, phir inhi logon ke saath.

`by` mein logon ke naam hain, logins nahi, kisi bhi kram mein.
