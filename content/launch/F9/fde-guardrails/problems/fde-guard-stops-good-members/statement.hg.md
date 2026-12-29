Chat ke guard rules ki galtiyan gino, aur wo **ek** rule dhoondho jise band karne se sabse zyada bachat ho.

Ek health insurance company ne apni chat ke aage sakht rules lagaye. Ab kuch bura nahi nikalta, par imaandaar sawaal wale members bhi ruk jaate hain, aur call centre bhar jaata hai.

**`review_guard(messages, rules, good_cost, bad_cost)` likho.** `rules` mein saare rules ke naam hain. `messages` dicts ki list hai:

- `good`: `True` agar imaandaar member ne likha tha aur jawab milna chahiye tha, `False` agar use rokna chahiye tha.
- `stopped_by`: un rules ke naam jo uspar chale. Message rokne ke liye **ek** kaafi hai. Jo rule uspar do baar chala, wo do baar likha hai.

Achha message ruk gaya to `good_cost` rupaye lagte hain. Bura message nahi ruka to `bad_cost` rupaye lagte hain.

**Ek dict return karo** jisme ho:

- `good_stopped`: kitne achhe messages ruke.
- `bad_missed`: kitne bure messages nahi ruke.
- `switch_off`: wo rule jise band karne se kul kharcha **sabse zyada** ghatta hai, jabki baaki sab rehte hain. Bachat barabar ho to Python ke strings ke kram mein pehla naam lo. Koi rule kharcha na ghataye to ye `None` hai.
- `saving`: tab kharcha kitne rupaye ghatta hai, ya `0`.
