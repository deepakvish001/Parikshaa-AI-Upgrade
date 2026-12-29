Waiting lines par chaar functions likho; har ward ki line `list<Patient>` hai. `Patient` **copy ya move nahi ho sakta**, aur desk din bhar uska iterator rakhti hai.

- `list<Patient>::iterator admit(list<Patient>& ward, int id)`: ward ke ant mein naya patient banao aur iterator lautaao.
- `void moveAll(list<Patient>& from, list<Patient>& to)`: `from` ki poori line `to` ke ant mein.
- `void rushFront(list<Patient>& from, list<Patient>& to)`: `from` ka pehla patient `to` ke aage.
- `void moveLast(list<Patient>& from, list<Patient>& to, int k)`: `from` ke aakhri `k` patients `to` ke ant mein, usi order mein; `k` se kam hon to sab.

`from` aur `to` same ward hon to `moveAll` aur `moveLast` kuch nahi badalte, aur `rushFront` line waisi hi chhodta hai. Khaali `from` se kuch nahi hota. Lines bahut lambi ho sakti hain, to poori line le jaane mein har patient ka ek step na lage.

`w` wards hain; patients ko admit hone ke order mein `1, 2, 3, …` number milte hain.
