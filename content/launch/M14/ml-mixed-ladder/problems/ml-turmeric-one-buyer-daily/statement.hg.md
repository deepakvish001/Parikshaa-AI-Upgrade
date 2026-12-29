Har din ek khareedar ek bori ka daam bolta hai; tay karo bechni hai ya nahi. Best expected total aur pehle din ki selling line nikaalo.

**`sell_or_wait(offers, sacks, days, fee, scrap)` likho.** `offers` whole numbers ka 1-D array hai, kisi bhi order mein. Har din ka daam ismein se draw hota hai, har jagah barabar mumkin, independently.

Kisaan daam sunkar ek bori bechta hai ya mana karta hai; khareedar wapas nahi aata. Bori khatam to aage kuch nahi. Har din ke faisle ke baad, aakhri din bhi, godown ki har bori ka raat ka `fee` lagta hai. Aakhri raat ke baad bachi bori mill ko `scrap` per bori jaati hai.

**Do numbers return karo:**

1. har din best faisle se sabse bada expected total (bikri aur mill ka paisa minus saare raat ke fees);
2. din 1 ki **line**: wo daam jis par din 1 ko ek bori bechna aur mana karna, baad mein achhe faisle ke saath, same expected total dete hain.

Line list ka daam hona zaroori nahi, aur dono numbers negative ho sakte hain. Inputs ko mat badalna.
