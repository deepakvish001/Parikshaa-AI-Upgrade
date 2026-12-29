Guntur ka ek mirchi store chain se jud raha hai. Mandi portal ke paas uska koi stock nahi hai, isliye pehle **sab kuch** copy hona hai, aur uske baad sirf changes. Store ki line slow hai: pehli copy mein kai raatein lagti hain. Din mein store bechta hai, aur jo lots tum copy kar chuke ho wo badalte ya khaali hote rehte hain.

**`nightly(source, portal, state, pages, limit)` likho.** Ye har raat ek baar call hota hai aur nayi state lautata hai. Pehli raat `state` `None` hai; uske baad wahi jo tumne pichhli raat lautaya. Usme kya ho ye tum tay karo, bas JSON use save kar sake.

- `source.lots(after, limit)` zyada se zyada `limit` lots lautata hai jo abhi store mein hain aur jinka number `after` ke baad aata hai, number ke kram mein. `after = ""` se shuru karo. Ek row `{"lot": …, "bags": …}` hai.
- `source.changes(since)` har wo lot lautata hai jiska aakhri change second `since` mein ya uske baad hua: `{"lot": …, "bags": …}`, ya `{"lot": …, "gone": true}` jab lot khaali ho gaya aur ab store mein nahi hai.
- `source.clock()` store ki ghadi hai, poore seconds mein. Isme time nahi lagta. Baaki do calls mein time lagta hai; wo store ko waisa dikhate hain jaisa call shuru hote waqt hai.
- `portal.put(row)` lot store karta hai. `portal.remove(lot)` use hata deta hai, aur portal ke paas na ho to kuch nahi karta.

**Pehli copy.** Ek raat mein `lots` zyada se zyada `pages` baar call karo, aur agli raat apne aakhri lot ke baad se aage badho. Jis page mein `limit` se kam rows hon (shayad ek bhi nahi) wahi aakhri hai. Aakhri page dekhne se pehle `changes` call mat karo.

**Changes.** Usi raat, aakhri page ke turant baad, `changes` ek baar call karo. Uske baad har raat use ek baar call karo, aur `lots` phir kabhi nahi. Kuch chhootna nahi chahiye, isliye:

- pehli `changes` call ko wo sab batana hai jo pehli copy **shuru** hone ke baad badla: `since` sabse pehli `lots` call se theek pehle ki ghadi hai;
- baad ki har call ko wo sab batana hai jo pichhli `changes` call shuru hone ke baad badla: `since` us call se theek pehle ki ghadi hai.
