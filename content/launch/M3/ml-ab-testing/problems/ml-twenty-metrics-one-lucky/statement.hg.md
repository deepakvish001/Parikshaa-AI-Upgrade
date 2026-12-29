`fair_values(p)` ko theek karo taaki wo do multiple-testing rules ke adjusted p-values lautaye.

`m` metrics me har ek ka ek p-value hai. Dono rules unhe badhte order me lagate hain aur 0 se 1 tak level $a$ lete hain:

- **Rule H** sabse chhote se upar chalta hai: 1st zyada se zyada $\frac{a}{m}$, 2nd $\frac{a}{m-1}$, aur aise hi, aakhri $a$. Pehli fail par rukta hai; usse pehle sab **wins**.
- **Rule F** sabse badi jagah $i$ dhundta hai jiska p-value $\frac{i \cdot a}{m}$ tak ho; jagah 1 se $i$ sab **wins**.

Kisi rule me metric ki **fair value** wo sabse chhota $a$ hai jis par rule use win kahe, ya 1 tak na ho to 1.

Starter ka output ajeeb hai: kabhi **chhote** p-value wale metric ko **badi** fair value milti hai, aur kuch numbers galat metric ke saamne lagte hain.

**`fair_values(p)` theek karo.** `p` 1-D float array hai.

**`p` ke order me do arrays return karo:** pehle H wali fair values, phir F wali. Input ko mat badalna.
