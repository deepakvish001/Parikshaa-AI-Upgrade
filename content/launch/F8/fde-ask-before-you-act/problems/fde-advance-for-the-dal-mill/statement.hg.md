Ek wholesale grocer ka rule tha "bade payment ke liye do approvals". Agent ne ek dal mill ko ₹6,00,000 advance de diya, jo agle hafte band ho gayi. Uske paas do approvals the: Suresh ne apne phone par yes dabaya tha, aur phir office ke computer par bhi yes, jahan uska doosra login hai. Kisi aur ko pata hi nahi tha.

**`big_step(step, people, events)` likho.** Ye batata hai ki agent abhi ye step le sakta hai ya nahi.

- `step` mein `amount` hai, rupees mein; `asked_by`, yaani wo insaan jisne agent se ye maanga; aur `two_from`: is amount se do log chahiye, isse neeche ek.
- `people` ek dict hai, insaan se `{"logins": [...], "up_to": ...}` tak. `up_to` wo sabse bada amount hai jo ye insaan approve kar sakta hai. Jo login `people` mein kisi ka nahi hai (koi jo kaam chhod chuka) wo ginta nahi.
- `events` time ke kram mein hain. `{"login": ..., "say": ...}` ek tap hai, aur `say` `"yes"`, `"no"` ya `"back"` hai, jo is insaan ki pehle kahi baat wapas leta hai. `{"edit": True}` ka matlab hai ki step badal gaya: **usse pehle** kahi har baat khatam, kyunki naya step kisi ne nahi dekha.

Har insaan ki sirf aakhri baat ginti hai, chahe wo kisi bhi login se aayi ho. Phir jo rule pehle baithe wahi faisla karta hai:

1. Kisi ki baat no hai: `{"state": "stopped", "by": [...]}` un sab ke saath jinki baat no hai. `people` ka koi bhi insaan step rok sakta hai, wo bhi jisne maanga tha.
2. Jin logon ki baat yes hai, **maangne wale ko chhodkar**, wo kaafi hain: jitne chahiye utne hain, aur kam se kam ek ka `up_to` amount tak pahunchta hai. `{"state": "go", "by": [...]}` in sab logon ke saath.
3. Warna `{"state": "wait", "by": [...]}`, phir inhi logon ke saath.

`by` mein logon ke naam hain, logins nahi, kisi bhi kram mein.
