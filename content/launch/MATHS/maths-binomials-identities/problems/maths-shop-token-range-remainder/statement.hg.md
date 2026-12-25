Ek tyohaar ki dukaan me `n` alag mithaiyan hain. Gift box mithaiyon ka koi bhi chunav hai, aur theek `k` mithaiyon wale boxes `C(n, k)` hain, yaani `n` cheezon me se `k` chunne ke tareeke. Dukaan tokens `p` ke bundle me pack karti hai, jahan `p` ek chhota **prime** hai, isliye use sirf usse divide karne ka remainder chahiye.

Tumhe `q` sawaal `(n, A, B)` milte hain. **Har sawaal ke liye `C(n, A) + C(n, A+1) + ... + C(n, B)` modulo `p` batao.** Saare sawaalon me ek hi `p` hai.

Function `rangeChoices(p, queries)` likho (Python aur C me: `range_choices`) jo jawab kram se lautaye.
