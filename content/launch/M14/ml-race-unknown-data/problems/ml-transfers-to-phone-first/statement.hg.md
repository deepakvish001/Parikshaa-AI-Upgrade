**Har naye bank transfer ko shak ka score do**, zyada shak par bada, taaki kharaab wale pehle aayein. Sirf order matter karta hai.

**`suspicion(rows, bad, later)` likho.** `rows` `(n, d)` floats, `bad` 0 aur 1 ka 1-D (1 = kharaab), `later` `(m, d)`. `later` ke order mein `m` finite numbers return karo. Cases independent. Koi bhi method chalega.

Data ke baare mein:

- Kharaab transfers rare hain: zyadatar files mein 100 mein 3 se 10.
- Column ki zyadatar values chhoti, kuch hazaaron guna badi. Kuch badi values typing galtiyan hain, achhi rows mein bhi. Kuch columns zero se kaafi neeche jaate hain.
- Kuch columns mein kharaab transfers zyadatar bade, kuch mein chhote. Ek-do mein bahut chhota aur bahut bada dono shak wale.
- Kuch columns kuch nahi batate; kaunse, koi nahi jaanta.

$B$ kharaab aur $F$ theek naye aur scores $s_i$ ho to:

$$\text{AUC} = \frac{1}{|B| \cdot |F|}\sum_{i \in B}\sum_{j \in F}\left([s_i > s_j] + \frac{1}{2}[s_i = s_j]\right)$$

$[\ldots]$ sahi ho to 1, warna 0. File score cases ka mean AUC; **kam se kam 0.88** par accept.
