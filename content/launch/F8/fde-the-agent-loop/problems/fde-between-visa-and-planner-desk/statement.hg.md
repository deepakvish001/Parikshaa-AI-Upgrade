Foreign trips ke ek tour operator ke paas kai agents hain, jinhe desk kehte hain: planner, visa, flights. Ek desk request doosri desk ko de sakti hai. Monday ko visa desk ko travel dates chahiye thi aur usne ek parivaar ko planner ke paas bheja; planner ko pehle visa chahiye tha aur usne wapas bheja, 40 baar. Aur har nayi desk ne passport country phir se poochhi, kyunki aage sirf ek chhota note jaata tha.

**`handle(desks, start, request, most)` likho.** Desk se desk jaane wala paper `{"request": request, "facts": {}, "notes": []}` hai. Wo pehle `start` desk ko jaata hai. `desks.ask(name, paper)` inme se ek lautata hai:

- `{"answer": text}`: kaam khatam. `{"answer": text, "by": name}` return karo.
- `{"to": other, "facts": {...}, "note": text}`: ye desk request aage deti hai.

Aage dete waqt pehle paper ko taaza karo: naye facts daalo (nayi value purani ki jagah leti hai, par `None` ka matlab sirf "mujhe nahi pata" hai aur wo **paper ko kabhi nahi chhoota**), aur notes mein `{"by": name, "note": text}` jodo. Phir is kram mein dekho ki kya kisi insaan ko lena chahiye:

1. `"no such desk"`: `other` `desks.names` mein nahi hai.
2. `"going round"`: `other` ke paas ye paper pehle aa chuka hai, aur facts ab theek waise hi hain jaise tab the jab `other` ne ise pichhli baar **aage diya**, uske apne naye facts milakar.
3. `"too many"`: `most` baar paper pehle hi aage diya ja chuka hai.

Agar haan, to `{"person": the reason, "paper": the paper}` return karo, taaki use sab kuch phir se na poochhna pade. Warna paper `other` desk ko jaata hai.
