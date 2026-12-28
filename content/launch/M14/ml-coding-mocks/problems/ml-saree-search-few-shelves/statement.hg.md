**Interviewer:** "Ek saree ki dukaan photo se milti julti sarees dhoondhti hai. Har photo poore numbers ka ek chhota vector hai. Question ko har saree se milana bahut dheema ho gaya, isliye humne sarees shelves par rakhi aur sirf question ke paas wali shelves kholte hain. Sarees din bhar aati jaati hain. Mujhe ye bhi jaanna hai ki har jagah na dekhne se hum kya chhodte hain."

Har shelf ka ek fixed centre hai. Saari distances **squared** distances hain:

$$D(a, b) = \sum_{j=1}^{d} (a_j - b_j)^2$$

**Class `Shelves` likho**, in methods ke saath.

- `Shelves(centres)`: `centres` ka shape `(c, d)` hai; shelf `i` ka centre row `i` mein hai. Saari shelves khaali hain.
- `add(number, vector)`: saree ko sabse paas wale centre ki shelf par rakho, tie par sabse chhoti shelf. Agar is `number` ki saree pehle se hai, to naya vector purane ki jagah leta hai, tab bhi jab wo doosri shelf ka ho.
- `remove(number)`: saree hata do. Agar wo hai hi nahi to kuch mat karo.
- `search(question, k, probe)`: wo `probe` shelves kholo jinke centres question ke sabse paas hain, tie par chhoti shelf pehle. Khaali shelf bhi kholi hui gini jaati hai. Do cheezein return karo: khuli shelves ki `k` sabse paas wali sarees ke numbers ki list, aur kitni distances lagi. Ye ginti centres ke liye `c` hai aur khuli shelves ki har saree ke liye ek.
- `recall(question, k, probe)`: $E$ poori dukaan ki `k` sabse paas wali sarees hain aur $S$ `search` ka jawab. Return karo

$$\text{recall} = \frac{|E \cap S|}{|E|}$$

Sarees distance se order hoti hain, tie par chhota number pehle. Agar `k` se kam sarees hon to sab lo, $E$ mein bhi aur $S$ mein bhi. Agar dukaan khaali ho to recall 1 hai. Inputs ko mat badalna.
