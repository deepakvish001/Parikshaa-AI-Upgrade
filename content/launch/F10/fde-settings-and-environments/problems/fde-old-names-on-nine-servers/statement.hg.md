Purane naamon wali settings file ko up to date karo, aur note karo ki hospital ko kya saaf karna hai.

Tumne settings ko behtar naam diye: `wait` pehle `wait_seconds` bana, aur baad mein `wait_ms`, jo second ke hazaarwe hisse mein gina jaata hai. Zyada tar hospitals mein ab bhi purani files hain, kuch version 2 ki, isliye program ko **dono** naam padhne hain.

**`bring_up_to_date(file, renames)` likho.** `file` naam se value ka dict hai. `renames` saare naam badlaavon ki list hai, **sabse purana pehle**. Har ek dict hai jisme `old`, `new` aur kabhi `times` hai: wo number jisse purani value ko multiply karna hai.

Renames par order mein chalo. Jiska `old` naam **abhi** wahan hai (wo pichhle rename se bhi aaya ho sakta hai), uske liye:

1. Purana naam hatao. Rename mein `times` ho to uski value ko usse multiply karo.
2. Naya naam wahan nahi hai to value naye naam ke neeche rakho, aur `moved` note karo.
3. Naya naam pehle se hai to **uski value rehti hai**. Purani value, step 1 ke baad, uske barabar ho to `same` note karo, warna `clash`.

Jin settings ki baat koi rename nahi karta, wo waisi hi rehti hain.

**`{"settings": …, "notes": …}` return karo**: saare renames ke baad ki settings, aur notes jis order mein bane, har ek `{"old": …, "new": …, "what": …}`.
