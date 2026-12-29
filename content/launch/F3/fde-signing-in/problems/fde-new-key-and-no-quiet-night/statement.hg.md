Accounting firm ki API key badlo, par jo program abhi purani key use karta hai wo rukna nahi chahiye.

Pichhli baar purani key seedhe band kar di gayi. Teen program ruk gaye, aur baad mein chautha bhi, ek aise PC par jo kisi ki list mein nahi tha.

Ledger service **do keys ek saath** chalne deti hai. **`change_key(service, office, quiet, nights)` likho.**

- `service.keys()` chalu keys lautata hai, **kisi khaas kram mein nahi**: `{"id": "K7", "made": 12, "last_used": 40}`. Numbers din hain; jo key kabhi use nahi hui uska `last_used` `None` hai. Koi do keys ek hi din nahi bani.
- `service.create()` aaj ek key banata hai aur uski ID lautata hai. Agar do keys pehle se chalu hain, to service **sabse purani** ko turant band kar deti hai.
- `service.revoke(key_id)` key ko hamesha ke liye band karta hai.
- `office.programs()` hamari list ke programs lautata hai: `{"name": …, "key": …}`, har ek ki key ki ID ke saath.
- `office.set_key(name, key_id)` program ko doosri key deta hai. `office.try_call(name)` usse abhi ek call karwata hai aur status lautata hai.
- `office.today()` aaj ka number hai. `office.next_day()` kal tak rukta hai; is beech programs apna kaam karte hain.

Ye karo, isi kram mein:

1. Ek key chalu hai to doosri banao. Do chalu hain to pichhla badlaav beech mein ruk gaya tha: inhi do ke saath aage badho aur nayi mat banao. Jo key pehle bani wahi purani hai.
2. List par uske kram mein chalo. Jo program ab bhi purani key use karta hai, use nayi key do, phir ek call try karo. Status `200` na ho to purani key wapas do aur agle program par jao.
3. Agar kisi bhi program ko wapas karna pada, to **`"not moved"` return karo**. Dono keys rehti hain.
4. Purani key tab revoke ho sakti hai jab `today - last_used` `quiet` ya usse zyada ho; jo key kabhi use nahi hui uske liye banne ke din se gino. Aisa hai to use revoke karo aur **`"done"` return karo**. Nahi to ek din ruko aur phir dekho. Kul milakar zyada se zyada `nights` baar ruko; tab bhi purani key shaant na ho to **`"still used"` return karo** aur dono keys rehne do.
