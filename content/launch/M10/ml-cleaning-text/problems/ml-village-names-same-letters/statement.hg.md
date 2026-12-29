Us function mein **galtiyan dhoondho** jo un village names ko ek group mein rakhta hai jo same text hain lekin alag **code points** (Unicode ke character numbers) mein store hue hain.

Do naam **same** hain jab wo Unicode **compatibility equivalent** hon, jaise jab sirf ye farak ho:

- letter ek code point ho ya letter plus mark: `095C` ya `0921 093C`;
- ek letter ke marks alag order mein: `093C 094D` ya `094D 093C`;
- character ke wide, chhote, uthe ya gol ghere wale roop: `FF12` (wide 2) ya `0032` (saada 2).

Baaki sab asli farak hai: mark na hona, vowel signs ka alag order, capital letter, ya doosri script ka digit (`0968`, `0032` nahi hai).

**`same_name_groups(names)`** ko strings ki list milti hai. Use alag naamon ki ginti, aur har naam ke liye list mein use same **pehle** naam ka number (1 se) wali list return karni hai.

**Editor wala program toota hua hai.** Chalta hai, lekin jo gaon list mein dobara aaye use aksar phir gin leta hai, aur wide digits wale ghar kabhi saade wale se nahi milte. Galtiyan dhoondho aur function theek karo.
