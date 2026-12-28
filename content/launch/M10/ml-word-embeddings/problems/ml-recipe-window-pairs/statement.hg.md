Ek program recipe ke shabdon ka matlab unke padosiyon se seekhta hai. "aur" jaise shabd har jagah hote hain aur kam sikhate hain, isliye pehle unmein se bahut se hata diye jaate hain. Har shabd ek whole number, yaani apni id, ke roop mein diya hai.

**Step 1: text ko chhaanto.** Shabd $x$ ka share $f(x)$ hai: case ke **saare** sentences mein uski ginti, bhaag un sab sentences ke kul shabd. Uski ek copy ko rakhne ka chance hai

$$p(x) = \min\left(1, \sqrt{\frac{a}{f(x)}}\right)$$

Yahan $a$ ek diya hua number hai. Har copy ka apna draw $u$ hai, 0 se 1 tak. Copy tab rehti hai jab $u < p(x)$, warna hat jaati hai. Share ek hi baar gine jaate hain, kuch bhi hatane se pehle.

**Step 2: jode banao.** Har chhaante hue sentence ko akela dekho. Jo shabd bache wo paas aa jaate hain, yaani ab ek doosre ke bagal mein hain. Har shabd ek baar centre banta hai. Wo usi chhaante hue sentence mein apne left ya right zyada se zyada `w` jagah door tak ki har doosri jagah ke saath joda banata hai.

**`training_pairs(sentences, draws, a, w)` likho.** `sentences` 1-D whole number arrays ki list hai, `draws` utni hi lambai ke float arrays ki list. Shape `(m, 2)` ka whole number array return karo, jiski rows (centre, padosi) hain. Kram ye hai: sentence ke baad sentence, centre left se right, aur ek centre ke padosi left se right. Barabar jode sab rakhe jaate hain. Koi joda na ho to shape `(0, 2)` return karo.
