Block office kai phones par type ki hui gaon ki lists jodta hai. Do naam screen par ek jaise dikh sakte hain aur phir bhi alag **code points** mein rakhe ho sakte hain, yaani wo numbers jo Unicode har character ko deta hai. Do naam **ek hi naam** hain jab unme sirf ye farq hon:

- ek letter ek code point mein rakha hai ya letter aur uske mark mein: `095C` ya `0921 093C`;
- ek letter par alag jagah baithne wale marks doosre kram mein hain: `093C 094D` ya `094D 093C`;
- character kisi seedhe character ka wide, chhota, upar utha ya gole wala roop hai: `FF12` (wide 2) ya `0032` (seedha 2).

Unicode aise texts ko **compatibility equivalent** kehta hai, aur yahan wahi exact rule hai. Baaki sab asli farq hai: chhoota hua mark, vowel signs ka doosra kram, capital letter, ya doosri script ka digit (`0968` aur `0032` alag hain).

**`same_name_groups(names)`** ko strings ki list milti hai. Use alag naamon ki ginti return karni hai, aur ek list jo har naam ke liye batati hai ki list ka **pehla** wahi naam kaunse number par hai (ginti 1 se).

**Editor ka program kharab hai.** Wo chalta hai, par office ko do pareshaniyan dikhti hain: gaon list mein dobara aaye to aksar phir se gin liya jaata hai, aur wide digits wale ghar apne seedhe digits wale jodidaar se kabhi nahi milte. Galtiyan dhoondo aur function theek karo.
