**`LimitedAnswers` class likho**, jo doubt solve karne wali service ke aage khadi hoti hai aur har user ko din mein bas utne hi sawaal poochne deti hai.

Do interfaces diye hue hain: `Answers` jisme `ask(user, question)` ek word deta hai, aur `Clock` jisme `today()` din ka number deta hai. Din kabhi peeche nahi jaata.

`LimitedAnswers(real, clock, limit)` khud ek `Answers` hai:

- `ask(user, question)`: agar user ki aaj `limit` calls gini ja chuki hain, to word `limit` deta hai, aur `real` ko call nahi karta. Warna usi user aur question ke saath `real.ask` call karta hai aur jawab bina badle deta hai.
  - Jawab `busy` ka matlab hai ki service ke paas waqt nahi tha: aisi call **gini nahi jaati**.
  - Baaki har jawab ek call gina jaata hai, usme chahe kuch bhi likha ho.
- `used(user)`: aaj user ki gini hui calls.
- `refused(user)`: is object ne user ki kitni calls roki hain, **saare** dinon ko milakar.
- `topUsers(k)`: zyada se zyada `k` users ki list jinki aaj sabse zyada calls gini gayi, zyada wale pehle, barabari par alphabetical kram. Jinki aaj ek bhi nahi, wo nahi aate.

Naya din saari gini hui calls 0 se shuru karta hai. Jo user pehle nahi dekha uska sab kuch 0 hai.

Ek service ke aage kai `LimitedAnswers` ho sakte hain, aur har ek apni ginti rakhta hai. Ek doosre ke aage bhi khada ho sakta hai; tab andar wala uska `real` hai.

Python mein method ka naam `top_users` hai.
