Ek hi khabar aksar subah ke edition mein chhapti thi, phir shaam ke edition mein ek do word badal kar, aur phir weekly mein. Saari copies par train hua model us khabar ko zarurat se zyada yaad kar leta hai, isliye copies hatayi jaati hain. Pages **kram se** padhe jaate hain, aur har page sirf ab tak **rakhe gaye** pages se milaya jaata hai; pehli copy rehti hai.

**Normalise karna.** Har English letter ko lowercase karo aur jo character letter ya digit nahi hai use space bana do, phir spaces par split karke words lo. Har page mein kam se kam ek word hai.

**Shingles.** Ek poore number $k$ ke liye page ke shingles $k$ lagataar words ki saari runs hain, ek **set** ki tarah (do baar aayi run ek baar gini jaati hai). Jis page mein $k$ se kam words hon uska ek hi shingle hai: uske saare words.

Do pages ki **similarity**, jinke shingle sets $A$ aur $B$ hain:

$$J(A, B) = \frac{|A \cap B|}{|A \cup B|}$$

Har page ke liye, kram se:

1. Agar uski word list kisi rakhe gaye page $j$ ki word list ke bilkul barabar hai, to faisla `exact j` hai.
2. Nahi to, agar kisi rakhe gaye page ke saath $100 \cdot J \ge p$ hai, to faisla `near j` hai, jahan $j$ wo rakha gaya page hai jiska $J$ **sabse bada** hai (barabari par sabse chhota $j$).
3. Nahi to page rakha jaata hai: `keep`.

Input mein pages 1 se gine jaate hain.

**`dedup_pages(pages, k, p)` likho.** `pages` strings ki list hai. Faislon ki list strings ki tarah return karo.
