Agent ki har tool call ke liye batao ki wo chalegi, warning paayegi ya agent ko rokegi.

Ek tour operator har search ke paise deta hai. Ek chat mein uske agent ne wahi boat baar-baar poochhi, beech mein doosri calls ke saath.

**`watch_calls(calls, changing, limit)` likho.**

- `calls`: model ne jo maanga, kram se, har ek `{"tool": name, "args": {...}}`.
- `changing`: un tools ke naam jo kuch badalte hain, jaise `hold_boat`.
- `limit`: same call kitni baar chal sakti hai.

**Verdicts ki list return karo, har call ke liye ek:**

- `"run"`: yahi call pehle `limit` se kam baar maangi gayi thi.
- `"warn"`: ye pehle theek `limit` baar maangi gayi thi. Ye nahi chalti.
- `"stop"`: ye usse bhi zyada baar maangi gayi thi. Agent yahin khatam: baad ki calls ko koi verdict nahi milta.

Do calls **same** hain jab tool aur args same hon. Fields ka kram kabhi maayne nahi rakhta, kisi bhi gehrai par, par list ke andar ka kram rakhta hai. Values JSON ki tarah milaayi jaati hain: `1`, `"1"` aur `true` teen alag cheezein hain.

Jab changing tool ki call **chalti** hai, to purane answers ab shayad sahi na hon. Isliye **baaki** tools, jo `changing` mein nahi hain, unki saari calls ki ginti phir 0 se shuru hoti hai. Khud changing calls ki ginti kabhi wapas nahi jaati.
