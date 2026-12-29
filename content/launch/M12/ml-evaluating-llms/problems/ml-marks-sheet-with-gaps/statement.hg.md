Khaali boxes wali do markers ki rubric se jawabon ko score do, aur har line par markers kitne sehmat hain (kappa) nikaalo.

Do markers `n` jawab padhte hain aur `c` lines wali sheet bharte hain ("kya kiraya sahi hai", "kya polite hai", ...). Mark 0 se `top` tak ka whole number hai; khaali boxes me `-1`. `marks` ki shape `(2, n, c)` hai: marker, reply, line.

**Jawab ka score.** Har line ka **joint mark** lo: dono marks ka mean, ya ek box khaali ho to akela wala. Dono khaali hon to ye line is jawab ke liye **blank** hai. Line $j$ ka weight $w_j$ hai. Non-blank lines par,

$$\text{score} = \frac{\sum_j w_j \cdot \text{joint}_j}{\text{top} \cdot \sum_j w_j}$$

Kuch lines must-pass hain (`must[j]` 1). Kisi must-pass line par joint mark `need` se **neeche** ho, ya line blank ho, to score 0 hai. Saari lines blank hon to bhi 0.

**Line par agreement.** Sirf wo $m$ jawab dekho jahan **dono** markers ne is line par mark diya. $p$ unka wo hissa hai jahan dono marks barabar hain. Isme kuch kismat se hota hai. $f_v$ aur $g_v$ in $m$ jawabon ka wo hissa ho jise pehle aur doosre marker ne mark $v$ diya, to

$$q = \sum_{v=0}^{\text{top}} f_v \cdot g_v \qquad \text{agreement} = \frac{p - q}{1 - q}$$

$m = 0$ ho to agreement 0. $q = 1$ ho (dono hamesha ek hi mark dete rahe) to 1.

**`mark_sheet(marks, weights, must, need, top)` likho.** `n` scores aur `c` agreements return karo. Inputs ko mat badalna.
