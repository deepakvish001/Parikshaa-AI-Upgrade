Star table se readers (ya books) ki har jodi ki similarity nikaalo aur sabse milti jodi batao. Rows readers hain aur columns books. Cell mein stars 1 se 5 tak hain aur `0` matlab **abhi padhi nahi**.

Readers $a$, $b$ ke liye $C$ wo books hain jo **dono** ne rate ki:

$$s(a, b) = \frac{\sum_{j \in C} r_{aj} \, r_{bj}}{\sqrt{\sum_{j \in C} r_{aj}^2} \cdot \sqrt{\sum_{j \in C} r_{bj}^2}}$$

$r_{aj}$ reader $a$ ke book $j$ ko diye stars hain. $C$ khaali ho to similarity 0. Do books ke liye wahi rule, rows aur columns badalkar.

**`closest_pair(ratings, axis)` likho.** `ratings` 2-D integer array hai. `axis = 0` rows (readers) compare karta hai, `axis = 1` columns (books). Saari similarities ki **square table `S` aur sabse milti jodi ke indexes `i < j` return karo**. `S` ka diagonal bhi isi rule se: kuch rating wale reader ka 1, bina rating wale ka 0.

`0.000000001` se kam farak wali similarities barabar; tab sabse chhota `i`, phir sabse chhota `j`. `ratings` mat badalna.
