Cluster wala similarity index (IVF) banao: add, remove, search aur recall ke saath.

**Class `Shelves` likho.** Saari dooriyan **squared** hain:

$$D(a, b) = \sum_{j=1}^{d} (a_j - b_j)^2$$

- `Shelves(centres)`: `centres` `(c, d)`; shelf `i` ka centre row `i`. Saare shelves khaali.
- `add(number, vector)`: saree sabse paas wale centre wale shelf par (tie: sabse chhota shelf). `number` pehle se ho to naya vector purane ko badalta hai, chahe doosre shelf ka ho.
- `remove(number)`: hata do; na ho to kuch mat karo.
- `search(question, k, probe)`: sabse paas centres wale `probe` shelves kholo (tie: chhota pehle); khaali shelf bhi khula gina jaata hai. Khule shelves ki `k` sabse paas sarees ke numbers, aur doori ki ginti return karo: centres ke `c` plus khule shelves ki har saree ke liye ek.
- `recall(question, k, probe)`: $E$ poori dukaan ki `k` sabse paas sarees aur $S$ `search` ka result ho to return

$$\text{recall} = \frac{|E \cap S|}{|E|}$$

Sarees doori se sort hoti hain, tie: chhota number pehle. `k` se kam sarees hon to $E$ aur $S$ mein saari lo. Dukaan khaali ho to recall 1. Inputs ko mat badalna.
