Ek gaon ki dairy mein `k` tarah ka doodh aata hai: gaay, bhains, bakri, milawat. Meters har can ke `d` numbers dete hain. Garmi mein dairy ne `n` cans ki kism likhi thi. Ab sardi hai, clerk ja chuka hai, aur `m` naye cans sirf apne meter numbers ke saath aaye hain.

**Naye cans mein har kism ka hissa batao, aur har naye can ki kism bhi.**

Dairy apne data ke baare mein itna bata sakti hai:

- Ek kism ka doodh sardi mein wahi readings deta hai jo garmi mein, utne hi phailaav ke saath. Par kismein ek doosre par chadhi hain: kai cans do ya teen kismon ke ho sakte hain.
- Har kism ka apna phailaav hai, aur meters saath mein jaise badhte ghatte hain wo bhi har kism mein alag hai.
- Garmi mein ek kism lagbhag aadhe ya zyada cans mein thi, aur sabse kam wali ke aksar sirf kuch darjan can the. "Sardi mein jhund doosra hota hai," maalik kehta hai. Garmi ki koi kism poori tarah gaayab bhi ho sakti hai.
- Koi meter kharab ho sakta hai aur hamesha ek hi number dikha sakta hai.

File ki jaanch do numbers se hoti hai, dono uske cases ka seedha mean hain. $c_i$ naye can $i$ ki sachchi kism, $\hat{c}_i$ tumhari, $q_j$ `m` naye cans mein kism $j$ ka sachcha hissa aur $\hat{q}_j$ tumhara ho to:

$$\text{right} = \frac{100}{m}\sum_{i=1}^{m}[\hat{c}_i = c_i] \qquad \text{miss} = \frac{100}{2}\sum_{j=1}^{k}|\hat{q}_j - q_j|$$

Yahan $[\ldots]$ shart sach hone par 1 hai, warna 0. File tab accept hoti hai jab `right` pehle bar ke **barabar ya zyada** ho aur `miss` doosre bar ke **barabar ya kam**. Dono bar file ki pehli line mein hain: badi files ke liye 74 aur 5, zyadatar chhoti files ke liye 74 aur 5 se 9; sabse nanhi files kam maangti hain.

**`read_new_season(rows, kind, later, k)` likho.** `rows` ek `(n, d)` float array hai, `kind` mein 1 se `k` tak ke whole numbers hain, `later` `(m, d)` hai. Do cheezein return karo: kism 1 se `k` tak ke `k` hisse, koi negative nahi, jinka sum 1 ho (0.01 tak ki chhoot), aur 1 se `k` tak ke `m` whole numbers. Cases ka aapas mein koi rishta nahi. Koi bhi tareeka chalega.
