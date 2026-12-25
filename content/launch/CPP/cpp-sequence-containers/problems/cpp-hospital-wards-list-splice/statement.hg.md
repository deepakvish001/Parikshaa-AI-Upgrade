Ek hospital mein `w` wards hain, har ek ki waiting line `list<Patient>` mein hai. `Patient` **copy ya move nahi ho sakta**: uska ek hi record hai, aur desk poore din uska iterator rakhti hai.

**Ye chaar functions likho:**

- `list<Patient>::iterator admit(list<Patient>& ward, int id)`: ward ke end par naya patient banata hai aur uska iterator return karta hai.
- `void moveAll(list<Patient>& from, list<Patient>& to)`: `from` ki poori line `to` ke end par jaati hai.
- `void rushFront(list<Patient>& from, list<Patient>& to)`: `from` ka pehla patient `to` ke front par jaata hai.
- `void moveLast(list<Patient>& from, list<Patient>& to, int k)`: `from` ke aakhri `k` patients `to` ke end par jaate hain, usi order mein. `from` mein `k` se kam hon to sab jaate hain.

`moveAll` aur `moveLast` mein agar `from` aur `to` ek hi ward hain to kuch nahi badalta. Ek hi ward mein `rushFront` line ko waisa hi chhodta hai. Khali `from` se kuch nahi badalta. Lines bahut lambi ho sakti hain, isliye poori line le jaane mein har patient par ek step nahi lagna chahiye.

In ke aas paas ka program likha hua hai. Patients ko admit hone ke order mein `1, 2, 3, …` number milte hain.
