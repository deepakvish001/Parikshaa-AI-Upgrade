Kabir aur Neha aangan mein `R` rows aur `C` columns ka grid banate hain aur har cell mein toffees ka ek number likhte hain. **Ek hi** kancha, jo dono ka hai, cell `start` se shuru hota hai. Pehle Kabir chalta hai, phir dono baari baari se.

Chalne wala kanche ko padosi cell (upar, daayein, neeche ya baayein) mein le jaata hai jahan wo is game mein pehle nahi gaya; start cell bhi use ho chuki maani jaati hai. Phir chalne wale ko us cell ki toffees milti hain. Number negative ho to utni deni padti hain. Game kul `m` chaalon ke baad khatam hota hai, ya pehle hi jab kancha kahin nahi ja sakta. **Lead** Kabir ki toffees minus Neha ki toffees hai. Kabir use bada chahta hai, Neha chhota.

Wo poora game haath se search karte hain, par jo matter nahi karta use chhod dete hain. Search aise chalti hai:

- Har position do numbers ke saath aati hai: `low`, wo lead jo Kabir kisi pehle ke chunaav se pakki kar sakta hai, aur `high`, wo lead jis tak Neha use pehle hi rok sakti hai. Pehli position par $low = -\infty$ aur $high = +\infty$ hai.
- Khatam game par lead padh li jaati hai. Ye position **dekhi gayi** maani jaati hai.
- Warna possible chaalein kram se aazmayi jaati hain, aur har nayi position ko is pal ke `low` aur `high` milte hain. Jab ek chaal apni lead ke saath lautti hai, to Kabir `low` ko us tak uthata hai agar wo badi hai, ya Neha `high` ko us tak girati hai agar wo chhoti hai, jo bhi chala tha.
- Jaise hi `low ≥ high` ho, yahan bachi hui chaalein **chhod di jaati hain**. Yahan mili sabse achhi lead upar lautti hai.

Agar `greedy` 0 hai, to chaalon ka kram upar, daayein, neeche, baayein hai. Agar `greedy` 1 hai, to chalne wala **sabse zyada toffees** wali cell pehle aazmata hai; barabar cells mein kram upar, daayein, neeche, baayein hi rehta hai.

**`careful_search(cells, start, m, greedy)` likho.** `cells` `(R, C)` shape ka integer array hai aur `start` row aur column ki jodi hai, 0 se gine hue. Wo lead return karo jab dono sabse achha khelein, aur ye ki kitne khatam games dekhe gaye.
