Kochi ka ek tour operator houseboat maalikon ke system mein har search ke paise deta hai. Ek chat mein uske planner agent ne wahi boat 61 baar poochhi. Do searches ke beech wo aksar kuch aur poochh leta tha, isliye "kya ye pichhli call jaisi hai?" se wo pakda nahi gaya.

**`watch_calls(calls, changing, limit)` likho.** `calls` mein kram se wo sab hai jo model ne maanga: `{"tool": name, "args": {...}}`. Verdicts ki list return karo, har call ke liye ek:

- `"run"`: yahi call pehle `limit` se kam baar maangi gayi thi.
- `"warn"`: ye pehle theek `limit` baar maangi gayi thi. Ye nahi chalti; model ko bataya jaata hai ki answer uske paas pehle se hai.
- `"stop"`: ye usse bhi zyada baar maangi gayi thi. Agent yahin khatam, isliye `"stop"` aakhri verdict hai aur baad ki calls ko koi verdict nahi milta.

Do calls **same** hain jab tool aur args same hon. Fields ka kram kabhi maayne nahi rakhta, kisi bhi gehrai par, par list ke andar ka kram rakhta hai. Values JSON ki tarah milaayi jaati hain: `1`, `"1"` aur `true` teen alag cheezein hain.

`changing` mein un tools ke naam hain jo kuch badalte hain, jaise `hold_boat`. Jab aisi call **chalti** hai, to purane answers ab shayad sahi na hon. Isliye **baaki** tools, jo `changing` mein nahi hain, unki saari calls ki ginti phir 0 se shuru hoti hai. Khud changing calls ki ginti kabhi wapas nahi jaati; warna agent din bhar wahi boat hold karta rehta.
