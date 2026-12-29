Naapo ki AI reader kitni baar aisa skill jodta hai jo resume mein nahi hai, aur kitni baar ek chhod deta hai.

Ek recruitment desk factories ko welders aur fitters bhejta hai. Joda hua skill aise aadmi ko bhejta hai jo kaam nahi kar sakta; chhoote hue skill se sahi aadmi ko call hi nahi jaati.

**`skill_report(aliases, resumes)` likho.** Har resume ek dict hai jisme `key` (insaan ko mile skills, texts ki list) aur `read` (reader ki list) hain.

Dono taraf ke har skill ko saaf karo: kinaaron ke spaces hatao, letters chhote karo, aur result `aliases` mein ho to wo lo jo `aliases` uske liye deta hai. Sirf ek hi baar dekho. Ek resume mein skill **ek baar** ginta hai, chahe kitni bhi spellings mein ho.

**Saare resumes ko milakar** gino: kitne skills resume ki dono lists mein hain (`found`), sirf `read` mein (`extra`) aur sirf `key` mein (`missed`).

**Ek dict return karo** jisme ye teen ginti hon aur:

- `precision`: `found + extra` ka kitna percent `found` hai.
- `recall`: `found + missed` ka kitna percent `found` hai.
- `most_extra` aur `most_missed`: wo skill jo sabse zyada resumes mein extra, ya missed, tha. Barabar hon to texts ke Python wale kram mein pehla lo. Koi na ho to `None`.

Percent poore numbers hain, aur aadha upar jaata hai: `62.5` ban jaata hai `63`. Jis percent ke neeche `0` ho wo `None` hai, `0` nahi.
