Word2vec ke training pairs banao: pehle bahut aam shabdon ki kai copies hata do (subsampling), phir har shabd ko uske padosiyon se jodo. Har shabd ek whole number hai, uski id.

**Step 1: text patla karo.** Shabd $x$ ka share $f(x)$ case ke **saare** sentences me uski ginti bhaag un sabhi sentences ke shabdon ki ginti hai. Uski ek copy rakhne ki chance hai

$$p(x) = \min\left(1, \sqrt{\frac{a}{f(x)}}\right)$$

Yahan $a$ diya hua number hai. Har copy ka apna 0 se 1 ka draw $u$ hai. $u < p(x)$ ho to copy rehti hai, warna hat jaati hai. Shares ek baar gine jaate hain, kuch hatane se pehle.

**Step 2: pairs banao.** Har patle sentence ko akele dekho. Bache shabd paas aa jaate hain, to ab wo saath saath hain. Har shabd ek baar centre banta hai. Wo usi patle sentence me apne baayein ya daayein zyada se zyada `w` jagah tak ki har doosri jagah ke saath pair banata hai.

**`training_pairs(sentences, draws, a, w)` likho.** `sentences` 1-D whole number arrays ki list hai, `draws` same lengths ke float arrays ki list. (centre, neighbour) rows wala `(m, 2)` shape ka whole number array return karo. Order: sentence dar sentence, centres baayein se daayein, aur ek centre ke padosi baayein se daayein. Barabar pairs sab rakhe jaate hain. Koi pair na ho to shape `(0, 2)` return karo.
