Ticket table ke fare aur mark columns ko in place badlo.

`tickets` me columns `age`, `fare` aur `mark` hain. Har `mark` shuru me `-` hota hai.

Do rules lagte hain, aur **dono fare ko waisa dekhte hain jaisa kisi badlaav se pehle tha**:

1. `60` ya zyada `age` wala passenger `off` rupaye kam deta hai. Fare kabhi `0` se neeche nahi jaata.
2. Jis ticket ka purana fare `limit` ya zyada hai, uska mark `CHECK` ho jaata hai.

**`revise_tickets(tickets, off, limit)` likho.** **Table `tickets` ko hi badlo. Kuch return mat karo:** tumhare call ke baad program wahi table print karta hai.
