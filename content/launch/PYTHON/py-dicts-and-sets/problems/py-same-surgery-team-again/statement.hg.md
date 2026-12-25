Hospital har operation ki ek row likhta hai: theatre aur team ke naam. Do rows mein **wahi team usi theatre mein** tab hai jab theatre same ho aur naamon ke sets same hon. Naamon ka order maayne nahi rakhta, aur do baar likha naam ek hi ginta hai.

**Do functions likho.**

- `team_key(theatre, names)` tuple `(theatre, group)` return kare, jahan `group` naamon ka `frozenset` hai. Aisa tuple dictionary ki key ban sakta hai.
- `seen_before(rows)` ko `(theatre, names)` pairs ki list milti hai aur wo ek list return kare: har row ke liye, **pehle wali** kitni rows mein usi theatre mein wahi team thi.

Functions ke aas paas ka program likha hua hai. Wo tumhari keys bhi check karta hai. Rows ko badalna mana hai.
