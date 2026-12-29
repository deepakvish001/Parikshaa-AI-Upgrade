Na dekhe gaon ke har naye ghar ki monthly repayment (sau rupaye) ka andaza dene ke liye **`k` models ke numbers ko ek mein milao**.

**`blend_for_new_villages(trained, village, truth, said, said_new)` likho.** `trained` 0 aur 1 ka `(k, g)`, `village` mein `n` purani rows ke 1 se `g` numbers, `truth` unki asli rakam, `said` `(n, k)`, `said_new` `(m, k)`: column `j` model `j`. `said_new` ke order mein `m` numbers return karo. Cases independent hain. Koi bhi method chalega.

Data ke baare mein:

- Purani rows gaon `1` se `g` ki hain; **naye ghar aise gaon ke hain jo kisi model ya purani row ne nahi dekhe.**
- Teams ne poore gaon par train kiya. `trained[j][v]` 1 hai jab model `j` gaon `v + 1` ke doosre gharon par train hua, warna 0. `g` 16 ya zyada ho to har model ne zyadatar gaon dekhe; kabhi kisi ne saare. Har case mein kam se kam teen models ke chhe ya zyada na dekhe gaon hain.
- Purani rows par best model naye gaon mein sabse bure mein tha, jahan models aksar ek hi disha mein galat hote hain.
- Kuch models sabke liye lagbhag same amount zyada ya kam bolte hain.

Saare cases ke $N$ naye gharon par:

$$\text{score} = \sqrt{\frac{1}{N}\sum_{i=1}^{N}(\hat{y}_i - y_i)^2}$$

$\text{score} \le 2.8$ par accept. Asli rakam apne mean ke aas-paas lagbhag 10 phaili hain.
