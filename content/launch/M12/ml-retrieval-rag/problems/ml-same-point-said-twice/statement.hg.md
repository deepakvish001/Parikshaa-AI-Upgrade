`k` notes chuno jo sawaal se match karein par ek doosre ko repeat na karein (maximal marginal relevance).

**`pick_notes(query, notes, k, lam)` likho.** `query` ka shape `(d,)` aur `notes` ka `(n, d)` hai. Ids row numbers hain, 0 se.

Do vectors ki **likeness** unke beech ke angle ka cosine hai. Koi ek poora zeros ho to 0.

Notes ek-ek karke lo. Har baar, jo note abhi nahi liya uski value nikaalo:

$$\text{value}(i) = \text{lam} \cdot \text{like}(q, i) - (1 - \text{lam}) \cdot \text{echo}(i)$$

Yahan $q$ sawaal hai. $\text{echo}(i)$ note $i$ aur pehle se liye kisi note ke beech ki sabse badi likeness hai. Ye 0 se neeche kabhi nahi jaata: ulti disha wale note ko bonus nahi milta. Pehla note lene se pehle har echo 0 hai.

Sabse badi value wala note lo. Jo values sabse badi se `1e-9` ke andar hain wo barabar mani jaati hain; unme **sabse chhota id** lo.

**Length `k` ki do lists return karo**: ids lene ke order mein, aur lete waqt har ek ki value. Inputs ko mat badalna.
