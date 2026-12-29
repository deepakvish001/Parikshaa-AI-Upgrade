Opticians ki chain aur eye camp wali charity ne apne patients ek list mein daal diye. Do records ka dhyaan se milaan dheema hai, aur kisi ne har record ko har doosre record se milaaya. 60,000 records par job Friday ko shuru hui aur Monday ko bhi chal rahi hai.

**`find_same(records, same, cap)` likho.** Record ek dict hai jisme `id`, `name` (kabhi khaali nahi, clean, chhote letters), `phone` (text mein kam se kam chaar digits, ya `None`) aur `born` (saal, ya `None`) hain. `same(a, b)` do records ka dheema milaan hai; wo `True` ya `False` lautata hai. Driver uski calls ginta hai.

Records ko **blocks** mein daalo:

- phone block: wo saare records jinke phone ke **aakhri chaar digits** same hain. Phone nahi to phone block nahi;
- name block: wo saare records jinke name ke **pehle teen letters** (name chhota ho to poora name) **aur** `born` dono same hain. Saal nahi to name block nahi.

Jis block mein **`cap` se zyada** records hain use chhod do: wo aisi value se bana hai jo sabke paas hai, jaise camp ka apna phone. Uske records kisi doosre block mein phir bhi mil sakte hain.

Do records tab milaaye jaate hain jab wo kam se kam ek aise block mein saath hon jo chhoda nahi gaya. Aisi har jodi ke liye `same` ko **theek ek baar** call karo, chahe wo do blocks mein saath hon, aur kisi aur jodi ke liye nahi. Do records ka kram maayne nahi rakhta.

Un saari jodiyon `[id, id]` ki list return karo jinke liye `same` ne `True` kaha, kisi bhi kram mein.

Function ke aas paas ka program dheema milaan ban jaata hai: use case se pata hai ki kaunse records ek insaan ke hain.
