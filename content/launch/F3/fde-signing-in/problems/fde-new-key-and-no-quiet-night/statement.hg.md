Meher ki accounting firm ki key ek saal se purane logs mein padi hai aur badalni hai. Pichhli baar unhone Sunday ko purani key band kar di. Monday ko teen program ruk gaye, aur mahine ke ant mein chautha bhi, store room ke ek PC par, jo kisi ki list mein nahi tha.

Ledger service **do keys ek saath** chalne deti hai. **`change_key(service, office, quiet, nights)` likho.**

- `service.keys()` chalu keys lautata hai, **kisi khaas kram mein nahi**: `{"id": "K7", "made": 12, "last_used": 40}`. Numbers din hain; jo key kabhi use nahi hui uska `last_used` `None` hai. Koi do keys ek hi din nahi bani.
- `service.create()` aaj ek key banata hai aur uski ID lautata hai. Agar do keys pehle se chalu hain, to service jagah banane ke liye **sabse purani** ko turant band kar deti hai.
- `service.revoke(key_id)` key ko hamesha ke liye band karta hai.
- `office.programs()` hamari list ke programs lautata hai: `{"name": …, "key": …}`, yaani har ek kis ID wali key use karta hai.
- `office.set_key(name, key_id)` program ko doosri key deta hai. `office.try_call(name)` usse abhi ek call karwata hai aur status lautata hai.
- `office.today()` aaj ka number hai. `office.next_day()` kal tak rukta hai; is beech programs apna kaam karte hain.

Ise ye karna hai, isi kram mein:

1. Ek key chalu hai to doosri banao. Do chalu hain to kisi ne ye badlaav pehle shuru kiya aur beech mein chhod diya: inhi do ke saath aage badho aur nayi mat banao. Jo key pehle bani wahi purani hai.
2. List par uske kram mein chalo. Jo program ab bhi purani key use karta hai, use nayi key do, phir ek call try karo. Status `200` na ho to purani key wapas do, aur agle program par jao.
3. Agar kisi bhi program ko wapas karna pada, to `"not moved"` lautao. Dono keys rehti hain.
4. Purani key tab revoke ho sakti hai jab `today - last_used` `quiet` ya usse zyada ho; jo key kabhi use nahi hui uske liye banne ke din se gino. Aisa hai to use revoke karo aur `"done"` lautao. Nahi to ek din ruko aur phir dekho. Kul milakar zyada se zyada `nights` baar ruko; tab bhi purani key shaant na ho to `"still used"` lautao aur dono keys rehne do.
