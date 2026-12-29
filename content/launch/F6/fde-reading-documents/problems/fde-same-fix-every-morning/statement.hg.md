Customs broker ka ek supplier `TPE` likhta hai jahan port ko `Taiwan` chahiye. Model `TPE` padhta hai, jo bilkul sahi hai, aur Rehana use sudhaarti hai. Agli subah wo phir sudhaarti hai. Yaad rakhne ki pehli koshish aur buri nikli. Usne ek total seekh liya jo Rehana ne ek baar sudhaara tha, `1240` se `1340`, aur us din se har sahi 1240 ko badal diya. Aur jab yaad ki hui value khud sudhaari gayi, to usne kuch nahi seekha.

**Class `Memory(habits, proof)` likho.** `habits` un fields ki list hai jinme supplier ka likhne ka pakka tareeka hota hai, jaise origin, par total nahi. `proof` un papers ki ginti hai jinhe kuch yaad rakhne se pehle ek baat kehni chahiye.

**`fix(paper_id, field, value)`**: insaan ne is paper par ye field sudhaara hai, aur paper pehle dikhaya ja chuka hai. Ek paper ke ek field ke liye sirf **sabse naya** fix gina jaata hai, pehle wale bhula diye jaate hain. Fix ke saath supplier judta hai aur **wo jo model ne padha tha** is field mein, jab paper fix se pehle aakhri baar dikhaya gaya. Ye screen par likhe se alag ho sakta hai.

**`show(paper)`** ko paper waisa milta hai jaisa model ne padha, `{"id", "supplier", "fields"}`, jisme `fields` har field ka text ya `None` deta hai. Wahi paper dobara dikhaya ja sakta hai, aur tab model use alag padh sakta hai. Har field ke liye `{"value", "by"}` return karo, pehle rule se jo fit ho:

1. `"person"`: isi paper ke is field ka fix hai. Uski value chalti hai, model ab kuch bhi padhe.
2. `"habit"`: field `habits` mein hai, model ne koi text padha hai (`None` nahi), aur **yaad** hai ki ye supplier isse kya kehna chahta hai. Wo saare fixes lo jo gine jaate hain, isi supplier ke kisi bhi paper par, isi field ke, jahan model ne yahi text padha tha. Value tab yaad hoti hai jab kam se kam `proof` alag papers par wahi ho. Aisi kai values hon to jo sabse zyada papers par hai wo jeetti hai; barabar hon to jo sabse baad mein fix hui. Wo habit tab bhi hai jab value wahi text ho jo padha gaya.
3. `"model"`: jo model ne padha.
