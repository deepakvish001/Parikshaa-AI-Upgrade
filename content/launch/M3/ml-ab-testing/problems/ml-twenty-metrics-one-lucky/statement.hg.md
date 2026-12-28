Ek food app ne apna home screen badla aur ek saath `m` cheezein naapi: orders, tips, search time waghera. Har ek ne ek p-value di, yaani akeli kismat se itna bada badlaav aane ka chance. Kaafi cheezein naapo to koi ek kismat se achhi dikhegi, isliye team do sakht rules mein se ek use karti hai. Dono p-values ko badhte kram mein rakhte hain aur 0 se 1 tak ka level $a$ lete hain:

- **Rule H** sabse chhoti p-value se upar chalta hai. 1st zyada se zyada $\frac{a}{m}$ ho, 2nd zyada se zyada $\frac{a}{m-1}$, aise hi aage; aakhri zyada se zyada $a$. Jo pehli fail ho, wahin ruk jaata hai. Usse pehle ki sab **wins** hain.
- **Rule F** sabse badi jagah $i$ dhoondta hai jiski p-value zyada se zyada $\frac{i \cdot a}{m}$ ho. Jagah 1 se $i$ tak ke saare metrics **wins** hain, beech mein jo bhi hua ho.

Kisi rule mein metric ki **fair value** wo sabse chhota level $a$ hai jis par wo rule use win kehta hai. Agar 1 tak koi level aisa na ho, to wo 1 hai.

Editor wala program saare metrics ki fair values return karna chahiye, par uski report ajeeb hai. Kabhi kabhi **chhoti** p-value wale metric ko doosre se **badi** fair value milti hai. Aur team kehti hai ki kuch numbers galat metric ke saamne likhe lagte hain.

**`fair_values(p)` ko theek karo.** `p` 1-D float array hai. `p` ke kram mein do arrays return karo: pehle rule H ki fair values, phir rule F ki. Input ko mat badalna.
