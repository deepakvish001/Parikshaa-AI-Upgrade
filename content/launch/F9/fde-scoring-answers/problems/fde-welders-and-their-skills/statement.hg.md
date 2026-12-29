Ek recruitment desk factories ko welders aur fitters deta hai. Reader har resume se skills nikaalta hai. Logon ko bhejne wale Murugan ko do dar hain: "Agar ye aisa skill jod de jo hai hi nahi, to main aise aadmi ko bhejta hoon jo kaam nahi kar sakta. Agar ek chhod de, to sahi aadmi ko main kabhi call hi nahi karta. Dono kitni baar hota hai? Aur kaunsa skill hai wo?"

**`skill_report(aliases, resumes)` likho.** Har resume ek dict hai jisme `key` (Murugan ko mile skills, texts ki list) aur `read` (reader ki list) hain.

Pehle dono taraf ke har skill ko uske ek naam par lao: kinaaron ke spaces hatao, letters chhote karo, aur result `aliases` mein ho to wo lo jo `aliases` uske liye deta hai. Sirf ek hi baar dekho. Ek resume mein skill **ek baar** ginta hai, chahe kitni baar aur kitni spellings mein likha ho.

Ab **saare resumes ko milakar** gino: kitne skills resume ki dono lists mein hain (`found`), sirf `read` mein (`extra`) aur sirf `key` mein (`missed`).

Ek dict return karo jisme ye teen ginti hon aur:

- `precision`: padhe hue skills mein se kitne percent sach mein hain, `found + extra` mein se `found`.
- `recall`: jo skills hain un mein se kitne percent padhe gaye, `found + missed` mein se `found`.
- `most_extra` aur `most_missed`: wo skill jo sabse zyada resumes mein extra, ya missed, tha. Kai barabar hon to Python ke text comparison ke kram mein pehla lo. Koi na ho to `None`.

Percent poore numbers hain, aur aadha upar jaata hai: `62.5` ban jaata hai `63`. Jab neeche wala number `0` ho to percent `None` hai, `0` nahi.
