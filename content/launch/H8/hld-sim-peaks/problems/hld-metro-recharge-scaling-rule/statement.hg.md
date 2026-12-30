**Metro smart-card recharge site ka scaling rule chuno: servers kab jodne hain, kab hatane hain, aur ek baar me kitne.** `rule(need)` likho. Wo `{"up": u, "down": d, "step": k}` lautata hai. Agar ek bhi rule aisa na ho jo saari zarooratein poori kare, to `None` lautao.

`need` ek dict hai. Usme `load` ek list hai: din ke har 10-minute slot me har second ki requests. Site slot 0 ko `start` servers se shuru karti hai. Ek server har second `server_rps` requests le sakta hai.

Har slot me ye steps isi kram me hote hain:

1. Is slot ke `n` servers `load[i]` lete hain. `busy` batata hai ki `n * server_rps` ka kitna percent `load[i]` me lag gaya, exact, bina round kiye. Wo 100 se upar bhi ho sakta hai.
2. Slot ka paisa lagta hai: `n * price`.
3. Rule **agle** slot ke servers tay karta hai. Agar `busy`, `up` se zyada hai, to `n + step` honge, par `most` se zyada kabhi nahi. Warna, agar `busy`, `down` se kam hai, to `n - step` honge, par `least` se kam kabhi nahi. Warna `n` wahi rehta hai. Aakhri slot ke baad rule kuch nahi karta.

**Turn** `n` ka wo badlaav hai jo apne se pehle wale badlaav ki ulti disha me ho: hatane ke baad jodna, ya jodne ke baad hatana. Pehla badlaav turn nahi hai. Agar kisi slot me rule ke baad bhi `n` utna hi rahe, to use badlaav nahi ginte.

Rule tab tikta hai jab ye teeno sach hon:

- `overload`: har slot me `busy` zyada se zyada 100 ho;
- `turns`: din me zyada se zyada `max_turns` turns hon;
- `cost`: saare slots ka kul daam zyada se zyada `budget` ho.

Ranges: `up` 5 se 100 tak 5 ka multiple hai, `down` 0 se 95 tak 5 ka multiple, `step` 1 se 10 tak poora number. `down`, `up` se upar bhi ho sakta hai. Ye sirf 4000 rules hain, isliye sabko aazmana theek hai; seekhna ye hai ki rule baar baar palatta kyun hai. **Jo bhi rule tikta hai wo sahi hai.** Tumhare function ke neeche wale program me simulator hai; tum `simulate(need, design)` aur `report(need, design)` call kar sakte ho.

**Java, C++ aur JavaScript me.**

- Java aur C++: `need` ek object hai jisme wahi naam hain, jaise `need.server_rps`. Rule ko `Design` bana kar lautao, ya jab koi rule na tike to `null` (Java) ya `nullopt` (C++).
- JavaScript: `need` ek object hai. `{ up, down, step }` ya `null` lautao.
- Java me `simulate` aur `report` `Simulator` ke andar hain.
