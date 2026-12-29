Tumhari settings ke naam kharab the, aur tumne behtar naam rakhe. Version 3 mein `wait` `wait_seconds` bana; version 5 mein `wait_seconds` `wait_ms` bana, aur ab second ke hazaarwe hisse mein gina jaata hai. Par gyarah mein se nau hospitals ki files mein abhi bhi purane naam hain, kuch version 2 ke, aur is mahine koi saare servers par nahi ja sakta. Isliye program ko **dono** naam padhne hain aur hospital ko batana hai ki kya saaf karna hai.

**`bring_up_to_date(file, renames)` likho.** `file` naam se value ka dict hai. `renames` saare naam badlaavon ki list hai, **sabse purana pehle**. Har ek dict hai jisme `old`, `new` aur kabhi `times` hai: wo number jisse purani value ko multiply karna hai.

Renames par order mein chalo. Jiska `old` naam **abhi** wahan hai (wo pichhle rename se bhi aaya ho sakta hai), uske liye:

1. Purana naam hatao. Rename mein `times` ho to uski value ko usse multiply karo.
2. Naya naam wahan nahi hai to value naye naam ke neeche rakho, aur `moved` note karo.
3. Naya naam pehle se hai to **uski value rehti hai**. Purani value, step 1 ke baad, uske barabar ho to `same` note karo, warna `clash`.

`{"settings": …, "notes": …}` return karo: saare renames ke baad ki settings, aur notes jis order mein bane, har ek `{"old": …, "new": …, "what": …}`. Jin settings ki baat koi rename nahi karta, wo waisi hi rehti hain.
