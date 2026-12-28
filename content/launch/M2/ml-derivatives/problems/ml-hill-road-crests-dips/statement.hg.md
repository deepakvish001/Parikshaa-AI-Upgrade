Survey car ek hill station ki taraf chadhti hai aur har `d` metre par sadak ki oonchai likhti hai. Heights `h` centimetre mein whole numbers hain.

**Step ki slope** yaani do padosi readings ke beech oonchai ka badlaav, bata `d`. Andar ki reading par **second slope** yaani uske baad wale step ki slope minus uske pehle wale step ki slope, bata `d`. Sadak jahan katori jaisi hai wahan ye positive hai, aur jahan gumbad jaisi hai wahan negative.

Teen cheezein gino:

- **crests**: sadak upar jaati hai, kuch steps tak barabar reh sakti hai, phir neeche jaati hai;
- **dips**: sadak neeche jaati hai, kuch steps tak barabar reh sakti hai, phir upar jaati hai;
- **bends**: second slope positive se negative ya negative se positive hoti hai. Jahan wo theek 0 hai wo readings chhod do, isliye do alag signs ke beech ka zero phir bhi ek hi bend hai.

Pehli aur aakhri reading kabhi crest ya dip nahi hoti.

**`road_shape(h, d)` likho.** `h` shape `(n,)` ka `int64` array hai jisme kam se kam 3 readings hain, `d` float hai, 0.5, 1, 2, 4 aur 8 mein se ek. Paanch values return karo: crests ki ginti, dips ki, bends ki, phir sabse bade size (sign hata kar) wali second slope ki jagah, aur wo second slope apne sign ke saath. Jagah `h` par 0 se ginti hai, isliye andar ki pehli reading jagah 1 hai. Kai ka size bilkul barabar ho (kisi bhi rounding se pehle), to unmein se pehli lo. `h` ko mat badalna.
