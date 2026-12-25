Ek dairy farm apni gaayon ko `list<Cow>` mein rakhta hai, aane ke order mein. Kuch gaayon ke gale mein ghanti hai: wo ghar ki pyaari hain aur kabhi nahi biktin. Kisaan har ghanti wali gaay ka iterator rakhta hai. `Cow` **copy ya move nahi ho sakti**.

**Ye do functions likho:**

- `list<Cow>::iterator addCow(list<Cow>& herd, int tag, int weight, bool bell)`: end par nayi gaay jodta hai aur uska iterator return karta hai.
- `int sellLight(list<Cow>& herd, int limit)`: har **bina ghanti wali** gaay ko hatata hai jiska weight `limit` se **kam** hai, aur batata hai ki kitni gayin. Baaki apna order rakhti hain, aur unke iterators valid rehne chahiye.

`Cow` ke fields `tag`, `weight` aur `bell` hain. Functions ke aas paas ka program likha hua hai. Herd badi ho sakti hai, to ek sale ko us par sirf ek baar chalna chahiye.
