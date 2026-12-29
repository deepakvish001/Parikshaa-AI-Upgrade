Customer ki ek request agents ke beech aage bhejo, jab tak koi answer na de ya kisi insaan ko na leni pade.

Ek tour operator ke do agents, jinhe desk kehte hain, ek hi parivaar ko din bhar idhar-udhar bhejte rahe, aur har ek ne passport country phir se poochhi.

**`handle(desks, start, request, most)` likho.** Desk se desk jaane wala paper `{"request": request, "facts": {}, "notes": []}` hai. Wo pehle `start` desk ko jaata hai. `desks.ask(name, paper)` inme se ek lautata hai:

- `{"answer": text}`: kaam khatam. `{"answer": text, "by": name}` **return karo**.
- `{"to": other, "facts": {...}, "note": text}`: ye desk request aage deti hai.

Aage dete waqt pehle paper ko taaza karo:

- Naye facts daalo. Nayi value purani ki jagah leti hai, par `None` **paper ko kabhi nahi chhoota**.
- Notes mein `{"by": name, "note": text}` jodo.

Phir is kram mein dekho ki kya kisi insaan ko lena chahiye:

1. `"no such desk"`: `other` `desks.names` mein nahi hai.
2. `"going round"`: `other` ke paas ye paper pehle aa chuka hai, aur facts ab theek waise hi hain jaise tab the jab `other` ne ise pichhli baar **aage diya**, uske apne naye facts milakar.
3. `"too many"`: `most` baar paper pehle hi aage diya ja chuka hai.

Inme se ek sach ho to `{"person": the reason, "paper": the paper}` **return karo**. Warna paper `other` desk ko jaata hai.
