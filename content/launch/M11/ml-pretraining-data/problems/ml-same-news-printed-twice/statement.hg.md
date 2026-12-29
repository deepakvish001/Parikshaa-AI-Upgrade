News pages ki exact aur lagbhag copies hatao. Pages **order me** padho, har ek ko sirf ab tak **rakhe** pages se compare karo, taaki pehli copy rahe.

**Normalising.** Har English letter ko lowercase karo aur jo character letter ya digit nahi use space banao, phir spaces par words me todo. Har page me kam se kam ek word hai.

**Shingles.** Whole number $k$ ke liye page ke shingles $k$ lagaataar words ke saare runs ka **set** hain (do baar aaya run ek baar ginta hai). $k$ se kam words wale page ka ek hi shingle hai: uske saare words.

Shingle sets $A$ aur $B$ wale do pages ki **similarity**:

$$J(A, B) = \frac{|A \cap B|}{|A \cup B|}$$

Har page ke liye, order me:

1. Uski word list kisi rakhe page $j$ se bilkul barabar ho, to verdict `exact j`.
2. Warna, kisi rakhe page ka $100 \cdot J \ge p$ ho, to verdict `near j`, jahan $j$ **sabse bade** $J$ wala rakha page hai (tie par sabse chhota $j$).
3. Warna rakho: `keep`.

Input me pages 1 se numbered hain.

**`dedup_pages(pages, k, p)` likho.** `pages` strings ki list hai. Verdicts ki list strings me return karo.
