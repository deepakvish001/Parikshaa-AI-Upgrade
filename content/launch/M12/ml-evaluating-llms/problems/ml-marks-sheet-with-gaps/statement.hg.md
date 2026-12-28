Do markers ek cab app ke chat helper ke `n` replies padhte hain. Har reply ke liye wo `c` lines wali sheet bharte hain ("kiraya sahi hai", "baat vinamra hai", ...). Mark 0 se `top` tak ka poora number hai; kuch khaane khaali reh jaate hain aur unme `-1` hota hai. `marks` ka shape `(2, n, c)` hai: marker, reply, line.

**Reply ka score.** Har line ke liye **joint mark** lo: dono marks ka mean, ya ek khaana khaali ho to jo akela mark hai. Dono khaali hon to is reply ke liye wo line **blank** hai. Line $j$ ka weight $w_j$ hai. Jo lines blank nahi hain, unpar

$$\text{score} = \frac{\sum_j w_j \cdot \text{joint}_j}{\text{top} \cdot \sum_j w_j}$$

Kuch lines must-pass hain (`must[j]` 1 hai). Agar kisi bhi must-pass line par joint mark `need` se **kam** ho, ya wo line blank ho, to score 0 hai. Saari lines blank hon to bhi score 0 hai.

**Ek line par agreement.** Sirf un $m$ replies ko dekho jahan is line par **dono** markers ne mark diya. $p$ unka wo hissa hai jahan dono marks barabar hain. Usme se kuch kismat se aata hai. $f_v$ aur $g_v$ in $m$ replies ke wo hisse hain jinhe pehle aur doosre marker ne mark $v$ diya. Tab

$$q = \sum_{v=0}^{\text{top}} f_v \cdot g_v \qquad \text{agreement} = \frac{p - q}{1 - q}$$

Agar $m = 0$ ho to agreement 0 hai. Agar $q = 1$ ho (dono ne har baar ek hi mark diya), to wo 1 hai.

**`mark_sheet(marks, weights, must, need, top)` likho.** `n` scores aur `c` agreements return karo. Inputs ko mat badalna.
