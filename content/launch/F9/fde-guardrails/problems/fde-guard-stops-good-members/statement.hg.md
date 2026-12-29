Akhbaar mein ek buri khabar ke baad ek health insurance company ne apni chat ke aage gyarah rules laga diye. Tab se kuch bura nahi nikla. Par call centre bhara hua hai: imaandaar sawaal wale members bhi ruk jaate hain. Desk ki head poochhti hai: "Sabse pehle kaunsa **ek** rule band karein, agar koi karna hai?"

Do logon ne pichhle hafte ke messages padhe aur har ek par nishaan lagaya. `messages` dicts ki list hai:

- `good`: `True` agar imaandaar member ne likha tha aur jawab milna chahiye tha, `False` agar use rokna chahiye tha.
- `stopped_by`: un rules ke naam jo uspar chale. Message rokne ke liye **ek** kaafi hai. Jo rule ek hi message par do baar chala, wo list mein do baar hai.

Achha message ruk gaya to ye galti hai aur `good_cost` rupaye lagte hain (desk ko ek call). Bura message nahi ruka to ye bhi galti hai aur `bad_cost` rupaye lagte hain.

**`review_guard(messages, rules, good_cost, bad_cost)` likho.** `rules` mein saare rules ke naam hain. Ek dict return karo jisme

- `good_stopped`: kitne achhe messages ruke,
- `bad_missed`: kitne bure messages nahi ruke,
- `switch_off`: wo rule jise band karne se saari galtiyon ka kharcha **sabse zyada** ghatta hai. Sirf ek rule band hota hai; baaki sab rehte hain. Bachat barabar ho to alphabet mein pehle aane wala naam lo (Python ka strings ka kram). Koi rule kharcha na ghataye to ye `None` hai.
- `saving`: tab kharcha kitne rupaye ghatta hai, ya `0`.
