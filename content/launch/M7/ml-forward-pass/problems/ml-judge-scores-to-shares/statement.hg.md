Kachche scores ki har row ko 1 tak jodne wale hisson mein badlo, aur jeetne wala column batao.

Scores $z_0, z_1, \ldots, z_{c-1}$ ke liye grade $j$ ka **softmax** hissa hai

$$p_j = \frac{e^{z_j}}{\sum_{i=0}^{c-1} e^{z_i}}$$

$e$ lagbhag 2.718 hai; jod usi row ke grades par.

**`scores_to_shares(Z)` likho.** `Z` ka shape `(n, c)`, har dance ki ek row. **Do arrays return karo:**

1. `(n, c)` shape ka `P`, har row ke hisse;
2. `(n,)` shape ka `winner`, sabse bade score wale grade ka number (0 se); tie mein **sabse chhota**.

Scores `-10000` se `10000` tak kuch bhi ho sakte hain, aur hisse sabke liye sahi hone chahiye. Float ke liye bahut chhota hissa `0` ho sakta hai. `Z` mat badalna.
