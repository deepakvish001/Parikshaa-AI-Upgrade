Agla interview; ise shuru se khud banao. Ek gaon mein `n` ghar aur `k` ration vans hain. Har subah har ghar apni sabse nazdeek van par jaata hai, aur har shaam har van un gharon ke beech mein chali jaati hai jo us par aaye. Humein jaanna hai ki vans aakhir mein kahan rukti hain. Ek ghar `d` numbers ka point hai, kyunki naqshe ki jagah ke alawa hum parivaar ka size jaisi cheezein bhi jod sakte hain.

Ek round aise chalta hai:

1. **Chunna.** Har ghar wo van chunta hai jiska squared distance $\|x - c\|^2$, yaani farq ke squares ka jod, sabse kam hai. Jis van ka squared distance sabse kam se zyada se zyada $10^{-7}$ upar ho, wo bhi barabar nazdeek maani jaati hai, aur unmein se ghar sabse chhota van number leta hai.
2. **Jaanch.** Agar ye pehla round nahi hai aur har ghar ne wahi van chuni jo pichhle round mein chuni thi, to yahin ruk jao. Ye round gina jaata hai, par isme vans nahi hiltin.
3. **Hilna.** Har van un gharon ke mean par chali jaati hai jinhone use chuna. Jis van ko kisi ne nahi chuna, wo wahin rehti hai.

`limit` rounds poore hone par bhi ruk jao.

**`settle_vans(houses, starts, limit)` likho.** `houses` `(n, d)` shape ka float array hai aur `starts` `(k, d)` shape ka. Chaar cheezein return karo: aakhri round mein har ghar ki chuni hui van ka number, vans ki aakhri jagah (shape `(k, d)`), rounds ki ginti, aur **spread**: saare gharon par us squared distance ka average jo ghar se uski chuni hui van ki **aakhri** jagah tak hai. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
