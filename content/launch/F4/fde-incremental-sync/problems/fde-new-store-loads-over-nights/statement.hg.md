**`nightly(source, portal, state, pages, limit)` likho**: naye store ka poora stock kai raaton mein portal par copy karo, aur uske baad sirf changes bhejo.

Store ki line slow hai, isliye pehli copy mein kai raatein lagti hain. Din mein store bechta hai, aur jo lots tum copy kar chuke ho wo badalte ya khaali hote rehte hain.

Function har raat ek baar call hota hai aur nayi state lautata hai. Pehli raat `state` `None` hai, phir wahi jo tumne pichhli raat lautaya. Usme kya ho ye tum tay karo, bas JSON use save kar sake.

- `source.lots(after, limit)` zyada se zyada `limit` lots lautata hai jo abhi store mein hain aur jinka number `after` ke baad aata hai, number ke kram mein. `after = ""` se shuru karo. Ek row `{"lot": …, "bags": …}` hai.
- `source.changes(since)` har wo lot lautata hai jiska aakhri change second `since` mein ya uske baad hua: `{"lot": …, "bags": …}`, ya `{"lot": …, "gone": true}` jab lot khaali ho gaya aur ab wahan nahi hai.
- `source.clock()` store ki ghadi hai, poore seconds mein. Isme time nahi lagta. Baaki do calls mein lagta hai, aur wo store ko waisa dikhate hain jaisa call shuru hote waqt hai.
- `portal.put(row)` lot store karta hai. `portal.remove(lot)` use hata deta hai, ya portal ke paas na ho to kuch nahi karta.

**Pehli copy.** Ek raat mein `lots` zyada se zyada `pages` baar call karo; agli raat apne aakhri lot ke baad se aage badho. Jis page mein `limit` se kam rows hon (shayad ek bhi nahi) wahi aakhri hai. Use dekhne se pehle `changes` call mat karo.

**Changes.** Aakhri page ke turant baad, usi raat, `changes` ek baar call karo. Uske baad har raat use ek baar call karo, aur `lots` phir kabhi nahi. Kuch chhootna nahi chahiye:

- pehli `changes` call ka `since` sabse pehli `lots` call se theek pehle ki ghadi hai, isliye wo sab batati hai jo pehli copy **shuru** hone ke baad badla;
- baad ki har call ka `since` pichhli `changes` call se theek pehle ki ghadi hai.
