`list<Cow>` par do functions likho, jahan `Cow` **copy ya move nahi ho sakti**. Uske fields `tag`, `weight` aur `bell` hain.

- `list<Cow>::iterator addCow(list<Cow>& herd, int tag, int weight, bool bell)`: nayi cow ant mein daalo aur uska iterator lautaao.
- `int sellLight(list<Cow>& herd, int limit)`: **bina bell** wali har cow hatao jiska weight `limit` se **kam** ho, aur kitni gayi wo lautaao. Baaki ka order wahi, aur unke iterators valid rahein.

Program har bell wali cow ka iterator rakhta hai. Herd badi ho sakti hai, to ek sale use sirf ek baar chale.
