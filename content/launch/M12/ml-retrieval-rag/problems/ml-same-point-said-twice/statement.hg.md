Ek college library ka apna question helper hai. Jawab dene se pehle wo sirf `k` notes padh sakta hai. Students ek hi handout ki copies upload karte rehte hain, isliye helper aksar ek hi baat `k` baar padhta hai aur baaki chhoot jaata hai.

Do vectors ki **likeness** unke beech ke angle ka cosine hai. Agar unmein se ek poora zero ho, to likeness 0 hai.

Helper ek baar mein ek note leta hai. Har baar wo har bache hue note ko ek value deta hai:

$$\text{value}(i) = \text{lam} \cdot \text{like}(q, i) - (1 - \text{lam}) \cdot \text{echo}(i)$$

Yahan $q$ question hai. $\text{echo}(i)$ note $i$ aur ab tak liye gaye kisi bhi note ke beech ki sabse badi likeness hai. Ye kabhi 0 se neeche nahi jaata: ulti disha wale note ko koi bonus nahi milta. Pehla note lene se pehle har echo 0 hai.

Sabse badi value wala note liya jaata hai. Sabse badi value se `1e-9` ke andar wali values uske barabar maani jaati hain, aur unmein se **sabse chhoti id** li jaati hai.

**`pick_notes(query, notes, k, lam)` likho.** `query` ka shape `(d,)` hai aur `notes` ka shape `(n, d)`; ids 0 se shuru hone wale row numbers hain. `k` lambai ki do lists return karo: ids jis kram mein li gayi, aur har ek ki value jo lete waqt thi. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
