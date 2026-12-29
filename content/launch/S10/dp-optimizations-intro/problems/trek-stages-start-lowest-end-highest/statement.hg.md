`n` points ke trail ko **good stages** me kaatne ke tareeke gino.

- Point `i` ki height `h[i]` hai.
- Har **stage** lagataar ek ya zyada points ka block hai, aur har point theek ek stage me.
- Stage **good** hai agar usme koi point pehle point se neeche na ho, aur koi aakhri point se upar na ho. Heights barabar ho sakti hain. Ek point wali stage hamesha good hai.

**Har stage good rahe aise cut ke tareeke gino**, modulo `1000000007`.

Function `countPlans(n, h)` likho (Python aur C me: `count_plans`).
