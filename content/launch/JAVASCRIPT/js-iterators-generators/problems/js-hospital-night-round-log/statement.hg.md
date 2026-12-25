Hospital ke ek ward mein `n` beds hain. Nurse raat mein un par round lagati hai, aur ward ek log rakhta hai.

**Generator function `nightRound(beds, log)` likho.** `beds` bed ke naamon ka array hai aur `log(text)` log mein ek line likhta hai.

- Round shuru hote hi wo `start` log karta hai. Phir beds ko order mein dekhta hai, aur har bed par `yield bed` se rukta hai.
- Jab round `next()` se aage badhta hai, to wo bed **checked** gina jaata hai aur nurse aage jaati hai.
- Alarm `throw(error)` ke roop mein aata hai jab nurse kisi bed par ho. Wo `alarm B M` log karta hai (`B` bed, `M` error ka message). Wo bed checked **nahi** gina jaata. Agar message `fire` hai, to wahi error generator se bahar jaata hai. Warna nurse agle bed par jaati hai.
- Nurse jab bhi kisi bed ko chhode, kisi bhi wajah se, wo `leave B` log karta hai.
- Shuru ho chuka round jab bhi khatam ho, kisi bhi wajah se, wo `end C` log karta hai, jahan `C` checked beds ki ginti hai. Aakhri bed ke baad generator `C` return karta hai.

Program aapke generator par `next`, `return` aur `throw` call karta hai aur jo wapas aata hai use print karta hai.
