**`find_same(records, same, cap)` likho**: records ki wo jodiyan dhoondho jo ek hi insaan hain, har record ko har doosre se milaaye bina.

Opticians aur eye camp wali charity ne apne patients 60,000 records ki ek list mein daal diye. Saari jodiyan milaana teen din mein bhi khatam nahi hua.

Record ek dict hai jisme `id`, `name` (clean, chhote letters, kabhi khaali nahi), `phone` (kam se kam chaar digits ka text, ya `None`) aur `born` (saal, ya `None`) hain. `same(a, b)` dheema milaan hai: `True` ya `False`. Uski calls gini jaati hain.

Records ko **blocks** mein daalo:

- phone block: phone ke **aakhri chaar digits** same. Phone nahi to phone block nahi.
- name block: name ke **pehle teen letters** (chhota ho to poora name) **aur** `born` dono same. Saal nahi to name block nahi.

Jis block mein **`cap` se zyada** records hain use chhod do: wo aisi value se bana hai jo sabke paas hai, jaise camp ka apna phone. Uske records kisi doosre block mein phir bhi mil sakte hain.

Do records tab milao jab wo kam se kam ek aise block mein saath hon jo chhoda nahi gaya. Aisi har jodi ke liye `same` ko **theek ek baar** call karo, chahe wo do blocks mein saath hon, aur kisi aur jodi ke liye nahi. Dono ka kram maayne nahi rakhta.

**Un saari jodiyon `[id, id]` ki list return karo** jinke liye `same` ne `True` kaha, kisi bhi kram mein.
