Indore ki ek team sadak ki photos mein gaddhe dhoondti hai. Usne apne base model ke `m` tweak (chhote badlaav) try kiye aur ab sirf sabse achha dikhati hai. Us jeet mein kitni kismat hai, aur kitne tweak try hue ye ginne ke baad kaunse tweak behtar bachte hain?

### Runs

Base aur har tweak unhi `n` seeds ke saath chale. Score un test photos ki ginti hai jo sahi rahi. Tweak $j$ aur seed $i$ ke liye difference $d_{ji}$ hai: us seed par tweak ka score minus base ka score. Tweak $j$ ka **total** uske $n$ differences ka jod hai.

### Worlds

Agar tweak kuch nahi badalta, to seed ke difference ka sign ulta bhi ho sakta tha. Isliye saari $2^n$ **worlds** dekho. Ek world har seed ko ek sign deti hai, $+1$ ya $-1$, aur us seed ke differences ko usse guna karti hai, **saare tweaks ke liye ek saath**. Sirf $+1$ wali world asli hai, aur wo bhi baaki sab ki tarah gini jaati hai.

### Kya batana hai

- **Luck**: ek world ka sabse bada total, saari worlds par average, $n$ se bhaag. **Best**: sabse bada asli total, $n$ se bhaag.
- Tweak $j$ ka **own count**: wo worlds jahan $j$ ka total uske asli total ke barabar ya zyada hai.
- Tweak $j$ ka **full count**: wo worlds jahan saare tweaks mein sabse bada total $j$ ke asli total ke barabar ya zyada hai.
- **Step count**: tweaks ko asli total ke ghatte kram mein rakho. Jagah $i$ wale tweak ke liye wo worlds gino jahan jagah $i, i+1, \dots, m$ wale tweaks ka sabse bada total uske asli total ke barabar ya zyada hai. Agar theek pehle wali jagah ke tweak ka step count bada ho, to uski jagah wahi lo.

Barabar asli total wale tweaks kisi bhi kram mein reh sakte hain: step counts wahi aate hain. Count ko $2^n$ se bhaag do to one-sided p-value milti hai: bade total tweak ke paksh mein hain, bahut negative wale nahi.

**Do functions likho**, doosra pehle ko use karta hai:

- `world_totals(base, scores)` integer values ka `(2**n, m)` shape wala array return karta hai: har world mein har tweak ka total. Row 0 asli world hai; baaki ka kram tumhari marzi.
- `lucky_best(base, scores)` luck, best, aur `m` counts wale teen arrays return karta hai, tweaks ke input kram mein: own, full, step.

`base` `n` lambai ka 1-D integer array hai, `scores` `(m, n)` shape ka integer array. Inputs ko mat badalna. Functions ke aas paas ka program cases padhta hai aur result print karta hai.
